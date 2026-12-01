/**
 * zydtech_ble.js — AOVO / Zydtech (keyless, 365Scooter) BLE protocol.
 *
 * This is a separate protocol from the Tuya BLE stack in `tuya_ble.js`. It is
 * the protocol used by AOVO / ePowerFun / HobbyWing / Zydtech displays and by
 * the 365Scooter and AovoPRO apps. It needs no key, pairing or app-layer
 * encryption: the display exposes a transparent UART-like service and the app
 * sends short MODBUS-CRC16 frames to it.
 *
 * Services / characteristics (16-bit form expanded with the Bluetooth base):
 *   F1F0  data service
 *     F1F1  app -> display (write)
 *     F1F2  display -> app (notify)
 *   F2F0  AT / command service (optional)
 *     F2F1  app -> display (write, AT commands)
 *     F2F2  display -> app (notify, text responses)
 *
 * Telemetry/response frames are 25 bytes and look like:
 *   AB 00 19 01 02 30 ... <crcLo> <crcHi>
 * where byte 0 is the address (AB on AOVO, AF on ePowerFun), byte 1 is the
 * sub-address/type (0 = telemetry, 1 = settings), byte 2 is the total length,
 * and the last two bytes are MODBUS CRC16 (low byte first). 0xA5 frames are
 * the separate transport/UF command channel and do not use this CRC.
 *
 * This adapter exposes the same connect/sendDp/requestStatus/onDp surface as
 * TuyaBLE, so the rest of the UI does not need to know which protocol is in
 * use. Its wire fields are mapped onto the existing datapoint ids:
 *   1 lock, 2 panel speed, 3 battery, 5 trip, 8 headlight, 11 panel units,
 *   12 odometer, 13 cruise, 15 gear, 16 start mode, 18 temperature,
 *   20 voltage, 101/102/103 speed limits.
 *
 * The protocol is documented from the AovoPRO APK and the community ZydDash
 * notes; the debug raw-hex console exists so the exact frames can be verified
 * against a live scooter without changing the UI.
 */
(function (global) {
  "use strict";

  const DATA_SERVICE = "0000f1f0-0000-1000-8000-00805f9b34fb";
  const DATA_WRITE = "0000f1f1-0000-1000-8000-00805f9b34fb";
  const DATA_NOTIFY = "0000f1f2-0000-1000-8000-00805f9b34fb";
  const CMD_SERVICE = "0000f2f0-0000-1000-8000-00805f9b34fb";
  const CMD_WRITE = "0000f2f1-0000-1000-8000-00805f9b34fb";
  const CMD_NOTIFY = "0000f2f2-0000-1000-8000-00805f9b34fb";

  // Frame constants from the AovoPRO library (Constant.java).
  const HEAD_ESC = 0x01;
  const HEAD_TRAN = 0xa5;
  const HEAD_MONITOR = 0xab;
  const HEAD_EPF = 0xaf;
  // This SN_ scooter reports address 0xAC (the AOVO custom-head setting).
  const HEAD_AOVO = 0xac;
  const END_TRAN = 0x5a;
  const MONITOR_HEADERS = new Set([HEAD_MONITOR, HEAD_EPF, HEAD_AOVO]);

  const DT = { RAW: 0, BOOL: 1, VALUE: 2, STRING: 3, ENUM: 4, BITMAP: 5 };

  function crc16(bytes) {
    let crc = 0xffff;
    for (let i = 0; i < bytes.length; i++) {
      crc ^= bytes[i] & 0xff;
      for (let b = 0; b < 8; b++) {
        const tmp = crc & 1;
        crc >>= 1;
        if (tmp) crc ^= 0xa001;
      }
    }
    return crc & 0xffff;
  }

  function hex(bytes) {
    return Array.from(bytes, b => (b & 0xff).toString(16).padStart(2, "0")).join(" ");
  }

  function u16(bytes, off) {
    return ((bytes[off] & 0xff) << 8) | (bytes[off + 1] & 0xff);
  }

  function s16(bytes, off) {
    const v = u16(bytes, off);
    return v >= 0x8000 ? v - 0x10000 : v;
  }

  function u24(bytes, off) {
    return ((bytes[off] & 0xff) << 16) | ((bytes[off + 1] & 0xff) << 8) | (bytes[off + 2] & 0xff);
  }

  function parseHex(text) {
    const clean = String(text || "")
      .replace(/0x/gi, "")
      .replace(/[^0-9a-f]/gi, "");
    if (!clean || clean.length % 2) return null;
    const out = new Uint8Array(clean.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    return out;
  }

  function ZydtechBLE(handlers) {
    this.kind = "zydtech";
    this.protocol = "zydtech";
    this.onLog = (handlers && handlers.onLog) || function () {};
    this.onDp = (handlers && handlers.onDp) || function () {};
    this.onReady = (handlers && handlers.onReady) || function () {};

    this.device = null;
    this.server = null;
    this.dataWriteChar = null;
    this.dataNotifyChar = null;
    this.cmdWriteChar = null;
    this.cmdNotifyChar = null;

    // Datapoints are the only BLE messages that can change the scooter.
    this.allowWrites = false;

    this.connected = false;
    // Address byte to use when writing. The display reports its own address in
    // every monitor frame (0xAB on AOVO, 0xAF on ePowerFun, 0xAC on this SN_
    // model), so adopt it rather than assuming a vendor.
    this.head = HEAD_MONITOR;
    // Controller parameters (read from the ESC in UF mode; 1..10 for the
    // responses, km/h for the single speed limit).
    this.adv = { accel: null, brake: null, limit: null };
    // Every controller register the display has relayed, keyed by register
    // address. The display often pushes a cached parameter block right after UF
    // mode starts, before the app asks for anything; those values are real and
    // are the only ones some firmware ever delivers.
    this.escRegs = {};
    this._busy = false;
    this._pendingRead = null;
    this._pendingWrite = null;
    this._limitAck = null;
    this._displayEcho = null;
    this._rx = new Uint8Array(0);
    this._rxText = "";
    this._last = new Map();
    this._lastLogAt = 0;
    this._keepTimer = null;
    this._keepBusy = false;
    this._lastTelemetryAt = 0;

    // Last values we know, needed because every control write is a complete
    // 10-byte state frame (the display has no per-field writable register).
    this.state = {
      gear: 1,
      light: false,
      atmosphere: false,
      cruise: false,
      boot: false,
      metric: false,
      lock: false,
      limitCruise: 3,
      limit1: 15,
      limit2: 24,
      limit3: 31,
    };
    // Every control frame repeats the four limit bytes, so we must not send one
    // until the display has told us the scooter's real limits; otherwise a
    // gear/lock toggle would overwrite them with the placeholders above.
    this._limitsKnown = false;

    this._onDataNotify = this._onDataNotify.bind(this);
    this._onCmdNotify = this._onCmdNotify.bind(this);
  }

  ZydtechBLE.SERVICE_UUIDS = [DATA_SERVICE, CMD_SERVICE];
  ZydtechBLE.DATA_SERVICE = DATA_SERVICE;
  ZydtechBLE.DATA_WRITE = DATA_WRITE;
  ZydtechBLE.DATA_NOTIFY = DATA_NOTIFY;
  ZydtechBLE.CMD_SERVICE = CMD_SERVICE;
  ZydtechBLE.CMD_WRITE = CMD_WRITE;
  ZydtechBLE.CMD_NOTIFY = CMD_NOTIFY;
  ZydtechBLE.DT = DT;
  ZydtechBLE.hex = hex;
  ZydtechBLE.crc16 = crc16;

  ZydtechBLE.prototype.log = function (msg) { this.onLog(msg); };

  /* ---- GATT ---- */
  ZydtechBLE.prototype._service = async function (uuid, short) {
    try { return await this.server.getPrimaryService(uuid); }
    catch (_) {}
    try {
      const all = await this.server.getPrimaryServices();
      return all.find(s => String(s.uuid).toLowerCase().includes(short)) || null;
    } catch (_) { return null; }
  };

  ZydtechBLE.prototype.connect = async function (device) {
    this.device = device;
    this.log("connecting to AOVO/Zydtech GATT…");
    this.server = await device.gatt.connect();

    let services = [];
    try { services = await this.server.getPrimaryServices(); } catch (_) {}
    this.log("services seen (" + services.length + "): " +
      (services.map(s => String(s.uuid)).join(", ") || "(none)"));

    const dataSvc = await this._service(DATA_SERVICE, "f1f0");
    if (!dataSvc) throw new Error("AOVO/Zydtech data service F1F0 not found");
    try { this.dataWriteChar = await dataSvc.getCharacteristic(DATA_WRITE); }
    catch (_) { this.dataWriteChar = (await dataSvc.getCharacteristics()).find(c => String(c.uuid).toLowerCase().includes("f1f1")); }
    try { this.dataNotifyChar = await dataSvc.getCharacteristic(DATA_NOTIFY); }
    catch (_) { this.dataNotifyChar = (await dataSvc.getCharacteristics()).find(c => String(c.uuid).toLowerCase().includes("f1f2")); }
    if (!this.dataWriteChar || !this.dataNotifyChar) {
      throw new Error("AOVO/Zydtech F1F1/F1F2 characteristics not found (write=" +
        (this.dataWriteChar ? this.dataWriteChar.uuid : "none") + ", notify=" +
        (this.dataNotifyChar ? this.dataNotifyChar.uuid : "none") + ")");
    }

    this.log("data write=" + this.dataWriteChar.uuid + "  notify=" + this.dataNotifyChar.uuid);
    await this.dataNotifyChar.startNotifications();
    this.dataNotifyChar.addEventListener("characteristicvaluechanged", this._onDataNotify);

    // The AT/command channel is optional. Some displays require an AT+PWD
    // handshake; the AOVO/365Scooter firmware does not, but subscribing lets
    // the Debug console send and observe AT commands without extra plumbing.
    const cmdSvc = await this._service(CMD_SERVICE, "f2f0");
    if (cmdSvc) {
      try { this.cmdWriteChar = await cmdSvc.getCharacteristic(CMD_WRITE); } catch (_) {}
      try { this.cmdNotifyChar = await cmdSvc.getCharacteristic(CMD_NOTIFY); } catch (_) {}
      if (this.cmdNotifyChar) {
        try {
          await this.cmdNotifyChar.startNotifications();
          this.cmdNotifyChar.addEventListener("characteristicvaluechanged", this._onCmdNotify);
          this.log("command notify=" + this.cmdNotifyChar.uuid + "  write=" +
            (this.cmdWriteChar ? this.cmdWriteChar.uuid : "none"));
        } catch (e) {
          this.log("command notify unavailable: " + (e && e.message));
        }
      }
    } else {
      this.log("command service F2F0 not present (not needed for telemetry)");
    }

    // AovoPRO performs the AT+PWD handshake before it starts the monitor
    // stream. The docs call it a placebo, but sending it is harmless and some
    // firmware waits for it, so do it when the AT channel is present.
    if (this.cmdWriteChar) {
      try {
        this.log("→ aovo AT+PWD[123456]");
        await this._write(this.cmdWriteChar,
          new TextEncoder().encode("AT+PWD[123456]"), "AT+PWD");
        await new Promise(resolve => setTimeout(resolve, 150));
      } catch (e) {
        this.log("AT handshake failed (continuing): " + (e && e.message ? e.message : e));
      }
    }

    this.connected = true;
    this.escRegs = {};
    this.log("notifications started; running AovoPRO startup sequence");
    await this._startup();
    this.log("requesting telemetry");
    // A burst is a handful of notifications, not a continuous stream, so ask
    // for a fresh burst a few times per second while connected.
    this._keepTimer = setInterval(() => this._keepAlive(), 250);
    await this.requestStatus();
    this.onReady();
  };

  ZydtechBLE.prototype.disconnect = function () {
    this.connected = false;
    this._busy = false;
    this._keepBusy = false;
    if (this._pendingRead) {
      const pending = this._pendingRead;
      this._pendingRead = null;
      pending.resolve(null);
    }
    if (this._pendingWrite) {
      const pending = this._pendingWrite;
      this._pendingWrite = null;
      pending.resolve(false);
    }
    if (this._limitAck) {
      const ack = this._limitAck;
      this._limitAck = null;
      ack.resolve(false);
    }
    this.escRegs = {};
    if (this._keepTimer) { clearInterval(this._keepTimer); this._keepTimer = null; }
    this._writeChain = Promise.resolve();
    try { this.dataNotifyChar && this.dataNotifyChar.removeEventListener("characteristicvaluechanged", this._onDataNotify); } catch (_) {}
    try { this.cmdNotifyChar && this.cmdNotifyChar.removeEventListener("characteristicvaluechanged", this._onCmdNotify); } catch (_) {}
    try { this.device && this.device.gatt.connected && this.device.gatt.disconnect(); } catch (_) {}
    this.device = null;
    this.server = null;
    this.dataWriteChar = null;
    this.dataNotifyChar = null;
    this.cmdWriteChar = null;
    this.cmdNotifyChar = null;
  };

  /* ---- transport ---- */
  ZydtechBLE.prototype._write = function (char, bytes, label) {
    if (!char) return Promise.reject(new Error((label || "characteristic") + " not available"));
    // Never queue a write against a link that is already gone: a stale keep-alive
    // must not sit in the GATT queue and collide with the next connection.
    if (!this.device || !this.device.gatt || !this.device.gatt.connected) {
      return Promise.reject(new Error("not connected"));
    }
    // Web Bluetooth allows only one GATT operation at a time. Queue writes so
    // a control frame cannot collide with the telemetry keep-alive.
    if (!this._writeChain) this._writeChain = Promise.resolve();
    const run = this._writeChain.then(async () => {
      // AovoPRO writes data with a request/response write (Nordic's writeType
      // 2 = WRITE_TYPE_DEFAULT). Prefer that when the characteristic allows
      // it; some firmware ignores write-without-response on F1F1.
      const canWithResponse = !char.properties || !!char.properties.write;
      if (canWithResponse && char.writeValueWithResponse) {
        await char.writeValueWithResponse(bytes);
      } else if (char.writeValueWithoutResponse) {
        await char.writeValueWithoutResponse(bytes);
      } else {
        await char.writeValue(bytes);
      }
      return true;
    });
    this._writeChain = run.catch(() => {});
    return run.catch(e => {
      this.log((label || "write") + " failed: " + (e && e.message ? e.message : e));
      throw e;
    });
  };

  ZydtechBLE.prototype._writeData = function (bytes) {
    return this._write(this.dataWriteChar, bytes, "data write");
  };

  // The display answers any write on F1F1 with a burst of telemetry/config
  // notifications. 0xAA is the community-documented "send me a burst" probe
  // (ZydDash) and does not change any scooter setting, so it is also used to
  // keep the stream alive when the burst stops.
  ZydtechBLE.prototype.requestStatus = async function () {
    if (this._busy) return; // UF-mode parameter access owns the link
    try { await this._writeData(Uint8Array.of(0xaa)); }
    catch (_) {}
  };

  // AovoPRO's startup sequence (BleCore listener: sendStopTran ×5, then
  // sendKeep ×3, 50 ms apart). The display never starts its monitor stream
  // until it has seen these A5 transport frames; the 0xAA probe alone only
  // works on some ePowerFun firmware.
  const STOP_UF = Uint8Array.of(HEAD_TRAN, 0xff, 0x00, 0x00, 0x00, 0x00, 0x00, END_TRAN);
  const ENTER_UF = Uint8Array.of(HEAD_TRAN, 0x00, 0xff, 0x00, 0x00, 0x00, 0x00, END_TRAN);
  const KEEP = Uint8Array.of(HEAD_TRAN, 0x02, 0xfd, END_TRAN);
  const ESC_ADDR = 0x01;

  ZydtechBLE.prototype._startup = async function () {
    const pause = () => new Promise(resolve => setTimeout(resolve, 50));
    this.log("→ aovo startup: leave UF mode (5× A5 FF 00)");
    for (let i = 0; i < 5; i++) {
      try { await this._writeData(STOP_UF); } catch (_) {}
      await pause();
    }
    this.log("→ aovo startup: keep monitor mode (3× A5 02 FD)");
    for (let i = 0; i < 3; i++) {
      try { await this._writeData(KEEP); } catch (_) {}
      await pause();
    }
  };

  ZydtechBLE.prototype._keepAlive = function () {
    if (!this.connected || this._keepBusy || this._busy) return;
    if (!this.device || !this.device.gatt || !this.device.gatt.connected) {
      // The link is gone but the disconnect event may not have fired yet: stop
      // the heartbeat instead of spamming failed GATT writes.
      if (this._keepTimer) { clearInterval(this._keepTimer); this._keepTimer = null; }
      this.connected = false;
      return;
    }
    if (Date.now() - this._lastTelemetryAt < 400) return;
    this._keepBusy = true;
    // AovoPRO keeps the monitor mode alive with the short A5 heartbeat; mix
    // in the harmless 0xAA telemetry probe so the stream restarts if it stops.
    this._keepCount = (this._keepCount || 0) + 1;
    const frame = (this._keepCount % 8 === 0) ? KEEP : Uint8Array.of(0xaa);
    this._writeData(frame)
      .catch(() => {})
      .finally(() => { this._keepBusy = false; });
  };

  ZydtechBLE.prototype._onDataNotify = function (event) {
    const v = event.target.value;
    const bytes = new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
    // While the display is in UF mode the motor controller answers directly;
    // log its raw notifications so a missing/misparsed reply is diagnosable.
    if (this._busy) this.log("← aovo raw (UF): " + hex(bytes));
    this._append(bytes);
    this._parseRx();
  };

  ZydtechBLE.prototype._onCmdNotify = function (event) {
    const v = event.target.value;
    const bytes = new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
    try {
      this._rxText += new TextDecoder().decode(bytes);
      let i;
      while ((i = this._rxText.indexOf("\n")) >= 0) {
        const line = this._rxText.slice(0, i).trim();
        this._rxText = this._rxText.slice(i + 1);
        if (line) this.log("← aovo cmd: " + line);
      }
      if (this._rxText.length > 4096) this._rxText = this._rxText.slice(-1024);
    } catch (_) {}
    this.log("← aovo cmd raw: " + hex(bytes));
  };

  ZydtechBLE.prototype._append = function (bytes) {
    const next = new Uint8Array(this._rx.length + bytes.length);
    next.set(this._rx, 0);
    next.set(bytes, this._rx.length);
    this._rx = next;
  };

  ZydtechBLE.prototype._parseRx = function () {
    let off = 0;
    const buf = this._rx;
    while (off < buf.length) {
      const head = buf[off];

      // Replies from the ESC in UF mode. Both shapes repeat the first register
      // address after the function code (this display is not plain MODBUS):
      //   01 03 <startHi> <startLo> <byteCount> <data…> <crcLo> <crcHi>
      //   01 17 <startHi> <startLo> <byteCount> <data…> <crcLo> <crcHi>
      if (head === HEAD_ESC && buf.length - off >= 7) {
        const fn = buf[off + 1];
        if (fn === 0x03 || fn === 0x17) {
          const count = buf[off + 4];
          const total = 7 + count;
          if (count >= 2 && (count & 1) === 0 && total <= 64) {
            if (buf.length - off < total) break;
            const frame = buf.slice(off, off + total);
            const want = (frame[total - 2] & 0xff) | ((frame[total - 1] & 0xff) << 8);
            const got = crc16(frame.subarray(0, total - 2));
            if (got === want) {
              const start = (frame[2] << 8) | frame[3];
              const regs = [];
              for (let i = 0; i < count; i += 2) regs.push(u16(frame, 5 + i));
              this.log("← aovo esc " + hex(frame));
              this._absorbEscRegs(start, regs);
              const pending = fn === 0x03 ? this._pendingRead : this._pendingWrite;
              if (pending && pending.addr === start) {
                if (fn === 0x03) this._pendingRead = null; else this._pendingWrite = null;
                pending.resolve(fn === 0x03 ? regs : true);
              }
              off += total;
              continue;
            }
            this.log("aovo esc reply CRC mismatch: " + hex(frame) + " (crc " + got.toString(16) + " vs " + want.toString(16) + ")");
          }
        }
      }

      // The display's own command echo is 5A FA <fn> 01 <value> A5 AF. It has
      // no CRC and is not a transport frame, but its trailing A5 AF must not be
      // read as a transport frame or as a 0xAF monitor header: doing that used
      // to leave the parser stuck on the trailing A5 forever, after which no
      // telemetry, gear or limit report was ever parsed again.
      if (head === 0x5a) {
        if (buf.length - off < 2) break;
        if (buf[off + 1] === 0xfa) {
          let end = -1;
          const lim = Math.min(buf.length, off + 16);
          for (let i = off + 2; i + 1 < lim; i++) {
            if (buf[i] === HEAD_TRAN && buf[i + 1] === HEAD_EPF) { end = i + 1; break; }
          }
          if (end < 0) {
            // Wait for the rest of the frame, but never stall forever on a
            // stray 0x5A byte that is not really the start of one.
            if (buf.length - off < 16) break;
            off++;
            continue;
          }
          // The display answers a command with a status frame:
          //   5A FA FF <fn> .. <value> A5 AF
          // (an earlier 3-byte field may sit between <fn> and <value>). It is
          // proof that the display took the command, so remember the last one.
          const frame = buf.slice(off, end + 1);
          if (frame.length >= 6 && frame[2] === 0xff) {
            this._displayEcho = {
              fn: frame[3] & 0xff,
              value: frame[frame.length - 3] & 0xff,
              at: Date.now(),
            };
          }
          off = end + 1;
          continue;
        }
        off++;
        continue;
      }

      // 0xA5 transport/UF frames end in 0x5A and have no CRC. Only the command
      // shapes we know are treated as frames; any other 0xA5 (for example the
      // A5 of a display echo, or a CRC byte) is skipped instead of swallowing
      // everything up to the next random 0x5A.
      if (head === HEAD_TRAN) {
        const b1 = buf[off + 1];
        const known = b1 === 0x00 || b1 === 0xff || b1 === 0x02 || b1 === 0xfd;
        if (!known) { off++; continue; }
        let end = -1;
        const lim = Math.min(buf.length, off + 16);
        for (let i = off + 2; i < lim; i++) {
          if (buf[i] === END_TRAN) { end = i; break; }
        }
        if (end < 0) {
          if (buf.length - off < 16) break; // wait for the rest of the frame
          off++; // stray 0xA5: resynchronise instead of stalling
          continue;
        }
        off = end + 1;
        continue;
      }

      // 0x01 controller/ESC frames have a different layout. Skip the head and
      // resynchronise; the display's monitor frames are what this app needs.
      if (head === HEAD_ESC) { off++; continue; }

      if (!MONITOR_HEADERS.has(head)) { off++; continue; }

      // Telemetry and config frames are always 25 bytes. Vendor firmware
      // differs in byte 2: AB/AF put the length (0x19) there, while this AC
      // firmware puts 0x00. Trust the CRC, not that byte.
      const len = 25;
      if (buf.length - off < len) break;

      const frame = buf.slice(off, off + len);
      const want = (frame[len - 2] & 0xff) | ((frame[len - 1] & 0xff) << 8);
      const got = crc16(frame.subarray(0, len - 2));
      if (want !== got) {
        // Not a real monitor frame: this byte was a 0xAB/0xAC/0xAF inside some
        // other frame. Advance one byte so the stream can resynchronise rather
        // than throwing away 25 bytes of good data.
        off++;
        continue;
      }
      off += len;
      this._parseFrame(frame);
    }
    this._rx = buf.slice(off);
  };

  ZydtechBLE.prototype._parseFrame = function (frame) {
    if (frame.length < 5) return;
    if (MONITOR_HEADERS.has(frame[0])) this.head = frame[0];

    // The display streams two alternating frames ~10x/second; log at most one
    // per second so the diagnostics stay readable.
    const now = Date.now();
    if (now - this._lastLogAt > 1000) {
      this._lastLogAt = now;
      this.log("← aovo " + hex(frame));
    }

    const want = (frame[frame.length - 2] & 0xff) | ((frame[frame.length - 1] & 0xff) << 8);
    const got = crc16(frame.subarray(0, frame.length - 2));
    if (want !== got) {
      this.log("aovo CRC mismatch: got " + got.toString(16) + " expected " + want.toString(16));
      return; // do not trust a frame with a bad checksum
    }

    const type = frame[1];
    if (type === 0) this._parseTelemetry(frame);
    else if (type === 1) this._parseConfig(frame);
    // Other types are controller responses / echoes; ignore.
  };

  ZydtechBLE.prototype._parseTelemetry = function (b) {
    if (b.length < 25) return;
    this._lastTelemetryAt = Date.now();

    // Byte 4 is the selected gear (0 = Eco, 1 = D, 2 = S). The lock flag is
    // status bit 11 and is inverted (1 = unlocked). Both are the same fields
    // the vendor app and the open-source AovoControl app decode. Syncing them
    // here matters because every control frame (gear, light, or a limit write)
    // repeats the whole state: without this, a write could carry a stale gear
    // or lock value and unexpectedly change it.
    const gear = Math.min(3, Math.max(1, (b[4] & 0xff) + 1));
    const battery = b[5] & 0xff;
    const speed = Math.max(u16(b, 6), u16(b, 8)) / 1000; // km/h
    const voltage = u16(b, 10) / 10;                     // V
    const current = s16(b, 12) / 100;                    // A (ZydDash: 0.01 A)
    const escTemp = (b[14] << 24) >> 24;                 // °C, signed
    const tripTenths = u16(b, 16);                       // 0.1 km
    const totalTenths = u24(b, 18);                      // 0.1 km
    const reg = u16(b, 21);                              // status flags

    this.state.light = !!(reg & (1 << 2));
    this.state.atmosphere = !!(reg & (1 << 15));
    this.state.cruise = !!(reg & (1 << 9));
    this.state.boot = !!(reg & (1 << 5));
    this.state.metric = !!(reg & (1 << 6));
    this.state.gear = gear;
    this.state.lock = !(reg & (1 << 11));

    this._emit(15, DT.ENUM, gear);
    this._emit(1, DT.BOOL, this.state.lock ? 1 : 0);
    this._emit(3, DT.VALUE, battery);
    this._emit(2, DT.VALUE, Math.round(speed));       // km/h, UI dp 2 scale
    this._emit(20, DT.VALUE, Math.round(voltage * 100)); // V * 100, UI dp 20 scale
    this._emit(18, DT.VALUE, escTemp * 10);           // °C * 10, UI dp 18 scale
    this._emit(12, DT.VALUE, totalTenths);            // 0.1 km, UI dp 12 scale
    this._emit(5, DT.VALUE, tripTenths);              // 0.1 km, UI dp 5 scale
    this._emit(8, DT.BOOL, this.state.light ? 1 : 0);
    this._emit(11, DT.BOOL, this.state.metric ? 1 : 0);
    this._emit(13, DT.BOOL, this.state.cruise ? 1 : 0);
    this._emit(16, DT.ENUM, this.state.boot ? 1 : 0);

    this._telemetry = { gear: this.state.gear, battery, speed, voltage, current, escTemp, tripTenths, totalTenths, reg };
  };

  ZydtechBLE.prototype._parseConfig = function (b) {
    if (b.length < 7) return;
    // Packet type 1: byte 3 is the cruise control value; bytes 4-6 are the
    // per-gear speed limits in km/h.
    const prev = [this.state.limitCruise, this.state.limit1, this.state.limit2, this.state.limit3].join("/");
    this.state.limitCruise = b[3] & 0xff;
    this.state.limit1 = b[4] & 0xff;
    this.state.limit2 = b[5] & 0xff;
    this.state.limit3 = b[6] & 0xff;
    this._limitsKnown = true;
    // A pending S-limit write is only successful when the display reports the
    // new value back; the display accepting the frame proves nothing.
    if (this._limitAck && this.state.limit3 === this._limitAck.want) {
      const ack = this._limitAck;
      this._limitAck = null;
      ack.resolve(true);
    }
    const now = [this.state.limitCruise, this.state.limit1, this.state.limit2, this.state.limit3].join("/");
    if (now !== prev) this.log("aovo limits (cruise/eco/d/s): " + now);
    this._emit(101, DT.VALUE, this.state.limit1);
    this._emit(102, DT.VALUE, this.state.limit2);
    this._emit(103, DT.VALUE, this.state.limit3);
  };

  // The official app mirrors controller settings onto the display with a short,
  // non-CRC command: 5A FA <function> 01 <value> A5 AF (function 1 = throttle,
  // 2 = brake, 3 = speed limit). Without it the controller may take a value
  // while the display keeps showing and enforcing its old one.
  ZydtechBLE.prototype._sendDisplayFrame = function (fn, value) {
    const p = Uint8Array.of(0x5a, 0xfa, fn & 0xff, 0x01, value & 0xff, 0xa5, 0xaf);
    this.log("→ aovo display fn " + (fn & 0xff) + " = " + (value & 0xff));
    return this._writeData(p);
  };

  // Wait for the display to echo a just-sent command. The echo is the display's
  // acknowledgement that it took the command (and therefore applies the value);
  // it is separate from the controller's own 0x17 reply, which this firmware
  // never relays.
  ZydtechBLE.prototype._waitDisplayEcho = function (fn, value, timeoutMs) {
    const started = Date.now();
    return new Promise(resolve => {
      const tick = () => {
        const e = this._displayEcho;
        if (e && e.at >= started && e.fn === (fn & 0xff) && e.value === (value & 0xff)) {
          return resolve(e);
        }
        if (Date.now() - started >= timeoutMs) return resolve(null);
        setTimeout(tick, 40);
      };
      tick();
    });
  };

  // Change the scooter's speed limit the way the official 365Scooter/AOVO app
  // does:
  //   1. enter transparent mode (A5 00 FF),
  //   2. write controller register 0x20 (km/h x 10),
  //   3. mirror the value to the display with display command 3,
  //   4. return the display to monitor mode.
  // This display does not relay the motor controller's reply, so the display's
  // own type-1 report is the only proof that the new limit stuck.
  ZydtechBLE.prototype.setSpeedLimit = async function (kmh) {
    const v = Math.round(Number(kmh));
    if (!Number.isFinite(v) || v < 2 || v > 80) throw new Error("the speed limit must be 2..80 km/h");
    if (!this.allowWrites) throw new Error("sending is disabled (arm-switch is off)");
    if (this._busy) throw new Error("a parameter operation is in progress; try again in a moment");
    if (this._limitAck) throw new Error("a limit write is already in progress; try again in a moment");
    if (!this._limitsKnown) throw new Error("waiting for the scooter's settings; try again in a moment");
    if (this._telemetry && this._telemetry.speed > 1) throw new Error("stop the scooter before changing the speed limit");
    const prev = this.state.limit3;
    if (v === prev) {
      this.log("aovo speed limit already " + v + " km/h");
      return true;
    }
    this.state.limit3 = v;

    let timer = null;
    const ack = new Promise(resolve => {
      this._limitAck = { want: v, resolve };
      timer = setTimeout(() => {
        if (this._limitAck && this._limitAck.want === v) this._limitAck = null;
        resolve(false);
      }, 3000);
    });

    this._busy = true;
    try {
      this.log("→ aovo transparent mode on (speed limit)");
      await this._writeData(ENTER_UF);
      await pause(120);
      // Best effort: the controller never answers on this display, so the
      // write result is not used to decide success.
      await this._modbusWriteRegisters(ADV_LIMIT_REG, [v * ADV_LIMIT_SCALE], 450).catch(() => false);
      await pause(80);
      // The display stores the limit in km/h and converts it for whatever unit
      // it shows, so send the protocol value (the type-1 report is also km/h).
      await this._sendDisplayFrame(3, v);
    } catch (e) {
      clearTimeout(timer);
      this._limitAck = null;
      this.state.limit3 = prev;
      throw e;
    } finally {
      // Leave transparent mode and restart the monitor stream, exactly like
      // AovoControl's stopPolling(); otherwise no type-1 report arrives.
      try {
        for (let i = 0; i < 5; i++) { await this._writeData(STOP_UF); await pause(50); }
        for (let i = 0; i < 3; i++) { await this._writeData(KEEP); await pause(50); }
      } catch (_) {}
      this._busy = false;
      this._lastTelemetryAt = Date.now();
      this.requestStatus();
    }

    const ok = await ack;
    clearTimeout(timer);
    this._limitAck = null;
    if (ok) {
      this.log("aovo speed limit set: " + v + " km/h");
      this._emit(103, DT.VALUE, v);
      return true;
    }
    this.state.limit3 = prev;
    this.log("aovo speed limit: the display did not report the new value");
    return false;
  };

  ZydtechBLE.prototype._emit = function (id, type, value) {
    const prev = this._last.get(id);
    if (prev !== undefined && Object.is(prev, value)) return;
    this._last.set(id, value);
    this.onDp({ id, type, value });
  };

  /* ---- app-facing control surface ---- */
  ZydtechBLE.prototype.sendDp = function (id, type, value, opts) {
    // The Debug/manual sender passes { raw: true }: it must send exactly the
    // value the user typed, without range checks or clamping, so a value can be
    // tested for acceptance on the real scooter. Normal UI controls never set
    // this, so they stay constrained to each mode's documented range.
    const raw = !!(opts && opts.raw);
    if (!this.allowWrites) throw new Error("sending is disabled (arm-switch is off)");
    if (this._busy) throw new Error("a response read/write is in progress; try again in a moment");
    if (!raw && !this._limitsKnown) throw new Error("waiting for the scooter's settings; try again in a moment");
    const n = Number(value);
    switch (Number(id)) {
      case 1: this.state.lock = !!(value === true || n); break;
      case 8: this.state.light = !!(value === true || n); break;
      case 13: this.state.cruise = !!(value === true || n); break;
      case 15:
        if (!Number.isFinite(n)) throw new Error("gear must be a number");
        if (!raw && (n < 1 || n > 3)) {
          throw new Error("this scooter has three gears (Eco/D/S); Walk is not supported");
        }
        // AovoPRO stores the gear as a 0-based UI index but writes it as
        // nowGear + 1, so the control frame carries 1/2/3. Keep the same
        // 1-based convention as the telemetry mapping above.
        this.state.gear = Math.round(n);
        break;
      case 16: this.state.boot = !!n; break;
      case 11: this.state.metric = !!n; break;
      case 101: this.state.limit1 = raw ? (Math.trunc(n) & 0xff) : Math.max(0, Math.min(255, n)); break;
      case 102: this.state.limit2 = raw ? (Math.trunc(n) & 0xff) : Math.max(0, Math.min(255, n)); break;
      case 103: this.state.limit3 = raw ? (Math.trunc(n) & 0xff) : Math.max(0, Math.min(255, n)); break;
      default:
        throw new Error("datapoint " + id + " is not supported by the AOVO/Zydtech protocol");
    }
    this._sendMonitor().catch(() => {});
    // Lock and gear are reported by the telemetry frame (status bit 11 and
    // byte 4); do not echo the commanded value here, or the UI would report its
    // own write as if the scooter had confirmed it.
    return true;
  };

  ZydtechBLE.prototype._sendMonitor = function () {
    const s = this.state;
    const p = new Uint8Array(10);
    p[0] = this.head;
    p[1] = 0x00;
    p[2] = 0x0a;
    // Control frames carry a 0-based gear (0=Eco, 1=D, 2=S); the PWA's dp 15
    // uses 1-based values.
    // Bit 7 is the lock state, and it is INVERTED: 0 = locked, 1 = unlocked
    // (ZydDash's display protocol notes). Sending 0 also clears the bit.
    p[3] = (((s.gear | 0) - 1) & 0x03) |
      (s.light ? 0x04 : 0) |
      (s.atmosphere ? 0x08 : 0) |
      (s.cruise ? 0x10 : 0) |
      (s.boot ? 0x20 : 0) |
      (s.metric ? 0x40 : 0) |
      (s.lock ? 0x00 : 0x80);
    p[4] = s.limitCruise & 0xff;
    p[5] = s.limit1 & 0xff;
    p[6] = s.limit2 & 0xff;
    p[7] = s.limit3 & 0xff;
    const crc = crc16(p.subarray(0, 8));
    p[8] = crc & 0xff;
    p[9] = (crc >> 8) & 0xff;
    this.log("→ aovo " + hex(p));
    return this._writeData(p);
  };

  /* ---- advanced parameters (controller registers, UF mode) ---- */
  // AovoPRO's advanced settings are controller parameters, not display
  // settings: acceleration response (register 0x09), brake response (0x0A) and
  // a single maximum speed limit (0x20, km/h × 10, 10..60). The display's own
  // per-gear limit bytes are not applied by this firmware, and AovoPRO does not
  // expose per-gear limits at all.
  const ADV_ACCEL_REG = 0x09;
  const ADV_BRAKE_REG = 0x0a;
  const ADV_LIMIT_REG = 0x20;
  const ADV_SCALE = 3000;
  const ADV_LIMIT_SCALE = 10;
  // AovoControl mirrors the response registers to the display with
  // displayFrame(1, throttle) / displayFrame(2, brake) right after the
  // controller write; without that the scooter can keep the old response.
  const ADV_DISPLAY_FN = { accel: 1, brake: 2, limit: 3 };
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

  // AovoControl's Decoder uses round(raw / 3000), not truncation. The stored
  // value is close to, but not always an exact multiple of, the 1..10 step, so
  // truncating made our slider show one level lower than the official app.
  function responseFromRaw(raw) {
    const v = Number(raw);
    if (!Number.isFinite(v) || v <= 0) return 1;
    if (v > 10) return Math.max(1, Math.min(10, Math.round(v / ADV_SCALE)));
    return Math.max(1, Math.min(10, Math.round(v)));
  }

  ZydtechBLE.prototype._absorbEscRegs = function (start, regs) {
    for (let i = 0; i < regs.length; i++) {
      const addr = start + i;
      if (addr >= 0 && addr < 0x100) this.escRegs[addr] = regs[i];
    }
  };

  ZydtechBLE.prototype._modbusWriteRegisters = async function (addr, values, timeoutMs) {
    const n = values.length;
    const p = new Uint8Array(13 + n * 2);
    p[0] = ESC_ADDR;
    p[1] = 0x17; // combined read + write
    p[2] = (addr >> 8) & 0xff;
    p[3] = addr & 0xff;
    p[4] = (n >> 8) & 0xff;
    p[5] = n & 0xff;
    p[6] = (addr >> 8) & 0xff;
    p[7] = addr & 0xff;
    p[8] = (n >> 8) & 0xff;
    p[9] = n & 0xff;
    p[10] = (n * 2) & 0xff;
    for (let i = 0; i < n; i++) {
      p[11 + i * 2] = (values[i] >> 8) & 0xff;
      p[12 + i * 2] = values[i] & 0xff;
    }
    const crc = crc16(p.subarray(0, 11 + n * 2));
    p[11 + n * 2] = crc & 0xff;
    p[12 + n * 2] = (crc >> 8) & 0xff;
    // The controller answers a 0x17 write with 01 17 <addr> <byteCount> …
    // Waiting for that answer is the only way to know the write was applied:
    // the display happily accepts the frame and forwards nothing on some
    // firmware, so a successful GATT write means nothing by itself.
    return new Promise((resolve, reject) => {
      const finish = ok => {
        clearTimeout(timer);
        if (this._pendingWrite === pending) this._pendingWrite = null;
        resolve(ok);
      };
      const timer = setTimeout(() => finish(false), timeoutMs || 700);
      const pending = { addr, resolve: () => finish(true) };
      this._pendingWrite = pending;
      this.log("→ aovo esc " + hex(p));
      this._writeData(p).catch(err => {
        clearTimeout(timer);
        if (this._pendingWrite === pending) this._pendingWrite = null;
        reject(err);
      });
    });
  };

  ZydtechBLE.prototype._modbusReadRegisters = function (addr, count, timeoutMs) {
    return new Promise((resolve, reject) => {
      const p = new Uint8Array(8);
      p[0] = ESC_ADDR;
      p[1] = 0x03; // read holding registers
      p[2] = (addr >> 8) & 0xff;
      p[3] = addr & 0xff;
      p[4] = (count >> 8) & 0xff;
      p[5] = count & 0xff;
      const crc = crc16(p.subarray(0, 6));
      p[6] = crc & 0xff;
      p[7] = (crc >> 8) & 0xff;
      const finish = regs => {
        clearTimeout(timer);
        if (this._pendingRead === pending) this._pendingRead = null;
        resolve(regs);
      };
      const timer = setTimeout(() => finish(null), timeoutMs || 800);
      const pending = { addr, resolve: finish };
      this._pendingRead = pending;
      this.log("→ aovo esc " + hex(p));
      this._writeData(p).catch(err => {
        clearTimeout(timer);
        if (this._pendingRead === pending) this._pendingRead = null;
        reject(err);
      });
    });
  };

  // Run fn() while the display is in UF mode (direct ESC access), then always
  // return to monitor mode and restart the telemetry stream.
  ZydtechBLE.prototype._withUF = async function (fn) {
    if (this._busy) throw new Error("another scooter parameter operation is in progress");
    if (this._telemetry && this._telemetry.speed > 1) {
      throw new Error("stop the scooter before changing response settings");
    }
    this._busy = true;
    try {
      this.log("→ aovo UF mode on");
      await this._writeData(ENTER_UF);
      await pause(120);
      const result = await fn();
      await pause(120);
      return result;
    } finally {
      try {
        for (let i = 0; i < 5; i++) { await this._writeData(STOP_UF); await pause(50); }
        for (let i = 0; i < 3; i++) { await this._writeData(KEEP); await pause(50); }
        this.log("→ aovo UF mode off; monitor mode restored");
      } catch (e) {
        this.log("UF mode exit failed: " + (e && e.message ? e.message : e));
      }
      this._lastTelemetryAt = Date.now();
      this._busy = false;
      this.requestStatus();
    }
  };

  ZydtechBLE.prototype.readAdvParams = async function () {
    return this._withUF(async () => {
      // AovoPRO reads the parameter block from register 0 in a single 16-register
      // chunk (BleCore.startIdle -> sendCommand(3, 0, 16)) and then indexes the
      // block: acceleration response is register 9 (byte 18), brake response is
      // register 10 (byte 20). Reading only registers 9..10 is ignored by some
      // firmware, so mirror the vendor's chunk. Retry once: the first request
      // after entering UF mode is sometimes dropped while the display settles.
      // The display usually pushes its cached parameter block by itself as soon
      // as UF mode starts (it is answering its own cached queries), which is
      // faster and more reliable than waiting for our own reads to be relayed.
      const known = k => Number.isFinite(this.escRegs[k]);
      if (!(known(ADV_ACCEL_REG) && known(ADV_BRAKE_REG) && known(ADV_LIMIT_REG))) {
        let regs = await this._modbusReadRegisters(0, 16, 700);
        if (!regs || regs.length < 11) {
          this.log("aovo response read: no reply, retrying");
          await pause(200);
          regs = await this._modbusReadRegisters(0, 16, 900);
        }
        // The speed limit lives in the controller's register 0x20, outside the
        // first 16-register block; AovoPRO indexes it from its whole parameter
        // map. Read it directly, as the ZydDash tool does.
        let limitRegs = await this._modbusReadRegisters(ADV_LIMIT_REG, 1, 500);
        if (!limitRegs || !limitRegs.length) {
          await pause(150);
          limitRegs = await this._modbusReadRegisters(ADV_LIMIT_REG, 1, 700);
        }
      }
      // Whatever the display relayed — including the cached block it pushes by
      // itself when UF mode starts — is real controller data, so prefer the
      // per-register cache over the (often ignored) reply to our own request.
      const raw = k => this.escRegs[k];
      const out = {};
      const accelRaw = raw(ADV_ACCEL_REG);
      const brakeRaw = raw(ADV_BRAKE_REG);
      // 0 means "the display echoed a register it does not have", not a real
      // response setting (the controller stores 3000..30000).
      if (accelRaw > 0 && brakeRaw > 0) {
        // AovoControl decodes these with round(raw / 3000). Truncating showed
        // one level lower than the official app on the same controller value.
        this.adv.accel = responseFromRaw(accelRaw);
        this.adv.brake = responseFromRaw(brakeRaw);
        out.accel = this.adv.accel;
        out.brake = this.adv.brake;
      }
      const limitRaw = raw(ADV_LIMIT_REG);
      if (Number.isFinite(limitRaw) && limitRaw > 0) {
        const kmh = Math.round(limitRaw / ADV_LIMIT_SCALE);
        if (Number.isFinite(kmh) && kmh > 0) {
          this.adv.limit = kmh;
          out.limit = kmh;
        }
      }
      if (out.accel === undefined && out.limit === undefined) {
        this.log("could not read the controller settings");
        return null;
      }
      this.log("aovo controller: accel " + (out.accel === undefined ? "?" : out.accel + "/10") +
        ", brake " + (out.brake === undefined ? "?" : out.brake + "/10") +
        ", speed limit " + (out.limit === undefined ? "?" : out.limit + " km/h"));
      return out;
    });
  };

  ZydtechBLE.prototype.setAdvParams = async function (values) {
    const clamp = v => Math.max(1, Math.min(10, Math.round(Number(v))));
    const accel = clamp(values && values.accel);
    const brake = clamp(values && values.brake);
    const nLimit = Number(values && values.limit);
    const hasLimit = Number.isFinite(nLimit);
    const limit = hasLimit ? Math.max(10, Math.min(60, Math.round(nLimit))) : null;
    // Only write values that differ from what the controller last reported.
    // This display never relays the controller's 0x17 write reply, so rewriting
    // an unchanged register cannot be acknowledged and used to make a plain
    // "save the S limit" press look like a controller failure.
    const todo = [];
    if (this.adv.accel !== accel) {
      todo.push({ key: "accel", reg: ADV_ACCEL_REG, value: accel, raw: accel * ADV_SCALE });
    }
    if (this.adv.brake !== brake) {
      todo.push({ key: "brake", reg: ADV_BRAKE_REG, value: brake, raw: brake * ADV_SCALE });
    }
    if (hasLimit && this.adv.limit !== limit) {
      todo.push({ key: "limit", reg: ADV_LIMIT_REG, value: limit, raw: limit * ADV_LIMIT_SCALE });
    }
    if (!todo.length) {
      this.log("aovo controller: response settings unchanged (accel " + accel +
        "/10, brake " + brake + "/10)");
      return { unchanged: true };
    }
    return this._withUF(async () => {
      // AovoControl writes each parameter in its own 0x17 frame (one register
      // per frame), then mirrors it to the display with a display command. The
      // speed limit is register 0x20, scaled by 10 (km/h * 10, UI range 10..60).
      const confirmed = new Set();
      for (const item of todo) {
        if (await this._modbusWriteRegisters(item.reg, [item.raw])) confirmed.add(item.key);
        await pause(150);
        const fn = ADV_DISPLAY_FN[item.key];
        await this._sendDisplayFrame(fn, item.value);
        // The display answers with 5A FA FF <fn> .. <value> A5 AF once it has
        // taken the command. That is the same acknowledgement the S limit relies
        // on, and on this firmware it is the only response the response
        // registers get (the controller's 0x17 reply is never relayed).
        const echo = await this._waitDisplayEcho(fn, item.value, 500);
        if (echo) {
          confirmed.add(item.key);
          this.log("aovo display acknowledged fn " + fn + " = " + item.value);
        } else {
          this.log("aovo display: no echo for fn " + fn + " = " + item.value);
        }
        await pause(80);
      }
      // This display usually does not relay the 0x17 write reply. Try one fresh
      // read of registers 9..12 as a second check, in case the display answers
      // it with the new values.
      try {
        const regs = await this._modbusReadRegisters(ADV_ACCEL_REG, 4, 700);
        if (regs && regs.length >= 2) {
          const now = { accel: responseFromRaw(regs[0]), brake: responseFromRaw(regs[1]) };
          for (const item of todo) {
            if (item.key !== "limit" && now[item.key] === item.value) confirmed.add(item.key);
          }
        }
      } catch (_) {}
      const out = {};
      const unconfirmed = [];
      for (const item of todo) {
        out[item.key] = item.value; // the value that was sent
        if (confirmed.has(item.key)) this.adv[item.key] = item.value;
        else unconfirmed.push(item.key);
      }
      this.log("→ aovo controller sent: " + todo.map(i =>
        i.key + " " + (i.key === "limit" ? i.value + " km/h" : i.value + "/10")).join(", "));
      if (unconfirmed.length) {
        this.log("aovo controller: sent but not confirmed (" + unconfirmed.join(", ") + ")");
        out.unconfirmed = unconfirmed;
      }
      return out;
    });
  };

  // Debug raw console: hex bytes to the data channel, or a literal AT command
  // to the F2F1 command channel.
  ZydtechBLE.prototype.sendRaw = async function (text, target) {
    if (!this.allowWrites) throw new Error("sending is disabled (arm-switch is off)");
    if (target === "cmd") {
      if (!this.cmdWriteChar) throw new Error("F2F1 command characteristic not available");
      const bytes = typeof text === "string" && /^AT/i.test(text)
        ? new TextEncoder().encode(text)
        : parseHex(text);
      if (!bytes || !bytes.length) throw new Error("enter hex bytes or an AT command");
      this.log("→ aovo cmd " + (typeof text === "string" && /^AT/i.test(text) ? text : hex(bytes)));
      await this._write(this.cmdWriteChar, bytes, "command write");
      return;
    }
    const bytes = parseHex(text);
    if (!bytes || !bytes.length) throw new Error("enter hex bytes");
    this.log("→ aovo raw " + hex(bytes));
    await this._writeData(bytes);
  };

  ZydtechBLE.parseHex = parseHex;
  global.ZydtechBLE = ZydtechBLE;
})(window);

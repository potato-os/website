// Compiles a dart2wasm-generated main module from `source` which can then
// be instantiated via the `instantiate` method.
//
// `source` needs to be a `Response` object (or promise thereof) e.g. created
// via the `fetch()` JS API.
export async function compileStreaming(source) {
  const builtins = {builtins: ['js-string'], importedStringConstants: ''};
  return new CompiledApp(
      await _compileStreaming(source, builtins), builtins);
}

// Compiles a dart2wasm-generated wasm module from `bytes` which is then
// instantiable via the `instantiate` method.
export async function compile(bytes) {
  const builtins = {builtins: ['js-string'], importedStringConstants: ''};
  return new CompiledApp(await WebAssembly.compile(bytes, builtins), builtins);
}

let _isCompileStreamingSupported;
async function _compileStreaming(source, builtins) {
  _isCompileStreamingSupported ??= WebAssembly.compileStreaming(
    new Response(
      new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,2,23,1,14,119,97,115,109,58,106,115,45,115,116,114,105,110,103,4,99,97,115,116,0,0]),
      {headers: {'Content-Type': 'application/wasm'}},
    ),
    builtins,
  ).then(() => false, (e) => e instanceof WebAssembly.CompileError);
  if (await _isCompileStreamingSupported) {
    return WebAssembly.compileStreaming(source, builtins);
  }
  return WebAssembly.compile(await (await source).arrayBuffer(), builtins);
}

class CompiledApp {
  constructor(module, builtins) {
    this.module = module;
    this.builtins = builtins;
  }

  // The second argument is an options object containing:
  // `loadDeferredModules` is a JS function that takes an array of module names
  //   matching wasm files produced by the dart2wasm compiler. It also takes a
  //   callback that should be invoked for each loaded module with 2 arguments:
  //   (1) the module name, (2) the loaded module in a format supported by
  //   `WebAssembly.compile` or `WebAssembly.compileStreaming`. The callback
  //   returns a Promise that resolves when the module is instantiated.
  //   loadDeferredModules should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  // `loadDeferredId` is a JS function that takes load ID produced by the
  //   compiler when the `use-load-ids` option is passed. Each load ID maps to
  //   one or more wasm files as specified in the emitted JSON file. It also
  //   takes a callback that should be invoked for each loaded module with 2
  //   arguments: (1) the module name, (2) the loaded module in a format
  //   supported by `WebAssembly.compile` or `WebAssembly.compileStreaming`.
  //   The callback returns a Promise that resolves when the module is
  //   instantiated.
  //   loadDeferredId should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  async instantiate(additionalImports, {loadDeferredModules, loadDeferredId} = {}) {
    let dartInstance;

    // Prints to the console
    function printToConsole(value) {
      if (typeof dartPrint == "function") {
        dartPrint(value);
        return;
      }
      if (typeof console == "object" && typeof console.log != "undefined") {
        console.log(value);
        return;
      }
      if (typeof print == "function") {
        print(value);
        return;
      }

      throw "Unable to print message: " + value;
    }

    // A special symbol attached to functions that wrap Dart functions.
    const jsWrappedDartFunctionSymbol = Symbol("JSWrappedDartFunction");

    function finalizeWrapper(dartFunction, wrapped) {
      wrapped.dartFunction = dartFunction;
      wrapped[jsWrappedDartFunctionSymbol] = true;
      return wrapped;
    }

    // Imports
    const dart2wasm = {
            AB: () => globalThis.Math,
      AC: Function.prototype.call.bind(DataView.prototype.setUint32),
      AD: x0 => x0.devicePixelRatio,
      AE: x0 => x0.computedStyleMap(),
      AF: x0 => x0.clientX,
      AG: x0 => x0.value,
      AH: x0 => x0.selectionStart,
      AI: (a, i) => a.splice(i, 1)[0],
      AJ: (x0,x1) => x0.sqlite3_changes(x1),
      AK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      AL: (x0,x1) => x0.postMessage(x1),
      AM: x0 => x0.value,
      AN: (x0,x1) => x0.openFiles(x1),
      AO: (x0,x1) => x0.createImageBitmap(x1),
      AP: x0 => x0.createRange(),
      AQ: x0 => x0.children,
      AR: (x0,x1,x2) => x0.exportKey(x1,x2),
      AS: x0 => x0.platform,
      B: s => printToConsole(s),
      BB: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      BC: Function.prototype.call.bind(DataView.prototype.setInt16),
      BD: x0 => x0.height,
      BE: (x0,x1) => x0.get(x1),
      BF: x0 => x0.changedTouches,
      BG: x0 => x0.done,
      BH: x0 => x0.selectionEnd,
      BI: (x0,x1,x2) => x0.transaction(x1,x2),
      BJ: (x0,x1,x2,x3,x4,x5,x6) => x0.dart_sqlite3_create_function_v2(x1,x2,x3,x4,x5,x6),
      BK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      BL: x0 => x0.close(),
      BM: x0 => x0.key,
      BN: (x0,x1) => x0.send(x1),
      BO: x0 => new Blob(x0),
      BP: (x0,x1) => x0.selectNode(x1),
      BQ: x0 => x0.body,
      BR: x0 => x0.crypto,
      BS: x0 => x0.languages,
      C: Function.prototype.call.bind(Number.prototype.toString),
      CB: b => !!b,
      CC: Function.prototype.call.bind(DataView.prototype.setUint16),
      CD: x0 => x0.width,
      CE: (o, p) => p in o,
      CF: x0 => x0.key,
      CG: (o, m, a) => o[m].apply(o, a),
      CH: (x0,x1) => { x0.name = x1 },
      CI: x0 => x0.close(),
      CJ: (x0,x1,x2,x3) => x0.sqlite3_result_error(x1,x2,x3),
      CK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      CL: (x0,x1) => ({i: x0,p: x1}),
      CM: x0 => x0.continue(),
      CN: (x0,x1,x2,x3) => x0.putImageData(x1,x2,x3),
      CO: x0 => x0.close(),
      CP: x0 => x0.getSelection(),
      CQ: (x0,x1) => { x0.download = x1 },
      CR: x0 => x0.isSecureContext,
      CS: x0 => x0.language,
      D: Function.prototype.call.bind(BigInt.prototype.toString),
      DB: () => globalThis.document,
      DC: Function.prototype.call.bind(DataView.prototype.setUint8),
      DD: x0 => x0.screen,
      DE: (x0,x1) => { x0.textContent = x1 },
      DF: x0 => x0.identifier,
      DG: x0 => x0.iterator,
      DH: (x0,x1) => { x0.placeholder = x1 },
      DI: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      DJ: (x0,x1,x2) => x0.sqlite3_result_subtype(x1,x2),
      DK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      DL: () => new Array(),
      DM: x0 => x0.error,
      DN: x0 => x0.arrayBuffer(),
      DO: (x0,x1) => { x0.src = x1 },
      DP: x0 => x0.removeAllRanges(),
      DQ: (x0,x1) => { x0.display = x1 },
      DR: (x0,x1,x2,x3) => x0.decrypt(x1,x2,x3),
      DS: x0 => x0.deviceMemory,
      E: (exn) => {
        let stackString = exn.toString();
        let frames = stackString.split('\n');
        let drop = 4;
        if (frames[0].startsWith('Error')) {
            drop += 1;
        }
        return frames.slice(drop).join('\n');
      },
      EB: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      EC: Function.prototype.call.bind(DataView.prototype.setInt8),
      ED: o => {
        if (o === null || o === undefined) return 0;
        if (typeof(o) === 'string') return 1;
        return 2;
      },
      EE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      EF: x0 => x0.touches,
      EG: () => globalThis.Symbol,
      EH: (x0,x1) => { x0.autocomplete = x1 },
      EI: x0 => x0.commit(),
      EJ: (x0,x1,x2,x3,x4) => x0.sqlite3_result_blob64(x1,x2,x3,x4),
      EK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      EL: (x0,x1) => ({c: x0,r: x1}),
      EM: x0 => x0.result,
      EN: (x0,x1) => x0.transferFromImageBitmap(x1),
      EO: x0 => x0.duration,
      EP: (x0,x1) => x0.addRange(x1),
      EQ: x0 => x0.style,
      ER: x0 => globalThis.firebase_firestore.memoryLocalCache(x0),
      ES: x0 => x0.appVersion,
      F: () => new Error().stack,
      FB: (x0,x1) => x0.focus(x1),
      FC: Function.prototype.call.bind(DataView.prototype.getInt8),
      FD: x0 => x0.tabIndex,
      FE: x0 => x0.matches,
      FF: x0 => x0.pressure,
      FG: (x0,x1) => new Intl.Segmenter(x0,x1),
      FH: (x0,x1) => { x0.type = x1 },
      FI: x0 => x0.abort(),
      FJ: (x0,x1,x2,x3,x4) => x0.sqlite3_result_text(x1,x2,x3,x4),
      FK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      FL: (x0,x1) => { x0.onmessage = x1 },
      FM: (x0,x1) => globalThis.IDBKeyRange.bound(x0,x1),
      FN: x0 => x0.rasterEndMilliseconds,
      FO: (x0,x1) => ({frameIndex: x0,completeFramesOnly: x1}),
      FP: () => globalThis.window,
      FQ: (x0,x1) => { x0.href = x1 },
      FR: x0 => ({cacheSizeBytes: x0}),
      FS: x0 => x0.appName,
      G: s => JSON.stringify(s),
      GB: () => ({}),
      GC: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int8Array) return 1;
        return 2;
      },
      GD: (x0,x1) => x0.contains(x1),
      GE: (x0,x1) => x0.matchMedia(x1),
      GF: x0 => x0.tiltY,
      GG: x0 => x0.Segmenter,
      GH: (x0,x1) => { x0.name = x1 },
      GI: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      GJ: (x0,x1,x2) => x0.sqlite3_result_double(x1,x2),
      GK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      GL: (o, a) => o == a,
      GM: x0 => x0.length,
      GN: x0 => x0.rasterStartMilliseconds,
      GO: (x0,x1) => x0.decode(x1),
      GP: (x0,x1) => { x0.innerText = x1 },
      GQ: () => globalThis.document,
      GR: x0 => globalThis.firebase_firestore.persistentLocalCache(x0),
      GS: x0 => x0.appCodeName,
      H: Function.prototype.call.bind(Number.prototype.toString),
      HB: (o, p, v) => o[p] = v,
      HC: (o, start, length) => new Float64Array(o.buffer, o.byteOffset + start, length),
      HD: x0 => x0.activeElement,
      HE: x0 => x0.matches,
      HF: x0 => x0.tiltX,
      HG: x0 => x0.buffer,
      HH: (x0,x1) => { x0.placeholder = x1 },
      HI: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      HJ: (x0,x1,x2) => x0.sqlite3_result_int64(x1,x2),
      HK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3,x4) { return wasmFunction(f,arguments.length,x0,x1,x2,x3,x4) }),
      HL: (o, t) => typeof o === t,
      HM: (x0,x1) => x0.get(x1),
      HN: x0 => x0.imageBitmaps,
      HO: x0 => x0.image,
      HP: x0 => x0.offsetY,
      HQ: x0 => ({files: x0}),
      HR: (x0,x1,x2,x3) => ({ignoreUndefinedProperties: x0,experimentalForceLongPolling: x1,experimentalAutoDetectLongPolling: x2,localCache: x3}),
      HS: x0 => x0.extraAssets,
      I: Function.prototype.call.bind(String.prototype.indexOf),
      IB: () => [],
      IC: (o, start, length) => new Float32Array(o.buffer, o.byteOffset + start, length),
      ID: x0 => x0.parentNode,
      IE: o => typeof o === 'function' && o[jsWrappedDartFunctionSymbol] === true,
      IF: x0 => x0.pointerType,
      IG: x0 => x0.wasmMemory,
      IH: (x0,x1) => { x0.scrollTop = x1 },
      II: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      IJ: (x0,x1) => x0.sqlite3_result_null(x1),
      IK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      IL: x0 => x0.r,
      IM: (x0,x1) => x0.index(x1),
      IN: (x0,x1) => { x0.height = x1 },
      IO: x0 => x0.close(),
      IP: x0 => x0.offsetX,
      IQ: () => ({}),
      IR: x0 => x0.path,
      IS: x0 => x0.fontManifest,
      J: (s, p, i) => s.lastIndexOf(p, i),
      JB: (a, i) => a.push(i),
      JC: (o, start, length) => new Uint32Array(o.buffer, o.byteOffset + start, length),
      JD: x0 => x0.tagName,
      JE: f => f.dartFunction,
      JF: x0 => x0.pointerId,
      JG: () => globalThis.window._flutter_skwasmInstance,
      JH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      JI: (x0,x1) => { x0.onerror = x1 },
      JJ: (x0,x1) => x0.sqlite3_value_blob(x1),
      JK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      JL: x0 => x0.c,
      JM: x0 => x0.openKeyCursor(),
      JN: (x0,x1) => { x0.width = x1 },
      JO: (x0,x1,x2,x3,x4) => ({type: x0,data: x1,premultiplyAlpha: x2,colorSpaceConversion: x3,preferAnimation: x4}),
      JP: x0 => x0.button,
      JQ: (x0,x1,x2) => new File(x0,x1,x2),
      JR: x0 => x0.id,
      JS: x0 => x0.assetManifest,
      K: o => o,
      KB: x0 => new Int8Array(x0),
      KC: (o, start, length) => new Int32Array(o.buffer, o.byteOffset + start, length),
      KD: x0 => x0.target,
      KE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      KF: x0 => x0.getCoalescedEvents(),
      KG: () => new TextDecoder(),
      KH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      KI: x0 => new DOMException(x0),
      KJ: (x0,x1) => x0.sqlite3_value_bytes(x1),
      KK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      KL: x0 => x0.p,
      KM: x0 => x0.primaryKey,
      KN: x0 => x0.convertToBlob(),
      KO: x0 => new window.ImageDecoder(x0),
      KP: x0 => x0.classList,
      KQ: (x0,x1) => { x0.type = x1 },
      KR: (x0,x1) => globalThis.firebase_firestore.doc(x0,x1),
      KS: x0 => x0.buildConfig,
      L: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'number') return 1;
        return 2;
      },
      LB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI8ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      LC: (o, start, length) => new Uint16Array(o.buffer, o.byteOffset + start, length),
      LD: x0 => x0.clientY,
      LE: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      LF: s => s.trimLeft(),
      LG: (map, o, v) => map.set(o, v),
      LH: s => {
        if (/[[\]{}()*+?.\\^$|]/.test(s)) {
            s = s.replace(/[[\]{}()*+?.\\^$|]/g, '\\$&');
        }
        return s;
      },
      LI: x0 => x0.error,
      LJ: (x0,x1) => x0.sqlite3_value_text(x1),
      LK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      LL: x0 => x0.i,
      LM: (x0,x1,x2) => x0.open(x1,x2),
      LN: (x0,x1,x2) => new ImageData(x0,x1,x2),
      LO: x0 => x0.name,
      LP: (x0,x1) => { x0.height = x1 },
      LQ: x0 => x0.userAgent,
      LR: x0 => x0.id,
      LS: x0 => x0.length,
      M: x0 => x0.index,
      MB: x0 => new Uint8Array(x0),
      MC: (o, start, length) => new Int16Array(o.buffer, o.byteOffset + start, length),
      MD: x0 => x0.clientX,
      ME: (p, s, f) => p.then(s, (e) => f(e, e === undefined)),
      MF: s => s.toUpperCase(),
      MG: (map, o) => map.get(o),
      MH: x0 => x0.keyCode,
      MI: (x0,x1) => { x0.onabort = x1 },
      MJ: (x0,x1) => x0.sqlite3_value_double(x1),
      MK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      ML: x0 => x0.port1,
      MM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      MN: (x0,x1) => x0.getContext(x1),
      MO: x0 => x0.repetitionCount,
      MP: (x0,x1) => { x0.width = x1 },
      MQ: x0 => x0.baseURI,
      MR: x0 => x0.path,
      MS: x0 => x0.getReader(),
      N: o => String(o),
      NB: x0 => new Uint8ClampedArray(x0),
      NC: (o, start, length) => new Uint8ClampedArray(o.buffer, o.byteOffset + start, length),
      ND: (x0,x1,x2) => x0.addEventListener(x1,x2),
      NE: (o, i) => o[i],
      NF: x0 => x0.pop(),
      NG: () => new WeakMap(),
      NH: (x0,x1) => x0.scrollIntoView(x1),
      NI: (x0,x1) => { x0.oncomplete = x1 },
      NJ: (x0,x1) => x0.sqlite3_value_int64(x1),
      NK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      NL: (x0,x1,x2) => globalThis.Atomics.wait(x0,x1,x2),
      NM: (x0,x1) => { x0.onupgradeneeded = x1 },
      NN: (x0,x1) => new OffscreenCanvas(x0,x1),
      NO: x0 => x0.frameCount,
      NP: x0 => x0.style,
      NQ: x0 => x0.document,
      NR: x0 => globalThis.firebase_firestore.doc(x0),
      NS: x0 => x0.value,
      O: o => o === undefined,
      OB: x0 => new Int16Array(x0),
      OC: (o, start, length) => new Uint8Array(o.buffer, o.byteOffset + start, length),
      OD: (x0,x1,x2) => x0.setAttribute(x1,x2),
      OE: o => o.length,
      OF: x0 => x0.flags,
      OG: (d, digits) => d.toFixed(digits),
      OH: x0 => x0.multiViewEnabled,
      OI: (x0,x1) => x0.objectStore(x1),
      OJ: (x0,x1) => x0.sqlite3_value_type(x1),
      OK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3,x4) { return wasmFunction(f,arguments.length,x0,x1,x2,x3,x4) }),
      OL: (x0,x1) => globalThis.Atomics.load(x0,x1),
      OM: x0 => ({autoIncrement: x0}),
      ON: x0 => x0.allocationSize(),
      OO: x0 => x0.selectedTrack,
      OP: x0 => x0.sheet,
      OQ: (x0,x1,x2,x3,x4,x5) => ({method: x0,headers: x1,body: x2,credentials: x3,redirect: x4,signal: x5}),
      OR: (x0,x1) => globalThis.firebase_firestore.collection(x0,x1),
      OS: x0 => x0.done,
      P: (x0,x1) => x0.exec(x1),
      PB: x0 => new Uint16Array(x0),
      PC: (o, start, length) => new Int8Array(o.buffer, o.byteOffset + start, length),
      PD: (x0,x1) => x0.closest(x1),
      PE: o => {
        if (o === undefined) return 1;
        var type = typeof o;
        if (type === 'boolean') return 2;
        if (type === 'number') return 3;
        if (type === 'string') return 4;
        if (o instanceof Array) return 5;
        if (ArrayBuffer.isView(o)) {
          if (o instanceof Int8Array) return 6;
          if (o instanceof Uint8Array) return 7;
          if (o instanceof Uint8ClampedArray) return 8;
          if (o instanceof Int16Array) return 9;
          if (o instanceof Uint16Array) return 10;
          if (o instanceof Int32Array) return 11;
          if (o instanceof Uint32Array) return 12;
          if (o instanceof Float32Array) return 13;
          if (o instanceof Float64Array) return 14;
          if (o instanceof DataView) return 15;
        }
        if (o instanceof ArrayBuffer) return 16;
        // Feature check for `SharedArrayBuffer` before doing a type-check.
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
            return 17;
        }
        if (o instanceof Promise) return 18;
        return 19;
      },
      PF: (a, s) => a.join(s),
      PG: x0 => x0.maxHeight,
      PH: (x0,x1) => x0.replaceWith(x1),
      PI: (x0,x1) => x0.sqlite3_close_v2(x1),
      PJ: (x0,x1,x2) => x0.sqlite3_extended_result_codes(x1,x2),
      PK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      PL: (x0,x1,x2) => globalThis.Atomics.notify(x0,x1,x2),
      PM: (x0,x1,x2) => x0.createObjectStore(x1,x2),
      PN: (x0,x1) => x0.copyTo(x1),
      PO: x0 => x0.completed,
      PP: x0 => x0.head,
      PQ: (x0,x1) => globalThis.fetch(x0,x1),
      PR: (x0,x1,x2) => globalThis.firebase_firestore.initializeFirestore(x0,x1,x2),
      PS: x0 => x0.read(),
      Q: (x0,x1) => { x0.lastIndex = x1 },
      QB: x0 => new Int32Array(x0),
      QC: (x0,x1) => x0.querySelector(x1),
      QD: (ms, c) =>
      setTimeout(() => dartInstance.exports.$invokeCallback(c),ms),
      QE: x0 => x0.language,
      QF: (x0,x1) => x0.error(x1),
      QG: x0 => x0.maxWidth,
      QH: (x0,x1) => { x0.className = x1 },
      QI: (x0,x1) => x0.sqlite3_finalize(x1),
      QJ: (x0,x1,x2,x3,x4) => x0.sqlite3_open_v2(x1,x2,x3,x4),
      QK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      QL: (x0,x1,x2) => globalThis.Atomics.store(x0,x1,x2),
      QM: x0 => ({unique: x0}),
      QN: (x0,x1) => { x0.height = x1 },
      QO: x0 => x0.ready,
      QP: () => globalThis.document,
      QQ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      QR: (x0,x1) => globalThis.firebase_firestore.getFirestore(x0,x1),
      QS: x0 => x0.body,
      R: o => o,
      RB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      RC: (x0,x1) => x0.item(x1),
      RD: (handle) => clearTimeout(handle),
      RE: (x0,x1,x2,x3) => x0.register(x1,x2,x3),
      RF: () => globalThis.console,
      RG: x0 => x0.minHeight,
      RH: (x0,x1) => { x0.tabIndex = x1 },
      RI: (x0,x1) => x0.sqlite3_reset(x1),
      RJ: x0 => x0.sqlite3_initialize(),
      RK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      RL: (x0,x1,x2) => x0.setInt32(x1,x2),
      RM: (x0,x1,x2,x3) => x0.createIndex(x1,x2,x3),
      RN: (x0,x1) => { x0.width = x1 },
      RO: x0 => x0.tracks,
      RP: x0 => x0.nextSibling,
      RQ: (x0,x1) => x0.forEach(x1),
      RR: x0 => globalThis.firebase_core.getApp(x0),
      RS: x0 => x0.assetBase,
      S: (s, m) => {
        try {
          return new RegExp(s, m);
        } catch (e) {
          return String(e);
        }
      },
      SB: x0 => new Uint32Array(x0),
      SC: x0 => x0.length,
      SD: x0 => x0.maxTouchPoints,
      SE: () => globalThis.window.FinalizationRegistry,
      SF: s => s.trimRight(),
      SG: x0 => x0.minWidth,
      SH: (x0,x1) => { x0.action = x1 },
      SI: (x0,x1) => x0.sqlite3_get_autocommit(x1),
      SJ: (x0,x1,x2,x3) => x0.dart_sqlite3_register_vfs(x1,x2,x3),
      SK: x0 => x0.pathname,
      SL: (x0,x1,x2) => x0.setBigInt64(x1,x2),
      SM: (x0,x1) => x0.createObjectStore(x1),
      SN: (x0,x1) => x0.toDataURL(x1),
      SO: () => globalThis.window.ImageDecoder,
      SP: (x0,x1) => x0.debug(x1),
      SQ: x0 => x0.statusText,
      SR: x0 => x0.message,
      SS: x0 => x0.loader,
      T: o => o instanceof RegExp,
      TB: x0 => new Float32Array(x0),
      TC: (x0,x1) => x0.querySelectorAll(x1),
      TD: x0 => x0.platform,
      TE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      TF: x0 => x0.blur(),
      TG: Function.prototype.call.bind(DataView.prototype.getBigInt64),
      TH: (x0,x1) => { x0.method = x1 },
      TI: x0 => x0.buffer,
      TJ: (x0,x1) => x0.getRandomValues(x1),
      TK: () => globalThis.WebAssembly,
      TL: x0 => new Worker(x0),
      TM: x0 => x0.oldVersion,
      TN: (x0,x1,x2,x3) => x0.drawImage(x1,x2,x3),
      TO: (x0,x1) => x0.matchMedia(x1),
      TP: x0 => globalThis.AbortSignal.timeout(x0),
      TQ: x0 => x0.value,
      TR: x0 => x0.code,
      TS: () => globalThis._flutter,
      U: (string, times) => string.repeat(times),
      UB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      UC: (x0,x1) => x0.getAttribute(x1),
      UD: s => new Date(s * 1000).getTimezoneOffset() * 60,
      UE: x0 => new window.FinalizationRegistry(x0),
      UF: x0 => x0.button,
      UG: Function.prototype.call.bind(DataView.prototype.setBigInt64),
      UH: (x0,x1) => { x0.noValidate = x1 },
      UI: (x0,x1,x2) => x0.sqlite3_column_name(x1,x2),
      UJ: () => globalThis.crypto,
      UK: x0 => x0.href,
      UL: () => globalThis.Uint8Array,
      UM: () => globalThis.indexedDB,
      UN: (x0,x1,x2,x3,x4,x5,x6,x7,x8,x9) => x0.drawImage(x1,x2,x3,x4,x5,x6,x7,x8,x9),
      UO: x0 => x0.maxTouchPoints,
      UP: (x0,x1,x2,x3) => ({referrerPolicy: x0,credentials: x1,cache: x2,signal: x3}),
      UQ: x0 => x0.cancel(),
      UR: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      V: o => o,
      VB: x0 => new Float64Array(x0),
      VC: x0 => x0.remove(),
      VD: Date.now,
      VE: (x0,x1) => x0.unregister(x1),
      VF: (x0,x1) => x0.prepend(x1),
      VG: (o, start, length) => new BigInt64Array(o.buffer, o.byteOffset + start, length),
      VH: x0 => x0.click(),
      VI: (x0,x1) => x0.sqlite3_errstr(x1),
      VJ: l => new DataView(new ArrayBuffer(l)),
      VK: () => {
        // On browsers return `globalThis.location.href`
        if (globalThis.location != null) {
          return globalThis.location.href;
        }
        return null;
      },
      VL: (x0,x1) => x0.getBigInt64(x1),
      VM: (x0,x1) => ({name: x0,length: x1}),
      VN: (x0,x1) => x0.getContext(x1),
      VO: x0 => x0.matches,
      VP: x0 => x0.text(),
      VQ: (x0,x1) => x0.querySelector(x1),
      VR: x0 => ({maxAttempts: x0}),
      W: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'boolean') return 1;
        return 2;
      },
      WB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF64ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      WC: (x0,x1) => x0.appendChild(x1),
      WD: (x0,x1) => x0.contains(x1),
      WE: x0 => x0.preventDefault(),
      WF: x0 => x0.parentElement,
      WG: o => o.byteLength,
      WH: (x0,x1) => x0.getElementsByClassName(x1),
      WI: (x0,x1) => x0.sqlite3_errmsg(x1),
      WJ: (x0,x1) => new URL(x0,x1),
      WK: () => new MessageChannel(),
      WL: (x0,x1) => x0.getInt32(x1),
      WM: (x0,x1) => x0.update(x1),
      WN: x0 => x0.displayHeight,
      WO: x0 => x0.vendor,
      WP: x0 => x0.ok,
      WQ: (x0,x1) => x0.append(x1),
      WR: (x0,x1,x2) => globalThis.firebase_firestore.runTransaction(x0,x1,x2),
      X: x0 => x0.dotAll,
      XB: x0 => new ArrayBuffer(x0),
      XC: (x0,x1) => x0.append(x1),
      XD: (decoder, codeUnits) => decoder.decode(codeUnits),
      XE: x0 => x0.parent,
      XF: x0 => x0.innerHeight,
      XG: (x0,x1,x2,x3) => x0.pushState(x1,x2,x3),
      XH: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      XI: (x0,x1) => x0.sqlite3_error_offset(x1),
      XJ: (x0,x1) => globalThis.fetch(x0,x1),
      XK: x0 => new BroadcastChannel(x0),
      XL: (x0,x1,x2) => new DataView(x0,x1,x2),
      XM: x0 => x0.name,
      XN: x0 => x0.format,
      XO: x0 => x0.navigator,
      XP: () => new FileReader(),
      XQ: (x0,x1) => { x0.id = x1 },
      XR: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      Y: x0 => x0.unicode,
      YB: (x0,x1,x2) => new Uint8Array(x0,x1,x2),
      YC: (x0,x1,x2,x3) => x0.setProperty(x1,x2,x3),
      YD: () => new TextDecoder("utf-8", {fatal: true}),
      YE: x0 => x0.timeStamp,
      YF: x0 => x0.innerWidth,
      YG: x0 => x0.history,
      YH: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF64ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      YI: (x0,x1) => x0.sqlite3_extended_errcode(x1),
      YJ: (x0,x1) => x0.sqlite3session_delete(x1),
      YK: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      YL: x0 => x0.communicationBuffer,
      YM: x0 => globalThis.IDBKeyRange.only(x0),
      YN: x0 => x0.height,
      YO: x0 => x0.lookAround(),
      YP: (x0,x1) => x0.readAsArrayBuffer(x1),
      YQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      YR: (x0,x1) => new firebase_firestore.Timestamp(x0,x1),
      Z: x0 => x0.ignoreCase,
      ZB: (x0,x1,x2) => new DataView(x0,x1,x2),
      ZC: x0 => x0.style,
      ZD: () => new TextDecoder("utf-8", {fatal: false}),
      ZE: (x0,x1) => x0.hasAttribute(x1),
      ZF: x0 => x0.height,
      ZG: x0 => x0.search,
      ZH: (x0,x1) => x0.dispatchEvent(x1),
      ZI: (x0,x1,x2) => x0.sqlite3_column_blob(x1,x2),
      ZJ: (x0,x1,x2,x3) => x0.register(x1,x2,x3),
      ZK: (x0,x1,x2,x3) => x0.removeEventListener(x1,x2,x3),
      ZL: () => globalThis.Int32Array,
      ZM: (x0,x1,x2) => x0.put(x1,x2),
      ZN: (x0,x1,x2,x3,x4) => x0.getImageData(x1,x2,x3,x4),
      ZO: () => new Headers(),
      ZP: x0 => x0.result,
      ZQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      ZR: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      a: x0 => x0.multiline,
      aB: (o, p) => o[p],
      aC: x0 => x0.debugShowSemanticsNodes,
      aD: (a, i, v) => a[i] = v,
      aE: x0 => x0.type,
      aF: x0 => x0.width,
      aG: x0 => x0.location,
      aH: (x0,x1) => x0.createEvent(x1),
      aI: (x0,x1,x2) => x0.sqlite3_column_bytes(x1,x2),
      aJ: (x0,x1) => x0.unregister(x1),
      aK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      aL: x0 => x0.byteLength,
      aM: (x0,x1) => x0.getKey(x1),
      aN: x0 => x0.data,
      aO: (x0,x1,x2,x3,x4,x5,x6,x7) => ({method: x0,headers: x1,body: x2,referrerPolicy: x3,credentials: x4,cache: x5,redirect: x6,signal: x7}),
      aP: () => new XMLHttpRequest(),
      aQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      aR: () => globalThis.firebase_firestore.serverTimestamp(),
      b: (exn) => {
        if (exn instanceof Error) {
          return exn.stack;
        } else {
          return null;
        }
      },
      bB: (o) => new DataView(o.buffer, o.byteOffset, o.byteLength),
      bC: (x0,x1) => x0.warn(x1),
      bD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI8ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      bE: (x0,x1) => x0.getModifierState(x1),
      bF: x0 => x0.clientHeight,
      bG: x0 => x0.pathname,
      bH: (x0,x1,x2,x3) => x0.initEvent(x1,x2,x3),
      bI: (x0,x1,x2) => x0.sqlite3_column_text(x1,x2),
      bJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      bK: x0 => globalThis.Array.isArray(x0),
      bL: x0 => x0.synchronizationBuffer,
      bM: (x0,x1) => x0.delete(x1),
      bN: x0 => x0.naturalHeight,
      bO: (x0,x1,x2) => x0.fetch(x1,x2),
      bP: (x0,x1,x2,x3) => x0.open(x1,x2,x3),
      bQ: (x0,x1) => { x0.onerror = x1 },
      bR: (x0,x1,x2) => x0.set(x1,x2),
      c: () => globalThis.Promise.resolve(),
      cB: Function.prototype.call.bind(Object.getOwnPropertyDescriptor(DataView.prototype, 'byteLength').get),
      cC: x0 => x0.console,
      cD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      cE: x0 => x0.buttons,
      cF: x0 => x0.clientWidth,
      cG: (x0,x1,x2,x3) => x0.replaceState(x1,x2,x3),
      cH: x0 => x0.readText(),
      cI: (x0,x1,x2) => x0.sqlite3_column_double(x1,x2),
      cJ: x0 => new FinalizationRegistry(x0),
      cK: x0 => x0.table,
      cL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      cM: (x0,x1) => x0.put(x1),
      cN: x0 => x0.naturalWidth,
      cO: (x0,x1) => x0.get(x1),
      cP: x0 => x0.send(),
      cQ: (x0,x1) => { x0.oncancel = x1 },
      cR: () => globalThis.firebase_firestore.documentId(),
      d: (x0,x1) => x0.then(x1),
      dB: o => o.byteOffset,
      dC: () => globalThis.window,
      dD: (s) => +s,
      dE: x0 => x0.ctrlKey,
      dF: x0 => x0.isConnected,
      dG: o => {
        const proto = Object.getPrototypeOf(o);
        return proto === Object.prototype || proto === null;
      },
      dH: x0 => x0.clipboard,
      dI: x0 => globalThis.Number(x0),
      dJ: () => globalThis.FinalizationRegistry,
      dK: x0 => x0.kind,
      dL: (x0,x1,x2) => x0.postMessage(x1,x2),
      dM: (x0,x1,x2) => x0.postMessage(x1,x2),
      dN: x0 => x0.displayWidth,
      dO: x0 => x0.getReader(),
      dP: x0 => x0.type,
      dQ: (x0,x1) => { x0.onchange = x1 },
      dR: (x0,x1) => new firebase_firestore.GeoPoint(x0,x1),
      e: (c) =>
      queueMicrotask(() => dartInstance.exports.$invokeCallback(c)),
      eB: o => o.buffer,
      eC: (o, c) => o instanceof c,
      eD: s => {
        if (!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(s)) {
          return NaN;
        }
        return parseFloat(s);
      },
      eE: x0 => x0.getBoundingClientRect(),
      eF: x0 => x0.head,
      eG: o => Object.keys(o),
      eH: (x0,x1) => x0.writeText(x1),
      eI: x0 => globalThis.Number.isSafeInteger(x0),
      eJ: x0 => x0.exports,
      eK: x0 => x0.data,
      eL: x0 => new SharedArrayBuffer(x0),
      eM: x0 => x0.randomUUID(),
      eN: x0 => x0.width,
      eO: x0 => x0.read(),
      eP: x0 => x0.response,
      eQ: x0 => globalThis.URL.createObjectURL(x0),
      eR: x0 => globalThis.firebase_firestore.vector(x0),
      f: (x0,x1) => x0.didCreateEngineInitializer(x1),
      fB: Function.prototype.call.bind(DataView.prototype.getUint8),
      fC: (x0,x1) => x0[x1],
      fD: s => s.trim(),
      fE: x0 => x0.y,
      fF: (x0,x1) => { x0.content = x1 },
      fG: x0 => x0.state,
      fH: x0 => x0.unlock(),
      fI: (o, a) => o % a,
      fJ: x0 => x0.call(),
      fK: (x0,x1) => x0.postMessage(x1),
      fL: (x0,x1,x2,x3) => ({clientVersion: x0,root: x1,synchronizationBuffer: x2,communicationBuffer: x3}),
      fM: () => globalThis.crypto,
      fN: x0 => new WeakRef(x0),
      fO: x0 => x0.done,
      fP: (x0,x1) => { x0.responseType = x1 },
      fQ: x0 => x0.type,
      fR: x0 => globalThis.firebase_firestore.Bytes.fromUint8Array(x0),
      g: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      gB: (b, o) => new DataView(b, o),
      gC: x0 => x0.length,
      gD: x0 => x0.classList,
      gE: x0 => x0.x,
      gF: (x0,x1) => { x0.name = x1 },
      gG: x0 => x0.hash,
      gH: (x0,x1) => x0.lock(x1),
      gI: (o, a) => o / a,
      gJ: x0 => x0.instance,
      gK: (x0,x1) => ({kind: x0,table: x1}),
      gL: x0 => x0.close(),
      gM: x0 => x0.port2,
      gN: x0 => x0.deref(),
      gO: x0 => x0.body,
      gP: (d, precision) => d.toPrecision(precision),
      gQ: x0 => x0.lastModified,
      gR: (x0,x1,x2) => globalThis.firebase_core.registerVersion(x0,x1,x2),
      h: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      hB: (b, o, l) => new DataView(b, o, l),
      hC: (string, token) => string.split(token),
      hD: x0 => x0.relatedTarget,
      hE: x0 => x0.top,
      hF: (x0,x1) => x0.removeChild(x1),
      hG: x0 => x0.state,
      hH: x0 => x0.orientation,
      hI: x0 => globalThis.BigInt(x0),
      hJ: (x0,x1,x2) => x0.instantiateStreaming(x1,x2),
      hK: x0 => x0.close(),
      hL: x0 => x0.getSize(),
      hM: x0 => x0.terminate(),
      hN: () => globalThis.WeakRef,
      hO: x0 => x0.headers,
      hP: (a, l) => a.length = l,
      hQ: x0 => x0.size,
      hR: x0 => x0.name,
      i: (x0,x1) => ({initializeEngine: x0,autoStart: x1}),
      iB: Function.prototype.call.bind(DataView.prototype.getFloat64),
      iC: o => o instanceof Array,
      iD: x0 => x0.hasFocus(),
      iE: x0 => x0.left,
      iF: x0 => x0.firstChild,
      iG: (x0,x1) => x0.go(x1),
      iH: (x0,x1) => x0.querySelector(x1),
      iI: (x0,x1,x2) => x0.sqlite3_column_int64(x1,x2),
      iJ: (o, p, v) => o[p] = v,
      iK: () => new AbortController(),
      iL: (x0,x1) => x0.truncate(x1),
      iM: (x0,x1) => new SharedWorker(x0,x1),
      iN: (a, i) => a.splice(i, 1),
      iO: x0 => x0.status,
      iP: x0 => x0.input,
      iQ: x0 => x0.name,
      iR: x0 => x0.measurementId,
      j: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      jB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float64Array) return 1;
        return 2;
      },
      jC: (a, i) => a[i],
      jD: x0 => x0.shiftKey,
      jE: x0 => x0.scrollTop,
      jF: x0 => x0.viewConstraints,
      jG: (x0,x1) => x0.querySelectorAll(x1),
      jH: (x0,x1) => { x0.title = x1 },
      jI: (x0,x1,x2) => x0.sqlite3_column_type(x1,x2),
      jJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      jK: () => ({}),
      jL: x0 => ({at: x0}),
      jM: x0 => x0.start(),
      jN: a => a.pop(),
      jO: x0 => x0.url,
      jP: x0 => x0.hostElement,
      jQ: (x0,x1) => x0.item(x1),
      jR: x0 => x0.appId,
      k: x0 => new Promise(x0),
      kB: Function.prototype.call.bind(DataView.prototype.setFloat64),
      kC: a => a.length,
      kD: x0 => x0.body,
      kE: x0 => x0.offsetTop,
      kF: x0 => x0.hostElement,
      kG: (x0,x1) => x0.requestAnimationFrame(x1),
      kH: (x0,x1) => x0.vibrate(x1),
      kI: (x0,x1) => x0.sqlite3_column_count(x1),
      kJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      kK: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      kL: x0 => x0.flush(),
      kM: x0 => x0.port,
      kN: (x0,x1,x2) => x0.insertBefore(x1,x2),
      kO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      kP: x0 => x0.location,
      kQ: x0 => x0.length,
      kR: x0 => x0.messagingSenderId,
      l: (x0,x1,x2) => x0.call(x1,x2),
      lB: (t, s) => t.set(s),
      lC: (x0,x1) => x0.test(x1),
      lD: x0 => x0.visibilityState,
      lE: x0 => x0.scrollLeft,
      lF: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      lG: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      lH: x0 => x0.arrayBuffer(),
      lI: (x0,x1) => x0.sqlite3_step(x1),
      lJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3,x4) { return wasmFunction(f,arguments.length,x0,x1,x2,x3,x4) }),
      lK: (x0,x1,x2,x3) => x0.request(x1,x2,x3),
      lL: (x0,x1) => x0.write(x1),
      lM: (x0,x1) => x0.getItem(x1),
      lN: x0 => x0.id,
      lO: (x0,x1,x2) => x0.postMessage(x1,x2),
      lP: (x0,x1) => x0.getModifierState(x1),
      lQ: x0 => x0.files,
      lR: x0 => x0.storageBucket,
      m: (constructor, args) => {
        const factoryFunction = constructor.bind.apply(
            constructor, [null, ...args]);
        return new factoryFunction();
      },
      mB: Function.prototype.call.bind(DataView.prototype.setFloat32),
      mC: x0 => x0.userAgent,
      mD: (x0,x1,x2) => x0.removeEventListener(x1,x2),
      mE: x0 => x0.offsetLeft,
      mF: x0 => ({runApp: x0}),
      mG: x0 => x0.now(),
      mH: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof ArrayBuffer) return 1;
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
          return 2;
        }
        return 3;
      },
      mI: (x0,x1,x2,x3,x4) => x0.dart_sqlite3_bind_blob(x1,x2,x3,x4),
      mJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      mK: x0 => x0.name,
      mL: (x0,x1,x2) => x0.write(x1,x2),
      mM: x0 => x0.localStorage,
      mN: x0 => x0.offsetHeight,
      mO: x0 => x0.controller,
      mP: x0 => x0.metaKey,
      mQ: x0 => x0.target,
      mR: x0 => x0.databaseURL,
      n: x0 => new Array(x0),
      nB: Function.prototype.call.bind(DataView.prototype.getFloat32),
      nC: x0 => x0.navigator,
      nD: x0 => x0.disconnect(),
      nE: x0 => x0.offsetParent,
      nF: x0 => new Uint8Array(x0),
      nG: x0 => x0.performance,
      nH: x0 => x0.status,
      nI: (x0,x1) => x0.dart_sqlite3_malloc(x1),
      nJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      nK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      nL: x0 => x0.createSyncAccessHandle(),
      nM: () => globalThis.window,
      nN: x0 => x0.offsetWidth,
      nO: x0 => x0.serviceWorker,
      nP: x0 => x0.altKey,
      nQ: (x0,x1) => x0.replaceChildren(x1),
      nR: x0 => x0.authDomain,
      o: o => [o],
      oB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float32Array) return 1;
        return 2;
      },
      oC: Function.prototype.call.bind(String.prototype.toLowerCase),
      oD: x0 => new Intl.Locale(x0),
      oE: x0 => x0.offsetY,
      oF: (x0,x1,x2) => x0.slice(x1,x2),
      oG: (x0,x1) => x0.removeProperty(x1),
      oH: (x0,x1) => x0.fetch(x1),
      oI: (x0,x1,x2,x3,x4) => x0.dart_sqlite3_bind_text(x1,x2,x3,x4),
      oJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      oK: (o,s,v) => o[s] = v,
      oL: x0 => ({create: x0}),
      oM: (x0,x1) => x0.key(x1),
      oN: x0 => x0.stopPropagation(),
      oO: x0 => x0.aborted,
      oP: x0 => x0.ctrlKey,
      oQ: (x0,x1,x2) => x0.setAttribute(x1,x2),
      oR: x0 => x0.projectId,
      p: (o0, o1) => [o0, o1],
      pB: Function.prototype.call.bind(DataView.prototype.getUint32),
      pC: Object.is,
      pD: x0 => x0.region,
      pE: x0 => x0.offsetX,
      pF: (x0,x1) => x0.decode(x1),
      pG: (x0,x1) => x0.add(x1),
      pH: x0 => x0.content,
      pI: (x0,x1,x2,x3) => x0.sqlite3_bind_double(x1,x2,x3),
      pJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      pK: () => Symbol("jsBoxedDartObjectProperty"),
      pL: (x0,x1,x2) => x0.getFileHandle(x1,x2),
      pM: x0 => x0.length,
      pN: x0 => x0.disabled,
      pO: x0 => x0.signal,
      pP: x0 => x0.isComposing,
      pQ: (x0,x1) => { x0.accept = x1 },
      pR: x0 => x0.apiKey,
      q: (o0, o1, o2) => [o0, o1, o2],
      qB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint32Array) return 1;
        return 2;
      },
      qC: x0 => x0.vendor,
      qD: x0 => x0.script,
      qE: (o, p, r) => o.replace(p, () => r),
      qF: (x0,x1) => x0.adoptText(x1),
      qG: x0 => x0.data,
      qH: x0 => x0.document,
      qI: (x0,x1,x2,x3) => x0.sqlite3_bind_int64(x1,x2,x3),
      qJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      qK: (x0,x1) => x0.call(x1),
      qL: (x0,x1) => x0.read(x1),
      qM: (x0,x1) => x0.send(x1),
      qN: (x0,x1) => { x0.min = x1 },
      qO: (x0,x1,x2) => x0.append(x1,x2),
      qP: x0 => x0.code,
      qQ: (x0,x1) => { x0.multiple = x1 },
      qR: x0 => x0.options,
      r: (o0, o1, o2, o3) => [o0, o1, o2, o3],
      rB: Function.prototype.call.bind(DataView.prototype.getInt32),
      rC: (x0,x1) => x0.createTextNode(x1),
      rD: x0 => x0.language,
      rE: (o, p, r) => o.replaceAll(p, () => r),
      rF: x0 => x0.first(),
      rG: (x0,x1) => x0.removeAttribute(x1),
      rH: x0 => x0.debugSkipFontRetryDelay,
      rI: (o, a) => o + a,
      rJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      rK: x0 => x0.abort(),
      rL: (x0,x1,x2) => x0.read(x1,x2),
      rM: x0 => x0.close(),
      rN: (x0,x1) => { x0.max = x1 },
      rO: x0 => x0.protocol,
      rP: x0 => x0.repeat,
      rQ: (x0,x1) => { x0.type = x1 },
      rR: x0 => x0.name,
      s: (x0,x1,x2) => { x0[x1] = x2 },
      sB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int32Array) return 1;
        return 2;
      },
      sC: (x0,x1) => { x0.id = x1 },
      sD: x0 => x0.languages,
      sE: x0 => x0.deltaMode,
      sF: x0 => x0.next(),
      sG: (x0,x1) => { x0.value = x1 },
      sH: (x0,x1,x2) => x0.set(x1,x2),
      sI: (o, a) => o * a,
      sJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      sK: x0 => x0.locks,
      sL: x0 => ({create: x0}),
      sM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      sN: (x0,x1) => { x0.disabled = x1 },
      sO: x0 => x0.location,
      sP: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      sQ: (x0,x1) => x0.getRandomValues(x1),
      sR: (x0,x1) => x0.appendChild(x1),
      t: (o, p) => o[p],
      tB: o => o instanceof Uint16Array,
      tC: (x0,x1) => { x0.nonce = x1 },
      tD: (x0,x1) => x0.observe(x1),
      tE: x0 => x0.deltaY,
      tF: x0 => x0.current(),
      tG: (x0,x1) => { x0.value = x1 },
      tH: x0 => x0.fontFallbackBaseUrl,
      tI: (x0,x1,x2) => x0.sqlite3_bind_null(x1,x2),
      tJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      tK: () => globalThis.navigator,
      tL: (x0,x1,x2) => x0.getDirectoryHandle(x1,x2),
      tM: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      tN: (x0,x1) => { x0.scrollLeft = x1 },
      tO: (x0,x1) => x0.createElement(x1),
      tP: (x0,x1) => x0.canShare(x1),
      tQ: (x0,x1,x2,x3) => x0.encrypt(x1,x2,x3),
      tR: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      u: () => globalThis,
      uB: Function.prototype.call.bind(DataView.prototype.getUint16),
      uC: x0 => x0.nonce,
      uD: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      uE: x0 => x0.deltaX,
      uF: (x0,x1) => new Intl.v8BreakIterator(x0,x1),
      uG: x0 => x0.value,
      uH: (handle) => clearInterval(handle),
      uI: (x0,x1) => x0.sqlite3_bind_parameter_count(x1),
      uJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      uK: () => {
        return typeof process != "undefined" &&
               Object.prototype.toString.call(process) == "[object process]" &&
               process.platform == "win32"
      },
      uL: x0 => x0.getDirectory(),
      uM: (x0,x1,x2) => x0.openEngine(x1,x2),
      uN: (x0,x1) => { x0.spellcheck = x1 },
      uO: (x0,x1) => x0.append(x1),
      uP: (x0,x1) => x0.share(x1),
      uQ: x0 => x0.sessionStorage,
      uR: (x0,x1,x2) => x0.addEventListener(x1,x2),
      v: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      vB: o => o instanceof Int16Array,
      vC: () => globalThis.window.flutterConfiguration,
      vD: x0 => new ResizeObserver(x0),
      vE: x0 => x0.wheelDeltaY,
      vF: x0 => x0.v8BreakIterator,
      vG: x0 => x0.selectionDirection,
      vH: (ms, c) =>
      setInterval(() => dartInstance.exports.$invokeCallback(c), ms),
      vI: (x0,x1) => x0.sqlite3_stmt_isexplain(x1),
      vJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      vK: (o, p) => p in o,
      vL: x0 => x0.storage,
      vM: (m) => import(m),
      vN: (x0,x1) => { x0.disabled = x1 },
      vO: (x0,x1,x2) => x0.insertRule(x1,x2),
      vP: x0 => x0.message,
      vQ: x0 => x0.subtle,
      vR: x0 => x0.message,
      w: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      wB: Function.prototype.call.bind(DataView.prototype.getInt16),
      wC: (x0,x1) => x0.attachShadow(x1),
      wD: (x0,x1) => x0.getPropertyValue(x1),
      wE: x0 => x0.wheelDeltaX,
      wF: () => globalThis.Intl,
      wG: x0 => x0.selectionStart,
      wH: () => Date.now(),
      wI: (x0,x1) => x0.dart_sqlite3_free(x1),
      wJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      wK: x0 => x0.groups,
      wL: () => globalThis.navigator,
      wM: () => globalThis.document.baseURI,
      wN: x0 => x0.canvasKitMaximumSurfaces,
      wO: (x0,x1) => x0.add(x1),
      wP: (x0,x1,x2,x3) => x0.open(x1,x2,x3),
      wQ: (x0,x1,x2,x3,x4,x5,x6,x7) => x0.unwrapKey(x1,x2,x3,x4,x5,x6,x7),
      wR: x0 => x0.hardwareConcurrency,
      x: (x0,x1) => ({addView: x0,removeView: x1}),
      xB: o => o instanceof Uint8ClampedArray,
      xC: (x0,x1) => x0.createElement(x1),
      xD: x0 => globalThis.parseFloat(x0),
      xE: x0 => x0.bottom,
      xF: (x0,x1) => x0.segment(x1),
      xG: x0 => x0.selectionEnd,
      xH: () => Date.now(),
      xI: (x0,x1,x2,x3,x4,x5,x6) => x0.sqlite3_prepare_v3(x1,x2,x3,x4,x5,x6),
      xJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      xK: (o, offsetInBytes, lengthInBytes) => {
        var dst = new ArrayBuffer(lengthInBytes);
        new Uint8Array(dst).set(new Uint8Array(o, offsetInBytes, lengthInBytes));
        return new DataView(dst);
      },
      xL: (x0,x1) => x0.openCursor(x1),
      xM: (x0,x1,x2) => x0.setItem(x1,x2),
      xN: x0 => x0.close(),
      xO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      xP: (x0,x1) => x0.createElement(x1),
      xQ: (x0,x1,x2,x3,x4,x5) => x0.importKey(x1,x2,x3,x4,x5),
      xR: x0 => x0.vendorSub,
      y: (l, r) => l === r,
      yB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint8Array) return 1;
        return 2;
      },
      yC: x0 => x0.scale,
      yD: (x0,x1) => x0.getComputedStyle(x1),
      yE: x0 => x0.right,
      yF: x0 => x0.index,
      yG: x0 => x0.value,
      yH: () => typeof dartUseDateNowForTicks !== "undefined",
      yI: (x0,x1,x2,x3,x4,x5) => x0.sqlite3_exec(x1,x2,x3,x4,x5),
      yJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      yK: (a, s, e) => a.slice(s, e),
      yL: x0 => x0.arrayBuffer(),
      yM: (x0,x1) => x0.removeItem(x1),
      yN: (x0,x1,x2,x3,x4,x5) => x0.createImageBitmap(x1,x2,x3,x4,x5),
      yO: (x0,x1,x2) => x0.addEventListener(x1,x2),
      yP: x0 => x0.click(),
      yQ: (x0,x1,x2,x3) => x0.generateKey(x1,x2,x3),
      yR: x0 => x0.productSub,
      z: x0 => x0.random(),
      zB: Function.prototype.call.bind(DataView.prototype.setInt32),
      zC: x0 => x0.visualViewport,
      zD: x0 => x0.documentElement,
      zE: x0 => x0.clientY,
      zF: x0 => x0.next(),
      zG: x0 => x0.selectionDirection,
      zH: () => 1000 * performance.now(),
      zI: (x0,x1) => x0.sqlite3_last_insert_rowid(x1),
      zJ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      zK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      zL: () => globalThis.Blob,
      zM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      zN: (x0,x1,x2) => x0.createImageBitmap(x1,x2),
      zO: x0 => x0.preventDefault(),
      zP: x0 => x0.remove(),
      zQ: (x0,x1,x2,x3,x4) => x0.wrapKey(x1,x2,x3,x4),
      zR: x0 => x0.product,

    };

    const baseImports = {
      _: dart2wasm,
      Math: Math,
      Date: Date,
      Object: Object,
      Array: Array,
      Reflect: Reflect,
      WebAssembly: {
        JSTag: WebAssembly.JSTag,
      },
      "": new Proxy({}, { get(_, prop) { return prop; } }),

    };

        async function handleDeferredModuleBytes(moduleName, source) {
      const builtins = this.builtins;
      source = await source;
      const module = await ((typeof Response != 'undefined' && source instanceof Response)
          ? _compileStreaming(source, builtins)
          : WebAssembly.compile(source, builtins));
      let moduleInstance = await WebAssembly.instantiate(module, {
        ...baseImports,
        ...additionalImports,
        "M": dartInstance.exports,
      });
    }
    const moduleLoadingHelper = {
      "loadDeferredModules": async (moduleNames) => {
        if (!loadDeferredModules) {
          throw "No implementation of loadDeferredModules provided.";
        }
        await loadDeferredModules(moduleNames, handleDeferredModuleBytes.bind(this));
      },
      "loadDeferredId": async (loadId) => {
        if (!loadDeferredId) {
          throw "No implementation of loadDeferredId provided.";
        }
        await loadDeferredId(loadId, handleDeferredModuleBytes.bind(this));
      },
    };


    dartInstance = await WebAssembly.instantiate(this.module, {
      ...baseImports,
      ...additionalImports,
      "moduleLoadingHelper": moduleLoadingHelper,
    });

    return new InstantiatedApp(this, dartInstance);
  }
}

class InstantiatedApp {
  constructor(compiledApp, instantiatedModule) {
    this.compiledApp = compiledApp;
    this.instantiatedModule = instantiatedModule;
  }

  // Call the main function with the given arguments.
  invokeMain(...args) {
    this.instantiatedModule.exports.$invokeMain(args);
  }
}

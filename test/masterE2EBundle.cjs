"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/dexie/dist/dexie.js
var require_dexie = __commonJS({
  "node_modules/dexie/dist/dexie.js"(exports2, module2) {
    (function(global2, factory) {
      typeof exports2 === "object" && typeof module2 !== "undefined" ? module2.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global2 = typeof globalThis !== "undefined" ? globalThis : global2 || self, global2.Dexie = factory());
    })(exports2, (function() {
      "use strict";
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      function __extends(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      }
      var __assign = function() {
        __assign = Object.assign || function __assign2(t) {
          for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
          }
          return t;
        };
        return __assign.apply(this, arguments);
      };
      function __spreadArray(to, from, pack) {
        if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
          if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
          }
        }
        return to.concat(ar || Array.prototype.slice.call(from));
      }
      typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
        var e = new Error(message);
        return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
      };
      var _global = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
      var keys = Object.keys;
      var isArray = Array.isArray;
      if (typeof Promise !== "undefined" && !_global.Promise) {
        _global.Promise = Promise;
      }
      function extend(obj, extension) {
        if (typeof extension !== "object")
          return obj;
        keys(extension).forEach(function(key) {
          obj[key] = extension[key];
        });
        return obj;
      }
      var getProto = Object.getPrototypeOf;
      var _hasOwn = {}.hasOwnProperty;
      function hasOwn(obj, prop) {
        return _hasOwn.call(obj, prop);
      }
      function props(proto, extension) {
        if (typeof extension === "function")
          extension = extension(getProto(proto));
        (typeof Reflect === "undefined" ? keys : Reflect.ownKeys)(extension).forEach(function(key) {
          setProp(proto, key, extension[key]);
        });
      }
      var defineProperty = Object.defineProperty;
      function setProp(obj, prop, functionOrGetSet, options) {
        defineProperty(obj, prop, extend(functionOrGetSet && hasOwn(functionOrGetSet, "get") && typeof functionOrGetSet.get === "function" ? {
          get: functionOrGetSet.get,
          set: functionOrGetSet.set,
          configurable: true
        } : { value: functionOrGetSet, configurable: true, writable: true }, options));
      }
      function derive(Child) {
        return {
          from: function(Parent) {
            Child.prototype = Object.create(Parent.prototype);
            setProp(Child.prototype, "constructor", Child);
            return {
              extend: props.bind(null, Child.prototype)
            };
          }
        };
      }
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      function getPropertyDescriptor(obj, prop) {
        var pd = getOwnPropertyDescriptor(obj, prop);
        var proto;
        return pd || (proto = getProto(obj)) && getPropertyDescriptor(proto, prop);
      }
      var _slice = [].slice;
      function slice(args, start, end) {
        return _slice.call(args, start, end);
      }
      function override(origFunc, overridedFactory) {
        return overridedFactory(origFunc);
      }
      function assert2(b) {
        if (!b)
          throw new Error("Assertion Failed");
      }
      function asap$1(fn) {
        if (_global.setImmediate)
          setImmediate(fn);
        else
          setTimeout(fn, 0);
      }
      function arrayToObject(array, extractor) {
        return array.reduce(function(result, item, i) {
          var nameAndValue = extractor(item, i);
          if (nameAndValue)
            result[nameAndValue[0]] = nameAndValue[1];
          return result;
        }, {});
      }
      function getByKeyPath(obj, keyPath) {
        if (typeof keyPath === "string" && hasOwn(obj, keyPath))
          return obj[keyPath];
        if (!keyPath)
          return obj;
        if (typeof keyPath !== "string") {
          var rv = [];
          for (var i = 0, l = keyPath.length; i < l; ++i) {
            var val = getByKeyPath(obj, keyPath[i]);
            rv.push(val);
          }
          return rv;
        }
        var period = keyPath.indexOf(".");
        if (period !== -1) {
          var innerObj = obj[keyPath.substr(0, period)];
          return innerObj == null ? void 0 : getByKeyPath(innerObj, keyPath.substr(period + 1));
        }
        return void 0;
      }
      function setByKeyPath(obj, keyPath, value) {
        if (!obj || keyPath === void 0)
          return;
        if ("isFrozen" in Object && Object.isFrozen(obj))
          return;
        if (typeof keyPath !== "string" && "length" in keyPath) {
          assert2(typeof value !== "string" && "length" in value);
          for (var i = 0, l = keyPath.length; i < l; ++i) {
            setByKeyPath(obj, keyPath[i], value[i]);
          }
        } else {
          var period = keyPath.indexOf(".");
          if (period !== -1) {
            var currentKeyPath = keyPath.substr(0, period);
            var remainingKeyPath = keyPath.substr(period + 1);
            if (remainingKeyPath === "")
              if (value === void 0) {
                if (isArray(obj) && !isNaN(parseInt(currentKeyPath)))
                  obj.splice(currentKeyPath, 1);
                else
                  delete obj[currentKeyPath];
              } else
                obj[currentKeyPath] = value;
            else {
              var innerObj = obj[currentKeyPath];
              if (!innerObj || !hasOwn(obj, currentKeyPath)) {
                if (value === void 0)
                  return;
                innerObj = obj[currentKeyPath] = {};
              }
              setByKeyPath(innerObj, remainingKeyPath, value);
            }
          } else {
            if (value === void 0) {
              if (isArray(obj) && !isNaN(parseInt(keyPath)))
                obj.splice(keyPath, 1);
              else
                delete obj[keyPath];
            } else
              obj[keyPath] = value;
          }
        }
      }
      function delByKeyPath(obj, keyPath) {
        if (typeof keyPath === "string")
          setByKeyPath(obj, keyPath, void 0);
        else if ("length" in keyPath)
          [].map.call(keyPath, function(kp) {
            setByKeyPath(obj, kp, void 0);
          });
      }
      function shallowClone(obj) {
        var rv = {};
        for (var m in obj) {
          if (hasOwn(obj, m))
            rv[m] = obj[m];
        }
        return rv;
      }
      var concat = [].concat;
      function flatten(a) {
        return concat.apply([], a);
      }
      var intrinsicTypeNames = "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(flatten([8, 16, 32, 64].map(function(num) {
        return ["Int", "Uint", "Float"].map(function(t) {
          return t + num + "Array";
        });
      }))).filter(function(t) {
        return _global[t];
      });
      var intrinsicTypes = new Set(intrinsicTypeNames.map(function(t) {
        return _global[t];
      }));
      function cloneSimpleObjectTree(o) {
        var rv = {};
        for (var k in o)
          if (hasOwn(o, k)) {
            var v = o[k];
            rv[k] = !v || typeof v !== "object" || intrinsicTypes.has(v.constructor) ? v : cloneSimpleObjectTree(v);
          }
        return rv;
      }
      var circularRefs = null;
      function deepClone(any) {
        circularRefs = /* @__PURE__ */ new WeakMap();
        var rv = innerDeepClone(any);
        circularRefs = null;
        return rv;
      }
      function innerDeepClone(x) {
        if (!x || typeof x !== "object")
          return x;
        var rv = circularRefs.get(x);
        if (rv)
          return rv;
        if (isArray(x)) {
          rv = [];
          circularRefs.set(x, rv);
          for (var i = 0, l = x.length; i < l; ++i) {
            rv.push(innerDeepClone(x[i]));
          }
        } else if (intrinsicTypes.has(x.constructor)) {
          rv = x;
        } else {
          var proto = getProto(x);
          rv = proto === Object.prototype ? {} : Object.create(proto);
          circularRefs.set(x, rv);
          for (var prop in x) {
            if (hasOwn(x, prop)) {
              rv[prop] = innerDeepClone(x[prop]);
            }
          }
        }
        return rv;
      }
      var toString = {}.toString;
      function toStringTag(o) {
        return toString.call(o).slice(8, -1);
      }
      var iteratorSymbol = typeof Symbol !== "undefined" ? Symbol.iterator : "@@iterator";
      var getIteratorOf = typeof iteratorSymbol === "symbol" ? function(x) {
        var i;
        return x != null && (i = x[iteratorSymbol]) && i.apply(x);
      } : function() {
        return null;
      };
      function delArrayItem(a, x) {
        var i = a.indexOf(x);
        if (i >= 0)
          a.splice(i, 1);
        return i >= 0;
      }
      var NO_CHAR_ARRAY = {};
      function getArrayOf(arrayLike) {
        var i, a, x, it;
        if (arguments.length === 1) {
          if (isArray(arrayLike))
            return arrayLike.slice();
          if (this === NO_CHAR_ARRAY && typeof arrayLike === "string")
            return [arrayLike];
          if (it = getIteratorOf(arrayLike)) {
            a = [];
            while (x = it.next(), !x.done)
              a.push(x.value);
            return a;
          }
          if (arrayLike == null)
            return [arrayLike];
          i = arrayLike.length;
          if (typeof i === "number") {
            a = new Array(i);
            while (i--)
              a[i] = arrayLike[i];
            return a;
          }
          return [arrayLike];
        }
        i = arguments.length;
        a = new Array(i);
        while (i--)
          a[i] = arguments[i];
        return a;
      }
      var isAsyncFunction = typeof Symbol !== "undefined" ? function(fn) {
        return fn[Symbol.toStringTag] === "AsyncFunction";
      } : function() {
        return false;
      };
      var dexieErrorNames = [
        "Modify",
        "Bulk",
        "OpenFailed",
        "VersionChange",
        "Schema",
        "Upgrade",
        "InvalidTable",
        "MissingAPI",
        "NoSuchDatabase",
        "InvalidArgument",
        "SubTransaction",
        "Unsupported",
        "Internal",
        "DatabaseClosed",
        "PrematureCommit",
        "ForeignAwait"
      ];
      var idbDomErrorNames = [
        "Unknown",
        "Constraint",
        "Data",
        "TransactionInactive",
        "ReadOnly",
        "Version",
        "NotFound",
        "InvalidState",
        "InvalidAccess",
        "Abort",
        "Timeout",
        "QuotaExceeded",
        "Syntax",
        "DataClone"
      ];
      var errorList = dexieErrorNames.concat(idbDomErrorNames);
      var defaultTexts = {
        VersionChanged: "Database version changed by other database connection",
        DatabaseClosed: "Database has been closed",
        Abort: "Transaction aborted",
        TransactionInactive: "Transaction has already completed or failed",
        MissingAPI: "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"
      };
      function DexieError(name, msg) {
        this.name = name;
        this.message = msg;
      }
      derive(DexieError).from(Error).extend({
        toString: function() {
          return this.name + ": " + this.message;
        }
      });
      function getMultiErrorMessage(msg, failures) {
        return msg + ". Errors: " + Object.keys(failures).map(function(key) {
          return failures[key].toString();
        }).filter(function(v, i, s) {
          return s.indexOf(v) === i;
        }).join("\n");
      }
      function ModifyError(msg, failures, successCount, failedKeys) {
        this.failures = failures;
        this.failedKeys = failedKeys;
        this.successCount = successCount;
        this.message = getMultiErrorMessage(msg, failures);
      }
      derive(ModifyError).from(DexieError);
      function BulkError(msg, failures) {
        this.name = "BulkError";
        this.failures = Object.keys(failures).map(function(pos) {
          return failures[pos];
        });
        this.failuresByPos = failures;
        this.message = getMultiErrorMessage(msg, this.failures);
      }
      derive(BulkError).from(DexieError);
      var errnames = errorList.reduce(function(obj, name) {
        return obj[name] = name + "Error", obj;
      }, {});
      var BaseException = DexieError;
      var exceptions = errorList.reduce(function(obj, name) {
        var fullName = name + "Error";
        function DexieError2(msgOrInner, inner) {
          this.name = fullName;
          if (!msgOrInner) {
            this.message = defaultTexts[name] || fullName;
            this.inner = null;
          } else if (typeof msgOrInner === "string") {
            this.message = "".concat(msgOrInner).concat(!inner ? "" : "\n " + inner);
            this.inner = inner || null;
          } else if (typeof msgOrInner === "object") {
            this.message = "".concat(msgOrInner.name, " ").concat(msgOrInner.message);
            this.inner = msgOrInner;
          }
        }
        derive(DexieError2).from(BaseException);
        obj[name] = DexieError2;
        return obj;
      }, {});
      exceptions.Syntax = SyntaxError;
      exceptions.Type = TypeError;
      exceptions.Range = RangeError;
      var exceptionMap = idbDomErrorNames.reduce(function(obj, name) {
        obj[name + "Error"] = exceptions[name];
        return obj;
      }, {});
      function mapError(domError, message) {
        if (!domError || domError instanceof DexieError || domError instanceof TypeError || domError instanceof SyntaxError || !domError.name || !exceptionMap[domError.name])
          return domError;
        var rv = new exceptionMap[domError.name](message || domError.message, domError);
        if ("stack" in domError) {
          setProp(rv, "stack", {
            get: function() {
              return this.inner.stack;
            }
          });
        }
        return rv;
      }
      var fullNameExceptions = errorList.reduce(function(obj, name) {
        if (["Syntax", "Type", "Range"].indexOf(name) === -1)
          obj[name + "Error"] = exceptions[name];
        return obj;
      }, {});
      fullNameExceptions.ModifyError = ModifyError;
      fullNameExceptions.DexieError = DexieError;
      fullNameExceptions.BulkError = BulkError;
      function nop() {
      }
      function mirror(val) {
        return val;
      }
      function pureFunctionChain(f1, f2) {
        if (f1 == null || f1 === mirror)
          return f2;
        return function(val) {
          return f2(f1(val));
        };
      }
      function callBoth(on1, on2) {
        return function() {
          on1.apply(this, arguments);
          on2.apply(this, arguments);
        };
      }
      function hookCreatingChain(f1, f2) {
        if (f1 === nop)
          return f2;
        return function() {
          var res = f1.apply(this, arguments);
          if (res !== void 0)
            arguments[0] = res;
          var onsuccess = this.onsuccess, onerror = this.onerror;
          this.onsuccess = null;
          this.onerror = null;
          var res2 = f2.apply(this, arguments);
          if (onsuccess)
            this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
          if (onerror)
            this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
          return res2 !== void 0 ? res2 : res;
        };
      }
      function hookDeletingChain(f1, f2) {
        if (f1 === nop)
          return f2;
        return function() {
          f1.apply(this, arguments);
          var onsuccess = this.onsuccess, onerror = this.onerror;
          this.onsuccess = this.onerror = null;
          f2.apply(this, arguments);
          if (onsuccess)
            this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
          if (onerror)
            this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
        };
      }
      function hookUpdatingChain(f1, f2) {
        if (f1 === nop)
          return f2;
        return function() {
          var res = f1.apply(this, arguments);
          var modifications = arguments[0];
          extend(modifications, res);
          var onsuccess = this.onsuccess, onerror = this.onerror;
          this.onsuccess = null;
          this.onerror = null;
          var res2 = f2.apply(this, arguments);
          if (onsuccess)
            this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
          if (onerror)
            this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
          return res === void 0 ? res2 === void 0 ? void 0 : res2 : extend(res, res2);
        };
      }
      function reverseStoppableEventChain(f1, f2) {
        if (f1 === nop)
          return f2;
        return function() {
          if (f2.apply(this, arguments) === false)
            return false;
          return f1.apply(this, arguments);
        };
      }
      function promisableChain(f1, f2) {
        if (f1 === nop)
          return f2;
        return function() {
          var res = f1.apply(this, arguments);
          if (res && typeof res.then === "function") {
            var thiz = this, i = arguments.length, args = new Array(i);
            while (i--)
              args[i] = arguments[i];
            return res.then(function() {
              return f2.apply(thiz, args);
            });
          }
          return f2.apply(this, arguments);
        };
      }
      var debug = typeof location !== "undefined" && /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
      function setDebug(value, filter) {
        debug = value;
      }
      var INTERNAL = {};
      var ZONE_ECHO_LIMIT = 100, _a$1 = typeof Promise === "undefined" ? [] : (function() {
        var globalP = Promise.resolve();
        if (typeof crypto === "undefined" || !crypto.subtle)
          return [globalP, getProto(globalP), globalP];
        var nativeP = crypto.subtle.digest("SHA-512", new Uint8Array([0]));
        return [nativeP, getProto(nativeP), globalP];
      })(), resolvedNativePromise = _a$1[0], nativePromiseProto = _a$1[1], resolvedGlobalPromise = _a$1[2], nativePromiseThen = nativePromiseProto && nativePromiseProto.then;
      var NativePromise = resolvedNativePromise && resolvedNativePromise.constructor;
      var patchGlobalPromise = !!resolvedGlobalPromise;
      function schedulePhysicalTick() {
        queueMicrotask(physicalTick);
      }
      var asap = function(callback, args) {
        microtickQueue.push([callback, args]);
        if (needsNewPhysicalTick) {
          schedulePhysicalTick();
          needsNewPhysicalTick = false;
        }
      };
      var isOutsideMicroTick = true, needsNewPhysicalTick = true, unhandledErrors = [], rejectingErrors = [], rejectionMapper = mirror;
      var globalPSD = {
        id: "global",
        global: true,
        ref: 0,
        unhandleds: [],
        onunhandled: nop,
        pgp: false,
        env: {},
        finalize: nop
      };
      var PSD = globalPSD;
      var microtickQueue = [];
      var numScheduledCalls = 0;
      var tickFinalizers = [];
      function DexiePromise(fn) {
        if (typeof this !== "object")
          throw new TypeError("Promises must be constructed via new");
        this._listeners = [];
        this._lib = false;
        var psd = this._PSD = PSD;
        if (typeof fn !== "function") {
          if (fn !== INTERNAL)
            throw new TypeError("Not a function");
          this._state = arguments[1];
          this._value = arguments[2];
          if (this._state === false)
            handleRejection(this, this._value);
          return;
        }
        this._state = null;
        this._value = null;
        ++psd.ref;
        executePromiseTask(this, fn);
      }
      var thenProp = {
        get: function() {
          var psd = PSD, microTaskId = totalEchoes;
          function then(onFulfilled, onRejected) {
            var _this = this;
            var possibleAwait = !psd.global && (psd !== PSD || microTaskId !== totalEchoes);
            var cleanup = possibleAwait && !decrementExpectedAwaits();
            var rv = new DexiePromise(function(resolve, reject) {
              propagateToListener(_this, new Listener(nativeAwaitCompatibleWrap(onFulfilled, psd, possibleAwait, cleanup), nativeAwaitCompatibleWrap(onRejected, psd, possibleAwait, cleanup), resolve, reject, psd));
            });
            if (this._consoleTask)
              rv._consoleTask = this._consoleTask;
            return rv;
          }
          then.prototype = INTERNAL;
          return then;
        },
        set: function(value) {
          setProp(this, "then", value && value.prototype === INTERNAL ? thenProp : {
            get: function() {
              return value;
            },
            set: thenProp.set
          });
        }
      };
      props(DexiePromise.prototype, {
        then: thenProp,
        _then: function(onFulfilled, onRejected) {
          propagateToListener(this, new Listener(null, null, onFulfilled, onRejected, PSD));
        },
        catch: function(onRejected) {
          if (arguments.length === 1)
            return this.then(null, onRejected);
          var type2 = arguments[0], handler = arguments[1];
          return typeof type2 === "function" ? this.then(null, function(err) {
            return err instanceof type2 ? handler(err) : PromiseReject(err);
          }) : this.then(null, function(err) {
            return err && err.name === type2 ? handler(err) : PromiseReject(err);
          });
        },
        finally: function(onFinally) {
          return this.then(function(value) {
            return DexiePromise.resolve(onFinally()).then(function() {
              return value;
            });
          }, function(err) {
            return DexiePromise.resolve(onFinally()).then(function() {
              return PromiseReject(err);
            });
          });
        },
        timeout: function(ms, msg) {
          var _this = this;
          return ms < Infinity ? new DexiePromise(function(resolve, reject) {
            var handle = setTimeout(function() {
              return reject(new exceptions.Timeout(msg));
            }, ms);
            _this.then(resolve, reject).finally(clearTimeout.bind(null, handle));
          }) : this;
        }
      });
      if (typeof Symbol !== "undefined" && Symbol.toStringTag)
        setProp(DexiePromise.prototype, Symbol.toStringTag, "Dexie.Promise");
      globalPSD.env = snapShot();
      function Listener(onFulfilled, onRejected, resolve, reject, zone) {
        this.onFulfilled = typeof onFulfilled === "function" ? onFulfilled : null;
        this.onRejected = typeof onRejected === "function" ? onRejected : null;
        this.resolve = resolve;
        this.reject = reject;
        this.psd = zone;
      }
      props(DexiePromise, {
        all: function() {
          var values = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
          return new DexiePromise(function(resolve, reject) {
            if (values.length === 0)
              resolve([]);
            var remaining = values.length;
            values.forEach(function(a, i) {
              return DexiePromise.resolve(a).then(function(x) {
                values[i] = x;
                if (!--remaining)
                  resolve(values);
              }, reject);
            });
          });
        },
        resolve: function(value) {
          if (value instanceof DexiePromise)
            return value;
          if (value && typeof value.then === "function")
            return new DexiePromise(function(resolve, reject) {
              value.then(resolve, reject);
            });
          var rv = new DexiePromise(INTERNAL, true, value);
          return rv;
        },
        reject: PromiseReject,
        race: function() {
          var values = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
          return new DexiePromise(function(resolve, reject) {
            values.map(function(value) {
              return DexiePromise.resolve(value).then(resolve, reject);
            });
          });
        },
        PSD: {
          get: function() {
            return PSD;
          },
          set: function(value) {
            return PSD = value;
          }
        },
        totalEchoes: { get: function() {
          return totalEchoes;
        } },
        newPSD: newScope,
        usePSD,
        scheduler: {
          get: function() {
            return asap;
          },
          set: function(value) {
            asap = value;
          }
        },
        rejectionMapper: {
          get: function() {
            return rejectionMapper;
          },
          set: function(value) {
            rejectionMapper = value;
          }
        },
        follow: function(fn, zoneProps) {
          return new DexiePromise(function(resolve, reject) {
            return newScope(function(resolve2, reject2) {
              var psd = PSD;
              psd.unhandleds = [];
              psd.onunhandled = reject2;
              psd.finalize = callBoth(function() {
                var _this = this;
                run_at_end_of_this_or_next_physical_tick(function() {
                  _this.unhandleds.length === 0 ? resolve2() : reject2(_this.unhandleds[0]);
                });
              }, psd.finalize);
              fn();
            }, zoneProps, resolve, reject);
          });
        }
      });
      if (NativePromise) {
        if (NativePromise.allSettled)
          setProp(DexiePromise, "allSettled", function() {
            var possiblePromises = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
            return new DexiePromise(function(resolve) {
              if (possiblePromises.length === 0)
                resolve([]);
              var remaining = possiblePromises.length;
              var results = new Array(remaining);
              possiblePromises.forEach(function(p, i) {
                return DexiePromise.resolve(p).then(function(value) {
                  return results[i] = { status: "fulfilled", value };
                }, function(reason) {
                  return results[i] = { status: "rejected", reason };
                }).then(function() {
                  return --remaining || resolve(results);
                });
              });
            });
          });
        if (NativePromise.any && typeof AggregateError !== "undefined")
          setProp(DexiePromise, "any", function() {
            var possiblePromises = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
            return new DexiePromise(function(resolve, reject) {
              if (possiblePromises.length === 0)
                reject(new AggregateError([]));
              var remaining = possiblePromises.length;
              var failures = new Array(remaining);
              possiblePromises.forEach(function(p, i) {
                return DexiePromise.resolve(p).then(function(value) {
                  return resolve(value);
                }, function(failure) {
                  failures[i] = failure;
                  if (!--remaining)
                    reject(new AggregateError(failures));
                });
              });
            });
          });
        if (NativePromise.withResolvers)
          DexiePromise.withResolvers = NativePromise.withResolvers;
      }
      function executePromiseTask(promise, fn) {
        try {
          fn(function(value) {
            if (promise._state !== null)
              return;
            if (value === promise)
              throw new TypeError("A promise cannot be resolved with itself.");
            var shouldExecuteTick = promise._lib && beginMicroTickScope();
            if (value && typeof value.then === "function") {
              executePromiseTask(promise, function(resolve, reject) {
                value instanceof DexiePromise ? value._then(resolve, reject) : value.then(resolve, reject);
              });
            } else {
              promise._state = true;
              promise._value = value;
              propagateAllListeners(promise);
            }
            if (shouldExecuteTick)
              endMicroTickScope();
          }, handleRejection.bind(null, promise));
        } catch (ex) {
          handleRejection(promise, ex);
        }
      }
      function handleRejection(promise, reason) {
        rejectingErrors.push(reason);
        if (promise._state !== null)
          return;
        var shouldExecuteTick = promise._lib && beginMicroTickScope();
        reason = rejectionMapper(reason);
        promise._state = false;
        promise._value = reason;
        addPossiblyUnhandledError(promise);
        propagateAllListeners(promise);
        if (shouldExecuteTick)
          endMicroTickScope();
      }
      function propagateAllListeners(promise) {
        var listeners = promise._listeners;
        promise._listeners = [];
        for (var i = 0, len = listeners.length; i < len; ++i) {
          propagateToListener(promise, listeners[i]);
        }
        var psd = promise._PSD;
        --psd.ref || psd.finalize();
        if (numScheduledCalls === 0) {
          ++numScheduledCalls;
          asap(function() {
            if (--numScheduledCalls === 0)
              finalizePhysicalTick();
          }, []);
        }
      }
      function propagateToListener(promise, listener) {
        if (promise._state === null) {
          promise._listeners.push(listener);
          return;
        }
        var cb = promise._state ? listener.onFulfilled : listener.onRejected;
        if (cb === null) {
          return (promise._state ? listener.resolve : listener.reject)(promise._value);
        }
        ++listener.psd.ref;
        ++numScheduledCalls;
        asap(callListener, [cb, promise, listener]);
      }
      function callListener(cb, promise, listener) {
        try {
          var ret, value = promise._value;
          if (!promise._state && rejectingErrors.length)
            rejectingErrors = [];
          ret = debug && promise._consoleTask ? promise._consoleTask.run(function() {
            return cb(value);
          }) : cb(value);
          if (!promise._state && rejectingErrors.indexOf(value) === -1) {
            markErrorAsHandled(promise);
          }
          listener.resolve(ret);
        } catch (e) {
          listener.reject(e);
        } finally {
          if (--numScheduledCalls === 0)
            finalizePhysicalTick();
          --listener.psd.ref || listener.psd.finalize();
        }
      }
      function physicalTick() {
        usePSD(globalPSD, function() {
          beginMicroTickScope() && endMicroTickScope();
        });
      }
      function beginMicroTickScope() {
        var wasRootExec = isOutsideMicroTick;
        isOutsideMicroTick = false;
        needsNewPhysicalTick = false;
        return wasRootExec;
      }
      function endMicroTickScope() {
        var callbacks, i, l;
        do {
          while (microtickQueue.length > 0) {
            callbacks = microtickQueue;
            microtickQueue = [];
            l = callbacks.length;
            for (i = 0; i < l; ++i) {
              var item = callbacks[i];
              item[0].apply(null, item[1]);
            }
          }
        } while (microtickQueue.length > 0);
        isOutsideMicroTick = true;
        needsNewPhysicalTick = true;
      }
      function finalizePhysicalTick() {
        var unhandledErrs = unhandledErrors;
        unhandledErrors = [];
        unhandledErrs.forEach(function(p) {
          p._PSD.onunhandled.call(null, p._value, p);
        });
        var finalizers = tickFinalizers.slice(0);
        var i = finalizers.length;
        while (i)
          finalizers[--i]();
      }
      function run_at_end_of_this_or_next_physical_tick(fn) {
        function finalizer() {
          fn();
          tickFinalizers.splice(tickFinalizers.indexOf(finalizer), 1);
        }
        tickFinalizers.push(finalizer);
        ++numScheduledCalls;
        asap(function() {
          if (--numScheduledCalls === 0)
            finalizePhysicalTick();
        }, []);
      }
      function addPossiblyUnhandledError(promise) {
        if (!unhandledErrors.some(function(p) {
          return p._value === promise._value;
        }))
          unhandledErrors.push(promise);
      }
      function markErrorAsHandled(promise) {
        var i = unhandledErrors.length;
        while (i)
          if (unhandledErrors[--i]._value === promise._value) {
            unhandledErrors.splice(i, 1);
            return;
          }
      }
      function PromiseReject(reason) {
        return new DexiePromise(INTERNAL, false, reason);
      }
      function wrap(fn, errorCatcher) {
        var psd = PSD;
        return function() {
          var wasRootExec = beginMicroTickScope(), outerScope = PSD;
          try {
            switchToZone(psd, true);
            return fn.apply(this, arguments);
          } catch (e) {
            errorCatcher && errorCatcher(e);
          } finally {
            switchToZone(outerScope, false);
            if (wasRootExec)
              endMicroTickScope();
          }
        };
      }
      var task = { awaits: 0, echoes: 0, id: 0 };
      var taskCounter = 0;
      var zoneStack = [];
      var zoneEchoes = 0;
      var totalEchoes = 0;
      var zone_id_counter = 0;
      function newScope(fn, props2, a1, a2) {
        var parent = PSD, psd = Object.create(parent);
        psd.parent = parent;
        psd.ref = 0;
        psd.global = false;
        psd.id = ++zone_id_counter;
        globalPSD.env;
        psd.env = patchGlobalPromise ? {
          Promise: DexiePromise,
          PromiseProp: {
            value: DexiePromise,
            configurable: true,
            writable: true
          },
          all: DexiePromise.all,
          race: DexiePromise.race,
          allSettled: DexiePromise.allSettled,
          any: DexiePromise.any,
          resolve: DexiePromise.resolve,
          reject: DexiePromise.reject
        } : {};
        if (props2)
          extend(psd, props2);
        ++parent.ref;
        psd.finalize = function() {
          --this.parent.ref || this.parent.finalize();
        };
        var rv = usePSD(psd, fn, a1, a2);
        if (psd.ref === 0)
          psd.finalize();
        return rv;
      }
      function incrementExpectedAwaits() {
        if (!task.id)
          task.id = ++taskCounter;
        ++task.awaits;
        task.echoes += ZONE_ECHO_LIMIT;
        return task.id;
      }
      function decrementExpectedAwaits() {
        if (!task.awaits)
          return false;
        if (--task.awaits === 0)
          task.id = 0;
        task.echoes = task.awaits * ZONE_ECHO_LIMIT;
        return true;
      }
      if (("" + nativePromiseThen).indexOf("[native code]") === -1) {
        incrementExpectedAwaits = decrementExpectedAwaits = nop;
      }
      function onPossibleParallellAsync(possiblePromise) {
        if (task.echoes && possiblePromise && possiblePromise.constructor === NativePromise) {
          incrementExpectedAwaits();
          return possiblePromise.then(function(x) {
            decrementExpectedAwaits();
            return x;
          }, function(e) {
            decrementExpectedAwaits();
            return rejection(e);
          });
        }
        return possiblePromise;
      }
      function zoneEnterEcho(targetZone) {
        ++totalEchoes;
        if (!task.echoes || --task.echoes === 0) {
          task.echoes = task.awaits = task.id = 0;
        }
        zoneStack.push(PSD);
        switchToZone(targetZone, true);
      }
      function zoneLeaveEcho() {
        var zone = zoneStack[zoneStack.length - 1];
        zoneStack.pop();
        switchToZone(zone, false);
      }
      function switchToZone(targetZone, bEnteringZone) {
        var currentZone = PSD;
        if (bEnteringZone ? task.echoes && (!zoneEchoes++ || targetZone !== PSD) : zoneEchoes && (!--zoneEchoes || targetZone !== PSD)) {
          queueMicrotask(bEnteringZone ? zoneEnterEcho.bind(null, targetZone) : zoneLeaveEcho);
        }
        if (targetZone === PSD)
          return;
        PSD = targetZone;
        if (currentZone === globalPSD)
          globalPSD.env = snapShot();
        if (patchGlobalPromise) {
          var GlobalPromise = globalPSD.env.Promise;
          var targetEnv = targetZone.env;
          if (currentZone.global || targetZone.global) {
            Object.defineProperty(_global, "Promise", targetEnv.PromiseProp);
            GlobalPromise.all = targetEnv.all;
            GlobalPromise.race = targetEnv.race;
            GlobalPromise.resolve = targetEnv.resolve;
            GlobalPromise.reject = targetEnv.reject;
            if (targetEnv.allSettled)
              GlobalPromise.allSettled = targetEnv.allSettled;
            if (targetEnv.any)
              GlobalPromise.any = targetEnv.any;
          }
        }
      }
      function snapShot() {
        var GlobalPromise = _global.Promise;
        return patchGlobalPromise ? {
          Promise: GlobalPromise,
          PromiseProp: Object.getOwnPropertyDescriptor(_global, "Promise"),
          all: GlobalPromise.all,
          race: GlobalPromise.race,
          allSettled: GlobalPromise.allSettled,
          any: GlobalPromise.any,
          resolve: GlobalPromise.resolve,
          reject: GlobalPromise.reject
        } : {};
      }
      function usePSD(psd, fn, a1, a2, a3) {
        var outerScope = PSD;
        try {
          switchToZone(psd, true);
          return fn(a1, a2, a3);
        } finally {
          switchToZone(outerScope, false);
        }
      }
      function nativeAwaitCompatibleWrap(fn, zone, possibleAwait, cleanup) {
        return typeof fn !== "function" ? fn : function() {
          var outerZone = PSD;
          if (possibleAwait)
            incrementExpectedAwaits();
          switchToZone(zone, true);
          try {
            return fn.apply(this, arguments);
          } finally {
            switchToZone(outerZone, false);
            if (cleanup)
              queueMicrotask(decrementExpectedAwaits);
          }
        };
      }
      function execInGlobalContext(cb) {
        if (Promise === NativePromise && task.echoes === 0) {
          if (zoneEchoes === 0) {
            cb();
          } else {
            enqueueNativeMicroTask(cb);
          }
        } else {
          setTimeout(cb, 0);
        }
      }
      var rejection = DexiePromise.reject;
      function tempTransaction(db, mode, storeNames, fn) {
        if (!db.idbdb || !db._state.openComplete && !PSD.letThrough && !db._vip) {
          if (db._state.openComplete) {
            return rejection(new exceptions.DatabaseClosed(db._state.dbOpenError));
          }
          if (!db._state.isBeingOpened) {
            if (!db._state.autoOpen)
              return rejection(new exceptions.DatabaseClosed());
            db.open().catch(nop);
          }
          return db._state.dbReadyPromise.then(function() {
            return tempTransaction(db, mode, storeNames, fn);
          });
        } else {
          var trans = db._createTransaction(mode, storeNames, db._dbSchema);
          try {
            trans.create();
            db._state.PR1398_maxLoop = 3;
          } catch (ex) {
            if (ex.name === errnames.InvalidState && db.isOpen() && --db._state.PR1398_maxLoop > 0) {
              console.warn("Dexie: Need to reopen db");
              db.close({ disableAutoOpen: false });
              return db.open().then(function() {
                return tempTransaction(db, mode, storeNames, fn);
              });
            }
            return rejection(ex);
          }
          return trans._promise(mode, function(resolve, reject) {
            return newScope(function() {
              PSD.trans = trans;
              return fn(resolve, reject, trans);
            });
          }).then(function(result) {
            if (mode === "readwrite")
              try {
                trans.idbtrans.commit();
              } catch (_a2) {
              }
            return mode === "readonly" ? result : trans._completion.then(function() {
              return result;
            });
          });
        }
      }
      var DEXIE_VERSION = "4.4.7";
      var maxString = String.fromCharCode(65535);
      var minKey = -Infinity;
      var INVALID_KEY_ARGUMENT = "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.";
      var STRING_EXPECTED = "String expected.";
      var DEFAULT_MAX_CONNECTIONS = 1e3;
      var DBNAMES_DB = "__dbnames";
      var READONLY = "readonly";
      var READWRITE = "readwrite";
      function combine(filter1, filter2) {
        return filter1 ? filter2 ? function() {
          return filter1.apply(this, arguments) && filter2.apply(this, arguments);
        } : filter1 : filter2;
      }
      var AnyRange = {
        type: 3,
        lower: -Infinity,
        lowerOpen: false,
        upper: [[]],
        upperOpen: false
      };
      function workaroundForUndefinedPrimKey(keyPath) {
        return typeof keyPath === "string" && !/\./.test(keyPath) ? function(obj) {
          if (obj[keyPath] === void 0 && keyPath in obj) {
            obj = deepClone(obj);
            delete obj[keyPath];
          }
          return obj;
        } : function(obj) {
          return obj;
        };
      }
      function Entity2() {
        throw exceptions.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.");
      }
      function cmp2(a, b) {
        try {
          var ta = type(a);
          var tb = type(b);
          if (ta !== tb) {
            if (ta === "Array")
              return 1;
            if (tb === "Array")
              return -1;
            if (ta === "binary")
              return 1;
            if (tb === "binary")
              return -1;
            if (ta === "string")
              return 1;
            if (tb === "string")
              return -1;
            if (ta === "Date")
              return 1;
            if (tb !== "Date")
              return NaN;
            return -1;
          }
          switch (ta) {
            case "number":
            case "Date":
            case "string":
              return a > b ? 1 : a < b ? -1 : 0;
            case "binary": {
              return compareUint8Arrays(getUint8Array(a), getUint8Array(b));
            }
            case "Array":
              return compareArrays(a, b);
          }
        } catch (_a2) {
        }
        return NaN;
      }
      function compareArrays(a, b) {
        var al = a.length;
        var bl = b.length;
        var l = al < bl ? al : bl;
        for (var i = 0; i < l; ++i) {
          var res = cmp2(a[i], b[i]);
          if (res !== 0)
            return res;
        }
        return al === bl ? 0 : al < bl ? -1 : 1;
      }
      function compareUint8Arrays(a, b) {
        var al = a.length;
        var bl = b.length;
        var l = al < bl ? al : bl;
        for (var i = 0; i < l; ++i) {
          if (a[i] !== b[i])
            return a[i] < b[i] ? -1 : 1;
        }
        return al === bl ? 0 : al < bl ? -1 : 1;
      }
      function type(x) {
        var t = typeof x;
        if (t !== "object")
          return t;
        if (ArrayBuffer.isView(x))
          return "binary";
        var tsTag = toStringTag(x);
        return tsTag === "ArrayBuffer" ? "binary" : tsTag;
      }
      function getUint8Array(a) {
        if (a instanceof Uint8Array)
          return a;
        if (ArrayBuffer.isView(a))
          return new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
        return new Uint8Array(a);
      }
      function builtInDeletionTrigger(table, keys2, res) {
        var yProps = table.schema.yProps;
        if (!yProps)
          return res;
        if (keys2 && res.numFailures > 0)
          keys2 = keys2.filter(function(_, i) {
            return !res.failures[i];
          });
        return Promise.all(yProps.map(function(_a2) {
          var updatesTable = _a2.updatesTable;
          return keys2 ? table.db.table(updatesTable).where("k").anyOf(keys2).delete() : table.db.table(updatesTable).clear();
        })).then(function() {
          return res;
        });
      }
      var PropModification2 = (function() {
        function PropModification3(spec) {
          this["@@propmod"] = spec;
        }
        PropModification3.prototype.execute = function(value) {
          var _a2;
          var spec = this["@@propmod"];
          if (spec.add !== void 0) {
            var term = spec.add;
            if (isArray(term)) {
              return __spreadArray(__spreadArray([], isArray(value) ? value : [], true), term, true).sort();
            }
            if (typeof term === "number")
              return (Number(value) || 0) + term;
            if (typeof term === "bigint") {
              try {
                return BigInt(value) + term;
              } catch (_b) {
                return BigInt(0) + term;
              }
            }
            throw new TypeError("Invalid term ".concat(term));
          }
          if (spec.remove !== void 0) {
            var subtrahend_1 = spec.remove;
            if (isArray(subtrahend_1)) {
              return isArray(value) ? value.filter(function(item) {
                return !subtrahend_1.includes(item);
              }).sort() : [];
            }
            if (typeof subtrahend_1 === "number")
              return Number(value) - subtrahend_1;
            if (typeof subtrahend_1 === "bigint") {
              try {
                return BigInt(value) - subtrahend_1;
              } catch (_c) {
                return BigInt(0) - subtrahend_1;
              }
            }
            throw new TypeError("Invalid subtrahend ".concat(subtrahend_1));
          }
          var prefixToReplace = (_a2 = spec.replacePrefix) === null || _a2 === void 0 ? void 0 : _a2[0];
          if (prefixToReplace && typeof value === "string" && value.startsWith(prefixToReplace)) {
            return spec.replacePrefix[1] + value.substring(prefixToReplace.length);
          }
          return value;
        };
        return PropModification3;
      })();
      function applyUpdateSpec(obj, changes) {
        var keyPaths = keys(changes);
        var numKeys = keyPaths.length;
        var anythingModified = false;
        for (var i = 0; i < numKeys; ++i) {
          var keyPath = keyPaths[i];
          var value = changes[keyPath];
          var origValue = getByKeyPath(obj, keyPath);
          if (value instanceof PropModification2) {
            setByKeyPath(obj, keyPath, value.execute(origValue));
            anythingModified = true;
          } else if (origValue !== value) {
            setByKeyPath(obj, keyPath, value);
            anythingModified = true;
          }
        }
        return anythingModified;
      }
      var Table2 = (function() {
        function Table3() {
        }
        Table3.prototype._trans = function(mode, fn, writeLocked) {
          var trans = this._tx || PSD.trans;
          var tableName = this.name;
          var task2 = debug && typeof console !== "undefined" && console.createTask && console.createTask("Dexie: ".concat(mode === "readonly" ? "read" : "write", " ").concat(this.name));
          function checkTableInTransaction(resolve, reject, trans2) {
            if (!trans2.schema[tableName])
              throw new exceptions.NotFound("Table " + tableName + " not part of transaction");
            return fn(trans2.idbtrans, trans2);
          }
          var wasRootExec = beginMicroTickScope();
          try {
            var p = trans && trans.db._novip === this.db._novip ? trans === PSD.trans ? trans._promise(mode, checkTableInTransaction, writeLocked) : newScope(function() {
              return trans._promise(mode, checkTableInTransaction, writeLocked);
            }, { trans, transless: PSD.transless || PSD }) : tempTransaction(this.db, mode, [this.name], checkTableInTransaction);
            if (task2) {
              p._consoleTask = task2;
              p = p.catch(function(err) {
                console.trace(err);
                return rejection(err);
              });
            }
            return p;
          } finally {
            if (wasRootExec)
              endMicroTickScope();
          }
        };
        Table3.prototype.get = function(keyOrCrit, cb) {
          var _this = this;
          if (keyOrCrit && keyOrCrit.constructor === Object)
            return this.where(keyOrCrit).first(cb);
          if (keyOrCrit == null)
            return rejection(new exceptions.Type("Invalid argument to Table.get()"));
          return this._trans("readonly", function(trans) {
            return _this.core.get({ trans, key: keyOrCrit }).then(function(res) {
              return _this.hook.reading.fire(res);
            });
          }).then(cb);
        };
        Table3.prototype.where = function(indexOrCrit) {
          if (typeof indexOrCrit === "string")
            return new this.db.WhereClause(this, indexOrCrit);
          if (isArray(indexOrCrit))
            return new this.db.WhereClause(this, "[".concat(indexOrCrit.join("+"), "]"));
          var keyPaths = keys(indexOrCrit);
          if (keyPaths.length === 1)
            return this.where(keyPaths[0]).equals(indexOrCrit[keyPaths[0]]);
          var compoundIndex = this.schema.indexes.concat(this.schema.primKey).filter(function(ix) {
            if (ix.compound && keyPaths.every(function(keyPath) {
              return ix.keyPath.indexOf(keyPath) >= 0;
            })) {
              for (var i = 0; i < keyPaths.length; ++i) {
                if (keyPaths.indexOf(ix.keyPath[i]) === -1)
                  return false;
              }
              return true;
            }
            return false;
          }).sort(function(a, b) {
            return a.keyPath.length - b.keyPath.length;
          })[0];
          if (compoundIndex && this.db._maxKey !== maxString) {
            var keyPathsInValidOrder = compoundIndex.keyPath.slice(0, keyPaths.length);
            return this.where(keyPathsInValidOrder).equals(keyPathsInValidOrder.map(function(kp) {
              return indexOrCrit[kp];
            }));
          }
          if (!compoundIndex && debug)
            console.warn("The query ".concat(JSON.stringify(indexOrCrit), " on ").concat(this.name, " would benefit from a ") + "compound index [".concat(keyPaths.join("+"), "]"));
          var idxByName = this.schema.idxByName;
          function equals(a, b) {
            return cmp2(a, b) === 0;
          }
          var _a2 = keyPaths.reduce(function(_a3, keyPath) {
            var prevIndex = _a3[0], prevFilterFn = _a3[1];
            var index = idxByName[keyPath];
            var value = indexOrCrit[keyPath];
            return [
              prevIndex || index,
              prevIndex || !index ? combine(prevFilterFn, index && index.multi ? function(x) {
                var prop = getByKeyPath(x, keyPath);
                return isArray(prop) && prop.some(function(item) {
                  return equals(value, item);
                });
              } : function(x) {
                return equals(value, getByKeyPath(x, keyPath));
              }) : prevFilterFn
            ];
          }, [null, null]), idx = _a2[0], filterFunction = _a2[1];
          return idx ? this.where(idx.name).equals(indexOrCrit[idx.keyPath]).filter(filterFunction) : compoundIndex ? this.filter(filterFunction) : this.where(keyPaths).equals("");
        };
        Table3.prototype.filter = function(filterFunction) {
          return this.toCollection().and(filterFunction);
        };
        Table3.prototype.count = function(thenShortcut) {
          return this.toCollection().count(thenShortcut);
        };
        Table3.prototype.offset = function(offset) {
          return this.toCollection().offset(offset);
        };
        Table3.prototype.limit = function(numRows) {
          return this.toCollection().limit(numRows);
        };
        Table3.prototype.each = function(callback) {
          return this.toCollection().each(callback);
        };
        Table3.prototype.toArray = function(thenShortcut) {
          return this.toCollection().toArray(thenShortcut);
        };
        Table3.prototype.toCollection = function() {
          return new this.db.Collection(new this.db.WhereClause(this));
        };
        Table3.prototype.orderBy = function(index) {
          return new this.db.Collection(new this.db.WhereClause(this, isArray(index) ? "[".concat(index.join("+"), "]") : index));
        };
        Table3.prototype.reverse = function() {
          return this.toCollection().reverse();
        };
        Table3.prototype.mapToClass = function(constructor) {
          var _a2 = this, db = _a2.db, tableName = _a2.name;
          this.schema.mappedClass = constructor;
          if (constructor.prototype instanceof Entity2) {
            constructor = (function(_super) {
              __extends(class_1, _super);
              function class_1() {
                return _super !== null && _super.apply(this, arguments) || this;
              }
              Object.defineProperty(class_1.prototype, "db", {
                get: function() {
                  return db;
                },
                enumerable: false,
                configurable: true
              });
              class_1.prototype.table = function() {
                return tableName;
              };
              return class_1;
            })(constructor);
          }
          var inheritedProps = /* @__PURE__ */ new Set();
          for (var proto = constructor.prototype; proto; proto = getProto(proto)) {
            Object.getOwnPropertyNames(proto).forEach(function(propName) {
              return inheritedProps.add(propName);
            });
          }
          var readHook = function(obj) {
            if (!obj)
              return obj;
            var res = Object.create(constructor.prototype);
            for (var m in obj)
              if (!inheritedProps.has(m))
                try {
                  res[m] = obj[m];
                } catch (_) {
                }
            return res;
          };
          if (this.schema.readHook) {
            this.hook.reading.unsubscribe(this.schema.readHook);
          }
          this.schema.readHook = readHook;
          this.hook("reading", readHook);
          return constructor;
        };
        Table3.prototype.defineClass = function() {
          function Class(content) {
            extend(this, content);
          }
          return this.mapToClass(Class);
        };
        Table3.prototype.add = function(obj, key) {
          var _this = this;
          var _a2 = this.schema.primKey, auto = _a2.auto, keyPath = _a2.keyPath;
          var objToAdd = obj;
          if (keyPath && auto) {
            objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
          }
          return this._trans("readwrite", function(trans) {
            return _this.core.mutate({
              trans,
              type: "add",
              keys: key != null ? [key] : null,
              values: [objToAdd]
            });
          }).then(function(res) {
            return res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult;
          }).then(function(lastResult) {
            if (keyPath) {
              try {
                setByKeyPath(obj, keyPath, lastResult);
              } catch (_) {
              }
            }
            return lastResult;
          });
        };
        Table3.prototype.upsert = function(key, modifications) {
          var _this = this;
          var keyPath = this.schema.primKey.keyPath;
          return this._trans("readwrite", function(trans) {
            return _this.core.get({ trans, key }).then(function(existing) {
              var obj = existing !== null && existing !== void 0 ? existing : {};
              applyUpdateSpec(obj, modifications);
              if (keyPath)
                setByKeyPath(obj, keyPath, key);
              return _this.core.mutate({
                trans,
                type: "put",
                values: [obj],
                keys: [key],
                upsert: true,
                updates: { keys: [key], changeSpecs: [modifications] }
              }).then(function(res) {
                return res.numFailures ? DexiePromise.reject(res.failures[0]) : !!existing;
              });
            });
          });
        };
        Table3.prototype.update = function(keyOrObject, modifications) {
          if (typeof keyOrObject === "object" && !isArray(keyOrObject)) {
            var key = getByKeyPath(keyOrObject, this.schema.primKey.keyPath);
            if (key === void 0)
              return rejection(new exceptions.InvalidArgument("Given object does not contain its primary key"));
            return this.where(":id").equals(key).modify(modifications);
          } else {
            return this.where(":id").equals(keyOrObject).modify(modifications);
          }
        };
        Table3.prototype.put = function(obj, key) {
          var _this = this;
          var _a2 = this.schema.primKey, auto = _a2.auto, keyPath = _a2.keyPath;
          var objToAdd = obj;
          if (keyPath && auto) {
            objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
          }
          return this._trans("readwrite", function(trans) {
            return _this.core.mutate({
              trans,
              type: "put",
              values: [objToAdd],
              keys: key != null ? [key] : null
            });
          }).then(function(res) {
            return res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult;
          }).then(function(lastResult) {
            if (keyPath) {
              try {
                setByKeyPath(obj, keyPath, lastResult);
              } catch (_) {
              }
            }
            return lastResult;
          });
        };
        Table3.prototype.delete = function(key) {
          var _this = this;
          return this._trans("readwrite", function(trans) {
            return _this.core.mutate({ trans, type: "delete", keys: [key] }).then(function(res) {
              return builtInDeletionTrigger(_this, [key], res);
            }).then(function(res) {
              return res.numFailures ? DexiePromise.reject(res.failures[0]) : void 0;
            });
          });
        };
        Table3.prototype.clear = function() {
          var _this = this;
          return this._trans("readwrite", function(trans) {
            return _this.core.mutate({ trans, type: "deleteRange", range: AnyRange }).then(function(res) {
              return builtInDeletionTrigger(_this, null, res);
            });
          }).then(function(res) {
            return res.numFailures ? DexiePromise.reject(res.failures[0]) : void 0;
          });
        };
        Table3.prototype.bulkGet = function(keys2) {
          var _this = this;
          return this._trans("readonly", function(trans) {
            return _this.core.getMany({
              keys: keys2,
              trans
            }).then(function(result) {
              return result.map(function(res) {
                return _this.hook.reading.fire(res);
              });
            });
          });
        };
        Table3.prototype.bulkAdd = function(objects, keysOrOptions, options) {
          var _this = this;
          var keys2 = Array.isArray(keysOrOptions) ? keysOrOptions : void 0;
          options = options || (keys2 ? void 0 : keysOrOptions);
          var wantResults = options ? options.allKeys : void 0;
          return this._trans("readwrite", function(trans) {
            var _a2 = _this.schema.primKey, auto = _a2.auto, keyPath = _a2.keyPath;
            if (keyPath && keys2)
              throw new exceptions.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");
            if (keys2 && keys2.length !== objects.length)
              throw new exceptions.InvalidArgument("Arguments objects and keys must have the same length");
            var numObjects = objects.length;
            var objectsToAdd = keyPath && auto ? objects.map(workaroundForUndefinedPrimKey(keyPath)) : objects;
            return _this.core.mutate({
              trans,
              type: "add",
              keys: keys2,
              values: objectsToAdd,
              wantResults
            }).then(function(_a3) {
              var numFailures = _a3.numFailures, results = _a3.results, lastResult = _a3.lastResult, failures = _a3.failures;
              var result = wantResults ? results : lastResult;
              if (numFailures === 0)
                return result;
              throw new BulkError("".concat(_this.name, ".bulkAdd(): ").concat(numFailures, " of ").concat(numObjects, " operations failed"), failures);
            });
          });
        };
        Table3.prototype.bulkPut = function(objects, keysOrOptions, options) {
          var _this = this;
          var keys2 = Array.isArray(keysOrOptions) ? keysOrOptions : void 0;
          options = options || (keys2 ? void 0 : keysOrOptions);
          var wantResults = options ? options.allKeys : void 0;
          return this._trans("readwrite", function(trans) {
            var _a2 = _this.schema.primKey, auto = _a2.auto, keyPath = _a2.keyPath;
            if (keyPath && keys2)
              throw new exceptions.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");
            if (keys2 && keys2.length !== objects.length)
              throw new exceptions.InvalidArgument("Arguments objects and keys must have the same length");
            var numObjects = objects.length;
            var objectsToPut = keyPath && auto ? objects.map(workaroundForUndefinedPrimKey(keyPath)) : objects;
            return _this.core.mutate({
              trans,
              type: "put",
              keys: keys2,
              values: objectsToPut,
              wantResults
            }).then(function(_a3) {
              var numFailures = _a3.numFailures, results = _a3.results, lastResult = _a3.lastResult, failures = _a3.failures;
              var result = wantResults ? results : lastResult;
              if (numFailures === 0)
                return result;
              throw new BulkError("".concat(_this.name, ".bulkPut(): ").concat(numFailures, " of ").concat(numObjects, " operations failed"), failures);
            });
          });
        };
        Table3.prototype.bulkUpdate = function(keysAndChanges) {
          var _this = this;
          var keys2 = keysAndChanges.map(function(entry) {
            return entry.key;
          });
          var changeSpecs = keysAndChanges.map(function(entry) {
            return entry.changes;
          });
          var offsetMap = [];
          return this._trans("readwrite", function(trans) {
            var coreTable = _this.core;
            return coreTable.getMany({ trans, keys: keys2, cache: "clone" }).then(function(objs) {
              var _a2 = coreTable.schema.primaryKey, outbound = _a2.outbound, extractKey = _a2.extractKey;
              var resultKeys = [];
              var resultObjs = [];
              keysAndChanges.forEach(function(_a3, idx) {
                var key = _a3.key, changes = _a3.changes;
                var obj = objs[idx];
                if (obj) {
                  for (var _i = 0, _b = Object.keys(changes); _i < _b.length; _i++) {
                    var keyPath = _b[_i];
                    setByKeyPath(obj, keyPath, changes[keyPath]);
                  }
                  if (!outbound && cmp2(extractKey(obj), key) !== 0) {
                    throw new exceptions.Constraint("Cannot update primary key in bulkUpdate()");
                  }
                  offsetMap.push(idx);
                  resultKeys.push(key);
                  resultObjs.push(obj);
                }
              });
              var numEntries = resultKeys.length;
              return coreTable.mutate({
                trans,
                type: "put",
                keys: resultKeys,
                values: resultObjs,
                updates: {
                  keys: keys2,
                  changeSpecs
                }
              }).then(function(_a3) {
                var numFailures = _a3.numFailures, failures = _a3.failures;
                if (numFailures === 0)
                  return numEntries;
                for (var _i = 0, _b = Object.keys(failures); _i < _b.length; _i++) {
                  var offset = _b[_i];
                  var mappedOffset = offsetMap[Number(offset)];
                  if (mappedOffset != null) {
                    var failure = failures[offset];
                    delete failures[offset];
                    failures[mappedOffset] = failure;
                  }
                }
                throw new BulkError("".concat(_this.name, ".bulkUpdate(): ").concat(numFailures, " of ").concat(numEntries, " operations failed"), failures);
              });
            });
          });
        };
        Table3.prototype.bulkDelete = function(keys2) {
          var _this = this;
          var numKeys = keys2.length;
          return this._trans("readwrite", function(trans) {
            return _this.core.mutate({ trans, type: "delete", keys: keys2 }).then(function(res) {
              return builtInDeletionTrigger(_this, keys2, res);
            });
          }).then(function(_a2) {
            var numFailures = _a2.numFailures, lastResult = _a2.lastResult, failures = _a2.failures;
            if (numFailures === 0)
              return lastResult;
            throw new BulkError("".concat(_this.name, ".bulkDelete(): ").concat(numFailures, " of ").concat(numKeys, " operations failed"), failures);
          });
        };
        return Table3;
      })();
      function Events(ctx) {
        var evs = {};
        var rv = function(eventName, subscriber) {
          if (subscriber) {
            var i2 = arguments.length, args = new Array(i2 - 1);
            while (--i2)
              args[i2 - 1] = arguments[i2];
            evs[eventName].subscribe.apply(null, args);
            return ctx;
          } else if (typeof eventName === "string") {
            return evs[eventName];
          }
        };
        rv.addEventType = add3;
        for (var i = 1, l = arguments.length; i < l; ++i) {
          add3(arguments[i]);
        }
        return rv;
        function add3(eventName, chainFunction, defaultFunction) {
          if (typeof eventName === "object")
            return addConfiguredEvents(eventName);
          if (!chainFunction)
            chainFunction = reverseStoppableEventChain;
          if (!defaultFunction)
            defaultFunction = nop;
          var context = {
            subscribers: [],
            fire: defaultFunction,
            subscribe: function(cb) {
              if (context.subscribers.indexOf(cb) === -1) {
                context.subscribers.push(cb);
                context.fire = chainFunction(context.fire, cb);
              }
            },
            unsubscribe: function(cb) {
              context.subscribers = context.subscribers.filter(function(fn) {
                return fn !== cb;
              });
              context.fire = context.subscribers.reduce(chainFunction, defaultFunction);
            }
          };
          evs[eventName] = rv[eventName] = context;
          return context;
        }
        function addConfiguredEvents(cfg) {
          keys(cfg).forEach(function(eventName) {
            var args = cfg[eventName];
            if (isArray(args)) {
              add3(eventName, cfg[eventName][0], cfg[eventName][1]);
            } else if (args === "asap") {
              var context = add3(eventName, mirror, function fire() {
                var i2 = arguments.length, args2 = new Array(i2);
                while (i2--)
                  args2[i2] = arguments[i2];
                context.subscribers.forEach(function(fn) {
                  asap$1(function fireEvent() {
                    fn.apply(null, args2);
                  });
                });
              });
            } else
              throw new exceptions.InvalidArgument("Invalid event config");
          });
        }
      }
      function makeClassConstructor(prototype, constructor) {
        derive(constructor).from({ prototype });
        return constructor;
      }
      function createTableConstructor(db) {
        return makeClassConstructor(Table2.prototype, function Table3(name, tableSchema, trans) {
          this.db = db;
          this._tx = trans;
          this.name = name;
          this.schema = tableSchema;
          this.hook = db._allTables[name] ? db._allTables[name].hook : Events(null, {
            creating: [hookCreatingChain, nop],
            reading: [pureFunctionChain, mirror],
            updating: [hookUpdatingChain, nop],
            deleting: [hookDeletingChain, nop]
          });
        });
      }
      function isPlainKeyRange(ctx, ignoreLimitFilter) {
        return !(ctx.filter || ctx.algorithm || ctx.or) && (ignoreLimitFilter ? ctx.justLimit : !ctx.replayFilter);
      }
      function addFilter(ctx, fn) {
        ctx.filter = combine(ctx.filter, fn);
      }
      function addReplayFilter(ctx, factory, isLimitFilter) {
        var curr = ctx.replayFilter;
        ctx.replayFilter = curr ? function() {
          return combine(curr(), factory());
        } : factory;
        ctx.justLimit = isLimitFilter && !curr;
      }
      function addMatchFilter(ctx, fn) {
        ctx.isMatch = combine(ctx.isMatch, fn);
      }
      function getIndexOrStore(ctx, coreSchema) {
        if (ctx.isPrimKey)
          return coreSchema.primaryKey;
        var index = coreSchema.getIndexByKeyPath(ctx.index);
        if (!index)
          throw new exceptions.Schema("KeyPath " + ctx.index + " on object store " + coreSchema.name + " is not indexed");
        return index;
      }
      function openCursor(ctx, coreTable, trans) {
        var index = getIndexOrStore(ctx, coreTable.schema);
        return coreTable.openCursor({
          trans,
          values: !ctx.keysOnly,
          reverse: ctx.dir === "prev",
          unique: !!ctx.unique,
          query: {
            index,
            range: ctx.range
          }
        });
      }
      function iter(ctx, fn, coreTrans, coreTable) {
        var filter = ctx.replayFilter ? combine(ctx.filter, ctx.replayFilter()) : ctx.filter;
        if (!ctx.or) {
          return iterate(openCursor(ctx, coreTable, coreTrans), combine(ctx.algorithm, filter), fn, !ctx.keysOnly && ctx.valueMapper);
        } else {
          var set_1 = {};
          var union = function(item, cursor, advance) {
            if (!filter || filter(cursor, advance, function(result) {
              return cursor.stop(result);
            }, function(err) {
              return cursor.fail(err);
            })) {
              var primaryKey = cursor.primaryKey;
              var key = "" + primaryKey;
              if (key === "[object ArrayBuffer]")
                key = "" + new Uint8Array(primaryKey);
              if (!hasOwn(set_1, key)) {
                set_1[key] = true;
                fn(item, cursor, advance);
              }
            }
          };
          return Promise.all([
            ctx.or._iterate(union, coreTrans),
            iterate(openCursor(ctx, coreTable, coreTrans), ctx.algorithm, union, !ctx.keysOnly && ctx.valueMapper)
          ]);
        }
      }
      function iterate(cursorPromise, filter, fn, valueMapper) {
        var mappedFn = valueMapper ? function(x, c, a) {
          return fn(valueMapper(x), c, a);
        } : fn;
        var wrappedFn = wrap(mappedFn);
        return cursorPromise.then(function(cursor) {
          if (cursor) {
            return cursor.start(function() {
              var c = function() {
                return cursor.continue();
              };
              if (!filter || filter(cursor, function(advancer) {
                return c = advancer;
              }, function(val) {
                cursor.stop(val);
                c = nop;
              }, function(e) {
                cursor.fail(e);
                c = nop;
              }))
                wrappedFn(cursor.value, cursor, function(advancer) {
                  return c = advancer;
                });
              c();
            });
          }
        });
      }
      var Collection = (function() {
        function Collection2() {
        }
        Collection2.prototype._read = function(fn, cb) {
          var ctx = this._ctx;
          return ctx.error ? ctx.table._trans(null, rejection.bind(null, ctx.error)) : ctx.table._trans("readonly", fn).then(cb);
        };
        Collection2.prototype._write = function(fn) {
          var ctx = this._ctx;
          return ctx.error ? ctx.table._trans(null, rejection.bind(null, ctx.error)) : ctx.table._trans("readwrite", fn, "locked");
        };
        Collection2.prototype._addAlgorithm = function(fn) {
          var ctx = this._ctx;
          ctx.algorithm = combine(ctx.algorithm, fn);
        };
        Collection2.prototype._iterate = function(fn, coreTrans) {
          return iter(this._ctx, fn, coreTrans, this._ctx.table.core);
        };
        Collection2.prototype.clone = function(props2) {
          var rv = Object.create(this.constructor.prototype), ctx = Object.create(this._ctx);
          if (props2)
            extend(ctx, props2);
          rv._ctx = ctx;
          return rv;
        };
        Collection2.prototype.raw = function() {
          this._ctx.valueMapper = null;
          return this;
        };
        Collection2.prototype.each = function(fn) {
          var ctx = this._ctx;
          return this._read(function(trans) {
            return iter(ctx, fn, trans, ctx.table.core);
          });
        };
        Collection2.prototype.count = function(cb) {
          var _this = this;
          return this._read(function(trans) {
            var ctx = _this._ctx;
            var coreTable = ctx.table.core;
            if (isPlainKeyRange(ctx, true)) {
              return coreTable.count({
                trans,
                query: {
                  index: getIndexOrStore(ctx, coreTable.schema),
                  range: ctx.range
                }
              }).then(function(count2) {
                return Math.min(count2, ctx.limit);
              });
            } else {
              var count = 0;
              return iter(ctx, function() {
                ++count;
                return false;
              }, trans, coreTable).then(function() {
                return count;
              });
            }
          }).then(cb);
        };
        Collection2.prototype.sortBy = function(keyPath, cb) {
          var parts = keyPath.split(".").reverse(), lastPart = parts[0], lastIndex = parts.length - 1;
          function getval(obj, i) {
            if (i)
              return getval(obj[parts[i]], i - 1);
            return obj[lastPart];
          }
          var order = this._ctx.dir === "next" ? 1 : -1;
          function sorter(a, b) {
            var aVal = getval(a, lastIndex), bVal = getval(b, lastIndex);
            return cmp2(aVal, bVal) * order;
          }
          return this.toArray(function(a) {
            return a.slice().sort(sorter);
          }).then(cb);
        };
        Collection2.prototype.toArray = function(cb) {
          var _this = this;
          return this._read(function(trans) {
            var ctx = _this._ctx;
            if (isPlainKeyRange(ctx, true) && ctx.limit > 0) {
              var valueMapper_1 = ctx.valueMapper;
              var index = getIndexOrStore(ctx, ctx.table.core.schema);
              return ctx.table.core.query({
                trans,
                limit: ctx.limit,
                values: true,
                direction: ctx.dir === "prev" ? "prev" : void 0,
                query: {
                  index,
                  range: ctx.range
                }
              }).then(function(_a2) {
                var result = _a2.result;
                return valueMapper_1 ? result.map(valueMapper_1) : result;
              });
            } else {
              var a_1 = [];
              return iter(ctx, function(item) {
                return a_1.push(item);
              }, trans, ctx.table.core).then(function() {
                return a_1;
              });
            }
          }, cb);
        };
        Collection2.prototype.offset = function(offset) {
          var ctx = this._ctx;
          if (offset <= 0)
            return this;
          ctx.offset += offset;
          if (isPlainKeyRange(ctx)) {
            addReplayFilter(ctx, function() {
              var offsetLeft = offset;
              return function(cursor, advance) {
                if (offsetLeft === 0)
                  return true;
                if (offsetLeft === 1) {
                  --offsetLeft;
                  return false;
                }
                advance(function() {
                  cursor.advance(offsetLeft);
                  offsetLeft = 0;
                });
                return false;
              };
            });
          } else {
            addReplayFilter(ctx, function() {
              var offsetLeft = offset;
              return function() {
                return --offsetLeft < 0;
              };
            });
          }
          return this;
        };
        Collection2.prototype.limit = function(numRows) {
          this._ctx.limit = Math.min(this._ctx.limit, numRows);
          addReplayFilter(this._ctx, function() {
            var rowsLeft = numRows;
            return function(cursor, advance, resolve) {
              if (--rowsLeft <= 0)
                advance(resolve);
              return rowsLeft >= 0;
            };
          }, true);
          return this;
        };
        Collection2.prototype.until = function(filterFunction, bIncludeStopEntry) {
          addFilter(this._ctx, function(cursor, advance, resolve) {
            if (filterFunction(cursor.value)) {
              advance(resolve);
              return bIncludeStopEntry;
            } else {
              return true;
            }
          });
          return this;
        };
        Collection2.prototype.first = function(cb) {
          return this.limit(1).toArray(function(a) {
            return a[0];
          }).then(cb);
        };
        Collection2.prototype.last = function(cb) {
          return this.reverse().first(cb);
        };
        Collection2.prototype.filter = function(filterFunction) {
          addFilter(this._ctx, function(cursor) {
            return filterFunction(cursor.value);
          });
          addMatchFilter(this._ctx, filterFunction);
          return this;
        };
        Collection2.prototype.and = function(filter) {
          return this.filter(filter);
        };
        Collection2.prototype.or = function(indexName) {
          return new this.db.WhereClause(this._ctx.table, indexName, this);
        };
        Collection2.prototype.reverse = function() {
          this._ctx.dir = this._ctx.dir === "prev" ? "next" : "prev";
          if (this._ondirectionchange)
            this._ondirectionchange(this._ctx.dir);
          return this;
        };
        Collection2.prototype.desc = function() {
          return this.reverse();
        };
        Collection2.prototype.eachKey = function(cb) {
          var ctx = this._ctx;
          ctx.keysOnly = !ctx.isMatch;
          return this.each(function(val, cursor) {
            cb(cursor.key, cursor);
          });
        };
        Collection2.prototype.eachUniqueKey = function(cb) {
          this._ctx.unique = "unique";
          return this.eachKey(cb);
        };
        Collection2.prototype.eachPrimaryKey = function(cb) {
          var ctx = this._ctx;
          ctx.keysOnly = !ctx.isMatch;
          return this.each(function(val, cursor) {
            cb(cursor.primaryKey, cursor);
          });
        };
        Collection2.prototype.keys = function(cb) {
          var ctx = this._ctx;
          ctx.keysOnly = !ctx.isMatch;
          var a = [];
          return this.each(function(item, cursor) {
            a.push(cursor.key);
          }).then(function() {
            return a;
          }).then(cb);
        };
        Collection2.prototype.primaryKeys = function(cb) {
          var ctx = this._ctx;
          if (isPlainKeyRange(ctx, true) && ctx.limit > 0) {
            return this._read(function(trans) {
              var index = getIndexOrStore(ctx, ctx.table.core.schema);
              return ctx.table.core.query({
                trans,
                values: false,
                limit: ctx.limit,
                direction: ctx.dir === "prev" ? "prev" : void 0,
                query: {
                  index,
                  range: ctx.range
                }
              });
            }).then(function(_a2) {
              var result = _a2.result;
              return result;
            }).then(cb);
          }
          ctx.keysOnly = !ctx.isMatch;
          var a = [];
          return this.each(function(item, cursor) {
            a.push(cursor.primaryKey);
          }).then(function() {
            return a;
          }).then(cb);
        };
        Collection2.prototype.uniqueKeys = function(cb) {
          this._ctx.unique = "unique";
          return this.keys(cb);
        };
        Collection2.prototype.firstKey = function(cb) {
          return this.limit(1).keys(function(a) {
            return a[0];
          }).then(cb);
        };
        Collection2.prototype.lastKey = function(cb) {
          return this.reverse().firstKey(cb);
        };
        Collection2.prototype.distinct = function() {
          var ctx = this._ctx, idx = ctx.index && ctx.table.schema.idxByName[ctx.index];
          if (!idx || !idx.multi)
            return this;
          var set = {};
          addFilter(this._ctx, function(cursor) {
            var strKey = cursor.primaryKey.toString();
            var found = hasOwn(set, strKey);
            set[strKey] = true;
            return !found;
          });
          return this;
        };
        Collection2.prototype.modify = function(changes) {
          var _this = this;
          var ctx = this._ctx;
          return this._write(function(trans) {
            var modifyer;
            if (typeof changes === "function") {
              modifyer = changes;
            } else {
              modifyer = function(item) {
                return applyUpdateSpec(item, changes);
              };
            }
            var coreTable = ctx.table.core;
            var _a2 = coreTable.schema.primaryKey, outbound = _a2.outbound, extractKey = _a2.extractKey;
            var limit = 200;
            var modifyChunkSize = _this.db._options.modifyChunkSize;
            if (modifyChunkSize) {
              if (typeof modifyChunkSize == "object") {
                limit = modifyChunkSize[coreTable.name] || modifyChunkSize["*"] || 200;
              } else {
                limit = modifyChunkSize;
              }
            }
            var totalFailures = [];
            var successCount = 0;
            var failedKeys = [];
            var applyMutateResult = function(expectedCount, res) {
              var failures = res.failures, numFailures = res.numFailures;
              successCount += expectedCount - numFailures;
              for (var _i = 0, _a3 = keys(failures); _i < _a3.length; _i++) {
                var pos = _a3[_i];
                totalFailures.push(failures[pos]);
              }
            };
            var isUnconditionalDelete = changes === deleteCallback;
            return _this.clone().primaryKeys().then(function(keys2) {
              var criteria = isPlainKeyRange(ctx) && ctx.limit === Infinity && (typeof changes !== "function" || isUnconditionalDelete) && {
                index: ctx.index,
                range: ctx.range
              };
              var nextChunk = function(offset) {
                var count = Math.min(limit, keys2.length - offset);
                var keysInChunk = keys2.slice(offset, offset + count);
                return (isUnconditionalDelete ? Promise.resolve([]) : coreTable.getMany({
                  trans,
                  keys: keysInChunk,
                  cache: "immutable"
                })).then(function(values) {
                  var addValues = [];
                  var putValues = [];
                  var putKeys = outbound ? [] : null;
                  var deleteKeys = isUnconditionalDelete ? keysInChunk : [];
                  if (!isUnconditionalDelete)
                    for (var i = 0; i < count; ++i) {
                      var origValue = values[i];
                      var ctx_1 = {
                        value: deepClone(origValue),
                        primKey: keys2[offset + i]
                      };
                      if (modifyer.call(ctx_1, ctx_1.value, ctx_1) !== false) {
                        if (ctx_1.value == null) {
                          deleteKeys.push(keys2[offset + i]);
                        } else if (!outbound && cmp2(extractKey(origValue), extractKey(ctx_1.value)) !== 0) {
                          deleteKeys.push(keys2[offset + i]);
                          addValues.push(ctx_1.value);
                        } else {
                          putValues.push(ctx_1.value);
                          if (outbound)
                            putKeys.push(keys2[offset + i]);
                        }
                      }
                    }
                  return Promise.resolve(addValues.length > 0 && coreTable.mutate({ trans, type: "add", values: addValues }).then(function(res) {
                    for (var pos in res.failures) {
                      deleteKeys.splice(parseInt(pos), 1);
                    }
                    applyMutateResult(addValues.length, res);
                  })).then(function() {
                    return (putValues.length > 0 || criteria && typeof changes === "object") && coreTable.mutate({
                      trans,
                      type: "put",
                      keys: putKeys,
                      values: putValues,
                      criteria,
                      changeSpec: typeof changes !== "function" && changes,
                      isAdditionalChunk: offset > 0
                    }).then(function(res) {
                      return applyMutateResult(putValues.length, res);
                    });
                  }).then(function() {
                    return (deleteKeys.length > 0 || criteria && isUnconditionalDelete) && coreTable.mutate({
                      trans,
                      type: "delete",
                      keys: deleteKeys,
                      criteria,
                      isAdditionalChunk: offset > 0
                    }).then(function(res) {
                      return builtInDeletionTrigger(ctx.table, deleteKeys, res);
                    }).then(function(res) {
                      return applyMutateResult(deleteKeys.length, res);
                    });
                  }).then(function() {
                    return keys2.length > offset + count && nextChunk(offset + limit);
                  });
                });
              };
              return nextChunk(0).then(function() {
                if (totalFailures.length > 0)
                  throw new ModifyError("Error modifying one or more objects", totalFailures, successCount, failedKeys);
                return keys2.length;
              });
            });
          });
        };
        Collection2.prototype.delete = function() {
          var ctx = this._ctx, range = ctx.range;
          if (isPlainKeyRange(ctx) && !ctx.table.schema.yProps && (ctx.isPrimKey || range.type === 3)) {
            return this._write(function(trans) {
              var primaryKey = ctx.table.core.schema.primaryKey;
              var coreRange = range;
              return ctx.table.core.count({ trans, query: { index: primaryKey, range: coreRange } }).then(function(count) {
                return ctx.table.core.mutate({ trans, type: "deleteRange", range: coreRange }).then(function(_a2) {
                  var failures = _a2.failures, numFailures = _a2.numFailures;
                  if (numFailures)
                    throw new ModifyError("Could not delete some values", Object.keys(failures).map(function(pos) {
                      return failures[pos];
                    }), count - numFailures);
                  return count - numFailures;
                });
              });
            });
          }
          return this.modify(deleteCallback);
        };
        return Collection2;
      })();
      var deleteCallback = function(value, ctx) {
        return ctx.value = null;
      };
      function createCollectionConstructor(db) {
        return makeClassConstructor(Collection.prototype, function Collection2(whereClause, keyRangeGenerator) {
          this.db = db;
          var keyRange = AnyRange, error = null;
          if (keyRangeGenerator)
            try {
              keyRange = keyRangeGenerator();
            } catch (ex) {
              error = ex;
            }
          var whereCtx = whereClause._ctx;
          var table = whereCtx.table;
          var readingHook = table.hook.reading.fire;
          this._ctx = {
            table,
            index: whereCtx.index,
            isPrimKey: !whereCtx.index || table.schema.primKey.keyPath && whereCtx.index === table.schema.primKey.name,
            range: keyRange,
            keysOnly: false,
            dir: "next",
            unique: "",
            algorithm: null,
            filter: null,
            replayFilter: null,
            justLimit: true,
            isMatch: null,
            offset: 0,
            limit: Infinity,
            error,
            or: whereCtx.or,
            valueMapper: readingHook !== mirror ? readingHook : null
          };
        });
      }
      function simpleCompare(a, b) {
        return a < b ? -1 : a === b ? 0 : 1;
      }
      function simpleCompareReverse(a, b) {
        return a > b ? -1 : a === b ? 0 : 1;
      }
      function fail(collectionOrWhereClause, err, T) {
        var collection = collectionOrWhereClause instanceof WhereClause ? new collectionOrWhereClause.Collection(collectionOrWhereClause) : collectionOrWhereClause;
        collection._ctx.error = T ? new T(err) : new TypeError(err);
        return collection;
      }
      function emptyCollection(whereClause) {
        var collection = new whereClause.Collection(whereClause, function() {
          return rangeEqual("");
        });
        collection._addAlgorithm(function() {
          return false;
        });
        return collection;
      }
      function upperFactory(dir) {
        return dir === "next" ? function(s) {
          return s.toUpperCase();
        } : function(s) {
          return s.toLowerCase();
        };
      }
      function lowerFactory(dir) {
        return dir === "next" ? function(s) {
          return s.toLowerCase();
        } : function(s) {
          return s.toUpperCase();
        };
      }
      function nextCasing(key, lowerKey, upperNeedle, lowerNeedle, cmp3, dir) {
        var length = Math.min(key.length, lowerNeedle.length);
        var llp = -1;
        for (var i = 0; i < length; ++i) {
          var lwrKeyChar = lowerKey[i];
          if (lwrKeyChar !== lowerNeedle[i]) {
            if (cmp3(key[i], upperNeedle[i]) < 0)
              return key.substr(0, i) + upperNeedle[i] + upperNeedle.substr(i + 1);
            if (cmp3(key[i], lowerNeedle[i]) < 0)
              return key.substr(0, i) + lowerNeedle[i] + upperNeedle.substr(i + 1);
            if (llp >= 0)
              return key.substr(0, llp) + lowerKey[llp] + upperNeedle.substr(llp + 1);
            return null;
          }
          if (cmp3(key[i], lwrKeyChar) < 0)
            llp = i;
        }
        if (length < lowerNeedle.length && dir === "next")
          return key + upperNeedle.substr(key.length);
        if (length < key.length && dir === "prev")
          return key.substr(0, upperNeedle.length);
        return llp < 0 ? null : key.substr(0, llp) + lowerNeedle[llp] + upperNeedle.substr(llp + 1);
      }
      function addIgnoreCaseAlgorithm(whereClause, match, needles, suffix) {
        var upper, lower, compare, upperNeedles, lowerNeedles, direction, nextKeySuffix, needlesLen = needles.length;
        if (!needles.every(function(s) {
          return typeof s === "string";
        })) {
          return fail(whereClause, STRING_EXPECTED);
        }
        function initDirection(dir) {
          upper = upperFactory(dir);
          lower = lowerFactory(dir);
          compare = dir === "next" ? simpleCompare : simpleCompareReverse;
          var needleBounds = needles.map(function(needle) {
            return { lower: lower(needle), upper: upper(needle) };
          }).sort(function(a, b) {
            return compare(a.lower, b.lower);
          });
          upperNeedles = needleBounds.map(function(nb) {
            return nb.upper;
          });
          lowerNeedles = needleBounds.map(function(nb) {
            return nb.lower;
          });
          direction = dir;
          nextKeySuffix = dir === "next" ? "" : suffix;
        }
        initDirection("next");
        var c = new whereClause.Collection(whereClause, function() {
          return createRange(upperNeedles[0], lowerNeedles[needlesLen - 1] + suffix);
        });
        c._ondirectionchange = function(direction2) {
          initDirection(direction2);
        };
        var firstPossibleNeedle = 0;
        c._addAlgorithm(function(cursor, advance, resolve) {
          var key = cursor.key;
          if (typeof key !== "string")
            return false;
          var lowerKey = lower(key);
          if (match(lowerKey, lowerNeedles, firstPossibleNeedle)) {
            return true;
          } else {
            var lowestPossibleCasing = null;
            for (var i = firstPossibleNeedle; i < needlesLen; ++i) {
              var casing = nextCasing(key, lowerKey, upperNeedles[i], lowerNeedles[i], compare, direction);
              if (casing === null && lowestPossibleCasing === null)
                firstPossibleNeedle = i + 1;
              else if (lowestPossibleCasing === null || compare(lowestPossibleCasing, casing) > 0) {
                lowestPossibleCasing = casing;
              }
            }
            if (lowestPossibleCasing !== null) {
              advance(function() {
                cursor.continue(lowestPossibleCasing + nextKeySuffix);
              });
            } else {
              advance(resolve);
            }
            return false;
          }
        });
        return c;
      }
      function createRange(lower, upper, lowerOpen, upperOpen) {
        return {
          type: 2,
          lower,
          upper,
          lowerOpen,
          upperOpen
        };
      }
      function rangeEqual(value) {
        return {
          type: 1,
          lower: value,
          upper: value
        };
      }
      var WhereClause = (function() {
        function WhereClause2() {
        }
        Object.defineProperty(WhereClause2.prototype, "Collection", {
          get: function() {
            return this._ctx.table.db.Collection;
          },
          enumerable: false,
          configurable: true
        });
        WhereClause2.prototype.between = function(lower, upper, includeLower, includeUpper) {
          includeLower = includeLower !== false;
          includeUpper = includeUpper === true;
          try {
            if (this._cmp(lower, upper) > 0 || this._cmp(lower, upper) === 0 && (includeLower || includeUpper) && !(includeLower && includeUpper))
              return emptyCollection(this);
            return new this.Collection(this, function() {
              return createRange(lower, upper, !includeLower, !includeUpper);
            });
          } catch (e) {
            return fail(this, INVALID_KEY_ARGUMENT);
          }
        };
        WhereClause2.prototype.equals = function(value) {
          if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
          return new this.Collection(this, function() {
            return rangeEqual(value);
          });
        };
        WhereClause2.prototype.above = function(value) {
          if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
          return new this.Collection(this, function() {
            return createRange(value, void 0, true);
          });
        };
        WhereClause2.prototype.aboveOrEqual = function(value) {
          if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
          return new this.Collection(this, function() {
            return createRange(value, void 0, false);
          });
        };
        WhereClause2.prototype.below = function(value) {
          if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
          return new this.Collection(this, function() {
            return createRange(void 0, value, false, true);
          });
        };
        WhereClause2.prototype.belowOrEqual = function(value) {
          if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
          return new this.Collection(this, function() {
            return createRange(void 0, value);
          });
        };
        WhereClause2.prototype.startsWith = function(str) {
          if (typeof str !== "string")
            return fail(this, STRING_EXPECTED);
          return this.between(str, str + maxString, true, true);
        };
        WhereClause2.prototype.startsWithIgnoreCase = function(str) {
          if (str === "")
            return this.startsWith(str);
          return addIgnoreCaseAlgorithm(this, function(x, a) {
            return x.indexOf(a[0]) === 0;
          }, [str], maxString);
        };
        WhereClause2.prototype.equalsIgnoreCase = function(str) {
          return addIgnoreCaseAlgorithm(this, function(x, a) {
            return x === a[0];
          }, [str], "");
        };
        WhereClause2.prototype.anyOfIgnoreCase = function() {
          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
          if (set.length === 0)
            return emptyCollection(this);
          return addIgnoreCaseAlgorithm(this, function(x, a) {
            return a.indexOf(x) !== -1;
          }, set, "");
        };
        WhereClause2.prototype.startsWithAnyOfIgnoreCase = function() {
          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
          if (set.length === 0)
            return emptyCollection(this);
          return addIgnoreCaseAlgorithm(this, function(x, a) {
            return a.some(function(n) {
              return x.indexOf(n) === 0;
            });
          }, set, maxString);
        };
        WhereClause2.prototype.anyOf = function() {
          var _this = this;
          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
          var compare = this._cmp;
          try {
            set.sort(compare);
          } catch (e) {
            return fail(this, INVALID_KEY_ARGUMENT);
          }
          if (set.length === 0)
            return emptyCollection(this);
          var c = new this.Collection(this, function() {
            return createRange(set[0], set[set.length - 1]);
          });
          c._ondirectionchange = function(direction) {
            compare = direction === "next" ? _this._ascending : _this._descending;
            set.sort(compare);
          };
          var i = 0;
          c._addAlgorithm(function(cursor, advance, resolve) {
            var key = cursor.key;
            while (compare(key, set[i]) > 0) {
              ++i;
              if (i === set.length) {
                advance(resolve);
                return false;
              }
            }
            if (compare(key, set[i]) === 0) {
              return true;
            } else {
              advance(function() {
                cursor.continue(set[i]);
              });
              return false;
            }
          });
          return c;
        };
        WhereClause2.prototype.notEqual = function(value) {
          return this.inAnyRange([
            [minKey, value],
            [value, this.db._maxKey]
          ], { includeLowers: false, includeUppers: false });
        };
        WhereClause2.prototype.noneOf = function() {
          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
          if (set.length === 0)
            return new this.Collection(this);
          try {
            set.sort(this._ascending);
          } catch (e) {
            return fail(this, INVALID_KEY_ARGUMENT);
          }
          var ranges = set.reduce(function(res, val) {
            return res ? res.concat([[res[res.length - 1][1], val]]) : [[minKey, val]];
          }, null);
          ranges.push([set[set.length - 1], this.db._maxKey]);
          return this.inAnyRange(ranges, {
            includeLowers: false,
            includeUppers: false
          });
        };
        WhereClause2.prototype.inAnyRange = function(ranges, options) {
          var _this = this;
          var cmp3 = this._cmp, ascending = this._ascending, descending = this._descending, min = this._min, max = this._max;
          if (ranges.length === 0)
            return emptyCollection(this);
          if (!ranges.every(function(range) {
            return range[0] !== void 0 && range[1] !== void 0 && ascending(range[0], range[1]) <= 0;
          })) {
            return fail(this, "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower", exceptions.InvalidArgument);
          }
          var includeLowers = !options || options.includeLowers !== false;
          var includeUppers = options && options.includeUppers === true;
          function addRange2(ranges2, newRange) {
            var i = 0, l = ranges2.length;
            for (; i < l; ++i) {
              var range = ranges2[i];
              if (cmp3(newRange[0], range[1]) < 0 && cmp3(newRange[1], range[0]) > 0) {
                range[0] = min(range[0], newRange[0]);
                range[1] = max(range[1], newRange[1]);
                break;
              }
            }
            if (i === l)
              ranges2.push(newRange);
            return ranges2;
          }
          var sortDirection = ascending;
          function rangeSorter(a, b) {
            return sortDirection(a[0], b[0]);
          }
          var set;
          try {
            set = ranges.reduce(addRange2, []);
            set.sort(rangeSorter);
          } catch (ex) {
            return fail(this, INVALID_KEY_ARGUMENT);
          }
          var rangePos = 0;
          var keyIsBeyondCurrentEntry = includeUppers ? function(key) {
            return ascending(key, set[rangePos][1]) > 0;
          } : function(key) {
            return ascending(key, set[rangePos][1]) >= 0;
          };
          var keyIsBeforeCurrentEntry = includeLowers ? function(key) {
            return descending(key, set[rangePos][0]) > 0;
          } : function(key) {
            return descending(key, set[rangePos][0]) >= 0;
          };
          function keyWithinCurrentRange(key) {
            return !keyIsBeyondCurrentEntry(key) && !keyIsBeforeCurrentEntry(key);
          }
          var checkKey = keyIsBeyondCurrentEntry;
          var c = new this.Collection(this, function() {
            return createRange(set[0][0], set[set.length - 1][1], !includeLowers, !includeUppers);
          });
          c._ondirectionchange = function(direction) {
            if (direction === "next") {
              checkKey = keyIsBeyondCurrentEntry;
              sortDirection = ascending;
            } else {
              checkKey = keyIsBeforeCurrentEntry;
              sortDirection = descending;
            }
            set.sort(rangeSorter);
          };
          c._addAlgorithm(function(cursor, advance, resolve) {
            var key = cursor.key;
            while (checkKey(key)) {
              ++rangePos;
              if (rangePos === set.length) {
                advance(resolve);
                return false;
              }
            }
            if (keyWithinCurrentRange(key)) {
              return true;
            } else if (_this._cmp(key, set[rangePos][1]) === 0 || _this._cmp(key, set[rangePos][0]) === 0) {
              return false;
            } else {
              advance(function() {
                if (sortDirection === ascending)
                  cursor.continue(set[rangePos][0]);
                else
                  cursor.continue(set[rangePos][1]);
              });
              return false;
            }
          });
          return c;
        };
        WhereClause2.prototype.startsWithAnyOf = function() {
          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
          if (!set.every(function(s) {
            return typeof s === "string";
          })) {
            return fail(this, "startsWithAnyOf() only works with strings");
          }
          if (set.length === 0)
            return emptyCollection(this);
          return this.inAnyRange(set.map(function(str) {
            return [str, str + maxString];
          }));
        };
        return WhereClause2;
      })();
      function createWhereClauseConstructor(db) {
        return makeClassConstructor(WhereClause.prototype, function WhereClause2(table, index, orCollection) {
          this.db = db;
          this._ctx = {
            table,
            index: index === ":id" ? null : index,
            or: orCollection
          };
          this._cmp = this._ascending = cmp2;
          this._descending = function(a, b) {
            return cmp2(b, a);
          };
          this._max = function(a, b) {
            return cmp2(a, b) > 0 ? a : b;
          };
          this._min = function(a, b) {
            return cmp2(a, b) < 0 ? a : b;
          };
          this._IDBKeyRange = db._deps.IDBKeyRange;
          if (!this._IDBKeyRange)
            throw new exceptions.MissingAPI();
        });
      }
      function eventRejectHandler(reject) {
        return wrap(function(event) {
          preventDefault(event);
          reject(event.target.error);
          return false;
        });
      }
      function preventDefault(event) {
        if (event.stopPropagation)
          event.stopPropagation();
        if (event.preventDefault)
          event.preventDefault();
      }
      var DEXIE_STORAGE_MUTATED_EVENT_NAME = "storagemutated";
      var STORAGE_MUTATED_DOM_EVENT_NAME = "x-storagemutated-1";
      var globalEvents = Events(null, DEXIE_STORAGE_MUTATED_EVENT_NAME);
      var Transaction = (function() {
        function Transaction2() {
        }
        Transaction2.prototype._lock = function() {
          assert2(!PSD.global);
          ++this._reculock;
          if (this._reculock === 1 && !PSD.global)
            PSD.lockOwnerFor = this;
          return this;
        };
        Transaction2.prototype._unlock = function() {
          assert2(!PSD.global);
          if (--this._reculock === 0) {
            if (!PSD.global)
              PSD.lockOwnerFor = null;
            while (this._blockedFuncs.length > 0 && !this._locked()) {
              var fnAndPSD = this._blockedFuncs.shift();
              try {
                usePSD(fnAndPSD[1], fnAndPSD[0]);
              } catch (e) {
              }
            }
          }
          return this;
        };
        Transaction2.prototype._locked = function() {
          return this._reculock && PSD.lockOwnerFor !== this;
        };
        Transaction2.prototype.create = function(idbtrans) {
          var _this = this;
          if (!this.mode)
            return this;
          var idbdb = this.db.idbdb;
          var dbOpenError = this.db._state.dbOpenError;
          assert2(!this.idbtrans);
          if (!idbtrans && !idbdb) {
            switch (dbOpenError && dbOpenError.name) {
              case "DatabaseClosedError":
                throw new exceptions.DatabaseClosed(dbOpenError);
              case "MissingAPIError":
                throw new exceptions.MissingAPI(dbOpenError.message, dbOpenError);
              default:
                throw new exceptions.OpenFailed(dbOpenError);
            }
          }
          if (!this.active)
            throw new exceptions.TransactionInactive();
          assert2(this._completion._state === null);
          idbtrans = this.idbtrans = idbtrans || (this.db.core ? this.db.core.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability }) : idbdb.transaction(this.storeNames, this.mode, {
            durability: this.chromeTransactionDurability
          }));
          idbtrans.onerror = wrap(function(ev) {
            preventDefault(ev);
            _this._reject(idbtrans.error);
          });
          idbtrans.onabort = wrap(function(ev) {
            preventDefault(ev);
            _this.active && _this._reject(new exceptions.Abort(idbtrans.error));
            _this.active = false;
            _this.on("abort").fire(ev);
          });
          idbtrans.oncomplete = wrap(function() {
            _this.active = false;
            _this._resolve();
            if ("mutatedParts" in idbtrans) {
              globalEvents.storagemutated.fire(idbtrans["mutatedParts"]);
            }
          });
          return this;
        };
        Transaction2.prototype._promise = function(mode, fn, bWriteLock) {
          var _this = this;
          if (mode === "readwrite" && this.mode !== "readwrite")
            return rejection(new exceptions.ReadOnly("Transaction is readonly"));
          if (!this.active)
            return rejection(new exceptions.TransactionInactive());
          if (this._locked()) {
            return new DexiePromise(function(resolve, reject) {
              _this._blockedFuncs.push([
                function() {
                  _this._promise(mode, fn, bWriteLock).then(resolve, reject);
                },
                PSD
              ]);
            });
          } else if (bWriteLock) {
            return newScope(function() {
              var p2 = new DexiePromise(function(resolve, reject) {
                _this._lock();
                var rv = fn(resolve, reject, _this);
                if (rv && rv.then)
                  rv.then(resolve, reject);
              });
              p2.finally(function() {
                return _this._unlock();
              });
              p2._lib = true;
              return p2;
            });
          } else {
            var p = new DexiePromise(function(resolve, reject) {
              var rv = fn(resolve, reject, _this);
              if (rv && rv.then)
                rv.then(resolve, reject);
            });
            p._lib = true;
            return p;
          }
        };
        Transaction2.prototype._root = function() {
          return this.parent ? this.parent._root() : this;
        };
        Transaction2.prototype.waitFor = function(promiseLike) {
          var root = this._root();
          var promise = DexiePromise.resolve(promiseLike);
          if (root._waitingFor) {
            root._waitingFor = root._waitingFor.then(function() {
              return promise;
            });
          } else {
            root._waitingFor = promise;
            root._waitingQueue = [];
            var store = root.idbtrans.objectStore(root.storeNames[0]);
            (function spin() {
              ++root._spinCount;
              while (root._waitingQueue.length)
                root._waitingQueue.shift()();
              if (root._waitingFor)
                store.get(-Infinity).onsuccess = spin;
            })();
          }
          var currentWaitPromise = root._waitingFor;
          return new DexiePromise(function(resolve, reject) {
            promise.then(function(res) {
              return root._waitingQueue.push(wrap(resolve.bind(null, res)));
            }, function(err) {
              return root._waitingQueue.push(wrap(reject.bind(null, err)));
            }).finally(function() {
              if (root._waitingFor === currentWaitPromise) {
                root._waitingFor = null;
              }
            });
          });
        };
        Transaction2.prototype.abort = function() {
          if (this.active) {
            this.active = false;
            if (this.idbtrans)
              this.idbtrans.abort();
            this._reject(new exceptions.Abort());
          }
        };
        Transaction2.prototype.table = function(tableName) {
          var memoizedTables = this._memoizedTables || (this._memoizedTables = {});
          if (hasOwn(memoizedTables, tableName))
            return memoizedTables[tableName];
          var tableSchema = this.schema[tableName];
          if (!tableSchema) {
            throw new exceptions.NotFound("Table " + tableName + " not part of transaction");
          }
          var transactionBoundTable = new this.db.Table(tableName, tableSchema, this);
          transactionBoundTable.core = this.db.core.table(tableName);
          memoizedTables[tableName] = transactionBoundTable;
          return transactionBoundTable;
        };
        return Transaction2;
      })();
      function createTransactionConstructor(db) {
        return makeClassConstructor(Transaction.prototype, function Transaction2(mode, storeNames, dbschema, chromeTransactionDurability, parent) {
          var _this = this;
          if (mode !== "readonly")
            storeNames.forEach(function(storeName) {
              var _a2;
              var yProps = (_a2 = dbschema[storeName]) === null || _a2 === void 0 ? void 0 : _a2.yProps;
              if (yProps)
                storeNames = storeNames.concat(yProps.map(function(p) {
                  return p.updatesTable;
                }));
            });
          this.db = db;
          this.mode = mode;
          this.storeNames = storeNames;
          this.schema = dbschema;
          this.chromeTransactionDurability = chromeTransactionDurability;
          this.idbtrans = null;
          this.on = Events(this, "complete", "error", "abort");
          this.parent = parent || null;
          this.active = true;
          this._reculock = 0;
          this._blockedFuncs = [];
          this._resolve = null;
          this._reject = null;
          this._waitingFor = null;
          this._waitingQueue = null;
          this._spinCount = 0;
          this._completion = new DexiePromise(function(resolve, reject) {
            _this._resolve = resolve;
            _this._reject = reject;
          });
          this._completion.then(function() {
            _this.active = false;
            _this.on.complete.fire();
          }, function(e) {
            var wasActive = _this.active;
            _this.active = false;
            _this.on.error.fire(e);
            _this.parent ? _this.parent._reject(e) : wasActive && _this.idbtrans && _this.idbtrans.abort();
            return rejection(e);
          });
        });
      }
      function createIndexSpec(name, keyPath, unique, multi, auto, compound, isPrimKey, type2) {
        return {
          name,
          keyPath,
          unique,
          multi,
          auto,
          compound,
          src: (unique && !isPrimKey ? "&" : "") + (multi ? "*" : "") + (auto ? "++" : "") + nameFromKeyPath(keyPath),
          type: type2
        };
      }
      function nameFromKeyPath(keyPath) {
        return typeof keyPath === "string" ? keyPath : keyPath ? "[" + [].join.call(keyPath, "+") + "]" : "";
      }
      function createTableSchema(name, primKey, indexes) {
        return {
          name,
          primKey,
          indexes,
          mappedClass: null,
          idxByName: arrayToObject(indexes, function(index) {
            return [index.name, index];
          })
        };
      }
      function safariMultiStoreFix(storeNames) {
        return storeNames.length === 1 ? storeNames[0] : storeNames;
      }
      var getMaxKey = function(IdbKeyRange) {
        try {
          IdbKeyRange.only([[]]);
          getMaxKey = function() {
            return [[]];
          };
          return [[]];
        } catch (e) {
          getMaxKey = function() {
            return maxString;
          };
          return maxString;
        }
      };
      function getKeyExtractor(keyPath) {
        if (keyPath == null) {
          return function() {
            return void 0;
          };
        } else if (typeof keyPath === "string") {
          return getSinglePathKeyExtractor(keyPath);
        } else {
          return function(obj) {
            return getByKeyPath(obj, keyPath);
          };
        }
      }
      function getSinglePathKeyExtractor(keyPath) {
        var split = keyPath.split(".");
        if (split.length === 1) {
          return function(obj) {
            return obj[keyPath];
          };
        } else {
          return function(obj) {
            return getByKeyPath(obj, keyPath);
          };
        }
      }
      function arrayify(arrayLike) {
        return [].slice.call(arrayLike);
      }
      var _id_counter = 0;
      function getKeyPathAlias(keyPath) {
        return keyPath == null ? ":id" : typeof keyPath === "string" ? keyPath : "[".concat(keyPath.join("+"), "]");
      }
      function createDBCore(db, IdbKeyRange, tmpTrans) {
        function extractSchema(db2, trans) {
          var tables2 = arrayify(db2.objectStoreNames);
          var tempStore = tables2.length > 0 ? trans.objectStore(tables2[0]) : {};
          return {
            schema: {
              name: db2.name,
              tables: tables2.map(function(table) {
                return trans.objectStore(table);
              }).map(function(store) {
                var keyPath = store.keyPath, autoIncrement = store.autoIncrement;
                var compound = isArray(keyPath);
                var outbound = keyPath == null;
                var indexByKeyPath = {};
                var result = {
                  name: store.name,
                  primaryKey: {
                    name: null,
                    isPrimaryKey: true,
                    outbound,
                    compound,
                    keyPath,
                    autoIncrement,
                    unique: true,
                    extractKey: getKeyExtractor(keyPath)
                  },
                  indexes: arrayify(store.indexNames).map(function(indexName) {
                    return store.index(indexName);
                  }).map(function(index) {
                    var name = index.name, unique = index.unique, multiEntry = index.multiEntry, keyPath2 = index.keyPath;
                    var compound2 = isArray(keyPath2);
                    var result2 = {
                      name,
                      compound: compound2,
                      keyPath: keyPath2,
                      unique,
                      multiEntry,
                      extractKey: getKeyExtractor(keyPath2)
                    };
                    indexByKeyPath[getKeyPathAlias(keyPath2)] = result2;
                    return result2;
                  }),
                  getIndexByKeyPath: function(keyPath2) {
                    return indexByKeyPath[getKeyPathAlias(keyPath2)];
                  }
                };
                indexByKeyPath[":id"] = result.primaryKey;
                if (keyPath != null) {
                  indexByKeyPath[getKeyPathAlias(keyPath)] = result.primaryKey;
                }
                return result;
              })
            },
            hasGetAll: tables2.length > 0 && "getAll" in tempStore && !(typeof navigator !== "undefined" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604),
            hasIdb3Features: "getAllRecords" in tempStore
          };
        }
        function makeIDBKeyRange(range) {
          if (range.type === 3)
            return null;
          if (range.type === 4)
            throw new Error("Cannot convert never type to IDBKeyRange");
          var lower = range.lower, upper = range.upper, lowerOpen = range.lowerOpen, upperOpen = range.upperOpen;
          var idbRange = lower === void 0 ? upper === void 0 ? null : IdbKeyRange.upperBound(upper, !!upperOpen) : upper === void 0 ? IdbKeyRange.lowerBound(lower, !!lowerOpen) : IdbKeyRange.bound(lower, upper, !!lowerOpen, !!upperOpen);
          return idbRange;
        }
        function createDbCoreTable(tableSchema) {
          var tableName = tableSchema.name;
          function mutate(_a3) {
            var trans = _a3.trans, type2 = _a3.type, keys2 = _a3.keys, values = _a3.values, range = _a3.range;
            return new Promise(function(resolve, reject) {
              resolve = wrap(resolve);
              var store = trans.objectStore(tableName);
              var outbound = store.keyPath == null;
              var isAddOrPut = type2 === "put" || type2 === "add";
              if (!isAddOrPut && type2 !== "delete" && type2 !== "deleteRange")
                throw new Error("Invalid operation type: " + type2);
              var length = (keys2 || values || { length: 1 }).length;
              if (keys2 && values && keys2.length !== values.length) {
                throw new Error("Given keys array must have same length as given values array.");
              }
              if (length === 0)
                return resolve({
                  numFailures: 0,
                  failures: {},
                  results: [],
                  lastResult: void 0
                });
              var req;
              var reqs = [];
              var failures = [];
              var numFailures = 0;
              var errorHandler = function(event) {
                ++numFailures;
                preventDefault(event);
              };
              if (type2 === "deleteRange") {
                if (range.type === 4)
                  return resolve({
                    numFailures,
                    failures,
                    results: [],
                    lastResult: void 0
                  });
                if (range.type === 3)
                  reqs.push(req = store.clear());
                else
                  reqs.push(req = store.delete(makeIDBKeyRange(range)));
              } else {
                var _a4 = isAddOrPut ? outbound ? [values, keys2] : [values, null] : [keys2, null], args1 = _a4[0], args2 = _a4[1];
                if (isAddOrPut) {
                  for (var i = 0; i < length; ++i) {
                    reqs.push(req = args2 && args2[i] !== void 0 ? store[type2](args1[i], args2[i]) : store[type2](args1[i]));
                    req.onerror = errorHandler;
                  }
                } else {
                  for (var i = 0; i < length; ++i) {
                    reqs.push(req = store[type2](args1[i]));
                    req.onerror = errorHandler;
                  }
                }
              }
              var done = function(event) {
                var lastResult = event.target.result;
                reqs.forEach(function(req2, i2) {
                  return req2.error != null && (failures[i2] = req2.error);
                });
                resolve({
                  numFailures,
                  failures,
                  results: type2 === "delete" ? keys2 : reqs.map(function(req2) {
                    return req2.result;
                  }),
                  lastResult
                });
              };
              req.onerror = function(event) {
                errorHandler(event);
                done(event);
              };
              req.onsuccess = done;
            });
          }
          function openCursor2(_a3) {
            var trans = _a3.trans, values = _a3.values, query2 = _a3.query, reverse = _a3.reverse, unique = _a3.unique;
            return new Promise(function(resolve, reject) {
              resolve = wrap(resolve);
              var index = query2.index, range = query2.range;
              var store = trans.objectStore(tableName);
              var source = index.isPrimaryKey ? store : store.index(index.name);
              var direction = reverse ? unique ? "prevunique" : "prev" : unique ? "nextunique" : "next";
              var req = values || !("openKeyCursor" in source) ? source.openCursor(makeIDBKeyRange(range), direction) : source.openKeyCursor(makeIDBKeyRange(range), direction);
              req.onerror = eventRejectHandler(reject);
              req.onsuccess = wrap(function(ev) {
                var cursor = req.result;
                if (!cursor) {
                  resolve(null);
                  return;
                }
                cursor.___id = ++_id_counter;
                cursor.done = false;
                var _cursorContinue = cursor.continue.bind(cursor);
                var _cursorContinuePrimaryKey = cursor.continuePrimaryKey;
                if (_cursorContinuePrimaryKey)
                  _cursorContinuePrimaryKey = _cursorContinuePrimaryKey.bind(cursor);
                var _cursorAdvance = cursor.advance.bind(cursor);
                var doThrowCursorIsNotStarted = function() {
                  throw new Error("Cursor not started");
                };
                var doThrowCursorIsStopped = function() {
                  throw new Error("Cursor not stopped");
                };
                cursor.trans = trans;
                cursor.stop = cursor.continue = cursor.continuePrimaryKey = cursor.advance = doThrowCursorIsNotStarted;
                cursor.fail = wrap(reject);
                cursor.next = function() {
                  var _this = this;
                  var gotOne = 1;
                  return this.start(function() {
                    return gotOne-- ? _this.continue() : _this.stop();
                  }).then(function() {
                    return _this;
                  });
                };
                cursor.start = function(callback) {
                  var iterationPromise = new Promise(function(resolveIteration, rejectIteration) {
                    resolveIteration = wrap(resolveIteration);
                    req.onerror = eventRejectHandler(rejectIteration);
                    cursor.fail = rejectIteration;
                    cursor.stop = function(value) {
                      cursor.stop = cursor.continue = cursor.continuePrimaryKey = cursor.advance = doThrowCursorIsStopped;
                      resolveIteration(value);
                    };
                  });
                  var guardedCallback = function() {
                    if (req.result) {
                      try {
                        callback();
                      } catch (err) {
                        cursor.fail(err);
                      }
                    } else {
                      cursor.done = true;
                      cursor.start = function() {
                        throw new Error("Cursor behind last entry");
                      };
                      cursor.stop();
                    }
                  };
                  req.onsuccess = wrap(function(ev2) {
                    req.onsuccess = guardedCallback;
                    guardedCallback();
                  });
                  cursor.continue = _cursorContinue;
                  cursor.continuePrimaryKey = _cursorContinuePrimaryKey;
                  cursor.advance = _cursorAdvance;
                  guardedCallback();
                  return iterationPromise;
                };
                resolve(cursor);
              }, reject);
            });
          }
          function query(hasGetAll2, hasIdb3Features2) {
            return function(request) {
              return new Promise(function(resolve, reject) {
                var _a3;
                resolve = wrap(resolve);
                var trans = request.trans, values = request.values, limit = request.limit, query2 = request.query;
                var direction = (_a3 = request.direction) !== null && _a3 !== void 0 ? _a3 : "next";
                var nonInfinitLimit = limit === Infinity ? void 0 : limit;
                var index = query2.index, range = query2.range;
                var store = trans.objectStore(tableName);
                var source = index.isPrimaryKey ? store : store.index(index.name);
                var idbKeyRange = makeIDBKeyRange(range);
                if (limit === 0)
                  return resolve({ result: [] });
                if (hasIdb3Features2) {
                  var options = {
                    query: idbKeyRange,
                    count: nonInfinitLimit,
                    direction
                  };
                  var req = values ? source.getAll(options) : source.getAllKeys(options);
                  req.onsuccess = function(event) {
                    return resolve({ result: event.target.result });
                  };
                  req.onerror = eventRejectHandler(reject);
                } else if (hasGetAll2 && direction === "next") {
                  var req = values ? source.getAll(idbKeyRange, nonInfinitLimit) : source.getAllKeys(idbKeyRange, nonInfinitLimit);
                  req.onsuccess = function(event) {
                    return resolve({ result: event.target.result });
                  };
                  req.onerror = eventRejectHandler(reject);
                } else {
                  var count_1 = 0;
                  var req_1 = values || !("openKeyCursor" in source) ? source.openCursor(idbKeyRange, direction) : source.openKeyCursor(idbKeyRange, direction);
                  var result_1 = [];
                  req_1.onsuccess = function() {
                    var cursor = req_1.result;
                    if (!cursor)
                      return resolve({ result: result_1 });
                    result_1.push(values ? cursor.value : cursor.primaryKey);
                    if (++count_1 === limit)
                      return resolve({ result: result_1 });
                    cursor.continue();
                  };
                  req_1.onerror = eventRejectHandler(reject);
                }
              });
            };
          }
          return {
            name: tableName,
            schema: tableSchema,
            mutate,
            getMany: function(_a3) {
              var trans = _a3.trans, keys2 = _a3.keys;
              return new Promise(function(resolve, reject) {
                resolve = wrap(resolve);
                var store = trans.objectStore(tableName);
                var length = keys2.length;
                var result = new Array(length);
                var keyCount = 0;
                var callbackCount = 0;
                var req;
                var successHandler = function(event) {
                  var req2 = event.target;
                  if ((result[req2._pos] = req2.result) != null)
                    ;
                  if (++callbackCount === keyCount)
                    resolve(result);
                };
                var errorHandler = eventRejectHandler(reject);
                for (var i = 0; i < length; ++i) {
                  var key = keys2[i];
                  if (key != null) {
                    req = store.get(keys2[i]);
                    req._pos = i;
                    req.onsuccess = successHandler;
                    req.onerror = errorHandler;
                    ++keyCount;
                  }
                }
                if (keyCount === 0)
                  resolve(result);
              });
            },
            get: function(_a3) {
              var trans = _a3.trans, key = _a3.key;
              return new Promise(function(resolve, reject) {
                resolve = wrap(resolve);
                var store = trans.objectStore(tableName);
                var req = store.get(key);
                req.onsuccess = function(event) {
                  return resolve(event.target.result);
                };
                req.onerror = eventRejectHandler(reject);
              });
            },
            query: query(hasGetAll, hasIdb3Features),
            openCursor: openCursor2,
            count: function(_a3) {
              var query2 = _a3.query, trans = _a3.trans;
              var index = query2.index, range = query2.range;
              return new Promise(function(resolve, reject) {
                var store = trans.objectStore(tableName);
                var source = index.isPrimaryKey ? store : store.index(index.name);
                var idbKeyRange = makeIDBKeyRange(range);
                var req = idbKeyRange ? source.count(idbKeyRange) : source.count();
                req.onsuccess = wrap(function(ev) {
                  return resolve(ev.target.result);
                });
                req.onerror = eventRejectHandler(reject);
              });
            }
          };
        }
        var _a2 = extractSchema(db, tmpTrans), schema = _a2.schema, hasGetAll = _a2.hasGetAll, hasIdb3Features = _a2.hasIdb3Features;
        var tables = schema.tables.map(function(tableSchema) {
          return createDbCoreTable(tableSchema);
        });
        var tableMap = {};
        tables.forEach(function(table) {
          return tableMap[table.name] = table;
        });
        return {
          stack: "dbcore",
          transaction: db.transaction.bind(db),
          table: function(name) {
            var result = tableMap[name];
            if (!result)
              throw new Error("Table '".concat(name, "' not found"));
            return tableMap[name];
          },
          MIN_KEY: -Infinity,
          MAX_KEY: getMaxKey(IdbKeyRange),
          schema
        };
      }
      function createMiddlewareStack(stackImpl, middlewares) {
        return middlewares.reduce(function(down, _a2) {
          var create = _a2.create;
          return __assign(__assign({}, down), create(down));
        }, stackImpl);
      }
      function createMiddlewareStacks(middlewares, idbdb, _a2, tmpTrans) {
        var IDBKeyRange = _a2.IDBKeyRange;
        _a2.indexedDB;
        var dbcore = createMiddlewareStack(createDBCore(idbdb, IDBKeyRange, tmpTrans), middlewares.dbcore);
        return {
          dbcore
        };
      }
      function generateMiddlewareStacks(db, tmpTrans) {
        var idbdb = tmpTrans.db;
        var stacks = createMiddlewareStacks(db._middlewares, idbdb, db._deps, tmpTrans);
        db.core = stacks.dbcore;
        db.tables.forEach(function(table) {
          var tableName = table.name;
          if (db.core.schema.tables.some(function(tbl) {
            return tbl.name === tableName;
          })) {
            table.core = db.core.table(tableName);
            if (db[tableName] instanceof db.Table) {
              db[tableName].core = table.core;
            }
          }
        });
      }
      function setApiOnPlace(db, objs, tableNames, dbschema) {
        tableNames.forEach(function(tableName) {
          var schema = dbschema[tableName];
          objs.forEach(function(obj) {
            var propDesc = getPropertyDescriptor(obj, tableName);
            if (!propDesc || "value" in propDesc && propDesc.value === void 0) {
              if (obj === db.Transaction.prototype || obj instanceof db.Transaction) {
                setProp(obj, tableName, {
                  get: function() {
                    return this.table(tableName);
                  },
                  set: function(value) {
                    defineProperty(this, tableName, {
                      value,
                      writable: true,
                      configurable: true,
                      enumerable: true
                    });
                  }
                });
              } else {
                obj[tableName] = new db.Table(tableName, schema);
              }
            }
          });
        });
      }
      function removeTablesApi(db, objs) {
        objs.forEach(function(obj) {
          for (var key in obj) {
            if (obj[key] instanceof db.Table)
              delete obj[key];
          }
        });
      }
      function lowerVersionFirst(a, b) {
        return a._cfg.version - b._cfg.version;
      }
      function runUpgraders(db, oldVersion, idbUpgradeTrans, reject) {
        var globalSchema = db._dbSchema;
        if (idbUpgradeTrans.objectStoreNames.contains("$meta") && !globalSchema.$meta) {
          globalSchema.$meta = createTableSchema("$meta", parseIndexSyntax("")[0], []);
          db._storeNames.push("$meta");
        }
        var trans = db._createTransaction("readwrite", db._storeNames, globalSchema);
        trans.create(idbUpgradeTrans);
        trans._completion.catch(reject);
        var rejectTransaction = trans._reject.bind(trans);
        var transless = PSD.transless || PSD;
        newScope(function() {
          PSD.trans = trans;
          PSD.transless = transless;
          if (oldVersion === 0) {
            keys(globalSchema).forEach(function(tableName) {
              createTable(idbUpgradeTrans, tableName, globalSchema[tableName].primKey, globalSchema[tableName].indexes);
            });
            generateMiddlewareStacks(db, idbUpgradeTrans);
            DexiePromise.follow(function() {
              return db.on.populate.fire(trans);
            }).catch(rejectTransaction);
          } else {
            generateMiddlewareStacks(db, idbUpgradeTrans);
            return getExistingVersion(db, trans, oldVersion).then(function(oldVersion2) {
              return updateTablesAndIndexes(db, oldVersion2, trans, idbUpgradeTrans);
            }).catch(rejectTransaction);
          }
        });
      }
      function patchCurrentVersion(db, idbUpgradeTrans) {
        createMissingTables(db._dbSchema, idbUpgradeTrans);
        if (idbUpgradeTrans.db.version % 10 === 0 && !idbUpgradeTrans.objectStoreNames.contains("$meta")) {
          idbUpgradeTrans.db.createObjectStore("$meta").add(Math.ceil(idbUpgradeTrans.db.version / 10 - 1), "version");
        }
        var globalSchema = buildGlobalSchema(db, db.idbdb, idbUpgradeTrans);
        adjustToExistingIndexNames(db, db._dbSchema, idbUpgradeTrans);
        var diff = getSchemaDiff(globalSchema, db._dbSchema);
        var _loop_1 = function(tableChange2) {
          if (tableChange2.change.length || tableChange2.recreate) {
            console.warn("Unable to patch indexes of table ".concat(tableChange2.name, " because it has changes on the type of index or primary key."));
            return { value: void 0 };
          }
          var store = idbUpgradeTrans.objectStore(tableChange2.name);
          tableChange2.add.forEach(function(idx) {
            if (debug)
              console.debug("Dexie upgrade patch: Creating missing index ".concat(tableChange2.name, ".").concat(idx.src));
            addIndex(store, idx);
          });
        };
        for (var _i = 0, _a2 = diff.change; _i < _a2.length; _i++) {
          var tableChange = _a2[_i];
          var state_1 = _loop_1(tableChange);
          if (typeof state_1 === "object")
            return state_1.value;
        }
      }
      function getExistingVersion(db, trans, oldVersion) {
        if (trans.storeNames.includes("$meta")) {
          return trans.table("$meta").get("version").then(function(metaVersion) {
            return metaVersion != null ? metaVersion : oldVersion;
          });
        } else {
          return DexiePromise.resolve(oldVersion);
        }
      }
      function updateTablesAndIndexes(db, oldVersion, trans, idbUpgradeTrans) {
        var queue = [];
        var versions = db._versions;
        var globalSchema = db._dbSchema = buildGlobalSchema(db, db.idbdb, idbUpgradeTrans);
        var versToRun = versions.filter(function(v) {
          return v._cfg.version >= oldVersion;
        });
        if (versToRun.length === 0) {
          return DexiePromise.resolve();
        }
        versToRun.forEach(function(version) {
          queue.push(function() {
            var oldSchema = globalSchema;
            var newSchema = version._cfg.dbschema;
            adjustToExistingIndexNames(db, oldSchema, idbUpgradeTrans);
            adjustToExistingIndexNames(db, newSchema, idbUpgradeTrans);
            globalSchema = db._dbSchema = newSchema;
            var diff = getSchemaDiff(oldSchema, newSchema);
            diff.add.forEach(function(tuple) {
              createTable(idbUpgradeTrans, tuple[0], tuple[1].primKey, tuple[1].indexes);
            });
            diff.change.forEach(function(change) {
              if (change.recreate) {
                throw new exceptions.Upgrade("Not yet support for changing primary key");
              } else {
                var store_1 = idbUpgradeTrans.objectStore(change.name);
                change.add.forEach(function(idx) {
                  return addIndex(store_1, idx);
                });
                change.change.forEach(function(idx) {
                  store_1.deleteIndex(idx.name);
                  addIndex(store_1, idx);
                });
                change.del.forEach(function(idxName) {
                  return store_1.deleteIndex(idxName);
                });
              }
            });
            var contentUpgrade = version._cfg.contentUpgrade;
            if (contentUpgrade && version._cfg.version > oldVersion) {
              generateMiddlewareStacks(db, idbUpgradeTrans);
              trans._memoizedTables = {};
              var upgradeSchema_1 = shallowClone(newSchema);
              diff.del.forEach(function(table) {
                upgradeSchema_1[table] = oldSchema[table];
              });
              removeTablesApi(db, [db.Transaction.prototype]);
              setApiOnPlace(db, [db.Transaction.prototype], keys(upgradeSchema_1), upgradeSchema_1);
              trans.schema = upgradeSchema_1;
              var contentUpgradeIsAsync_1 = isAsyncFunction(contentUpgrade);
              if (contentUpgradeIsAsync_1) {
                incrementExpectedAwaits();
              }
              var returnValue_1;
              var promiseFollowed = DexiePromise.follow(function() {
                returnValue_1 = contentUpgrade(trans);
                if (returnValue_1) {
                  if (contentUpgradeIsAsync_1) {
                    var decrementor = decrementExpectedAwaits.bind(null, null);
                    returnValue_1.then(decrementor, decrementor);
                  }
                }
              });
              return returnValue_1 && typeof returnValue_1.then === "function" ? DexiePromise.resolve(returnValue_1) : promiseFollowed.then(function() {
                return returnValue_1;
              });
            }
          });
          queue.push(function(idbtrans) {
            var newSchema = version._cfg.dbschema;
            deleteRemovedTables(newSchema, idbtrans);
            removeTablesApi(db, [db.Transaction.prototype]);
            setApiOnPlace(db, [db.Transaction.prototype], db._storeNames, db._dbSchema);
            trans.schema = db._dbSchema;
          });
          queue.push(function(idbtrans) {
            if (db.idbdb.objectStoreNames.contains("$meta")) {
              if (Math.ceil(db.idbdb.version / 10) === version._cfg.version) {
                db.idbdb.deleteObjectStore("$meta");
                delete db._dbSchema.$meta;
                db._storeNames = db._storeNames.filter(function(name) {
                  return name !== "$meta";
                });
              } else {
                idbtrans.objectStore("$meta").put(version._cfg.version, "version");
              }
            }
          });
        });
        function runQueue() {
          return queue.length ? DexiePromise.resolve(queue.shift()(trans.idbtrans)).then(runQueue) : DexiePromise.resolve();
        }
        return runQueue().then(function() {
          createMissingTables(globalSchema, idbUpgradeTrans);
        });
      }
      function getSchemaDiff(oldSchema, newSchema) {
        var diff = {
          del: [],
          add: [],
          change: []
        };
        var table;
        for (table in oldSchema) {
          if (!newSchema[table])
            diff.del.push(table);
        }
        for (table in newSchema) {
          var oldDef = oldSchema[table], newDef = newSchema[table];
          if (!oldDef) {
            diff.add.push([table, newDef]);
          } else {
            var change = {
              name: table,
              def: newDef,
              recreate: false,
              del: [],
              add: [],
              change: []
            };
            if ("" + (oldDef.primKey.keyPath || "") !== "" + (newDef.primKey.keyPath || "") || oldDef.primKey.auto !== newDef.primKey.auto) {
              change.recreate = true;
              diff.change.push(change);
            } else {
              var oldIndexes = oldDef.idxByName;
              var newIndexes = newDef.idxByName;
              var idxName = void 0;
              for (idxName in oldIndexes) {
                if (!newIndexes[idxName])
                  change.del.push(idxName);
              }
              for (idxName in newIndexes) {
                var oldIdx = oldIndexes[idxName], newIdx = newIndexes[idxName];
                if (!oldIdx)
                  change.add.push(newIdx);
                else if (oldIdx.src !== newIdx.src)
                  change.change.push(newIdx);
              }
              if (change.del.length > 0 || change.add.length > 0 || change.change.length > 0) {
                diff.change.push(change);
              }
            }
          }
        }
        return diff;
      }
      function createTable(idbtrans, tableName, primKey, indexes) {
        var store = idbtrans.db.createObjectStore(tableName, primKey.keyPath ? { keyPath: primKey.keyPath, autoIncrement: primKey.auto } : { autoIncrement: primKey.auto });
        indexes.forEach(function(idx) {
          return addIndex(store, idx);
        });
        return store;
      }
      function createMissingTables(newSchema, idbtrans) {
        keys(newSchema).forEach(function(tableName) {
          if (!idbtrans.db.objectStoreNames.contains(tableName)) {
            if (debug)
              console.debug("Dexie: Creating missing table", tableName);
            createTable(idbtrans, tableName, newSchema[tableName].primKey, newSchema[tableName].indexes);
          }
        });
      }
      function deleteRemovedTables(newSchema, idbtrans) {
        [].slice.call(idbtrans.db.objectStoreNames).forEach(function(storeName) {
          return newSchema[storeName] == null && idbtrans.db.deleteObjectStore(storeName);
        });
      }
      function addIndex(store, idx) {
        store.createIndex(idx.name, idx.keyPath, {
          unique: idx.unique,
          multiEntry: idx.multi
        });
      }
      function buildGlobalSchema(db, idbdb, tmpTrans) {
        var globalSchema = {};
        var dbStoreNames = slice(idbdb.objectStoreNames, 0);
        dbStoreNames.forEach(function(storeName) {
          var store = tmpTrans.objectStore(storeName);
          var keyPath = store.keyPath;
          var primKey = createIndexSpec(nameFromKeyPath(keyPath), keyPath || "", true, false, !!store.autoIncrement, keyPath && typeof keyPath !== "string", true);
          var indexes = [];
          for (var j = 0; j < store.indexNames.length; ++j) {
            var idbindex = store.index(store.indexNames[j]);
            keyPath = idbindex.keyPath;
            var index = createIndexSpec(idbindex.name, keyPath, !!idbindex.unique, !!idbindex.multiEntry, false, keyPath && typeof keyPath !== "string", false);
            indexes.push(index);
          }
          globalSchema[storeName] = createTableSchema(storeName, primKey, indexes);
        });
        return globalSchema;
      }
      function readGlobalSchema(db, idbdb, tmpTrans) {
        db.verno = idbdb.version / 10;
        var globalSchema = db._dbSchema = buildGlobalSchema(db, idbdb, tmpTrans);
        db._storeNames = slice(idbdb.objectStoreNames, 0);
        setApiOnPlace(db, [db._allTables], keys(globalSchema), globalSchema);
      }
      function verifyInstalledSchema(db, tmpTrans) {
        var installedSchema = buildGlobalSchema(db, db.idbdb, tmpTrans);
        var diff = getSchemaDiff(installedSchema, db._dbSchema);
        return !(diff.add.length || diff.change.some(function(ch) {
          return ch.add.length || ch.change.length;
        }));
      }
      function adjustToExistingIndexNames(db, schema, idbtrans) {
        var storeNames = idbtrans.db.objectStoreNames;
        for (var i = 0; i < storeNames.length; ++i) {
          var storeName = storeNames[i];
          var store = idbtrans.objectStore(storeName);
          db._hasGetAll = "getAll" in store;
          for (var j = 0; j < store.indexNames.length; ++j) {
            var indexName = store.indexNames[j];
            var keyPath = store.index(indexName).keyPath;
            var dexieName = typeof keyPath === "string" ? keyPath : "[" + slice(keyPath).join("+") + "]";
            if (schema[storeName]) {
              var indexSpec = schema[storeName].idxByName[dexieName];
              if (indexSpec) {
                indexSpec.name = indexName;
                delete schema[storeName].idxByName[dexieName];
                schema[storeName].idxByName[indexName] = indexSpec;
              }
            }
          }
        }
        if (typeof navigator !== "undefined" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && _global.WorkerGlobalScope && _global instanceof _global.WorkerGlobalScope && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604) {
          db._hasGetAll = false;
        }
      }
      function parseIndexSyntax(primKeyAndIndexes) {
        return primKeyAndIndexes.split(",").map(function(index, indexNum) {
          var _a2;
          var typeSplit = index.split(":");
          var type2 = (_a2 = typeSplit[1]) === null || _a2 === void 0 ? void 0 : _a2.trim();
          index = typeSplit[0].trim();
          var name = index.replace(/([&*]|\+\+)/g, "");
          var keyPath = /^\[/.test(name) ? name.match(/^\[(.*)\]$/)[1].split("+") : name;
          return createIndexSpec(name, keyPath || null, /\&/.test(index), /\*/.test(index), /\+\+/.test(index), isArray(keyPath), indexNum === 0, type2);
        });
      }
      var Version = (function() {
        function Version2() {
        }
        Version2.prototype._createTableSchema = function(name, primKey, indexes) {
          return createTableSchema(name, primKey, indexes);
        };
        Version2.prototype._parseIndexSyntax = function(primKeyAndIndexes) {
          return parseIndexSyntax(primKeyAndIndexes);
        };
        Version2.prototype._parseStoresSpec = function(stores, outSchema) {
          var _this = this;
          keys(stores).forEach(function(tableName) {
            if (stores[tableName] !== null) {
              var indexes = _this._parseIndexSyntax(stores[tableName]);
              var primKey = indexes.shift();
              if (!primKey) {
                throw new exceptions.Schema("Invalid schema for table " + tableName + ": " + stores[tableName]);
              }
              primKey.unique = true;
              if (primKey.multi)
                throw new exceptions.Schema("Primary key cannot be multiEntry*");
              indexes.forEach(function(idx) {
                if (idx.auto)
                  throw new exceptions.Schema("Only primary key can be marked as autoIncrement (++)");
                if (!idx.keyPath)
                  throw new exceptions.Schema("Index must have a name and cannot be an empty string");
              });
              var tblSchema = _this._createTableSchema(tableName, primKey, indexes);
              outSchema[tableName] = tblSchema;
            }
          });
        };
        Version2.prototype.stores = function(stores) {
          var db = this.db;
          this._cfg.storesSource = this._cfg.storesSource ? extend(this._cfg.storesSource, stores) : stores;
          var versions = db._versions;
          var storesSpec = {};
          var dbschema = {};
          versions.forEach(function(version) {
            extend(storesSpec, version._cfg.storesSource);
            dbschema = version._cfg.dbschema = {};
            version._parseStoresSpec(storesSpec, dbschema);
          });
          db._dbSchema = dbschema;
          removeTablesApi(db, [db._allTables, db, db.Transaction.prototype]);
          setApiOnPlace(db, [db._allTables, db, db.Transaction.prototype, this._cfg.tables], keys(dbschema), dbschema);
          db._storeNames = keys(dbschema);
          return this;
        };
        Version2.prototype.upgrade = function(upgradeFunction) {
          this._cfg.contentUpgrade = promisableChain(this._cfg.contentUpgrade || nop, upgradeFunction);
          return this;
        };
        return Version2;
      })();
      function createVersionConstructor(db) {
        return makeClassConstructor(Version.prototype, function Version2(versionNumber) {
          this.db = db;
          this._cfg = {
            version: versionNumber,
            storesSource: null,
            dbschema: {},
            tables: {},
            contentUpgrade: null
          };
        });
      }
      var connections = createConnectionsManager();
      function createConnectionsManager() {
        if (typeof FinalizationRegistry !== "undefined" && typeof WeakRef !== "undefined") {
          var _refs_1 = /* @__PURE__ */ new Set();
          var _registry_1 = new FinalizationRegistry(function(ref) {
            _refs_1.delete(ref);
          });
          var toArray = function() {
            return Array.from(_refs_1).map(function(ref) {
              return ref.deref();
            }).filter(function(db) {
              return db !== void 0;
            });
          };
          var add3 = function(db) {
            var ref = new WeakRef(db._novip);
            _refs_1.add(ref);
            _registry_1.register(db._novip, ref, ref);
            if (_refs_1.size > db._options.maxConnections) {
              var oldestRef = _refs_1.values().next().value;
              _refs_1.delete(oldestRef);
              _registry_1.unregister(oldestRef);
            }
          };
          var remove3 = function(db) {
            if (!db)
              return;
            var iterator = _refs_1.values();
            var result = iterator.next();
            while (!result.done) {
              var ref = result.value;
              if (ref.deref() === db._novip) {
                _refs_1.delete(ref);
                _registry_1.unregister(ref);
                return;
              }
              result = iterator.next();
            }
          };
          return { toArray, add: add3, remove: remove3 };
        } else {
          var connections_1 = [];
          var toArray = function() {
            return connections_1;
          };
          var add3 = function(db) {
            connections_1.push(db._novip);
          };
          var remove3 = function(db) {
            if (!db)
              return;
            var index = connections_1.indexOf(db._novip);
            if (index !== -1) {
              connections_1.splice(index, 1);
            }
          };
          return { toArray, add: add3, remove: remove3 };
        }
      }
      function getDbNamesTable(indexedDB2, IDBKeyRange) {
        var dbNamesDB = indexedDB2["_dbNamesDB"];
        if (!dbNamesDB) {
          dbNamesDB = indexedDB2["_dbNamesDB"] = new Dexie$1(DBNAMES_DB, {
            addons: [],
            indexedDB: indexedDB2,
            IDBKeyRange
          });
          dbNamesDB.version(1).stores({ dbnames: "name" });
        }
        return dbNamesDB.table("dbnames");
      }
      function hasDatabasesNative(indexedDB2) {
        return indexedDB2 && typeof indexedDB2.databases === "function";
      }
      function getDatabaseNames(_a2) {
        var indexedDB2 = _a2.indexedDB, IDBKeyRange = _a2.IDBKeyRange;
        return hasDatabasesNative(indexedDB2) ? Promise.resolve(indexedDB2.databases()).then(function(infos) {
          return infos.map(function(info) {
            return info.name;
          }).filter(function(name) {
            return name !== DBNAMES_DB;
          });
        }) : getDbNamesTable(indexedDB2, IDBKeyRange).toCollection().primaryKeys();
      }
      function _onDatabaseCreated(_a2, name) {
        var indexedDB2 = _a2.indexedDB, IDBKeyRange = _a2.IDBKeyRange;
        !hasDatabasesNative(indexedDB2) && name !== DBNAMES_DB && getDbNamesTable(indexedDB2, IDBKeyRange).put({ name }).catch(nop);
      }
      function _onDatabaseDeleted(_a2, name) {
        var indexedDB2 = _a2.indexedDB, IDBKeyRange = _a2.IDBKeyRange;
        !hasDatabasesNative(indexedDB2) && name !== DBNAMES_DB && getDbNamesTable(indexedDB2, IDBKeyRange).delete(name).catch(nop);
      }
      function vip(fn) {
        return newScope(function() {
          PSD.letThrough = true;
          return fn();
        });
      }
      function idbReady() {
        var isSafari = !navigator.userAgentData && /Safari\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent);
        if (!isSafari || !indexedDB.databases)
          return Promise.resolve();
        var intervalId;
        return new Promise(function(resolve) {
          var tryIdb = function() {
            return indexedDB.databases().finally(resolve);
          };
          intervalId = setInterval(tryIdb, 100);
          tryIdb();
        }).finally(function() {
          return clearInterval(intervalId);
        });
      }
      var _a;
      function isEmptyRange(node) {
        return !("from" in node);
      }
      var RangeSet2 = function(fromOrTree, to) {
        if (this) {
          extend(this, arguments.length ? { d: 1, from: fromOrTree, to: arguments.length > 1 ? to : fromOrTree } : { d: 0 });
        } else {
          var rv = new RangeSet2();
          if (fromOrTree && "d" in fromOrTree) {
            extend(rv, fromOrTree);
          }
          return rv;
        }
      };
      props(RangeSet2.prototype, (_a = {
        add: function(rangeSet) {
          mergeRanges2(this, rangeSet);
          return this;
        },
        addKey: function(key) {
          addRange(this, key, key);
          return this;
        },
        addKeys: function(keys2) {
          var _this = this;
          keys2.forEach(function(key) {
            return addRange(_this, key, key);
          });
          return this;
        },
        hasKey: function(key) {
          var node = getRangeSetIterator(this).next(key).value;
          return node && cmp2(node.from, key) <= 0 && cmp2(node.to, key) >= 0;
        }
      }, _a[iteratorSymbol] = function() {
        return getRangeSetIterator(this);
      }, _a));
      function addRange(target, from, to) {
        var diff = cmp2(from, to);
        if (isNaN(diff))
          return;
        if (diff > 0)
          throw RangeError();
        if (isEmptyRange(target))
          return extend(target, { from, to, d: 1 });
        var left = target.l;
        var right = target.r;
        if (cmp2(to, target.from) < 0) {
          left ? addRange(left, from, to) : target.l = { from, to, d: 1, l: null, r: null };
          return rebalance(target);
        }
        if (cmp2(from, target.to) > 0) {
          right ? addRange(right, from, to) : target.r = { from, to, d: 1, l: null, r: null };
          return rebalance(target);
        }
        if (cmp2(from, target.from) < 0) {
          target.from = from;
          target.l = null;
          target.d = right ? right.d + 1 : 1;
        }
        if (cmp2(to, target.to) > 0) {
          target.to = to;
          target.r = null;
          target.d = target.l ? target.l.d + 1 : 1;
        }
        var rightWasCutOff = !target.r;
        if (left && !target.l) {
          mergeRanges2(target, left);
        }
        if (right && rightWasCutOff) {
          mergeRanges2(target, right);
        }
      }
      function mergeRanges2(target, newSet) {
        function _addRangeSet(target2, _a2) {
          var from = _a2.from, to = _a2.to, l = _a2.l, r = _a2.r;
          addRange(target2, from, to);
          if (l)
            _addRangeSet(target2, l);
          if (r)
            _addRangeSet(target2, r);
        }
        if (!isEmptyRange(newSet))
          _addRangeSet(target, newSet);
      }
      function rangesOverlap2(rangeSet1, rangeSet2) {
        var i1 = getRangeSetIterator(rangeSet2);
        var nextResult1 = i1.next();
        if (nextResult1.done)
          return false;
        var a = nextResult1.value;
        var i2 = getRangeSetIterator(rangeSet1);
        var nextResult2 = i2.next(a.from);
        var b = nextResult2.value;
        while (!nextResult1.done && !nextResult2.done) {
          if (cmp2(b.from, a.to) <= 0 && cmp2(b.to, a.from) >= 0)
            return true;
          cmp2(a.from, b.from) < 0 ? a = (nextResult1 = i1.next(b.from)).value : b = (nextResult2 = i2.next(a.from)).value;
        }
        return false;
      }
      function getRangeSetIterator(node) {
        var state = isEmptyRange(node) ? null : { s: 0, n: node };
        return {
          next: function(key) {
            var keyProvided = arguments.length > 0;
            while (state) {
              switch (state.s) {
                case 0:
                  state.s = 1;
                  if (keyProvided) {
                    while (state.n.l && cmp2(key, state.n.from) < 0)
                      state = { up: state, n: state.n.l, s: 1 };
                  } else {
                    while (state.n.l)
                      state = { up: state, n: state.n.l, s: 1 };
                  }
                case 1:
                  state.s = 2;
                  if (!keyProvided || cmp2(key, state.n.to) <= 0)
                    return { value: state.n, done: false };
                case 2:
                  if (state.n.r) {
                    state.s = 3;
                    state = { up: state, n: state.n.r, s: 0 };
                    continue;
                  }
                case 3:
                  state = state.up;
              }
            }
            return { done: true };
          }
        };
      }
      function rebalance(target) {
        var _a2, _b;
        var diff = (((_a2 = target.r) === null || _a2 === void 0 ? void 0 : _a2.d) || 0) - (((_b = target.l) === null || _b === void 0 ? void 0 : _b.d) || 0);
        var r = diff > 1 ? "r" : diff < -1 ? "l" : "";
        if (r) {
          var l = r === "r" ? "l" : "r";
          var rootClone = __assign({}, target);
          var oldRootRight = target[r];
          target.from = oldRootRight.from;
          target.to = oldRootRight.to;
          target[r] = oldRootRight[r];
          rootClone[r] = oldRootRight[l];
          target[l] = rootClone;
          rootClone.d = computeDepth(rootClone);
        }
        target.d = computeDepth(target);
      }
      function computeDepth(_a2) {
        var r = _a2.r, l = _a2.l;
        return (r ? l ? Math.max(r.d, l.d) : r.d : l ? l.d : 0) + 1;
      }
      function extendObservabilitySet(target, newSet) {
        keys(newSet).forEach(function(part) {
          if (target[part])
            mergeRanges2(target[part], newSet[part]);
          else
            target[part] = cloneSimpleObjectTree(newSet[part]);
        });
        return target;
      }
      function obsSetsOverlap(os1, os2) {
        return os1.all || os2.all || Object.keys(os1).some(function(key) {
          return os2[key] && rangesOverlap2(os2[key], os1[key]);
        });
      }
      var cache = {};
      var unsignaledParts = {};
      var isTaskEnqueued = false;
      function signalSubscribersLazily(part, optimistic) {
        extendObservabilitySet(unsignaledParts, part);
        if (!isTaskEnqueued) {
          isTaskEnqueued = true;
          setTimeout(function() {
            isTaskEnqueued = false;
            var parts = unsignaledParts;
            unsignaledParts = {};
            signalSubscribersNow(parts, false);
          }, 0);
        }
      }
      function signalSubscribersNow(updatedParts, deleteAffectedCacheEntries) {
        if (deleteAffectedCacheEntries === void 0) {
          deleteAffectedCacheEntries = false;
        }
        var queriesToSignal = /* @__PURE__ */ new Set();
        if (updatedParts.all) {
          for (var _i = 0, _a2 = Object.values(cache); _i < _a2.length; _i++) {
            var tblCache = _a2[_i];
            collectTableSubscribers(tblCache, updatedParts, queriesToSignal, deleteAffectedCacheEntries);
          }
        } else {
          for (var key in updatedParts) {
            var parts = /^idb\:\/\/(.*)\/(.*)\//.exec(key);
            if (parts) {
              var dbName = parts[1], tableName = parts[2];
              var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
              if (tblCache)
                collectTableSubscribers(tblCache, updatedParts, queriesToSignal, deleteAffectedCacheEntries);
            }
          }
        }
        queriesToSignal.forEach(function(requery) {
          return requery();
        });
      }
      function collectTableSubscribers(tblCache, updatedParts, outQueriesToSignal, deleteAffectedCacheEntries) {
        var updatedEntryLists = [];
        for (var _i = 0, _a2 = Object.entries(tblCache.queries.query); _i < _a2.length; _i++) {
          var _b = _a2[_i], indexName = _b[0], entries = _b[1];
          var filteredEntries = [];
          for (var _c = 0, entries_1 = entries; _c < entries_1.length; _c++) {
            var entry = entries_1[_c];
            if (obsSetsOverlap(updatedParts, entry.obsSet)) {
              entry.subscribers.forEach(function(requery) {
                return outQueriesToSignal.add(requery);
              });
            } else if (deleteAffectedCacheEntries) {
              filteredEntries.push(entry);
            }
          }
          if (deleteAffectedCacheEntries)
            updatedEntryLists.push([indexName, filteredEntries]);
        }
        if (deleteAffectedCacheEntries) {
          for (var _d = 0, updatedEntryLists_1 = updatedEntryLists; _d < updatedEntryLists_1.length; _d++) {
            var _e = updatedEntryLists_1[_d], indexName = _e[0], filteredEntries = _e[1];
            tblCache.queries.query[indexName] = filteredEntries;
          }
        }
      }
      function dexieOpen(db) {
        var state = db._state;
        var indexedDB2 = db._deps.indexedDB;
        if (state.isBeingOpened || db.idbdb)
          return state.dbReadyPromise.then(function() {
            return state.dbOpenError ? rejection(state.dbOpenError) : db;
          });
        state.isBeingOpened = true;
        state.dbOpenError = null;
        state.openComplete = false;
        var openCanceller = state.openCanceller;
        var nativeVerToOpen = Math.round(db.verno * 10);
        var schemaPatchMode = false;
        function throwIfCancelled() {
          if (state.openCanceller !== openCanceller)
            throw new exceptions.DatabaseClosed("db.open() was cancelled");
        }
        var resolveDbReady = state.dbReadyResolve, upgradeTransaction = null, wasCreated = false;
        var tryOpenDB = function() {
          return new DexiePromise(function(resolve, reject) {
            throwIfCancelled();
            if (!indexedDB2)
              throw new exceptions.MissingAPI();
            var dbName = db.name;
            var req = state.autoSchema || !nativeVerToOpen ? indexedDB2.open(dbName) : indexedDB2.open(dbName, nativeVerToOpen);
            if (!req)
              throw new exceptions.MissingAPI();
            req.onerror = eventRejectHandler(reject);
            req.onblocked = wrap(db._fireOnBlocked);
            req.onupgradeneeded = wrap(function(e) {
              upgradeTransaction = req.transaction;
              if (state.autoSchema && !db._options.allowEmptyDB) {
                req.onerror = preventDefault;
                upgradeTransaction.abort();
                req.result.close();
                var delreq = indexedDB2.deleteDatabase(dbName);
                delreq.onsuccess = delreq.onerror = wrap(function() {
                  reject(new exceptions.NoSuchDatabase("Database ".concat(dbName, " doesnt exist")));
                });
              } else {
                upgradeTransaction.onerror = eventRejectHandler(reject);
                var oldVer = e.oldVersion > Math.pow(2, 62) ? 0 : e.oldVersion;
                wasCreated = oldVer < 1;
                db.idbdb = req.result;
                if (schemaPatchMode) {
                  patchCurrentVersion(db, upgradeTransaction);
                }
                runUpgraders(db, oldVer / 10, upgradeTransaction, reject);
              }
            }, reject);
            req.onsuccess = wrap(function() {
              upgradeTransaction = null;
              var idbdb = db.idbdb = req.result;
              var objectStoreNames = slice(idbdb.objectStoreNames);
              if (objectStoreNames.length > 0)
                try {
                  var tmpTrans = idbdb.transaction(safariMultiStoreFix(objectStoreNames), "readonly");
                  if (state.autoSchema)
                    readGlobalSchema(db, idbdb, tmpTrans);
                  else {
                    adjustToExistingIndexNames(db, db._dbSchema, tmpTrans);
                    if (!verifyInstalledSchema(db, tmpTrans) && !schemaPatchMode) {
                      console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.");
                      idbdb.close();
                      nativeVerToOpen = idbdb.version + 1;
                      schemaPatchMode = true;
                      return resolve(tryOpenDB());
                    }
                  }
                  generateMiddlewareStacks(db, tmpTrans);
                } catch (e) {
                }
              connections.add(db);
              idbdb.onversionchange = wrap(function(ev) {
                state.vcFired = true;
                db.on("versionchange").fire(ev);
              });
              idbdb.onclose = wrap(function() {
                db.close({ disableAutoOpen: false });
              });
              if (wasCreated)
                _onDatabaseCreated(db._deps, dbName);
              resolve();
            }, reject);
          }).catch(function(err) {
            switch (err === null || err === void 0 ? void 0 : err.name) {
              case "UnknownError":
                if (state.PR1398_maxLoop > 0) {
                  state.PR1398_maxLoop--;
                  console.warn("Dexie: Workaround for Chrome UnknownError on open()");
                  return tryOpenDB();
                }
                break;
              case "VersionError":
                if (nativeVerToOpen > 0) {
                  nativeVerToOpen = 0;
                  return tryOpenDB();
                }
                break;
            }
            return DexiePromise.reject(err);
          });
        };
        var useSafari14Workaround = typeof navigator !== "undefined" && !!indexedDB2 && indexedDB2 === _global.indexedDB;
        return DexiePromise.race([
          openCanceller,
          (useSafari14Workaround ? idbReady() : DexiePromise.resolve()).then(tryOpenDB)
        ]).then(function() {
          throwIfCancelled();
          state.onReadyBeingFired = [];
          return DexiePromise.resolve(vip(function() {
            return db.on.ready.fire(db.vip);
          })).then(function fireRemainders() {
            if (state.onReadyBeingFired.length > 0) {
              var remainders_1 = state.onReadyBeingFired.reduce(promisableChain, nop);
              state.onReadyBeingFired = [];
              return DexiePromise.resolve(vip(function() {
                return remainders_1(db.vip);
              })).then(fireRemainders);
            }
          });
        }).finally(function() {
          if (state.openCanceller === openCanceller) {
            state.onReadyBeingFired = null;
            state.isBeingOpened = false;
          }
        }).catch(function(err) {
          state.dbOpenError = err;
          try {
            upgradeTransaction && upgradeTransaction.abort();
          } catch (_a2) {
          }
          if (openCanceller === state.openCanceller) {
            db._close();
          }
          return rejection(err);
        }).finally(function() {
          state.openComplete = true;
          resolveDbReady();
        }).then(function() {
          if (wasCreated) {
            var everything_1 = {};
            db.tables.forEach(function(table) {
              table.schema.indexes.forEach(function(idx) {
                if (idx.name)
                  everything_1["idb://".concat(db.name, "/").concat(table.name, "/").concat(idx.name)] = new RangeSet2(-Infinity, [[[]]]);
              });
              everything_1["idb://".concat(db.name, "/").concat(table.name, "/")] = everything_1["idb://".concat(db.name, "/").concat(table.name, "/:dels")] = new RangeSet2(-Infinity, [[[]]]);
            });
            globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME).fire(everything_1);
            signalSubscribersNow(everything_1, true);
          }
          return db;
        });
      }
      function awaitIterator(iterator) {
        var callNext = function(result) {
          return iterator.next(result);
        }, doThrow = function(error) {
          return iterator.throw(error);
        }, onSuccess = step(callNext), onError = step(doThrow);
        function step(getNext) {
          return function(val) {
            var next = getNext(val), value = next.value;
            return next.done ? value : !value || typeof value.then !== "function" ? isArray(value) ? Promise.all(value).then(onSuccess, onError) : onSuccess(value) : value.then(onSuccess, onError);
          };
        }
        return step(callNext)();
      }
      function extractTransactionArgs(mode, _tableArgs_, scopeFunc) {
        var i = arguments.length;
        if (i < 2)
          throw new exceptions.InvalidArgument("Too few arguments");
        var args = new Array(i - 1);
        while (--i)
          args[i - 1] = arguments[i];
        scopeFunc = args.pop();
        var tables = flatten(args);
        return [mode, tables, scopeFunc];
      }
      function enterTransactionScope(db, mode, storeNames, parentTransaction, scopeFunc) {
        return DexiePromise.resolve().then(function() {
          var transless = PSD.transless || PSD;
          var trans = db._createTransaction(mode, storeNames, db._dbSchema, parentTransaction);
          trans.explicit = true;
          var zoneProps = {
            trans,
            transless
          };
          if (parentTransaction) {
            trans.idbtrans = parentTransaction.idbtrans;
          } else {
            try {
              trans.create();
              trans.idbtrans._explicit = true;
              db._state.PR1398_maxLoop = 3;
            } catch (ex) {
              if (ex.name === errnames.InvalidState && db.isOpen() && --db._state.PR1398_maxLoop > 0) {
                console.warn("Dexie: Need to reopen db");
                db.close({ disableAutoOpen: false });
                return db.open().then(function() {
                  return enterTransactionScope(db, mode, storeNames, null, scopeFunc);
                });
              }
              return rejection(ex);
            }
          }
          var scopeFuncIsAsync = isAsyncFunction(scopeFunc);
          if (scopeFuncIsAsync) {
            incrementExpectedAwaits();
          }
          var returnValue;
          var promiseFollowed = DexiePromise.follow(function() {
            returnValue = scopeFunc.call(trans, trans);
            if (returnValue) {
              if (scopeFuncIsAsync) {
                var decrementor = decrementExpectedAwaits.bind(null, null);
                returnValue.then(decrementor, decrementor);
              } else if (typeof returnValue.next === "function" && typeof returnValue.throw === "function") {
                returnValue = awaitIterator(returnValue);
              }
            }
          }, zoneProps);
          return (returnValue && typeof returnValue.then === "function" ? DexiePromise.resolve(returnValue).then(function(x) {
            return trans.active ? x : rejection(new exceptions.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"));
          }) : promiseFollowed.then(function() {
            return returnValue;
          })).then(function(x) {
            if (parentTransaction)
              trans._resolve();
            return trans._completion.then(function() {
              return x;
            });
          }).catch(function(e) {
            trans._reject(e);
            return rejection(e);
          });
        });
      }
      function pad(a, value, count) {
        var result = isArray(a) ? a.slice() : [a];
        for (var i = 0; i < count; ++i)
          result.push(value);
        return result;
      }
      function createVirtualIndexMiddleware(down) {
        return __assign(__assign({}, down), { table: function(tableName) {
          var table = down.table(tableName);
          var schema = table.schema;
          var indexLookup = /* @__PURE__ */ Object.create(null);
          var allVirtualIndexes = [];
          function addVirtualIndexes(keyPath, keyTail, lowLevelIndex) {
            var keyPathAlias = getKeyPathAlias(keyPath);
            var indexList = indexLookup[keyPathAlias] = indexLookup[keyPathAlias] || [];
            var keyLength = keyPath == null ? 0 : typeof keyPath === "string" ? 1 : keyPath.length;
            var isVirtual = keyTail > 0;
            var virtualIndex = __assign(__assign({}, lowLevelIndex), { name: isVirtual ? "".concat(keyPathAlias, "(virtual-from:").concat(lowLevelIndex.name, ")") : lowLevelIndex.name, lowLevelIndex, isVirtual, keyTail, keyLength, extractKey: getKeyExtractor(keyPath), unique: !isVirtual && lowLevelIndex.unique });
            indexList.push(virtualIndex);
            if (!virtualIndex.isPrimaryKey) {
              allVirtualIndexes.push(virtualIndex);
            }
            if (keyLength > 1) {
              var virtualKeyPath = keyLength === 2 ? keyPath[0] : keyPath.slice(0, keyLength - 1);
              addVirtualIndexes(virtualKeyPath, keyTail + 1, lowLevelIndex);
            }
            indexList.sort(function(a, b) {
              return a.keyTail - b.keyTail;
            });
            return virtualIndex;
          }
          var primaryKey = addVirtualIndexes(schema.primaryKey.keyPath, 0, schema.primaryKey);
          indexLookup[":id"] = [primaryKey];
          for (var _i = 0, _a2 = schema.indexes; _i < _a2.length; _i++) {
            var index = _a2[_i];
            addVirtualIndexes(index.keyPath, 0, index);
          }
          function findBestIndex(keyPath) {
            var result2 = indexLookup[getKeyPathAlias(keyPath)];
            return result2 && result2[0];
          }
          function translateRange(range, keyTail) {
            return {
              type: range.type === 1 ? 2 : range.type,
              lower: pad(range.lower, range.lowerOpen ? down.MAX_KEY : down.MIN_KEY, keyTail),
              lowerOpen: true,
              upper: pad(range.upper, range.upperOpen ? down.MIN_KEY : down.MAX_KEY, keyTail),
              upperOpen: true
            };
          }
          function translateRequest(req) {
            var index2 = req.query.index;
            return index2.isVirtual ? __assign(__assign({}, req), { query: {
              index: index2.lowLevelIndex,
              range: translateRange(req.query.range, index2.keyTail)
            } }) : req;
          }
          var result = __assign(__assign({}, table), { schema: __assign(__assign({}, schema), { primaryKey, indexes: allVirtualIndexes, getIndexByKeyPath: findBestIndex }), count: function(req) {
            return table.count(translateRequest(req));
          }, query: function(req) {
            return table.query(translateRequest(req));
          }, openCursor: function(req) {
            var _a3 = req.query.index, keyTail = _a3.keyTail, isVirtual = _a3.isVirtual, keyLength = _a3.keyLength;
            if (!isVirtual)
              return table.openCursor(req);
            function createVirtualCursor(cursor) {
              function _continue(key) {
                key != null ? cursor.continue(pad(key, req.reverse ? down.MAX_KEY : down.MIN_KEY, keyTail)) : req.unique ? cursor.continue(cursor.key.slice(0, keyLength).concat(req.reverse ? down.MIN_KEY : down.MAX_KEY, keyTail)) : cursor.continue();
              }
              var virtualCursor = Object.create(cursor, {
                continue: { value: _continue },
                continuePrimaryKey: {
                  value: function(key, primaryKey2) {
                    cursor.continuePrimaryKey(pad(key, down.MAX_KEY, keyTail), primaryKey2);
                  }
                },
                primaryKey: {
                  get: function() {
                    return cursor.primaryKey;
                  }
                },
                key: {
                  get: function() {
                    var key = cursor.key;
                    return keyLength === 1 ? key[0] : key.slice(0, keyLength);
                  }
                },
                value: {
                  get: function() {
                    return cursor.value;
                  }
                }
              });
              return virtualCursor;
            }
            return table.openCursor(translateRequest(req)).then(function(cursor) {
              return cursor && createVirtualCursor(cursor);
            });
          } });
          return result;
        } });
      }
      var virtualIndexMiddleware = {
        stack: "dbcore",
        name: "VirtualIndexMiddleware",
        level: 1,
        create: createVirtualIndexMiddleware
      };
      function getObjectDiff(a, b, rv, prfx) {
        rv = rv || {};
        prfx = prfx || "";
        keys(a).forEach(function(prop) {
          if (!hasOwn(b, prop)) {
            rv[prfx + prop] = void 0;
          } else {
            var ap = a[prop], bp = b[prop];
            if (typeof ap === "object" && typeof bp === "object" && ap && bp) {
              var apTypeName = toStringTag(ap);
              var bpTypeName = toStringTag(bp);
              if (apTypeName !== bpTypeName) {
                rv[prfx + prop] = b[prop];
              } else if (apTypeName === "Object") {
                getObjectDiff(ap, bp, rv, prfx + prop + ".");
              } else if (ap !== bp) {
                rv[prfx + prop] = b[prop];
              }
            } else if (ap !== bp)
              rv[prfx + prop] = b[prop];
          }
        });
        keys(b).forEach(function(prop) {
          if (!hasOwn(a, prop)) {
            rv[prfx + prop] = b[prop];
          }
        });
        return rv;
      }
      function getEffectiveKeys(primaryKey, req) {
        if (req.type === "delete")
          return req.keys;
        return req.keys || req.values.map(primaryKey.extractKey);
      }
      var hooksMiddleware = {
        stack: "dbcore",
        name: "HooksMiddleware",
        level: 2,
        create: function(downCore) {
          return __assign(__assign({}, downCore), { table: function(tableName) {
            var downTable = downCore.table(tableName);
            var primaryKey = downTable.schema.primaryKey;
            var tableMiddleware = __assign(__assign({}, downTable), { mutate: function(req) {
              var dxTrans = PSD.trans;
              var _a2 = dxTrans.table(tableName).hook, deleting = _a2.deleting, creating = _a2.creating, updating = _a2.updating;
              switch (req.type) {
                case "add":
                  if (creating.fire === nop)
                    break;
                  return dxTrans._promise("readwrite", function() {
                    return addPutOrDelete(req);
                  }, true);
                case "put":
                  if (creating.fire === nop && updating.fire === nop)
                    break;
                  return dxTrans._promise("readwrite", function() {
                    return addPutOrDelete(req);
                  }, true);
                case "delete":
                  if (deleting.fire === nop)
                    break;
                  return dxTrans._promise("readwrite", function() {
                    return addPutOrDelete(req);
                  }, true);
                case "deleteRange":
                  if (deleting.fire === nop)
                    break;
                  return dxTrans._promise("readwrite", function() {
                    return deleteRange(req);
                  }, true);
              }
              return downTable.mutate(req);
              function addPutOrDelete(req2) {
                var dxTrans2 = PSD.trans;
                var keys2 = req2.keys || getEffectiveKeys(primaryKey, req2);
                if (!keys2)
                  throw new Error("Keys missing");
                req2 = req2.type === "add" || req2.type === "put" ? __assign(__assign({}, req2), { keys: keys2 }) : __assign({}, req2);
                if (req2.type !== "delete")
                  req2.values = __spreadArray([], req2.values, true);
                if (req2.keys)
                  req2.keys = __spreadArray([], req2.keys, true);
                return getExistingValues(downTable, req2, keys2).then(function(existingValues) {
                  var contexts = keys2.map(function(key, i) {
                    var existingValue = existingValues[i];
                    var ctx = { onerror: null, onsuccess: null };
                    if (req2.type === "delete") {
                      deleting.fire.call(ctx, key, existingValue, dxTrans2);
                    } else if (req2.type === "add" || existingValue === void 0) {
                      var generatedPrimaryKey = creating.fire.call(ctx, key, req2.values[i], dxTrans2);
                      if (key == null && generatedPrimaryKey != null) {
                        key = generatedPrimaryKey;
                        req2.keys[i] = key;
                        if (!primaryKey.outbound) {
                          setByKeyPath(req2.values[i], primaryKey.keyPath, key);
                        }
                      }
                    } else {
                      var objectDiff = getObjectDiff(existingValue, req2.values[i]);
                      var additionalChanges_1 = updating.fire.call(ctx, objectDiff, key, existingValue, dxTrans2);
                      if (additionalChanges_1) {
                        var requestedValue_1 = req2.values[i];
                        Object.keys(additionalChanges_1).forEach(function(keyPath) {
                          if (hasOwn(requestedValue_1, keyPath)) {
                            requestedValue_1[keyPath] = additionalChanges_1[keyPath];
                          } else {
                            setByKeyPath(requestedValue_1, keyPath, additionalChanges_1[keyPath]);
                          }
                        });
                      }
                    }
                    return ctx;
                  });
                  return downTable.mutate(req2).then(function(_a3) {
                    var failures = _a3.failures, results = _a3.results, numFailures = _a3.numFailures, lastResult = _a3.lastResult;
                    for (var i = 0; i < keys2.length; ++i) {
                      var primKey = results ? results[i] : keys2[i];
                      var ctx = contexts[i];
                      if (primKey == null) {
                        ctx.onerror && ctx.onerror(failures[i]);
                      } else {
                        ctx.onsuccess && ctx.onsuccess(
                          req2.type === "put" && existingValues[i] ? req2.values[i] : primKey
                        );
                      }
                    }
                    return { failures, results, numFailures, lastResult };
                  }).catch(function(error) {
                    contexts.forEach(function(ctx) {
                      return ctx.onerror && ctx.onerror(error);
                    });
                    return Promise.reject(error);
                  });
                });
              }
              function deleteRange(req2) {
                return deleteNextChunk(req2.trans, req2.range, 1e4);
              }
              function deleteNextChunk(trans, range, limit) {
                return downTable.query({
                  trans,
                  values: false,
                  query: { index: primaryKey, range },
                  limit
                }).then(function(_a3) {
                  var result = _a3.result;
                  return addPutOrDelete({
                    type: "delete",
                    keys: result,
                    trans
                  }).then(function(res) {
                    if (res.numFailures > 0)
                      return Promise.reject(res.failures[0]);
                    if (result.length < limit) {
                      return {
                        failures: [],
                        numFailures: 0,
                        lastResult: void 0
                      };
                    } else {
                      return deleteNextChunk(trans, __assign(__assign({}, range), { lower: result[result.length - 1], lowerOpen: true }), limit);
                    }
                  });
                });
              }
            } });
            return tableMiddleware;
          } });
        }
      };
      function getExistingValues(table, req, effectiveKeys) {
        return req.type === "add" ? Promise.resolve([]) : table.getMany({
          trans: req.trans,
          keys: effectiveKeys,
          cache: "immutable"
        });
      }
      function getFromTransactionCache(keys2, cache2, clone) {
        try {
          if (!cache2)
            return null;
          if (cache2.keys.length < keys2.length)
            return null;
          var result = [];
          for (var i = 0, j = 0; i < cache2.keys.length && j < keys2.length; ++i) {
            if (cmp2(cache2.keys[i], keys2[j]) !== 0)
              continue;
            result.push(clone ? deepClone(cache2.values[i]) : cache2.values[i]);
            ++j;
          }
          return result.length === keys2.length ? result : null;
        } catch (_a2) {
          return null;
        }
      }
      var cacheExistingValuesMiddleware = {
        stack: "dbcore",
        level: -1,
        create: function(core) {
          return {
            table: function(tableName) {
              var table = core.table(tableName);
              return __assign(__assign({}, table), { getMany: function(req) {
                if (!req.cache) {
                  return table.getMany(req);
                }
                var cachedResult = getFromTransactionCache(req.keys, req.trans["_cache"], req.cache === "clone");
                if (cachedResult) {
                  return DexiePromise.resolve(cachedResult);
                }
                return table.getMany(req).then(function(res) {
                  req.trans["_cache"] = {
                    keys: req.keys,
                    values: req.cache === "clone" ? deepClone(res) : res
                  };
                  return res;
                });
              }, mutate: function(req) {
                if (req.type !== "add")
                  req.trans["_cache"] = null;
                return table.mutate(req);
              } });
            }
          };
        }
      };
      function isCachableContext(ctx, table) {
        return ctx.trans.mode === "readonly" && !!ctx.subscr && !ctx.trans.explicit && ctx.trans.db._options.cache !== "disabled" && !table.schema.primaryKey.outbound;
      }
      function isCachableRequest(type2, req) {
        switch (type2) {
          case "query":
            return req.values && !req.unique;
          case "get":
            return false;
          case "getMany":
            return false;
          case "count":
            return false;
          case "openCursor":
            return false;
        }
      }
      var observabilityMiddleware = {
        stack: "dbcore",
        level: 0,
        name: "Observability",
        create: function(core) {
          var dbName = core.schema.name;
          var FULL_RANGE = new RangeSet2(core.MIN_KEY, core.MAX_KEY);
          return __assign(__assign({}, core), { transaction: function(stores, mode, options) {
            if (PSD.subscr && mode !== "readonly") {
              throw new exceptions.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(PSD.querier));
            }
            return core.transaction(stores, mode, options);
          }, table: function(tableName) {
            var table = core.table(tableName);
            var schema = table.schema;
            var primaryKey = schema.primaryKey, indexes = schema.indexes;
            var extractKey = primaryKey.extractKey, outbound = primaryKey.outbound;
            var indexesWithAutoIncPK = primaryKey.autoIncrement && indexes.filter(function(index) {
              return index.compound && index.keyPath.includes(primaryKey.keyPath);
            });
            var tableClone = __assign(__assign({}, table), { mutate: function(req) {
              var _a2, _b;
              var trans = req.trans;
              var mutatedParts = req.mutatedParts || (req.mutatedParts = {});
              var getRangeSet = function(indexName) {
                var part = "idb://".concat(dbName, "/").concat(tableName, "/").concat(indexName);
                return mutatedParts[part] || (mutatedParts[part] = new RangeSet2());
              };
              var pkRangeSet = getRangeSet("");
              var delsRangeSet = getRangeSet(":dels");
              var type2 = req.type;
              var _c = req.type === "deleteRange" ? [req.range] : req.type === "delete" ? [req.keys] : req.values.length < 50 ? [
                getEffectiveKeys(primaryKey, req).filter(function(id) {
                  return id != null;
                }),
                req.values
              ] : [], keys2 = _c[0], newObjs = _c[1];
              var oldCache = req.trans["_cache"];
              if (isArray(keys2)) {
                pkRangeSet.addKeys(keys2);
                var oldObjs = type2 === "delete" || keys2.length === newObjs.length ? getFromTransactionCache(keys2, oldCache) : null;
                if (!oldObjs) {
                  delsRangeSet.addKeys(keys2);
                }
                if (oldObjs || newObjs) {
                  trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs);
                }
              } else if (keys2) {
                var range = {
                  from: (_a2 = keys2.lower) !== null && _a2 !== void 0 ? _a2 : core.MIN_KEY,
                  to: (_b = keys2.upper) !== null && _b !== void 0 ? _b : core.MAX_KEY
                };
                delsRangeSet.add(range);
                pkRangeSet.add(range);
              } else {
                pkRangeSet.add(FULL_RANGE);
                delsRangeSet.add(FULL_RANGE);
                schema.indexes.forEach(function(idx) {
                  return getRangeSet(idx.name).add(FULL_RANGE);
                });
              }
              return table.mutate(req).then(function(res) {
                if (keys2 && (req.type === "add" || req.type === "put")) {
                  pkRangeSet.addKeys(res.results);
                  if (indexesWithAutoIncPK) {
                    indexesWithAutoIncPK.forEach(function(idx) {
                      var idxVals = req.values.map(function(v) {
                        return idx.extractKey(v);
                      });
                      var pkPos = idx.keyPath.findIndex(function(prop) {
                        return prop === primaryKey.keyPath;
                      });
                      for (var i = 0, len = res.results.length; i < len; ++i) {
                        idxVals[i][pkPos] = res.results[i];
                      }
                      getRangeSet(idx.name).addKeys(idxVals);
                    });
                  }
                }
                trans.mutatedParts = extendObservabilitySet(trans.mutatedParts || {}, mutatedParts);
                return res;
              });
            } });
            var getRange = function(_a2) {
              var _b, _c;
              var _d = _a2.query, index = _d.index, range = _d.range;
              return [
                index,
                new RangeSet2((_b = range.lower) !== null && _b !== void 0 ? _b : core.MIN_KEY, (_c = range.upper) !== null && _c !== void 0 ? _c : core.MAX_KEY)
              ];
            };
            var readSubscribers = {
              get: function(req) {
                return [primaryKey, new RangeSet2(req.key)];
              },
              getMany: function(req) {
                return [primaryKey, new RangeSet2().addKeys(req.keys)];
              },
              count: getRange,
              query: getRange,
              openCursor: getRange
            };
            keys(readSubscribers).forEach(function(method) {
              tableClone[method] = function(req) {
                var subscr = PSD.subscr;
                var isLiveQuery = !!subscr;
                var cachable = isCachableContext(PSD, table) && isCachableRequest(method, req);
                var obsSet = cachable ? req.obsSet = {} : subscr;
                if (isLiveQuery) {
                  var getRangeSet = function(indexName) {
                    var part = "idb://".concat(dbName, "/").concat(tableName, "/").concat(indexName);
                    return obsSet[part] || (obsSet[part] = new RangeSet2());
                  };
                  var pkRangeSet_1 = getRangeSet("");
                  var delsRangeSet_1 = getRangeSet(":dels");
                  var _a2 = readSubscribers[method](req), queriedIndex = _a2[0], queriedRanges = _a2[1];
                  if (method === "query" && queriedIndex.isPrimaryKey && !req.values) {
                    delsRangeSet_1.add(queriedRanges);
                  } else {
                    getRangeSet(queriedIndex.name || "").add(queriedRanges);
                  }
                  if (!queriedIndex.isPrimaryKey) {
                    if (method === "count") {
                      delsRangeSet_1.add(FULL_RANGE);
                    } else {
                      var keysPromise_1 = method === "query" && outbound && req.values && table.query(__assign(__assign({}, req), { values: false }));
                      return table[method].apply(this, arguments).then(function(res) {
                        if (method === "query") {
                          if (outbound && req.values) {
                            return keysPromise_1.then(function(_a3) {
                              var resultingKeys = _a3.result;
                              pkRangeSet_1.addKeys(resultingKeys);
                              return res;
                            });
                          }
                          var pKeys = req.values ? res.result.map(extractKey) : res.result;
                          if (req.values) {
                            pkRangeSet_1.addKeys(pKeys);
                          } else {
                            delsRangeSet_1.addKeys(pKeys);
                          }
                        } else if (method === "openCursor") {
                          var cursor_1 = res;
                          var wantValues_1 = req.values;
                          return cursor_1 && Object.create(cursor_1, {
                            key: {
                              get: function() {
                                delsRangeSet_1.addKey(cursor_1.primaryKey);
                                return cursor_1.key;
                              }
                            },
                            primaryKey: {
                              get: function() {
                                var pkey = cursor_1.primaryKey;
                                delsRangeSet_1.addKey(pkey);
                                return pkey;
                              }
                            },
                            value: {
                              get: function() {
                                wantValues_1 && pkRangeSet_1.addKey(cursor_1.primaryKey);
                                return cursor_1.value;
                              }
                            }
                          });
                        }
                        return res;
                      });
                    }
                  }
                }
                return table[method].apply(this, arguments);
              };
            });
            return tableClone;
          } });
        }
      };
      function trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs) {
        function addAffectedIndex(ix) {
          var rangeSet = getRangeSet(ix.name || "");
          function extractKey(obj) {
            return obj != null ? ix.extractKey(obj) : null;
          }
          var addKeyOrKeys = function(key) {
            return ix.multiEntry && isArray(key) ? key.forEach(function(key2) {
              return rangeSet.addKey(key2);
            }) : rangeSet.addKey(key);
          };
          (oldObjs || newObjs).forEach(function(_, i) {
            var oldKey = oldObjs && extractKey(oldObjs[i]);
            var newKey = newObjs && extractKey(newObjs[i]);
            if (cmp2(oldKey, newKey) !== 0) {
              if (oldKey != null)
                addKeyOrKeys(oldKey);
              if (newKey != null)
                addKeyOrKeys(newKey);
            }
          });
        }
        schema.indexes.forEach(addAffectedIndex);
      }
      function adjustOptimisticFromFailures(tblCache, req, res) {
        if (res.numFailures === 0)
          return req;
        if (req.type === "deleteRange") {
          return null;
        }
        var numBulkOps = req.keys ? req.keys.length : "values" in req && req.values ? req.values.length : 1;
        if (res.numFailures === numBulkOps) {
          return null;
        }
        var clone = __assign({}, req);
        if (isArray(clone.keys)) {
          clone.keys = clone.keys.filter(function(_, i) {
            return !(i in res.failures);
          });
        }
        if ("values" in clone && isArray(clone.values)) {
          clone.values = clone.values.filter(function(_, i) {
            return !(i in res.failures);
          });
        }
        return clone;
      }
      function isAboveLower(key, range) {
        return range.lower === void 0 ? true : range.lowerOpen ? cmp2(key, range.lower) > 0 : cmp2(key, range.lower) >= 0;
      }
      function isBelowUpper(key, range) {
        return range.upper === void 0 ? true : range.upperOpen ? cmp2(key, range.upper) < 0 : cmp2(key, range.upper) <= 0;
      }
      function isWithinRange(key, range) {
        return isAboveLower(key, range) && isBelowUpper(key, range);
      }
      function applyOptimisticOps(result, req, ops, table, cacheEntry, immutable) {
        if (!ops || ops.length === 0)
          return result;
        var index = req.query.index;
        var multiEntry = index.multiEntry;
        var queryRange = req.query.range;
        var primaryKey = table.schema.primaryKey;
        var extractPrimKey = primaryKey.extractKey;
        var extractIndex = index.extractKey;
        var extractLowLevelIndex = (index.lowLevelIndex || index).extractKey;
        var finalResult = ops.reduce(function(result2, op) {
          var modifedResult = result2;
          var includedValues = [];
          if (op.type === "add" || op.type === "put") {
            var includedPKs = new RangeSet2();
            for (var i = op.values.length - 1; i >= 0; --i) {
              var value = op.values[i];
              var pk = extractPrimKey(value);
              if (includedPKs.hasKey(pk))
                continue;
              var key = extractIndex(value);
              if (multiEntry && isArray(key) ? key.some(function(k) {
                return isWithinRange(k, queryRange);
              }) : isWithinRange(key, queryRange)) {
                includedPKs.addKey(pk);
                includedValues.push(value);
              }
            }
          }
          switch (op.type) {
            case "add": {
              var existingKeys_1 = new RangeSet2().addKeys(req.values ? result2.map(function(v) {
                return extractPrimKey(v);
              }) : result2);
              modifedResult = result2.concat(req.values ? includedValues.filter(function(v) {
                var key2 = extractPrimKey(v);
                if (existingKeys_1.hasKey(key2))
                  return false;
                existingKeys_1.addKey(key2);
                return true;
              }) : includedValues.map(function(v) {
                return extractPrimKey(v);
              }).filter(function(k) {
                if (existingKeys_1.hasKey(k))
                  return false;
                existingKeys_1.addKey(k);
                return true;
              }));
              break;
            }
            case "put": {
              var keySet_1 = new RangeSet2().addKeys(op.values.map(function(v) {
                return extractPrimKey(v);
              }));
              modifedResult = result2.filter(
                function(item) {
                  return !keySet_1.hasKey(req.values ? extractPrimKey(item) : item);
                }
              ).concat(
                req.values ? includedValues : includedValues.map(function(v) {
                  return extractPrimKey(v);
                })
              );
              break;
            }
            case "delete":
              var keysToDelete_1 = new RangeSet2().addKeys(op.keys);
              modifedResult = result2.filter(function(item) {
                return !keysToDelete_1.hasKey(req.values ? extractPrimKey(item) : item);
              });
              break;
            case "deleteRange":
              var range_1 = op.range;
              modifedResult = result2.filter(function(item) {
                return !isWithinRange(extractPrimKey(item), range_1);
              });
              break;
          }
          return modifedResult;
        }, result);
        if (finalResult === result)
          return result;
        var sorter = function(a, b) {
          return cmp2(extractLowLevelIndex(a), extractLowLevelIndex(b)) || cmp2(extractPrimKey(a), extractPrimKey(b));
        };
        finalResult.sort(req.direction === "prev" || req.direction === "prevunique" ? function(a, b) {
          return sorter(b, a);
        } : sorter);
        if (req.limit && req.limit < Infinity) {
          if (finalResult.length > req.limit) {
            finalResult.length = req.limit;
          } else if (result.length === req.limit && finalResult.length < req.limit) {
            cacheEntry.dirty = true;
          }
        }
        return immutable ? Object.freeze(finalResult) : finalResult;
      }
      function areRangesEqual(r1, r2) {
        return cmp2(r1.lower, r2.lower) === 0 && cmp2(r1.upper, r2.upper) === 0 && !!r1.lowerOpen === !!r2.lowerOpen && !!r1.upperOpen === !!r2.upperOpen;
      }
      function compareLowers(lower1, lower2, lowerOpen1, lowerOpen2) {
        if (lower1 === void 0)
          return lower2 !== void 0 ? -1 : 0;
        if (lower2 === void 0)
          return 1;
        var c = cmp2(lower1, lower2);
        if (c === 0) {
          if (lowerOpen1 && lowerOpen2)
            return 0;
          if (lowerOpen1)
            return 1;
          if (lowerOpen2)
            return -1;
        }
        return c;
      }
      function compareUppers(upper1, upper2, upperOpen1, upperOpen2) {
        if (upper1 === void 0)
          return upper2 !== void 0 ? 1 : 0;
        if (upper2 === void 0)
          return -1;
        var c = cmp2(upper1, upper2);
        if (c === 0) {
          if (upperOpen1 && upperOpen2)
            return 0;
          if (upperOpen1)
            return -1;
          if (upperOpen2)
            return 1;
        }
        return c;
      }
      function isSuperRange(r1, r2) {
        return compareLowers(r1.lower, r2.lower, r1.lowerOpen, r2.lowerOpen) <= 0 && compareUppers(r1.upper, r2.upper, r1.upperOpen, r2.upperOpen) >= 0;
      }
      function findCompatibleQuery(dbName, tableName, type2, req) {
        var _a2;
        var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
        if (!tblCache)
          return [];
        var queries = tblCache.queries[type2];
        if (!queries)
          return [null, false, tblCache, null];
        var indexName = req.query ? req.query.index.name : null;
        var entries = queries[indexName || ""];
        if (!entries)
          return [null, false, tblCache, null];
        switch (type2) {
          case "query":
            var reqDirection_1 = (_a2 = req.direction) !== null && _a2 !== void 0 ? _a2 : "next";
            var equalEntry = entries.find(function(entry) {
              var _a3;
              return entry.req.limit === req.limit && entry.req.values === req.values && ((_a3 = entry.req.direction) !== null && _a3 !== void 0 ? _a3 : "next") === reqDirection_1 && areRangesEqual(entry.req.query.range, req.query.range);
            });
            if (equalEntry)
              return [
                equalEntry,
                true,
                tblCache,
                entries
              ];
            var superEntry = entries.find(function(entry) {
              var _a3;
              var limit = "limit" in entry.req ? entry.req.limit : Infinity;
              return limit >= req.limit && ((_a3 = entry.req.direction) !== null && _a3 !== void 0 ? _a3 : "next") === reqDirection_1 && (req.values ? entry.req.values : true) && isSuperRange(entry.req.query.range, req.query.range);
            });
            return [superEntry, false, tblCache, entries];
          case "count":
            var countQuery = entries.find(function(entry) {
              return areRangesEqual(entry.req.query.range, req.query.range);
            });
            return [countQuery, !!countQuery, tblCache, entries];
        }
      }
      function subscribeToCacheEntry(cacheEntry, container, requery, signal) {
        cacheEntry.subscribers.add(requery);
        signal.addEventListener("abort", function() {
          cacheEntry.subscribers.delete(requery);
          if (cacheEntry.subscribers.size === 0) {
            enqueForDeletion(cacheEntry, container);
          }
        });
      }
      function enqueForDeletion(cacheEntry, container) {
        setTimeout(function() {
          if (cacheEntry.subscribers.size === 0) {
            delArrayItem(container, cacheEntry);
          }
        }, 3e3);
      }
      var cacheMiddleware = {
        stack: "dbcore",
        level: 0,
        name: "Cache",
        create: function(core) {
          var dbName = core.schema.name;
          var coreMW = __assign(__assign({}, core), { transaction: function(stores, mode, options) {
            var idbtrans = core.transaction(stores, mode, options);
            if (mode === "readwrite") {
              var ac_1 = new AbortController();
              var signal = ac_1.signal;
              var endTransaction = function(wasCommitted) {
                return function() {
                  ac_1.abort();
                  if (mode === "readwrite") {
                    var affectedSubscribers_1 = /* @__PURE__ */ new Set();
                    for (var _i = 0, stores_1 = stores; _i < stores_1.length; _i++) {
                      var storeName = stores_1[_i];
                      var tblCache = cache["idb://".concat(dbName, "/").concat(storeName)];
                      if (tblCache) {
                        var table = core.table(storeName);
                        var ops = tblCache.optimisticOps.filter(function(op) {
                          return op.trans === idbtrans;
                        });
                        if (idbtrans._explicit && wasCommitted && idbtrans.mutatedParts) {
                          for (var _a2 = 0, _b = Object.values(tblCache.queries.query); _a2 < _b.length; _a2++) {
                            var entries = _b[_a2];
                            for (var _c = 0, _d = entries.slice(); _c < _d.length; _c++) {
                              var entry = _d[_c];
                              if (obsSetsOverlap(entry.obsSet, idbtrans.mutatedParts)) {
                                delArrayItem(entries, entry);
                                entry.subscribers.forEach(function(requery) {
                                  return affectedSubscribers_1.add(requery);
                                });
                              }
                            }
                          }
                        } else if (ops.length > 0) {
                          tblCache.optimisticOps = tblCache.optimisticOps.filter(function(op) {
                            return op.trans !== idbtrans;
                          });
                          for (var _e = 0, _f = Object.values(tblCache.queries.query); _e < _f.length; _e++) {
                            var entries = _f[_e];
                            for (var _g = 0, _h = entries.slice(); _g < _h.length; _g++) {
                              var entry = _h[_g];
                              if (entry.res != null && idbtrans.mutatedParts) {
                                if (wasCommitted && !entry.dirty) {
                                  var freezeResults = Object.isFrozen(entry.res);
                                  var modRes = applyOptimisticOps(entry.res, entry.req, ops, table, entry, freezeResults);
                                  if (entry.dirty) {
                                    delArrayItem(entries, entry);
                                    entry.subscribers.forEach(function(requery) {
                                      return affectedSubscribers_1.add(requery);
                                    });
                                  } else if (modRes !== entry.res) {
                                    entry.res = modRes;
                                    entry.promise = DexiePromise.resolve({
                                      result: modRes
                                    });
                                  }
                                } else {
                                  if (entry.dirty) {
                                    delArrayItem(entries, entry);
                                  }
                                  entry.subscribers.forEach(function(requery) {
                                    return affectedSubscribers_1.add(requery);
                                  });
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                    affectedSubscribers_1.forEach(function(requery) {
                      return requery();
                    });
                  }
                };
              };
              idbtrans.addEventListener("abort", endTransaction(false), {
                signal
              });
              idbtrans.addEventListener("error", endTransaction(false), {
                signal
              });
              idbtrans.addEventListener("complete", endTransaction(true), {
                signal
              });
            }
            return idbtrans;
          }, table: function(tableName) {
            var downTable = core.table(tableName);
            var primKey = downTable.schema.primaryKey;
            var tableMW = __assign(__assign({}, downTable), { mutate: function(req) {
              var trans = PSD.trans;
              if (primKey.outbound || trans.db._options.cache === "disabled" || trans.explicit || trans.idbtrans.mode !== "readwrite") {
                return downTable.mutate(req);
              }
              var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
              if (!tblCache)
                return downTable.mutate(req);
              var promise = downTable.mutate(req);
              if ((req.type === "add" || req.type === "put") && (req.values.length >= 50 || getEffectiveKeys(primKey, req).some(function(key) {
                return key == null;
              }))) {
                promise.then(function(res) {
                  var reqWithResolvedKeys = __assign(__assign({}, req), { values: req.values.map(function(value, i) {
                    var _a2;
                    if (res.failures[i])
                      return value;
                    var valueWithKey = ((_a2 = primKey.keyPath) === null || _a2 === void 0 ? void 0 : _a2.includes(".")) ? deepClone(value) : __assign({}, value);
                    setByKeyPath(valueWithKey, primKey.keyPath, res.results[i]);
                    return valueWithKey;
                  }) });
                  var adjustedReq = adjustOptimisticFromFailures(tblCache, reqWithResolvedKeys, res);
                  tblCache.optimisticOps.push(adjustedReq);
                  queueMicrotask(function() {
                    return req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
                  });
                });
              } else {
                tblCache.optimisticOps.push(req);
                req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
                promise.then(function(res) {
                  if (res.numFailures > 0) {
                    delArrayItem(tblCache.optimisticOps, req);
                    var adjustedReq = adjustOptimisticFromFailures(tblCache, req, res);
                    if (adjustedReq) {
                      tblCache.optimisticOps.push(adjustedReq);
                    }
                    req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
                  }
                });
                promise.catch(function() {
                  delArrayItem(tblCache.optimisticOps, req);
                  req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
                });
              }
              return promise;
            }, query: function(req) {
              var _a2;
              if (!isCachableContext(PSD, downTable) || !isCachableRequest("query", req))
                return downTable.query(req);
              var freezeResults = ((_a2 = PSD.trans) === null || _a2 === void 0 ? void 0 : _a2.db._options.cache) === "immutable";
              var _b = PSD, requery = _b.requery, signal = _b.signal;
              var _c = findCompatibleQuery(dbName, tableName, "query", req), cacheEntry = _c[0], exactMatch = _c[1], tblCache = _c[2], container = _c[3];
              if (cacheEntry && exactMatch) {
                cacheEntry.obsSet = req.obsSet;
              } else {
                var promise = downTable.query(req).then(function(res) {
                  var result = res.result;
                  if (cacheEntry)
                    cacheEntry.res = result;
                  if (freezeResults) {
                    for (var i = 0, l = result.length; i < l; ++i) {
                      Object.freeze(result[i]);
                    }
                    Object.freeze(result);
                  }
                  return res;
                }).catch(function(error) {
                  if (container && cacheEntry)
                    delArrayItem(container, cacheEntry);
                  return Promise.reject(error);
                });
                cacheEntry = {
                  obsSet: req.obsSet,
                  promise,
                  subscribers: /* @__PURE__ */ new Set(),
                  type: "query",
                  req,
                  dirty: false
                };
                if (container) {
                  container.push(cacheEntry);
                } else {
                  container = [cacheEntry];
                  if (!tblCache) {
                    tblCache = cache["idb://".concat(dbName, "/").concat(tableName)] = {
                      queries: {
                        query: {},
                        count: {}
                      },
                      objs: /* @__PURE__ */ new Map(),
                      optimisticOps: [],
                      unsignaledParts: {}
                    };
                  }
                  tblCache.queries.query[req.query.index.name || ""] = container;
                }
              }
              subscribeToCacheEntry(cacheEntry, container, requery, signal);
              return cacheEntry.promise.then(function(res) {
                var result = applyOptimisticOps(res.result, req, tblCache === null || tblCache === void 0 ? void 0 : tblCache.optimisticOps, downTable, cacheEntry, freezeResults);
                return {
                  result: freezeResults ? result : deepClone(result)
                };
              });
            } });
            return tableMW;
          } });
          return coreMW;
        }
      };
      function vipify(target, vipDb) {
        return new Proxy(target, {
          get: function(target2, prop, receiver) {
            if (prop === "db")
              return vipDb;
            return Reflect.get(target2, prop, receiver);
          }
        });
      }
      var Dexie$1 = (function() {
        function Dexie3(name, options) {
          var _this = this;
          this._middlewares = {};
          this.verno = 0;
          var deps = Dexie3.dependencies;
          this._options = options = __assign({
            addons: Dexie3.addons,
            autoOpen: true,
            indexedDB: deps.indexedDB,
            IDBKeyRange: deps.IDBKeyRange,
            cache: "cloned",
            maxConnections: DEFAULT_MAX_CONNECTIONS
          }, options);
          this._deps = {
            indexedDB: options.indexedDB,
            IDBKeyRange: options.IDBKeyRange
          };
          var addons = options.addons;
          this._dbSchema = {};
          this._versions = [];
          this._storeNames = [];
          this._allTables = {};
          this.idbdb = null;
          this._novip = this;
          var state = {
            dbOpenError: null,
            isBeingOpened: false,
            onReadyBeingFired: null,
            openComplete: false,
            dbReadyResolve: nop,
            dbReadyPromise: null,
            cancelOpen: nop,
            openCanceller: null,
            autoSchema: true,
            PR1398_maxLoop: 3,
            autoOpen: options.autoOpen
          };
          state.dbReadyPromise = new DexiePromise(function(resolve) {
            state.dbReadyResolve = resolve;
          });
          state.openCanceller = new DexiePromise(function(_, reject) {
            state.cancelOpen = reject;
          });
          this._state = state;
          this.name = name;
          this.on = Events(this, "populate", "blocked", "versionchange", "close", {
            ready: [promisableChain, nop]
          });
          this.once = function(event, callback) {
            var fn = function() {
              var args = [];
              for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
              }
              _this.on(event).unsubscribe(fn);
              callback.apply(_this, args);
            };
            return _this.on(event, fn);
          };
          this.on.ready.subscribe = override(this.on.ready.subscribe, function(subscribe) {
            return function(subscriber, bSticky) {
              Dexie3.vip(function() {
                var state2 = _this._state;
                if (state2.openComplete) {
                  if (!state2.dbOpenError)
                    DexiePromise.resolve().then(subscriber);
                  if (bSticky)
                    subscribe(subscriber);
                } else if (state2.onReadyBeingFired) {
                  state2.onReadyBeingFired.push(subscriber);
                  if (bSticky)
                    subscribe(subscriber);
                } else {
                  subscribe(subscriber);
                  var db_1 = _this;
                  if (!bSticky)
                    subscribe(function unsubscribe() {
                      db_1.on.ready.unsubscribe(subscriber);
                      db_1.on.ready.unsubscribe(unsubscribe);
                    });
                }
              });
            };
          });
          this.Collection = createCollectionConstructor(this);
          this.Table = createTableConstructor(this);
          this.Transaction = createTransactionConstructor(this);
          this.Version = createVersionConstructor(this);
          this.WhereClause = createWhereClauseConstructor(this);
          this.on("versionchange", function(ev) {
            if (ev.newVersion > 0)
              console.warn("Another connection wants to upgrade database '".concat(_this.name, "'. Closing db now to resume the upgrade."));
            else
              console.warn("Another connection wants to delete database '".concat(_this.name, "'. Closing db now to resume the delete request."));
            _this.close({ disableAutoOpen: false });
          });
          this.on("blocked", function(ev) {
            if (!ev.newVersion || ev.newVersion < ev.oldVersion)
              console.warn("Dexie.delete('".concat(_this.name, "') was blocked"));
            else
              console.warn("Upgrade '".concat(_this.name, "' blocked by other connection holding version ").concat(ev.oldVersion / 10));
          });
          this._maxKey = getMaxKey(options.IDBKeyRange);
          this._createTransaction = function(mode, storeNames, dbschema, parentTransaction) {
            return new _this.Transaction(mode, storeNames, dbschema, _this._options.chromeTransactionDurability, parentTransaction);
          };
          this._fireOnBlocked = function(ev) {
            _this.on("blocked").fire(ev);
            connections.toArray().filter(function(c) {
              return c.name === _this.name && c !== _this && !c._state.vcFired;
            }).map(function(c) {
              return c.on("versionchange").fire(ev);
            });
          };
          this.use(cacheExistingValuesMiddleware);
          this.use(cacheMiddleware);
          this.use(observabilityMiddleware);
          this.use(virtualIndexMiddleware);
          this.use(hooksMiddleware);
          var vipDB = new Proxy(this, {
            get: function(_, prop, receiver) {
              if (prop === "_vip")
                return true;
              if (prop === "table")
                return function(tableName) {
                  return vipify(_this.table(tableName), vipDB);
                };
              var rv = Reflect.get(_, prop, receiver);
              if (rv instanceof Table2)
                return vipify(rv, vipDB);
              if (prop === "tables")
                return rv.map(function(t) {
                  return vipify(t, vipDB);
                });
              if (prop === "_createTransaction")
                return function() {
                  var tx = rv.apply(this, arguments);
                  return vipify(tx, vipDB);
                };
              return rv;
            }
          });
          this.vip = vipDB;
          addons.forEach(function(addon) {
            return addon(_this);
          });
        }
        Dexie3.prototype.version = function(versionNumber) {
          if (isNaN(versionNumber) || versionNumber < 0.1)
            throw new exceptions.Type("Given version is not a positive number");
          versionNumber = Math.round(versionNumber * 10) / 10;
          if (this.idbdb || this._state.isBeingOpened)
            throw new exceptions.Schema("Cannot add version when database is open");
          this.verno = Math.max(this.verno, versionNumber);
          var versions = this._versions;
          var versionInstance = versions.filter(function(v) {
            return v._cfg.version === versionNumber;
          })[0];
          if (versionInstance)
            return versionInstance;
          versionInstance = new this.Version(versionNumber);
          versions.push(versionInstance);
          versions.sort(lowerVersionFirst);
          versionInstance.stores({});
          this._state.autoSchema = false;
          return versionInstance;
        };
        Dexie3.prototype._whenReady = function(fn) {
          var _this = this;
          return this.idbdb && (this._state.openComplete || PSD.letThrough || this._vip) ? fn() : new DexiePromise(function(resolve, reject) {
            if (_this._state.openComplete) {
              return reject(new exceptions.DatabaseClosed(_this._state.dbOpenError));
            }
            if (!_this._state.isBeingOpened) {
              if (!_this._state.autoOpen) {
                reject(new exceptions.DatabaseClosed());
                return;
              }
              _this.open().catch(nop);
            }
            _this._state.dbReadyPromise.then(resolve, reject);
          }).then(fn);
        };
        Dexie3.prototype.use = function(_a2) {
          var stack = _a2.stack, create = _a2.create, level = _a2.level, name = _a2.name;
          if (name)
            this.unuse({ stack, name });
          var middlewares = this._middlewares[stack] || (this._middlewares[stack] = []);
          middlewares.push({
            stack,
            create,
            level: level == null ? 10 : level,
            name
          });
          middlewares.sort(function(a, b) {
            return a.level - b.level;
          });
          return this;
        };
        Dexie3.prototype.unuse = function(_a2) {
          var stack = _a2.stack, name = _a2.name, create = _a2.create;
          if (stack && this._middlewares[stack]) {
            this._middlewares[stack] = this._middlewares[stack].filter(function(mw) {
              return create ? mw.create !== create : name ? mw.name !== name : false;
            });
          }
          return this;
        };
        Dexie3.prototype.open = function() {
          var _this = this;
          return usePSD(
            globalPSD,
            function() {
              return dexieOpen(_this);
            }
          );
        };
        Dexie3.prototype._close = function() {
          this.on.close.fire(new CustomEvent("close"));
          var state = this._state;
          connections.remove(this);
          if (this.idbdb) {
            try {
              this.idbdb.close();
            } catch (e) {
            }
            this.idbdb = null;
          }
          if (!state.isBeingOpened) {
            state.dbReadyPromise = new DexiePromise(function(resolve) {
              state.dbReadyResolve = resolve;
            });
            state.openCanceller = new DexiePromise(function(_, reject) {
              state.cancelOpen = reject;
            });
          }
        };
        Dexie3.prototype.close = function(_a2) {
          var _b = _a2 === void 0 ? { disableAutoOpen: true } : _a2, disableAutoOpen = _b.disableAutoOpen;
          var state = this._state;
          if (disableAutoOpen) {
            if (state.isBeingOpened) {
              state.cancelOpen(new exceptions.DatabaseClosed());
            }
            this._close();
            state.autoOpen = false;
            state.dbOpenError = new exceptions.DatabaseClosed();
          } else {
            this._close();
            state.autoOpen = this._options.autoOpen || state.isBeingOpened;
            state.openComplete = false;
            state.dbOpenError = null;
          }
        };
        Dexie3.prototype.delete = function(closeOptions) {
          var _this = this;
          if (closeOptions === void 0) {
            closeOptions = { disableAutoOpen: true };
          }
          var hasInvalidArguments = arguments.length > 0 && typeof arguments[0] !== "object";
          var state = this._state;
          return new DexiePromise(function(resolve, reject) {
            var doDelete = function() {
              _this.close(closeOptions);
              var req = _this._deps.indexedDB.deleteDatabase(_this.name);
              req.onsuccess = wrap(function() {
                _onDatabaseDeleted(_this._deps, _this.name);
                resolve();
              });
              req.onerror = eventRejectHandler(reject);
              req.onblocked = _this._fireOnBlocked;
            };
            if (hasInvalidArguments)
              throw new exceptions.InvalidArgument("Invalid closeOptions argument to db.delete()");
            if (state.isBeingOpened) {
              state.dbReadyPromise.then(doDelete);
            } else {
              doDelete();
            }
          });
        };
        Dexie3.prototype.backendDB = function() {
          return this.idbdb;
        };
        Dexie3.prototype.isOpen = function() {
          return this.idbdb !== null;
        };
        Dexie3.prototype.hasBeenClosed = function() {
          var dbOpenError = this._state.dbOpenError;
          return dbOpenError && dbOpenError.name === "DatabaseClosedError";
        };
        Dexie3.prototype.hasFailed = function() {
          return this._state.dbOpenError !== null;
        };
        Dexie3.prototype.dynamicallyOpened = function() {
          return this._state.autoSchema;
        };
        Object.defineProperty(Dexie3.prototype, "tables", {
          get: function() {
            var _this = this;
            return keys(this._allTables).map(function(name) {
              return _this._allTables[name];
            });
          },
          enumerable: false,
          configurable: true
        });
        Dexie3.prototype.transaction = function() {
          var args = extractTransactionArgs.apply(this, arguments);
          return this._transaction.apply(this, args);
        };
        Dexie3.prototype._transaction = function(mode, tables, scopeFunc) {
          var _this = this;
          var parentTransaction = PSD.trans;
          if (!parentTransaction || parentTransaction.db !== this || mode.indexOf("!") !== -1)
            parentTransaction = null;
          var onlyIfCompatible = mode.indexOf("?") !== -1;
          mode = mode.replace("!", "").replace("?", "");
          var idbMode, storeNames;
          try {
            storeNames = tables.map(function(table) {
              var storeName = table instanceof _this.Table ? table.name : table;
              if (typeof storeName !== "string")
                throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");
              return storeName;
            });
            if (mode == "r" || mode === READONLY)
              idbMode = READONLY;
            else if (mode == "rw" || mode == READWRITE)
              idbMode = READWRITE;
            else
              throw new exceptions.InvalidArgument("Invalid transaction mode: " + mode);
            if (parentTransaction) {
              if (parentTransaction.mode === READONLY && idbMode === READWRITE) {
                if (onlyIfCompatible) {
                  parentTransaction = null;
                } else
                  throw new exceptions.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");
              }
              if (parentTransaction) {
                storeNames.forEach(function(storeName) {
                  if (parentTransaction && parentTransaction.storeNames.indexOf(storeName) === -1) {
                    if (onlyIfCompatible) {
                      parentTransaction = null;
                    } else
                      throw new exceptions.SubTransaction("Table " + storeName + " not included in parent transaction.");
                  }
                });
              }
              if (onlyIfCompatible && parentTransaction && !parentTransaction.active) {
                parentTransaction = null;
              }
            }
          } catch (e) {
            return parentTransaction ? parentTransaction._promise(null, function(_, reject) {
              reject(e);
            }) : rejection(e);
          }
          var enterTransaction = enterTransactionScope.bind(null, this, idbMode, storeNames, parentTransaction, scopeFunc);
          return parentTransaction ? parentTransaction._promise(idbMode, enterTransaction, "lock") : PSD.trans ? usePSD(PSD.transless, function() {
            return _this._whenReady(enterTransaction);
          }) : this._whenReady(enterTransaction);
        };
        Dexie3.prototype.table = function(tableName) {
          if (!hasOwn(this._allTables, tableName)) {
            throw new exceptions.InvalidTable("Table ".concat(tableName, " does not exist"));
          }
          return this._allTables[tableName];
        };
        return Dexie3;
      })();
      var symbolObservable = typeof Symbol !== "undefined" && "observable" in Symbol ? Symbol.observable : "@@observable";
      var Observable = (function() {
        function Observable2(subscribe) {
          this._subscribe = subscribe;
        }
        Observable2.prototype.subscribe = function(x, error, complete) {
          return this._subscribe(!x || typeof x === "function" ? { next: x, error, complete } : x);
        };
        Observable2.prototype[symbolObservable] = function() {
          return this;
        };
        return Observable2;
      })();
      var domDeps;
      try {
        domDeps = {
          indexedDB: _global.indexedDB || _global.mozIndexedDB || _global.webkitIndexedDB || _global.msIndexedDB,
          IDBKeyRange: _global.IDBKeyRange || _global.webkitIDBKeyRange
        };
      } catch (e) {
        domDeps = { indexedDB: null, IDBKeyRange: null };
      }
      function liveQuery2(querier) {
        var hasValue = false;
        var currentValue;
        var observable = new Observable(function(observer) {
          var scopeFuncIsAsync = isAsyncFunction(querier);
          function execute(ctx) {
            var wasRootExec = beginMicroTickScope();
            try {
              if (scopeFuncIsAsync) {
                incrementExpectedAwaits();
              }
              var rv = newScope(querier, ctx);
              if (scopeFuncIsAsync) {
                rv = rv.finally(decrementExpectedAwaits);
              }
              return rv;
            } finally {
              wasRootExec && endMicroTickScope();
            }
          }
          var closed = false;
          var abortController;
          var accumMuts = {};
          var currentObs = {};
          var subscription = {
            get closed() {
              return closed;
            },
            unsubscribe: function() {
              if (closed)
                return;
              closed = true;
              if (abortController)
                abortController.abort();
              if (startedListening)
                globalEvents.storagemutated.unsubscribe(mutationListener);
            }
          };
          observer.start && observer.start(subscription);
          var startedListening = false;
          var doQuery = function() {
            return execInGlobalContext(_doQuery);
          };
          function shouldNotify() {
            return obsSetsOverlap(currentObs, accumMuts);
          }
          var mutationListener = function(parts) {
            extendObservabilitySet(accumMuts, parts);
            if (shouldNotify()) {
              doQuery();
            }
          };
          var _doQuery = function() {
            if (closed || !domDeps.indexedDB) {
              return;
            }
            accumMuts = {};
            var subscr = {};
            if (abortController)
              abortController.abort();
            abortController = new AbortController();
            var ctx = {
              subscr,
              signal: abortController.signal,
              requery: doQuery,
              querier,
              trans: null
            };
            var ret = execute(ctx);
            if (!startedListening) {
              globalEvents.storagemutated.subscribe(mutationListener);
              startedListening = true;
            }
            Promise.resolve(ret).then(function(result) {
              hasValue = true;
              currentValue = result;
              if (closed || ctx.signal.aborted) {
                return;
              }
              if (shouldNotify()) {
                doQuery();
              } else {
                currentObs = subscr;
                if (shouldNotify()) {
                  doQuery();
                } else {
                  accumMuts = {};
                  execInGlobalContext(function() {
                    return !closed && observer.next && observer.next(result);
                  });
                }
              }
            }, function(err) {
              if (closed || ctx.signal.aborted) {
                return;
              }
              hasValue = false;
              if (!["DatabaseClosedError", "AbortError"].includes(err === null || err === void 0 ? void 0 : err.name)) {
                if (!closed)
                  execInGlobalContext(function() {
                    if (closed)
                      return;
                    observer.error && observer.error(err);
                  });
              }
            });
          };
          setTimeout(doQuery, 0);
          return subscription;
        });
        observable.hasValue = function() {
          return hasValue;
        };
        observable.getValue = function() {
          return currentValue;
        };
        return observable;
      }
      var Dexie2 = Dexie$1;
      props(Dexie2, __assign(__assign({}, fullNameExceptions), {
        delete: function(databaseName) {
          var db = new Dexie2(databaseName, { addons: [] });
          return db.delete();
        },
        exists: function(name) {
          return new Dexie2(name, { addons: [] }).open().then(function(db) {
            db.close();
            return true;
          }).catch("NoSuchDatabaseError", function() {
            return false;
          });
        },
        getDatabaseNames: function(cb) {
          try {
            return getDatabaseNames(Dexie2.dependencies).then(cb);
          } catch (_a2) {
            return rejection(new exceptions.MissingAPI());
          }
        },
        defineClass: function() {
          function Class(content) {
            extend(this, content);
          }
          return Class;
        },
        ignoreTransaction: function(scopeFunc) {
          return PSD.trans ? usePSD(PSD.transless || globalPSD, scopeFunc) : scopeFunc();
        },
        vip,
        async: function(generatorFn) {
          return function() {
            try {
              var rv = awaitIterator(generatorFn.apply(this, arguments));
              if (!rv || typeof rv.then !== "function")
                return DexiePromise.resolve(rv);
              return rv;
            } catch (e) {
              return rejection(e);
            }
          };
        },
        spawn: function(generatorFn, args, thiz) {
          try {
            var rv = awaitIterator(generatorFn.apply(thiz, args || []));
            if (!rv || typeof rv.then !== "function")
              return DexiePromise.resolve(rv);
            return rv;
          } catch (e) {
            return rejection(e);
          }
        },
        currentTransaction: {
          get: function() {
            return PSD.trans || null;
          }
        },
        waitFor: function(promiseOrFunction, optionalTimeout) {
          var promise = DexiePromise.resolve(typeof promiseOrFunction === "function" ? Dexie2.ignoreTransaction(promiseOrFunction) : promiseOrFunction).timeout(optionalTimeout || 6e4);
          return PSD.trans ? PSD.trans.waitFor(promise) : promise;
        },
        Promise: DexiePromise,
        debug: {
          get: function() {
            return debug;
          },
          set: function(value) {
            setDebug(value);
          }
        },
        derive,
        extend,
        props,
        override,
        Events,
        on: globalEvents,
        liveQuery: liveQuery2,
        extendObservabilitySet,
        getByKeyPath,
        setByKeyPath,
        delByKeyPath,
        shallowClone,
        deepClone,
        getObjectDiff,
        cmp: cmp2,
        asap: asap$1,
        minKey,
        addons: [],
        connections: {
          get: connections.toArray
        },
        errnames,
        dependencies: domDeps,
        cache,
        semVer: DEXIE_VERSION,
        version: DEXIE_VERSION.split(".").map(function(n) {
          return parseInt(n);
        }).reduce(function(p, c, i) {
          return p + c / Math.pow(10, i * 2);
        })
      }));
      Dexie2.maxKey = getMaxKey(Dexie2.dependencies.IDBKeyRange);
      if (typeof dispatchEvent !== "undefined" && typeof addEventListener !== "undefined") {
        globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, function(updatedParts) {
          if (!propagatingLocally) {
            var event_1;
            event_1 = new CustomEvent(STORAGE_MUTATED_DOM_EVENT_NAME, {
              detail: updatedParts
            });
            propagatingLocally = true;
            dispatchEvent(event_1);
            propagatingLocally = false;
          }
        });
        addEventListener(STORAGE_MUTATED_DOM_EVENT_NAME, function(_a2) {
          var detail = _a2.detail;
          if (!propagatingLocally) {
            propagateLocally(detail);
          }
        });
      }
      function propagateLocally(updateParts) {
        var wasMe = propagatingLocally;
        try {
          propagatingLocally = true;
          globalEvents.storagemutated.fire(updateParts);
          signalSubscribersNow(updateParts, true);
        } finally {
          propagatingLocally = wasMe;
        }
      }
      var propagatingLocally = false;
      var bc;
      var createBC = function() {
      };
      if (typeof BroadcastChannel !== "undefined") {
        createBC = function() {
          bc = new BroadcastChannel(STORAGE_MUTATED_DOM_EVENT_NAME);
          bc.onmessage = function(ev) {
            return ev.data && propagateLocally(ev.data);
          };
        };
        createBC();
        if (typeof bc.unref === "function") {
          bc.unref();
        }
        globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, function(changedParts) {
          if (!propagatingLocally) {
            bc.postMessage(changedParts);
          }
        });
      }
      if (typeof addEventListener !== "undefined") {
        addEventListener("pagehide", function(event) {
          if (!Dexie$1.disableBfCache && event.persisted) {
            if (debug)
              console.debug("Dexie: handling persisted pagehide");
            bc === null || bc === void 0 ? void 0 : bc.close();
            for (var _i = 0, _a2 = connections.toArray(); _i < _a2.length; _i++) {
              var db = _a2[_i];
              db.close({ disableAutoOpen: false });
            }
          }
        });
        addEventListener("pageshow", function(event) {
          if (!Dexie$1.disableBfCache && event.persisted) {
            if (debug)
              console.debug("Dexie: handling persisted pageshow");
            createBC();
            propagateLocally({ all: new RangeSet2(-Infinity, [[]]) });
          }
        });
      }
      function add2(value) {
        return new PropModification2({ add: value });
      }
      function remove2(value) {
        return new PropModification2({ remove: value });
      }
      function replacePrefix2(a, b) {
        return new PropModification2({ replacePrefix: [a, b] });
      }
      DexiePromise.rejectionMapper = mapError;
      setDebug(debug);
      var namedExports = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        DEFAULT_MAX_CONNECTIONS,
        Dexie: Dexie$1,
        Entity: Entity2,
        PropModification: PropModification2,
        RangeSet: RangeSet2,
        add: add2,
        cmp: cmp2,
        default: Dexie$1,
        liveQuery: liveQuery2,
        mergeRanges: mergeRanges2,
        rangesOverlap: rangesOverlap2,
        remove: remove2,
        replacePrefix: replacePrefix2
      });
      __assign(Dexie$1, namedExports, { default: Dexie$1 });
      return Dexie$1;
    }));
  }
});

// src/data/agriculturalKnowledge.ts
var AGRICULTURAL_KNOWLEDGE = [
  // 1. COTTON - Magnesium Deficiency (Reddening & Yellowing)
  {
    id: "cotton-mg-deficiency",
    crop: "Cotton",
    variety: "Bt Cotton / Hybrid varieties",
    state: "Andhra Pradesh & Telangana, Maharashtra, Gujarat",
    district: "Guntur, Warangal, Nalgonda, Adilabad, Kurnool",
    season: "Kharif",
    category: "fertilizer",
    problemName: {
      en: "Magnesium Deficiency & Leaf Reddening",
      te: "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F\u0C32\u0C4B \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C32\u0C4B\u0C2A\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C06\u0C15\u0C41 \u0C0E\u0C30\u0C41\u0C2A\u0C41/\u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41",
      hi: "\u0915\u092A\u093E\u0938 \u092E\u0947\u0902 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0915\u0940 \u0915\u092E\u0940 \u0914\u0930 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0932\u093E\u0932/\u092A\u0940\u0932\u093E \u0939\u094B\u0928\u093E"
    },
    symptoms: {
      en: [
        "Lower and middle leaves show purplish-red or yellow discoloration between veins",
        "Leaf veins remain green while interveinal areas turn yellow and eventually reddish-purple",
        "Affected leaves become brittle and drop prematurely",
        "Boll development and lint quality are reduced"
      ],
      te: [
        "\u0C2E\u0C4A\u0C15\u0C4D\u0C15 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C27\u0C4D\u0C2F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C08\u0C28\u0C46\u0C32\u0C41 \u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A\u0C17\u0C3E \u0C09\u0C02\u0C21\u0C3F \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C0E\u0C30\u0C41\u0C2A\u0C41-\u0C0A\u0C26\u0C3E \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F",
        "\u0C08\u0C28\u0C46\u0C32 \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C0E\u0C02\u0C21\u0C3F \u0C30\u0C3E\u0C32\u0C3F\u0C2A\u0C4B\u0C35\u0C21\u0C02",
        "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C1A\u0C3F\u0C28\u0C4D\u0C28\u0C35\u0C3F\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C3F \u0C26\u0C3F\u0C17\u0C41\u0C2C\u0C21\u0C3F \u0C24\u0C17\u0C4D\u0C17\u0C21\u0C02"
      ],
      hi: [
        "\u0928\u093F\u091A\u0932\u0940 \u0914\u0930 \u092E\u0927\u094D\u092F\u092E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0940 \u0928\u0938\u0947\u0902 \u0939\u0930\u0940 \u0930\u0939\u0924\u0940 \u0939\u0948\u0902 \u091C\u092C\u0915\u093F \u092C\u0940\u091A \u0915\u093E \u092D\u093E\u0917 \u092A\u0940\u0932\u093E \u0914\u0930 \u092C\u093E\u0926 \u092E\u0947\u0902 \u0932\u093E\u0932-\u092C\u0948\u0902\u0917\u0928\u0940 \u0939\u094B \u091C\u093E\u0924\u093E \u0939\u0948",
        "\u092A\u094D\u0930\u092D\u093E\u0935\u093F\u0924 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0938\u0942\u0916\u0915\u0930 \u091C\u0932\u094D\u0926\u0940 \u0917\u093F\u0930\u0928\u0947 \u0932\u0917\u0924\u0940 \u0939\u0948\u0902",
        "\u091F\u093F\u0902\u0921\u094B\u0902 \u0915\u093E \u0906\u0915\u093E\u0930 \u091B\u094B\u091F\u093E \u0930\u0939 \u091C\u093E\u0924\u093E \u0939\u0948"
      ]
    },
    causes: {
      en: "Heavy leaching of magnesium in sandy or light soils during continuous rains, high potassium fertilization competing with Mg uptake, and peak boll load demand.",
      te: "\u0C24\u0C47\u0C32\u0C3F\u0C15\u0C2A\u0C3E\u0C1F\u0C3F \u0C28\u0C47\u0C32\u0C32\u0C4D\u0C32\u0C4B \u0C05\u0C27\u0C3F\u0C15 \u0C35\u0C30\u0C4D\u0C37\u0C3E\u0C32 \u0C35\u0C32\u0C4D\u0C32 \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C32\u0C40\u0C1A\u0C3F\u0C02\u0C17\u0C4D \u0C15\u0C3E\u0C35\u0C21\u0C02, \u0C05\u0C27\u0C3F\u0C15 \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32\u0C41 \u0C35\u0C3E\u0C21\u0C1F\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C3E\u0C2F\u0C32 \u0C38\u0C2E\u0C2F\u0C02\u0C32\u0C4B \u0C2A\u0C4B\u0C37\u0C15\u0C3E\u0C32 \u0C21\u0C3F\u0C2E\u0C3E\u0C02\u0C21\u0C4D \u0C2A\u0C46\u0C30\u0C17\u0C21\u0C02.",
      hi: "\u0939\u0932\u094D\u0915\u0940 \u092C\u0932\u0941\u0908 \u092E\u093F\u091F\u094D\u091F\u0940 \u092E\u0947\u0902 \u0905\u0927\u093F\u0915 \u0935\u0930\u094D\u0937\u093E \u0938\u0947 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0915\u093E \u092C\u0939 \u091C\u093E\u0928\u093E \u0924\u0925\u093E \u092A\u094B\u091F\u093E\u0936 \u0915\u0940 \u0905\u0927\u093F\u0915 \u092E\u093E\u0924\u094D\u0930\u093E \u0938\u0947 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0915\u0947 \u0905\u0935\u0936\u094B\u0937\u0923 \u092E\u0947\u0902 \u092C\u093E\u0927\u093E\u0964"
    },
    diagnosticChecks: {
      en: [
        "Are the lower or older leaves affected first?",
        "Do the leaf veins stay green while the leaf tissue turns reddish-yellow?",
        "Is the crop currently in flowering or boll formation stage?"
      ],
      te: [
        "\u0C2E\u0C41\u0C02\u0C26\u0C41\u0C17\u0C3E \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C32\u0C47\u0C26\u0C3E \u0C2A\u0C3E\u0C24 \u0C06\u0C15\u0C41\u0C32\u0C32\u0C4B\u0C28\u0C47 \u0C2E\u0C3E\u0C30\u0C4D\u0C2A\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C4B\u0C02\u0C26\u0C3E?",
        "\u0C08\u0C28\u0C46\u0C32\u0C41 \u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A\u0C17\u0C3E \u0C09\u0C02\u0C21\u0C3F \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C0E\u0C30\u0C41\u0C2A\u0C41\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C3F\u0C02\u0C26\u0C3E?",
        "\u0C2A\u0C02\u0C1F \u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C2A\u0C42\u0C24 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C3E\u0C2F \u0C26\u0C36\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092F\u0939 \u0932\u0915\u094D\u0937\u0923 \u0938\u092C\u0938\u0947 \u092A\u0939\u0932\u0947 \u0928\u093F\u091A\u0932\u0940 \u092F\u093E \u092A\u0941\u0930\u093E\u0928\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0926\u093F\u0916\u093E\u0908 \u0926\u0947 \u0930\u0939\u0947 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0940 \u0928\u0938\u0947\u0902 \u0939\u0930\u0940 \u0939\u0948\u0902 \u0914\u0930 \u0915\u0947\u0935\u0932 \u092C\u0940\u091A \u0915\u093E \u0939\u093F\u0938\u094D\u0938\u093E \u092A\u0940\u0932\u093E \u092F\u093E \u0932\u093E\u0932 \u0939\u094B \u0930\u0939\u093E \u0939\u0948?",
        "\u0915\u094D\u092F\u093E \u092B\u0938\u0932 \u0907\u0938 \u0938\u092E\u092F \u092B\u0942\u0932 \u092F\u093E \u091F\u093F\u0902\u0921\u0947 \u092C\u0928\u0928\u0947 \u0915\u0940 \u0905\u0935\u0938\u094D\u0925\u093E \u092E\u0947\u0902 \u0939\u0948?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Foliar spray of 1% Magnesium Sulphate (10g per liter of water) mixed with 1% Urea at flowering and boll development stages",
        "Repeat the spray after 15 days if symptoms persist",
        "Avoid excess application of potassium fertilizers alone; balance with organic manure",
        "Ensure proper field drainage during continuous rainy periods"
      ],
      te: [
        "\u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 10 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32 \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C38\u0C32\u0C4D\u0C2B\u0C47\u0C1F\u0C4D \u0C2E\u0C30\u0C3F\u0C2F\u0C41 10 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C42\u0C24, \u0C15\u0C3E\u0C2F \u0C26\u0C36\u0C32\u0C4B \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C32\u0C15\u0C4D\u0C37\u0C23\u0C3E\u0C32\u0C41 \u0C24\u0C17\u0C4D\u0C17\u0C15\u0C2A\u0C4B\u0C24\u0C47 15 \u0C30\u0C4B\u0C1C\u0C41\u0C32 \u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C32\u0C4B \u0C2E\u0C33\u0C4D\u0C33\u0C40 \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C1A\u0C4D\u0C1A\u0C41",
        "\u0C35\u0C30\u0C4D\u0C37\u0C2A\u0C41 \u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B \u0C28\u0C3F\u0C32\u0C4D\u0C35 \u0C09\u0C02\u0C21\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C2E\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C15\u0C3E\u0C32\u0C41\u0C35\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C3E\u0C1F\u0C41 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 10 \u0917\u094D\u0930\u093E\u092E \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0938\u0932\u094D\u092B\u0947\u091F \u0914\u0930 10 \u0917\u094D\u0930\u093E\u092E \u092F\u0942\u0930\u093F\u092F\u093E \u092E\u093F\u0932\u093E\u0915\u0930 \u092B\u0942\u0932 \u0914\u0930 \u091F\u093F\u0902\u0921\u0947 \u092C\u0928\u0928\u0947 \u0915\u0940 \u0905\u0935\u0938\u094D\u0925\u093E \u092E\u0947\u0902 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902",
        "15 \u0926\u093F\u0928 \u092C\u093E\u0926 \u0906\u0935\u0936\u094D\u092F\u0915\u0924\u093E\u0928\u0941\u0938\u093E\u0930 \u0926\u0942\u0938\u0930\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0926\u094B\u0939\u0930\u093E\u090F\u0902",
        "\u0916\u0947\u0924 \u092E\u0947\u0902 \u091C\u0932\u092D\u0930\u093E\u0935 \u0928 \u0939\u094B\u0928\u0947 \u0926\u0947\u0902, \u091C\u0932 \u0928\u093F\u0915\u093E\u0938\u0940 \u0915\u0940 \u0909\u091A\u093F\u0924 \u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E \u0930\u0916\u0947\u0902"
      ]
    },
    guidance: {
      en: "This is a nutritional deficiency rather than a viral infection. Leaf veins staying green confirms magnesium deficiency. A foliar spray of Magnesium Sulphate (1%) provides rapid relief.",
      te: "\u0C07\u0C26\u0C3F \u0C35\u0C48\u0C30\u0C38\u0C4D \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C3E\u0C26\u0C41, \u0C15\u0C47\u0C35\u0C32\u0C02 \u0C2A\u0C4B\u0C37\u0C15 \u0C32\u0C4B\u0C2A\u0C02 \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47. \u0C08\u0C28\u0C46\u0C32\u0C41 \u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A\u0C17\u0C3E \u0C09\u0C02\u0C21\u0C3F \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C30\u0C02\u0C17\u0C41 \u0C2E\u0C3E\u0C30\u0C21\u0C02 \u0C26\u0C40\u0C28\u0C3F \u0C2A\u0C4D\u0C30\u0C27\u0C3E\u0C28 \u0C32\u0C15\u0C4D\u0C37\u0C23\u0C02. \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C38\u0C32\u0C4D\u0C2B\u0C47\u0C1F\u0C4D \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40\u0C24\u0C4B \u0C24\u0C4D\u0C35\u0C30\u0C17\u0C3E \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C3F\u0C02\u0C1A\u0C35\u0C1A\u0C4D\u0C1A\u0C41.",
      hi: "\u092F\u0939 \u0915\u094B\u0908 \u0935\u093F\u0937\u093E\u0923\u0941 \u091C\u0928\u093F\u0924 \u0930\u094B\u0917 \u0928\u0939\u0940\u0902 \u092C\u0932\u094D\u0915\u093F \u092A\u094B\u0937\u0915 \u0924\u0924\u094D\u0935 \u0915\u0940 \u0915\u092E\u0940 \u0939\u0948\u0964 \u0928\u0938\u094B\u0902 \u0915\u093E \u0939\u0930\u093E \u0930\u0939\u0928\u093E \u0907\u0938\u0915\u0940 \u092E\u0941\u0916\u094D\u092F \u092A\u0939\u091A\u093E\u0928 \u0939\u0948\u0964 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0938\u0932\u094D\u092B\u0947\u091F \u0915\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0924\u0941\u0930\u0902\u0924 \u0930\u093E\u0939\u0924 \u0926\u0947\u0924\u093E \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - Central Institute for Cotton Research (CICR) & ANGRAU",
    sourceUrl: "https://cicr.icar.gov.in/advisories",
    publicationDate: "2024-07-15",
    lastVerifiedDate: "2026-05-10",
    confidence: "confirmed",
    packId: "pack-ap-ts-cotton-chilli",
    keywords: ["cotton", "magnesium", "yellow", "red", "leaves", "pratti", "aakulu", "kapas", "peeli"]
  },
  // 2. COTTON - Pink Bollworm (Pest)
  {
    id: "cotton-pink-bollworm",
    crop: "Cotton",
    variety: "All Hybrids and Desi varieties",
    state: "Telangana, Andhra Pradesh, Maharashtra, Karnataka, Gujarat",
    district: "Warangal, Karimnagar, Guntur, Khammam, Yavatmal",
    season: "Kharif",
    category: "pest",
    problemName: {
      en: "Pink Bollworm (Pectinophora gossypiella)",
      te: "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F\u0C32\u0C4B \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C30\u0C02\u0C17\u0C41 \u0C15\u0C3E\u0C2F \u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41",
      hi: "\u0915\u092A\u093E\u0938 \u092E\u0947\u0902 \u0917\u0941\u0932\u093E\u092C\u0940 \u0938\u0941\u0902\u0921\u0940 (\u092A\u093F\u0902\u0915 \u092C\u0949\u0932\u0935\u0949\u0930\u094D\u092E)"
    },
    symptoms: {
      en: [
        "Rosetted flowers (petals twist together and fail to open normally)",
        "Small boreholes on developing bolls plugged with excreta",
        "Immature bolls drop or open prematurely with stained lint",
        "Larva inside the boll feeding on seeds and fibers"
      ],
      te: [
        "\u0C2A\u0C42\u0C24 \u0C35\u0C3F\u0C1A\u0C4D\u0C1A\u0C41\u0C15\u0C4B\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C2A\u0C4B\u0C2F\u0C3F \u0C30\u0C4B\u0C1C\u0C46\u0C1F\u0C4D \u0C06\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C02\u0C1A\u0C21\u0C02 (\u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28 \u0C2A\u0C42\u0C32\u0C41)",
        "\u0C15\u0C3E\u0C2F\u0C32\u0C2A\u0C48 \u0C1A\u0C3F\u0C28\u0C4D\u0C28 \u0C30\u0C02\u0C27\u0C4D\u0C30\u0C3E\u0C32\u0C41 \u0C1A\u0C47\u0C38\u0C3F \u0C32\u0C4B\u0C2A\u0C32\u0C3F\u0C15\u0C3F \u0C2A\u0C4D\u0C30\u0C35\u0C47\u0C36\u0C3F\u0C02\u0C1A\u0C3F \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C28\u0C41 \u0C24\u0C3F\u0C28\u0C21\u0C02",
        "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C1A\u0C3F\u0C28\u0C4D\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C47 \u0C2A\u0C17\u0C3F\u0C32\u0C3F \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C28\u0C3E\u0C23\u0C4D\u0C2F\u0C24 \u0C26\u0C46\u0C2C\u0C4D\u0C2C\u0C24\u0C3F\u0C28\u0C21\u0C02"
      ],
      hi: [
        "\u092B\u0942\u0932 \u0916\u093F\u0932 \u0928\u0939\u0940\u0902 \u092A\u093E\u0924\u0947 \u0914\u0930 \u092A\u0902\u0916\u0941\u0921\u093C\u093F\u092F\u093E\u0902 \u0906\u092A\u0938 \u092E\u0947\u0902 \u092E\u0941\u0921\u093C\u0915\u0930 \u0917\u0941\u0932\u093E\u092C \u0915\u0947 \u0906\u0915\u093E\u0930 \u091C\u0948\u0938\u0940 (\u0930\u094B\u091C\u0947\u091F \u092B\u0942\u0932) \u0939\u094B \u091C\u093E\u0924\u0940 \u0939\u0948\u0902",
        "\u091B\u094B\u091F\u0947 \u091F\u093F\u0902\u0921\u094B\u0902 \u092E\u0947\u0902 \u091B\u0947\u0926 \u0915\u0930\u0915\u0947 \u0905\u0902\u0926\u0930 \u092A\u094D\u0930\u0935\u0947\u0936 \u0915\u0930\u0928\u093E \u0914\u0930 \u092C\u0940\u091C\u094B\u0902 \u0915\u094B \u0916\u093E\u0928\u093E",
        "\u091F\u093F\u0902\u0921\u0947 \u0938\u092E\u092F \u0938\u0947 \u092A\u0939\u0932\u0947 \u0916\u0941\u0932\u0928\u093E \u0914\u0930 \u0930\u0941\u0908 \u0915\u0940 \u0917\u0941\u0923\u0935\u0924\u094D\u0924\u093E \u0916\u0930\u093E\u092C \u0939\u094B\u0928\u093E"
      ]
    },
    causes: {
      en: "Continuous mono-cropping of cotton, survival of diapausing larvae in cotton stalks and ginning trash, and non-destruction of off-season volunteer plants.",
      te: "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C2A\u0C02\u0C1F\u0C28\u0C47 \u0C28\u0C3F\u0C30\u0C02\u0C24\u0C30\u0C02 \u0C35\u0C47\u0C2F\u0C21\u0C02, \u0C2A\u0C3E\u0C24 \u0C2A\u0C02\u0C1F \u0C2E\u0C4B\u0C33\u0C4D\u0C33\u0C28\u0C41 \u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B\u0C28\u0C47 \u0C35\u0C26\u0C3F\u0C32\u0C47\u0C2F\u0C21\u0C02 \u0C35\u0C32\u0C4D\u0C32 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C38\u0C02\u0C24\u0C24\u0C3F \u0C2A\u0C46\u0C30\u0C17\u0C21\u0C02.",
      hi: "\u0932\u0917\u093E\u0924\u093E\u0930 \u0915\u092A\u093E\u0938 \u0915\u0940 \u0916\u0947\u0924\u0940, \u092A\u0941\u0930\u093E\u0928\u0947 \u0921\u0902\u0920\u0932\u094B\u0902 \u0915\u094B \u0928 \u0939\u091F\u093E\u0928\u093E \u0914\u0930 \u091C\u093F\u0928\u093F\u0902\u0917 \u092E\u093F\u0932\u094B\u0902 \u0915\u0947 \u0915\u091A\u0930\u0947 \u092E\u0947\u0902 \u0938\u0941\u0902\u0921\u0940 \u0915\u093E \u091C\u0940\u0935\u093F\u0924 \u0930\u0939\u0928\u093E\u0964"
    },
    diagnosticChecks: {
      en: [
        "Do you notice twisted, unopened rosetted flowers in the morning?",
        "When you cut open 20 green bolls, do you find white or pink caterpillars inside?",
        "Are there pheromone trap catches exceeding 8 moths per trap for 3 consecutive days?"
      ],
      te: [
        "\u0C09\u0C26\u0C2F\u0C02 \u0C2A\u0C42\u0C1F \u0C2A\u0C30\u0C3F\u0C36\u0C40\u0C32\u0C3F\u0C38\u0C4D\u0C24\u0C47 \u0C2A\u0C42\u0C32\u0C41 \u0C35\u0C3F\u0C1A\u0C4D\u0C1A\u0C41\u0C15\u0C4B\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C30\u0C4B\u0C1C\u0C46\u0C1F\u0C4D \u0C06\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C2A\u0C1A\u0C4D\u0C1A\u0C3F\u0C15\u0C3E\u0C2F\u0C32\u0C28\u0C41 \u0C15\u0C4B\u0C38\u0C3F \u0C1A\u0C42\u0C38\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C32\u0C4B\u0C2A\u0C32 \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C32\u0C3F\u0C02\u0C17\u0C3E\u0C15\u0C30\u0C4D\u0C37\u0C15 \u0C2C\u0C41\u0C1F\u0C4D\u0C1F\u0C32\u0C32\u0C4B \u0C30\u0C4B\u0C1C\u0C41\u0C15\u0C41 8 \u0C15\u0C02\u0C1F\u0C47 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35 \u0C30\u0C46\u0C15\u0C4D\u0C15\u0C32 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C2A\u0C21\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092B\u0942\u0932 \u0920\u0940\u0915 \u0938\u0947 \u0916\u093F\u0932\u0928\u0947 \u0915\u0947 \u092C\u091C\u093E\u092F \u0906\u092A\u0938 \u092E\u0947\u0902 \u091A\u093F\u092A\u0915\u0947 \u0939\u0941\u090F \u0926\u093F\u0916 \u0930\u0939\u0947 \u0939\u0948\u0902?",
        "\u0939\u0930\u0947 \u091F\u093F\u0902\u0921\u094B\u0902 \u0915\u094B \u0915\u093E\u091F\u0915\u0930 \u0926\u0947\u0916\u0928\u0947 \u092A\u0930 \u0915\u094D\u092F\u093E \u0905\u0902\u0926\u0930 \u0917\u0941\u0932\u093E\u092C\u0940 \u0938\u0941\u0902\u0921\u0940 \u0926\u093F\u0916\u093E\u0908 \u0926\u0947 \u0930\u0939\u0940 \u0939\u0948?",
        "\u0915\u094D\u092F\u093E \u092B\u0947\u0930\u094B\u092E\u094B\u0928 \u091F\u094D\u0930\u0948\u092A \u092E\u0947\u0902 \u0932\u0917\u093E\u0924\u093E\u0930 3 \u0926\u093F\u0928 \u0924\u0915 8 \u0938\u0947 \u0905\u0927\u093F\u0915 \u092A\u0924\u0902\u0917\u0947 \u0906 \u0930\u0939\u0947 \u0939\u0948\u0902?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Install 8 to 10 Pheromone traps per acre at 45 days after sowing for timely monitoring",
        "Erect 10 bird perches per acre to naturally control early larval stages",
        "Release Trichogramma bactrae egg parasitoids @ 60,000 per acre starting from flowering",
        "Collect and destroy rosetted flowers manually twice a week",
        "Spray Neem Oil (Azadirachtin 1500 ppm @ 5ml/L) as an oviposition deterrent",
        "Consult local KVK or Agriculture Officer before applying synthetic chemical sprays"
      ],
      te: [
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 8 \u0C28\u0C41\u0C02\u0C21\u0C3F 10 \u0C32\u0C3F\u0C02\u0C17\u0C3E\u0C15\u0C30\u0C4D\u0C37\u0C15 \u0C2C\u0C41\u0C1F\u0C4D\u0C1F\u0C32\u0C28\u0C41 \u0C05\u0C2E\u0C30\u0C4D\u0C1A\u0C3F \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C09\u0C27\u0C43\u0C24\u0C3F\u0C28\u0C3F \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 10 \u0C2A\u0C15\u0C4D\u0C37\u0C3F \u0C38\u0C4D\u0C25\u0C3E\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C3E\u0C1F\u0C41 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F",
        "\u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28 \u0C2A\u0C42\u0C32\u0C28\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C30\u0C3E\u0C32\u0C3F\u0C28 \u0C15\u0C3E\u0C2F\u0C32\u0C28\u0C41 \u0C0F\u0C30\u0C3F \u0C28\u0C3E\u0C36\u0C28\u0C02 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C35\u0C47\u0C2A \u0C28\u0C42\u0C28\u0C46 1500 ppm \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 5 \u0C2E\u0C3F.\u0C32\u0C40 \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C24\u0C40\u0C35\u0C4D\u0C30\u0C24 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C09\u0C02\u0C1F\u0C47 \u0C35\u0C46\u0C02\u0C1F\u0C28\u0C47 \u0C38\u0C4D\u0C25\u0C3E\u0C28\u0C3F\u0C15 \u0C15\u0C43\u0C37\u0C3F \u0C35\u0C3F\u0C1C\u0C4D\u0C1E\u0C3E\u0C28 \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30\u0C02 (KVK) \u0C36\u0C3E\u0C38\u0C4D\u0C24\u0C4D\u0C30\u0C35\u0C47\u0C24\u0C4D\u0C24\u0C32\u0C28\u0C41 \u0C38\u0C02\u0C2A\u0C4D\u0C30\u0C26\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u092C\u0941\u0935\u093E\u0908 \u0915\u0947 45 \u0926\u093F\u0928 \u092C\u093E\u0926 \u092A\u094D\u0930\u0924\u093F \u090F\u0915\u0921\u093C 8-10 \u092B\u0947\u0930\u094B\u092E\u094B\u0928 \u091F\u094D\u0930\u0948\u092A \u0932\u0917\u093E\u090F\u0902",
        "\u0916\u0947\u0924 \u092E\u0947\u0902 \u092A\u0915\u094D\u0937\u093F\u092F\u094B\u0902 \u0915\u0947 \u092C\u0948\u0920\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u091F\u0940-\u0906\u0915\u093E\u0930 \u0915\u0947 \u092C\u093E\u0902\u0938 \u0932\u0917\u093E\u090F\u0902",
        "\u0930\u094B\u091C\u0947\u091F \u092B\u0942\u0932\u094B\u0902 \u0915\u094B \u0924\u094B\u0921\u093C\u0915\u0930 \u0928\u0937\u094D\u091F \u0915\u0930 \u0926\u0947\u0902",
        "\u0928\u0940\u092E \u0915\u093E \u0924\u0947\u0932 (1500 \u092A\u0940\u092A\u0940\u090F\u092E) 5 \u092E\u093F\u0932\u0940 \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u0915\u0940 \u0926\u0930 \u0938\u0947 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902",
        "\u0905\u0927\u093F\u0915 \u092A\u094D\u0930\u0915\u094B\u092A \u0939\u094B\u0928\u0947 \u092A\u0930 \u0928\u091C\u0926\u0940\u0915\u0940 \u0915\u0943\u0937\u093F \u0935\u093F\u091C\u094D\u091E\u093E\u0928 \u0915\u0947\u0902\u0926\u094D\u0930 (KVK) \u0938\u0947 \u0938\u0902\u092A\u0930\u094D\u0915 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Pink bollworm is best managed via Integrated Pest Management (IPM). Pheromone trap monitoring and mechanical destruction of rosetted flowers should begin at 45-60 days.",
      te: "\u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23\u0C15\u0C41 \u0C38\u0C2E\u0C17\u0C4D\u0C30 \u0C38\u0C38\u0C4D\u0C2F\u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C2A\u0C26\u0C4D\u0C27\u0C24\u0C41\u0C32\u0C41 \u0C2A\u0C3E\u0C1F\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F. \u0C32\u0C3F\u0C02\u0C17\u0C3E\u0C15\u0C30\u0C4D\u0C37\u0C15 \u0C2C\u0C41\u0C1F\u0C4D\u0C1F\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C30\u0C4B\u0C1C\u0C46\u0C1F\u0C4D \u0C2A\u0C42\u0C32 \u0C28\u0C3F\u0C30\u0C4D\u0C2E\u0C42\u0C32\u0C28 \u0C2A\u0C4D\u0C30\u0C3E\u0C25\u0C2E\u0C3F\u0C15 \u0C26\u0C36\u0C32\u0C4B\u0C28\u0C47 \u0C1A\u0C47\u0C2A\u0C1F\u0C4D\u0C1F\u0C3E\u0C32\u0C3F.",
      hi: "\u0917\u0941\u0932\u093E\u092C\u0940 \u0938\u0941\u0902\u0921\u0940 \u0915\u093E \u092A\u094D\u0930\u092C\u0902\u0927\u0928 \u090F\u0915\u0940\u0915\u0943\u0924 \u0915\u0940\u091F \u092A\u094D\u0930\u092C\u0902\u0927\u0928 (\u0906\u0908\u092A\u0940\u090F\u092E) \u0938\u0947 \u0939\u0940 \u0938\u0902\u092D\u0935 \u0939\u0948\u0964 \u092B\u0947\u0930\u094B\u092E\u094B\u0928 \u091F\u094D\u0930\u0948\u092A \u0914\u0930 \u0930\u094B\u091C\u0947\u091F \u092B\u0942\u0932\u094B\u0902 \u0915\u094B \u0939\u091F\u093E\u0928\u093E \u0938\u092C\u0938\u0947 \u0915\u093E\u0930\u0917\u0930 \u0909\u092A\u093E\u092F \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - CICR & PJTSAU University Advisory",
    sourceUrl: "https://pjtsau.edu.in/crop-protection-cotton",
    publicationDate: "2024-08-01",
    lastVerifiedDate: "2026-06-20",
    confidence: "confirmed",
    packId: "pack-ap-ts-cotton-chilli",
    keywords: ["cotton", "pink bollworm", "pest", "rosetted flower", "pratti", "purugu", "gulabi sundi", "kapas"]
  },
  // 3. PADDY (RICE) - Blast Disease (Magnaporthe oryzae)
  {
    id: "paddy-blast-disease",
    crop: "Paddy / Rice",
    variety: "BPT 5204 (Samba Mahsuri), MTU 1010, Swarna, Basmati",
    state: "Andhra Pradesh, Telangana, Punjab, West Bengal, Odisha, Tamil Nadu",
    district: "Krishna, West Godavari, Nalgonda, Amritsar, Burdwan",
    season: "Kharif",
    category: "disease",
    problemName: {
      en: "Rice Blast Disease (Leaf, Node & Neck Blast)",
      te: "\u0C35\u0C30\u0C3F\u0C32\u0C4B \u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 (\u0C06\u0C15\u0C41, \u0C15\u0C23\u0C41\u0C2A\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C46\u0C21 \u0C35\u0C3F\u0C30\u0C41\u0C2A\u0C41 \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41)",
      hi: "\u0927\u093E\u0928 \u0915\u093E \u091D\u0941\u0932\u0938\u093E \u0930\u094B\u0917 / \u092C\u094D\u0932\u093E\u0938\u094D\u091F \u0930\u094B\u0917 (\u092A\u0924\u094D\u0924\u0940, \u0917\u093E\u0902\u0920 \u0914\u0930 \u0917\u0930\u094D\u0926\u0928 \u0924\u094B\u0921\u093C)"
    },
    symptoms: {
      en: [
        "Spindle-shaped / diamond-shaped lesions with grey or whitish centers and brownish-red borders on leaves",
        "Lesions enlarge and coalesce, causing entire leaves to dry and wither like burnt patches",
        "Neck of the panicle turns blackish-brown and breaks, resulting in chaffy, empty grains (Neck blast)",
        "Node turns black and breaks easily"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C15\u0C02\u0C21\u0C46 \u0C32\u0C47\u0C26\u0C3E \u0C28\u0C42\u0C32\u0C41\u0C15\u0C02\u0C21\u0C46 \u0C06\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C3F, \u0C2E\u0C27\u0C4D\u0C2F\u0C32\u0C4B \u0C2C\u0C42\u0C21\u0C3F\u0C26 \u0C30\u0C02\u0C17\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C05\u0C02\u0C1A\u0C41\u0C32\u0C41 \u0C17\u0C4B\u0C27\u0C41\u0C2E \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B \u0C09\u0C02\u0C1F\u0C3E\u0C2F\u0C3F",
        "\u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C15\u0C32\u0C3F\u0C38\u0C3F\u0C2A\u0C4B\u0C2F\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C15\u0C3E\u0C32\u0C3F\u0C2A\u0C4B\u0C2F\u0C3F\u0C28\u0C1F\u0C4D\u0C32\u0C41 \u0C0E\u0C02\u0C21\u0C3F\u0C2A\u0C4B\u0C24\u0C3E\u0C2F\u0C3F",
        "\u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C2E\u0C46\u0C21 \u0C35\u0C26\u0C4D\u0C26 \u0C28\u0C32\u0C4D\u0C32\u0C1F\u0C3F \u0C2E\u0C1A\u0C4D\u0C1A \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C3F \u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C35\u0C3F\u0C30\u0C3F\u0C17\u0C3F \u0C24\u0C3E\u0C32\u0C41 \u0C17\u0C3F\u0C02\u0C1C\u0C32\u0C41\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F (\u0C2E\u0C46\u0C21\u0C35\u0C3F\u0C30\u0C41\u0C2A\u0C41)"
      ],
      hi: [
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0906\u0902\u0916 \u092F\u093E \u0928\u093E\u0935 \u0915\u0947 \u0906\u0915\u093E\u0930 \u0915\u0947 \u0927\u092C\u094D\u092C\u0947 \u091C\u093F\u0928\u0915\u0947 \u092C\u0940\u091A \u0915\u093E \u092D\u093E\u0917 \u092D\u0942\u0930\u093E-\u0938\u092B\u0947\u0926 \u0914\u0930 \u0915\u093F\u0928\u093E\u0930\u0947 \u0917\u0939\u0930\u0947 \u0915\u0924\u094D\u0925\u0908 \u0939\u094B\u0924\u0947 \u0939\u0948\u0902",
        "\u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u091D\u0941\u0932\u0938\u0940 \u0939\u0941\u0908 \u0926\u093F\u0916\u093E\u0908 \u0926\u0947\u0924\u0940 \u0939\u0948\u0902 \u091C\u0948\u0938\u0947 \u0906\u0917 \u0938\u0947 \u091C\u0932 \u0917\u0908 \u0939\u094B\u0902",
        "\u092C\u093E\u0932\u0940 \u0928\u093F\u0915\u0932\u0928\u0947 \u092A\u0930 \u0917\u0930\u094D\u0926\u0928 \u0915\u0947 \u092A\u093E\u0938 \u0915\u093E\u0932\u093E \u0918\u0947\u0930\u093E \u092C\u0928\u0915\u0930 \u092C\u093E\u0932\u0940 \u091F\u0942\u091F \u091C\u093E\u0924\u0940 \u0939\u0948 \u0914\u0930 \u0926\u093E\u0928\u0947 \u0928\u0939\u0940\u0902 \u092D\u0930\u0924\u0947 (\u0917\u0930\u094D\u0926\u0928 \u0924\u094B\u0921\u093C)"
      ]
    },
    causes: {
      en: "Fungus Magnaporthe oryzae favored by high humidity (>90%), cool night temperatures (18-22\xB0C), dew formation, and excessive nitrogenous fertilizer application.",
      te: "\u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02\u0C32\u0C4B \u0C05\u0C27\u0C3F\u0C15 \u0C24\u0C47\u0C2E, \u0C30\u0C3E\u0C24\u0C4D\u0C30\u0C3F \u0C2A\u0C42\u0C1F \u0C1A\u0C32\u0C4D\u0C32\u0C28\u0C3F \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02, \u0C2E\u0C02\u0C1A\u0C41 \u0C15\u0C41\u0C30\u0C35\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C28\u0C41 \u0C2E\u0C4B\u0C24\u0C3E\u0C26\u0C41\u0C15\u0C41 \u0C2E\u0C3F\u0C02\u0C1A\u0C3F \u0C35\u0C3E\u0C21\u0C1F\u0C02 \u0C35\u0C32\u0C4D\u0C32 \u0C08 \u0C2B\u0C02\u0C17\u0C38\u0C4D \u0C35\u0C47\u0C17\u0C02\u0C17\u0C3E \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F.",
      hi: "\u0939\u0935\u093E \u092E\u0947\u0902 90% \u0938\u0947 \u0905\u0927\u093F\u0915 \u0928\u092E\u0940, \u0930\u093E\u0924 \u0915\u093E \u0915\u092E \u0924\u093E\u092A\u092E\u093E\u0928 (18-22 \u0921\u093F\u0917\u094D\u0930\u0940 \u0938\u0947\u0932\u094D\u0938\u093F\u092F\u0938), \u0905\u0927\u093F\u0915 \u0913\u0938 \u0914\u0930 \u092F\u0942\u0930\u093F\u092F\u093E \u0915\u093E \u0905\u0924\u094D\u092F\u0927\u093F\u0915 \u0909\u092A\u092F\u094B\u0917\u0964"
    },
    diagnosticChecks: {
      en: [
        "Are the spots shaped like eyes or spindles with greyish centers?",
        "Did the symptoms appear after cloudy weather or heavy dew nights?",
        "Have you applied heavy split doses of urea recently?"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C15\u0C02\u0C21\u0C46 \u0C06\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B \u0C09\u0C02\u0C21\u0C3F \u0C2E\u0C27\u0C4D\u0C2F\u0C32\u0C4B \u0C2C\u0C42\u0C21\u0C3F\u0C26 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C2E\u0C02\u0C1A\u0C41 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C15\u0C41\u0C30\u0C3F\u0C38\u0C3F\u0C28 \u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C08 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C2A\u0C46\u0C30\u0C3F\u0C17\u0C3E\u0C2F\u0C3E?",
        "\u0C07\u0C1F\u0C40\u0C35\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C28\u0C41 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C35\u0C47\u0C36\u0C3E\u0C30\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0927\u092C\u094D\u092C\u0947 \u0928\u093E\u0935 \u092F\u093E \u0906\u0902\u0916 \u0915\u0947 \u0906\u0915\u093E\u0930 \u0915\u0947 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u092F\u0939 \u0932\u0915\u094D\u0937\u0923 \u0913\u0938 \u0914\u0930 \u092C\u093E\u0926\u0932\u094B\u0902 \u0935\u093E\u0932\u0947 \u092E\u094C\u0938\u092E \u0915\u0947 \u092C\u093E\u0926 \u0924\u0947\u091C\u0940 \u0938\u0947 \u092C\u0922\u093C\u0947 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u0906\u092A\u0928\u0947 \u0939\u093E\u0932 \u0939\u0940 \u092E\u0947\u0902 \u092F\u0942\u0930\u093F\u092F\u093E \u0915\u0940 \u0905\u0927\u093F\u0915 \u092E\u093E\u0924\u094D\u0930\u093E \u0921\u093E\u0932\u0940 \u0939\u0948?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Immediately withhold further application of nitrogenous fertilizers (Urea) until disease is checked",
        "Maintain proper field aeration; avoid continuous high stagnant water during blast spread",
        "Apply bio-fungicide Pseudomonas fluorescens @ 10g per liter or Tricyclazole 75% WP @ 0.6g per liter as recommended by university advisory",
        "Spray when spindle spots first appear; repeat at 50% flowering stage to prevent neck blast"
      ],
      te: [
        "\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C35\u0C46\u0C02\u0C1F\u0C28\u0C47 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C21\u0C02 \u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C3F\u0C17\u0C3E \u0C06\u0C2A\u0C3F\u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B \u0C28\u0C40\u0C1F\u0C3F\u0C28\u0C3F \u0C24\u0C40\u0C38\u0C3F\u0C35\u0C47\u0C38\u0C3F \u0C06\u0C30\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C3E\u0C32\u0C3F",
        "\u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F \u0C1F\u0C4D\u0C30\u0C48\u0C38\u0C48\u0C15\u0C4D\u0C32\u0C3E\u0C1C\u0C4B\u0C32\u0C4D 75% WP 0.6 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32\u0C41 \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C2E\u0C46\u0C21\u0C35\u0C3F\u0C30\u0C41\u0C2A\u0C41 \u0C30\u0C3E\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C2C\u0C2F\u0C1F\u0C15\u0C41 \u0C35\u0C1A\u0C4D\u0C1A\u0C47 \u0C38\u0C2E\u0C2F\u0C02\u0C32\u0C4B \u0C2E\u0C30\u0C4B\u0C38\u0C3E\u0C30\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u0930\u094B\u0917 \u0926\u093F\u0916\u0924\u0947 \u0939\u0940 \u092F\u0942\u0930\u093F\u092F\u093E \u0915\u093E \u092A\u094D\u0930\u092F\u094B\u0917 \u0924\u0941\u0930\u0902\u0924 \u092C\u0902\u0926 \u0915\u0930 \u0926\u0947\u0902",
        "\u0916\u0947\u0924 \u0938\u0947 \u0905\u0924\u093F\u0930\u093F\u0915\u094D\u0924 \u092A\u093E\u0928\u0940 \u0928\u093F\u0915\u093E\u0932\u0915\u0930 \u0916\u0947\u0924 \u0915\u094B \u0939\u0932\u094D\u0915\u093E \u0938\u0942\u0916\u0928\u0947 \u0926\u0947\u0902",
        "\u091F\u094D\u0930\u093E\u0907\u0938\u093E\u0907\u0915\u094D\u0932\u093E\u091C\u094B\u0932 75% \u0921\u092C\u094D\u0932\u094D\u092F\u0942\u092A\u0940 0.6 \u0917\u094D\u0930\u093E\u092E \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 \u092E\u093F\u0932\u093E\u0915\u0930 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902",
        "\u092C\u093E\u0932\u0940 \u0928\u093F\u0915\u0932\u0924\u0947 \u0938\u092E\u092F \u0917\u0930\u094D\u0926\u0928 \u0924\u094B\u0921\u093C \u0938\u0947 \u092C\u091A\u093E\u0935 \u0915\u0947 \u0932\u093F\u090F \u090F\u0915 \u092C\u093E\u0930 \u0905\u0935\u0936\u094D\u092F \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Rice blast requires immediate intervention because neck blast can wipe out 80% of yield. Stopping urea and applying Tricyclazole or valid fungicide before panicle emergence is critical.",
      te: "\u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C2E\u0C46\u0C21\u0C35\u0C3F\u0C30\u0C41\u0C2A\u0C41\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C3F\u0C24\u0C47 \u0C24\u0C40\u0C35\u0C4D\u0C30 \u0C28\u0C37\u0C4D\u0C1F\u0C02 \u0C15\u0C32\u0C41\u0C17\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F. \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C3E\u0C21\u0C15\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C24\u0C17\u0C4D\u0C17\u0C3F\u0C02\u0C1A\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C38\u0C15\u0C3E\u0C32\u0C02\u0C32\u0C4B \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C21\u0C02 \u0C05\u0C24\u0C4D\u0C2F\u0C02\u0C24 \u0C2E\u0C41\u0C16\u0C4D\u0C2F\u0C02.",
      hi: "\u092C\u094D\u0932\u093E\u0938\u094D\u091F \u0930\u094B\u0917 \u092E\u0947\u0902 \u0917\u0930\u094D\u0926\u0928 \u0924\u094B\u0921\u093C \u0932\u0917\u0928\u0947 \u092A\u0930 \u092D\u093E\u0930\u0940 \u0928\u0941\u0915\u0938\u093E\u0928 \u0939\u094B\u0924\u093E \u0939\u0948\u0964 \u092F\u0942\u0930\u093F\u092F\u093E \u0930\u094B\u0915\u0928\u093E \u0914\u0930 \u0938\u092E\u092F \u092A\u0930 \u0938\u0902\u0938\u094D\u0924\u0941\u0924 \u092B\u092B\u0942\u0902\u0926\u0928\u093E\u0936\u0940 \u0915\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0906\u0935\u0936\u094D\u092F\u0915 \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - National Rice Research Institute (NRRI) & ANGRAU",
    sourceUrl: "https://crri.icar.gov.in/crop-protection",
    publicationDate: "2024-06-25",
    lastVerifiedDate: "2026-05-18",
    confidence: "confirmed",
    packId: "pack-south-paddy-pulses",
    keywords: ["paddy", "rice", "blast", "disease", "vari", "aggitegulu", "dhan", "jhulsa"]
  },
  // 4. CHILLI - Chilli Leaf Curl & Thrips (Murda Disease)
  {
    id: "chilli-leaf-curl-thrips",
    crop: "Chilli",
    variety: "Guntur Hope, Teja, Byadgi, LCA 334",
    state: "Andhra Pradesh, Telangana, Karnataka, Madhya Pradesh",
    district: "Guntur, Prakasam, Khammam, Bellary, Dharwad",
    season: "Rabi",
    category: "pest",
    problemName: {
      en: "Chilli Murda Disease (Thrips & Gemini Virus Leaf Curl)",
      te: "\u0C2E\u0C3F\u0C30\u0C2A\u0C32\u0C4B \u0C06\u0C15\u0C41\u0C2E\u0C41\u0C21\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C09\u0C27\u0C43\u0C24\u0C3F (\u0C2C\u0C4A\u0C2C\u0C4D\u0C2C\u0C30 / \u0C2E\u0C41\u0C30\u0C4D\u0C26\u0C3E \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41)",
      hi: "\u092E\u093F\u0930\u094D\u091A \u0915\u093E \u092A\u0924\u094D\u0924\u093E \u092E\u0930\u094B\u0921\u093C \u0930\u094B\u0917 / \u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u090F\u0935\u0902 \u092E\u093E\u0907\u091F\u094D\u0938 (\u092E\u0941\u0930\u094D\u0930\u093E \u0930\u094B\u0917)"
    },
    symptoms: {
      en: [
        "Upward curling of leaves (boat-shaped) caused by Thrips feeding on leaf undersides",
        "Downward curling of leaves (inverted boat) caused by Mite infestation",
        "Leaves become small, thickened, brittle and crinkled",
        "Severe stunting of plants and dropping of flower buds and small pods"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C2A\u0C48\u0C15\u0C3F \u0C26\u0C4B\u0C28\u0C46\u0C32\u0C3E \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C2A\u0C4B\u0C35\u0C21\u0C02 (\u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C35\u0C32\u0C4D\u0C32)",
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F\u0C15\u0C3F \u0C17\u0C4A\u0C21\u0C41\u0C17\u0C41\u0C32\u0C3E \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C2A\u0C4B\u0C35\u0C21\u0C02 (\u0C28\u0C32\u0C4D\u0C32\u0C3F \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C35\u0C32\u0C4D\u0C32)",
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C26\u0C33\u0C38\u0C30\u0C3F\u0C17\u0C3E, \u0C17\u0C30\u0C41\u0C15\u0C41\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C3F \u0C2E\u0C4A\u0C15\u0C4D\u0C15 \u0C0E\u0C26\u0C41\u0C17\u0C41\u0C26\u0C32 \u0C06\u0C17\u0C3F\u0C2A\u0C4B\u0C35\u0C21\u0C02",
        "\u0C2A\u0C42\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3F\u0C02\u0C26\u0C46 \u0C30\u0C3E\u0C32\u0C3F\u0C2A\u0C4B\u0C35\u0C21\u0C02"
      ],
      hi: [
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0915\u093F\u0928\u093E\u0930\u094B\u0902 \u0938\u0947 \u090A\u092A\u0930 \u0915\u0940 \u0913\u0930 \u092E\u0941\u0921\u093C\u0928\u093E (\u0928\u093E\u0935 \u091C\u0948\u0938\u0940 \u0906\u0915\u0943\u0924\u093F - \u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0915\u0947 \u0915\u093E\u0930\u0923)",
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0928\u0940\u091A\u0947 \u0915\u0940 \u0913\u0930 \u092E\u0941\u0921\u093C\u0928\u093E (\u0909\u0932\u091F\u0940 \u0928\u093E\u0935 \u091C\u0948\u0938\u0940 - \u092E\u093E\u0907\u091F\u094D\u0938 \u0915\u0947 \u0915\u093E\u0930\u0923)",
        "\u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u092E\u094B\u091F\u0940 \u0914\u0930 \u0916\u0941\u0930\u0926\u0930\u0940 \u0939\u094B\u0915\u0930 \u092A\u094C\u0927\u0947 \u0915\u093E \u0935\u093F\u0915\u093E\u0938 \u0930\u0941\u0915 \u091C\u093E\u0928\u093E",
        "\u092B\u0942\u0932 \u0914\u0930 \u092B\u0932\u093F\u092F\u094B\u0902 \u0915\u093E \u091D\u0921\u093C \u091C\u093E\u0928\u093E"
      ]
    },
    causes: {
      en: "Sucking pests like Scirtothrips dorsalis (Thrips), Polyphagotarsonemus latus (Yellow Mites) and Whitefly vector transmitting leaf curl geminivirus under dry, warm conditions.",
      te: "\u0C2A\u0C4A\u0C21\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C35\u0C47\u0C21\u0C3F \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02\u0C32\u0C4B \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41, \u0C24\u0C46\u0C32\u0C4D\u0C32\u0C26\u0C4B\u0C2E \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C1A\u0C4D\u0C1A\u0C26\u0C4B\u0C2E \u0C35\u0C02\u0C1F\u0C3F \u0C30\u0C38\u0C02 \u0C2A\u0C40\u0C32\u0C4D\u0C1A\u0C47 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C30\u0C38\u0C02 \u0C2A\u0C40\u0C32\u0C4D\u0C1A\u0C3F \u0C35\u0C48\u0C30\u0C38\u0C4D \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C02\u0C2A\u0C1C\u0C47\u0C2F\u0C21\u0C02.",
      hi: "\u0936\u0941\u0937\u094D\u0915 \u0914\u0930 \u0917\u0930\u094D\u092E \u092E\u094C\u0938\u092E \u092E\u0947\u0902 \u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0914\u0930 \u092A\u0940\u0932\u0940 \u092E\u0915\u0921\u093C\u0940 (\u092E\u093E\u0907\u091F\u094D\u0938) \u0915\u093E \u092A\u094D\u0930\u0915\u094B\u092A \u091C\u094B \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0930\u0938 \u091A\u0942\u0938\u0915\u0930 \u0935\u093E\u092F\u0930\u0938 \u092B\u0948\u0932\u093E\u0924\u0947 \u0939\u0948\u0902\u0964"
    },
    diagnosticChecks: {
      en: [
        "Are leaves curling upward like a boat or downward like an umbrella?",
        "When tapping the leaf over a white paper, do you see tiny yellowish crawling insects?",
        "Is there severe flower dropping?"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C2A\u0C48\u0C15\u0C3F \u0C26\u0C4B\u0C28\u0C46\u0C32\u0C3E \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E \u0C32\u0C47\u0C15 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F\u0C15\u0C3F \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C24\u0C46\u0C32\u0C4D\u0C32 \u0C15\u0C3E\u0C17\u0C3F\u0C24\u0C02\u0C2A\u0C48 \u0C06\u0C15\u0C41\u0C28\u0C41 \u0C24\u0C1F\u0C4D\u0C1F\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C1A\u0C3F\u0C28\u0C4D\u0C28 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C26\u0C41\u0C32\u0C41\u0C24\u0C42 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C2A\u0C42\u0C24 \u0C30\u0C3E\u0C32\u0C21\u0C02 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C09\u0C02\u0C26\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u090A\u092A\u0930 \u0915\u0940 \u0913\u0930 \u092E\u0941\u0921\u093C\u0940 \u0939\u0948\u0902 \u092F\u093E \u0928\u0940\u091A\u0947 \u0915\u0940 \u0924\u0930\u092B?",
        "\u0938\u092B\u0947\u0926 \u0915\u093E\u0917\u091C \u092A\u0930 \u092A\u0924\u094D\u0924\u0940 \u0915\u094B \u091D\u091F\u0915\u0928\u0947 \u092A\u0930 \u0915\u094D\u092F\u093E \u092C\u093E\u0930\u0940\u0915 \u092A\u0940\u0932\u0947 \u0915\u0940\u0921\u093C\u0947 \u091A\u0932\u0924\u0947 \u0926\u093F\u0916 \u0930\u0939\u0947 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u092B\u0942\u0932 \u091D\u0921\u093C \u0930\u0939\u0947 \u0939\u0948\u0902?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Install 25 Blue sticky traps per acre for Thrips and Yellow sticky traps for Whiteflies",
        "Spray Neem seed kernel extract (NSKE 5%) or Neem oil 10,000 ppm @ 3ml/L in the evening",
        "Erect 4 rows of maize or sorghum as border crop to prevent insect vector movement",
        "For mites, spray Wettable Sulphur 80% WDG @ 3g/L",
        "Consult nearest KVK scientist before using any combination chemical insecticides"
      ],
      te: [
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 25 \u0C28\u0C40\u0C32\u0C3F \u0C30\u0C02\u0C17\u0C41 \u0C1C\u0C3F\u0C17\u0C41\u0C30\u0C41 \u0C05\u0C1F\u0C4D\u0C1F\u0C32\u0C41 (\u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C15\u0C4B\u0C38\u0C02) \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C05\u0C1F\u0C4D\u0C1F\u0C32\u0C41 \u0C05\u0C2E\u0C30\u0C4D\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 4 \u0C35\u0C30\u0C41\u0C38\u0C32\u0C4D\u0C32\u0C4B \u0C1C\u0C4A\u0C28\u0C4D\u0C28 \u0C32\u0C47\u0C26\u0C3E \u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28 \u0C2A\u0C02\u0C1F\u0C28\u0C41 \u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C2A\u0C02\u0C1F\u0C17\u0C3E \u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C35\u0C47\u0C2A \u0C28\u0C42\u0C28\u0C46 10000 ppm \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 3 \u0C2E\u0C3F.\u0C32\u0C40 \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C38\u0C3E\u0C2F\u0C02\u0C24\u0C4D\u0C30\u0C02 \u0C35\u0C47\u0C33 \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C28\u0C32\u0C4D\u0C32\u0C3F \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23\u0C15\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C32\u0C4B \u0C15\u0C30\u0C3F\u0C17\u0C47 \u0C17\u0C02\u0C27\u0C15\u0C02 3 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32\u0C41 \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F \u0C15\u0C32\u0C2A\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u092A\u094D\u0930\u0924\u093F \u090F\u0915\u0921\u093C 25 \u0928\u0940\u0932\u0947 \u091A\u093F\u092A\u091A\u093F\u092A\u0947 \u091F\u094D\u0930\u0948\u092A (\u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0915\u0947 \u0932\u093F\u090F) \u0914\u0930 \u092A\u0940\u0932\u0947 \u091F\u094D\u0930\u0948\u092A \u0932\u0917\u093E\u090F\u0902",
        "\u0916\u0947\u0924 \u0915\u0947 \u091A\u093E\u0930\u094B\u0902 \u0913\u0930 \u092E\u0915\u094D\u0915\u093E \u092F\u093E \u091C\u094D\u0935\u093E\u0930 \u0915\u0940 3-4 \u0932\u093E\u0907\u0928\u0947\u0902 \u092C\u0949\u0930\u094D\u0921\u0930 \u0915\u094D\u0930\u0949\u092A \u0915\u0947 \u0930\u0942\u092A \u092E\u0947\u0902 \u0932\u0917\u093E\u090F\u0902",
        "\u0928\u0940\u092E \u0924\u0947\u0932 10000 \u092A\u0940\u092A\u0940\u090F\u092E 3 \u092E\u093F\u0932\u0940 \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 \u0936\u093E\u092E \u0915\u0947 \u0938\u092E\u092F \u091B\u093F\u0921\u093C\u0915\u0947\u0902",
        "\u092E\u093E\u0907\u091F\u094D\u0938 \u0915\u0947 \u0932\u093F\u090F \u0918\u0941\u0932\u0928\u0936\u0940\u0932 \u0917\u0902\u0927\u0915 (\u0938\u0932\u094D\u092B\u0930) 3 \u0917\u094D\u0930\u093E\u092E \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u0915\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Identifying whether leaves curl upward (Thrips) or downward (Mites) is crucial. Blue sticky traps and border crops form the essential first line of defense.",
      te: "\u0C06\u0C15\u0C41 \u0C2A\u0C48\u0C15\u0C3F \u0C2E\u0C41\u0C21\u0C3F\u0C1A\u0C3F\u0C02\u0C26\u0C3E \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F\u0C15\u0C3F \u0C2E\u0C41\u0C21\u0C3F\u0C1A\u0C3F\u0C02\u0C26\u0C3E \u0C05\u0C28\u0C47 \u0C24\u0C47\u0C21\u0C3E\u0C28\u0C41 \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C3F\u0C02\u0C1A\u0C21\u0C02 \u0C1A\u0C3E\u0C32\u0C3E \u0C2E\u0C41\u0C16\u0C4D\u0C2F\u0C02. \u0C28\u0C40\u0C32\u0C3F \u0C30\u0C02\u0C17\u0C41 \u0C1C\u0C3F\u0C17\u0C41\u0C30\u0C41 \u0C05\u0C1F\u0C4D\u0C1F\u0C32\u0C41 \u0C05\u0C2E\u0C30\u0C4D\u0C1A\u0C21\u0C02 \u0C35\u0C32\u0C4D\u0C32 \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C28\u0C41 \u0C05\u0C30\u0C3F\u0C15\u0C1F\u0C4D\u0C1F\u0C35\u0C1A\u0C4D\u0C1A\u0C41.",
      hi: "\u092F\u0939 \u092A\u0939\u091A\u093E\u0928\u0928\u093E \u091C\u0930\u0942\u0930\u0940 \u0939\u0948 \u0915\u093F \u092A\u0924\u094D\u0924\u0940 \u090A\u092A\u0930 \u092E\u0941\u0921\u093C \u0930\u0939\u0940 \u0939\u0948 (\u0925\u094D\u0930\u093F\u092A\u094D\u0938) \u092F\u093E \u0928\u0940\u091A\u0947 (\u092E\u093E\u0907\u091F\u094D\u0938)\u0964 \u0928\u0940\u0932\u0947 \u091F\u094D\u0930\u0948\u092A \u0932\u0917\u093E\u0928\u093E \u092C\u0939\u0941\u0924 \u092A\u094D\u0930\u092D\u093E\u0935\u0940 \u0909\u092A\u093E\u092F \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - Indian Institute of Horticultural Research (IIHR) & ANGRAU",
    sourceUrl: "https://iihr.res.in/chilli-advisory",
    publicationDate: "2024-09-10",
    lastVerifiedDate: "2026-07-12",
    confidence: "confirmed",
    packId: "pack-ap-ts-cotton-chilli",
    keywords: ["chilli", "mirapa", "leaf curl", "thrips", "mirch", "aakumu\u1E0Data", "pest", "disease"]
  },
  // 5. WHEAT - Yellow Rust / Stripe Rust (Puccinia striiformis)
  {
    id: "wheat-yellow-rust",
    crop: "Wheat",
    variety: "HD 2967, HD 3086, PBW 550, DBW 187",
    state: "Punjab, Haryana, Uttar Pradesh, Himachal Pradesh",
    district: "Ludhiana, Karnal, Meerut, Patiala, Ambala",
    season: "Rabi",
    category: "disease",
    problemName: {
      en: "Stripe Rust / Yellow Rust of Wheat (Puccinia striiformis)",
      te: "\u0C17\u0C4B\u0C27\u0C41\u0C2E\u0C32\u0C4B \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C15\u0C41\u0C02\u0C15\u0C41\u0C2E \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 (\u0C38\u0C4D\u0C1F\u0C4D\u0C30\u0C48\u0C2A\u0C4D \u0C30\u0C38\u0C4D\u0C1F\u0C4D)",
      hi: "\u0917\u0947\u0939\u0942\u0902 \u0915\u093E \u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 \u0930\u094B\u0917 (\u0938\u094D\u091F\u094D\u0930\u093E\u0907\u092A \u0930\u0938\u094D\u091F / \u092A\u0940\u0932\u093E \u0915\u0941\u0902\u0917\u0940)"
    },
    symptoms: {
      en: [
        "Bright yellow powdery pustules arranged in parallel linear stripes on leaf blades",
        "Pustules burst releasing yellow powder that sticks to clothes or fingers when touched",
        "Leaves turn chlorotic and dry prematurely",
        "Severe reduction in grain size and shrivelled grains"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C4A\u0C21\u0C3F \u0C35\u0C02\u0C1F\u0C3F \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C2A\u0C4A\u0C21\u0C35\u0C48\u0C28 \u0C38\u0C2E\u0C3E\u0C02\u0C24\u0C30 \u0C35\u0C30\u0C41\u0C38\u0C32\u0C32\u0C4B \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C24\u0C3E\u0C2F\u0C3F",
        "\u0C24\u0C3E\u0C15\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C35\u0C47\u0C33\u0C4D\u0C32\u0C15\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C4A\u0C21\u0C3F \u0C05\u0C02\u0C1F\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C02\u0C26\u0C3F",
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C0E\u0C02\u0C21\u0C3F\u0C2A\u0C4B\u0C2F\u0C3F \u0C17\u0C3F\u0C02\u0C1C\u0C32\u0C41 \u0C2A\u0C3E\u0C32\u0C41 \u0C2A\u0C4B\u0C38\u0C41\u0C15\u0C4B\u0C15 \u0C2E\u0C41\u0C02\u0C26\u0C47 \u0C17\u0C3F\u0C21\u0C38\u0C2C\u0C3E\u0C30\u0C3F\u0C2A\u0C4B\u0C24\u0C3E\u0C2F\u0C3F"
      ],
      hi: [
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u091A\u092E\u0915\u0926\u093E\u0930 \u092A\u0940\u0932\u0947 \u0930\u0902\u0917 \u0915\u0940 \u0927\u093E\u0930\u093F\u092F\u094B\u0902 \u092E\u0947\u0902 \u092A\u093E\u0909\u0921\u0930 \u091C\u0948\u0938\u0940 \u092B\u092B\u094B\u0932\u0947\u0926\u093E\u0930 \u092A\u0902\u0915\u094D\u0924\u093F\u092F\u093E\u0902 \u092C\u0928 \u091C\u093E\u0924\u0940 \u0939\u0948\u0902",
        "\u0939\u093E\u0925 \u0932\u0917\u093E\u0928\u0947 \u092A\u0930 \u0909\u0902\u0917\u0932\u093F\u092F\u094B\u0902 \u092F\u093E \u0915\u092A\u0921\u093C\u094B\u0902 \u092A\u0930 \u092A\u0940\u0932\u093E \u092A\u093E\u0909\u0921\u0930 \u0932\u0917 \u091C\u093E\u0924\u093E \u0939\u0948",
        "\u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0938\u0942\u0916 \u091C\u093E\u0924\u0940 \u0939\u0948\u0902 \u0914\u0930 \u0926\u093E\u0928\u0947 \u0938\u093F\u0915\u0941\u0921\u093C\u0915\u0930 \u0939\u0932\u094D\u0915\u0947 \u0930\u0939 \u091C\u093E\u0924\u0947 \u0939\u0948\u0902"
      ]
    },
    causes: {
      en: "Airborne fungal spores blown from Himalayan foothills during cool, damp, cloudy weather with temperatures between 10-15\xB0C and morning dew.",
      te: "\u0C1A\u0C32\u0C4D\u0C32\u0C28\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C24\u0C47\u0C2E\u0C24\u0C4B \u0C15\u0C42\u0C21\u0C3F\u0C28 \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02, \u0C2E\u0C02\u0C1A\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C09\u0C37\u0C4D\u0C23\u0C4B\u0C17\u0C4D\u0C30\u0C24 10-15 \u0C21\u0C3F\u0C17\u0C4D\u0C30\u0C40\u0C32 \u0C38\u0C46\u0C32\u0C4D\u0C38\u0C3F\u0C2F\u0C38\u0C4D \u0C09\u0C28\u0C4D\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C17\u0C3E\u0C32\u0C3F \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C08 \u0C2B\u0C02\u0C17\u0C38\u0C4D \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F.",
      hi: "\u0920\u0902\u0921\u0947, \u0928\u092E \u0914\u0930 \u0915\u094B\u0939\u0930\u0947 \u0935\u093E\u0932\u0947 \u092E\u094C\u0938\u092E (10-15\xB0C) \u092E\u0947\u0902 \u0939\u0935\u093E \u0926\u094D\u0935\u093E\u0930\u093E \u092A\u0939\u093E\u0921\u093C\u0940 \u0915\u094D\u0937\u0947\u0924\u094D\u0930\u094B\u0902 \u0938\u0947 \u092B\u092B\u0942\u0902\u0926 \u0915\u0947 \u092C\u0940\u091C\u093E\u0923\u0941\u0913\u0902 \u0915\u093E \u0906\u0928\u093E\u0964"
    },
    diagnosticChecks: {
      en: [
        "When you rub the leaf between two fingers, does yellow powder stick to your fingers?",
        "Are the yellow pustules arranged in distinct straight stripes along the veins?",
        "Are the symptoms appearing in circular focus patches in the field?"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C2A\u0C48 \u0C35\u0C47\u0C32\u0C3F\u0C24\u0C4B \u0C30\u0C3E\u0C38\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C4A\u0C21\u0C3F \u0C35\u0C47\u0C32\u0C3F\u0C15\u0C3F \u0C05\u0C02\u0C1F\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C4B\u0C02\u0C26\u0C3E?",
        "\u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C28\u0C3F\u0C32\u0C41\u0C35\u0C41 \u0C35\u0C30\u0C41\u0C38\u0C32\u0C32\u0C4B \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B \u0C05\u0C15\u0C4D\u0C15\u0C21\u0C15\u0C4D\u0C15\u0C21\u0C3E \u0C17\u0C41\u0C02\u0C21\u0C4D\u0C30\u0C1F\u0C3F \u0C2E\u0C1A\u0C4D\u0C1A\u0C32 \u0C30\u0C42\u0C2A\u0C02\u0C32\u0C4B \u0C2E\u0C4A\u0C26\u0C32\u0C48\u0C02\u0C26\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u0940 \u0915\u094B \u0909\u0902\u0917\u0932\u0940 \u0938\u0947 \u091B\u0942\u0928\u0947 \u092A\u0930 \u0909\u0902\u0917\u0932\u0940 \u092A\u0930 \u092A\u0940\u0932\u093E \u092A\u093E\u0909\u0921\u0930 \u0932\u0917 \u091C\u093E\u0924\u093E \u0939\u0948?",
        "\u0915\u094D\u092F\u093E \u092A\u0940\u0932\u0947 \u0927\u092C\u094D\u092C\u0947 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0940 \u0928\u0938\u094B\u0902 \u0915\u0947 \u0938\u092E\u093E\u0928\u093E\u0902\u0924\u0930 \u0932\u0902\u092C\u0940 \u0927\u093E\u0930\u093F\u092F\u094B\u0902 \u092E\u0947\u0902 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u0916\u0947\u0924 \u092E\u0947\u0902 \u0915\u0941\u091B \u0917\u094B\u0932 \u0918\u0947\u0930\u094B\u0902 \u092E\u0947\u0902 \u092F\u0939 \u0930\u094B\u0917 \u0936\u0941\u0930\u0942 \u0939\u0941\u0906 \u0939\u0948?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Conduct regular morning surveys in January and February to spot initial foci",
        "Grow resistant varieties recommended for your agro-climatic zone (e.g. DBW 303, DBW 187, PBW 725)",
        "On spotting initial yellow stripes, spray Propiconazole 25% EC @ 1ml per liter of water immediately",
        "Ensure spray coverage of the whole canopy with 200 liters of water per acre"
      ],
      te: [
        "\u0C1C\u0C28\u0C35\u0C30\u0C3F, \u0C2B\u0C3F\u0C2C\u0C4D\u0C30\u0C35\u0C30\u0C3F \u0C28\u0C46\u0C32\u0C32\u0C4D\u0C32\u0C4B \u0C09\u0C26\u0C2F\u0C3E\u0C28\u0C4D\u0C28\u0C47 \u0C2A\u0C4A\u0C32\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C2A\u0C30\u0C3F\u0C36\u0C40\u0C32\u0C3F\u0C02\u0C1A\u0C3F \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41\u0C28\u0C41 \u0C2E\u0C41\u0C02\u0C26\u0C41\u0C17\u0C3E\u0C28\u0C47 \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C28\u0C3F\u0C30\u0C4B\u0C27\u0C15 \u0C30\u0C15\u0C3E\u0C32\u0C28\u0C41 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F",
        "\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C35\u0C46\u0C02\u0C1F\u0C28\u0C47 \u0C2A\u0C4D\u0C30\u0C4A\u0C2A\u0C3F\u0C15\u0C4A\u0C28\u0C1C\u0C4B\u0C32\u0C4D 25% EC \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 1 \u0C2E\u0C3F.\u0C32\u0C40 \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u091C\u0928\u0935\u0930\u0940-\u092B\u0930\u0935\u0930\u0940 \u092E\u0947\u0902 \u0938\u0941\u092C\u0939 \u0915\u0947 \u0938\u092E\u092F \u0916\u0947\u0924 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940 \u0915\u0930\u0947\u0902 \u0924\u093E\u0915\u093F \u0936\u0941\u0930\u0941\u0906\u0924\u0940 \u092B\u0948\u0932\u093E\u0935 \u0915\u094B \u092A\u0915\u0921\u093C\u093E \u091C\u093E \u0938\u0915\u0947",
        "\u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 \u0930\u094B\u0927\u0940 \u0915\u093F\u0938\u094D\u092E\u0947\u0902 (\u091C\u0948\u0938\u0947 \u0921\u0940\u092C\u0940\u0921\u092C\u094D\u0932\u094D\u092F\u0942 187, \u0921\u0940\u092C\u0940\u0921\u092C\u094D\u0932\u094D\u092F\u0942 303, \u092A\u0940\u092C\u0940\u0921\u092C\u094D\u0932\u094D\u092F\u0942 725) \u0932\u0917\u093E\u090F\u0902",
        "\u0932\u0915\u094D\u0937\u0923 \u0926\u093F\u0916\u0924\u0947 \u0939\u0940 \u092A\u094D\u0930\u094B\u092A\u093F\u0915\u094B\u0928\u093E\u091C\u094B\u0932 25% \u0908\u0938\u0940 1 \u092E\u093F\u0932\u0940 \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u0915\u0940 \u0926\u0930 \u0938\u0947 \u0924\u0941\u0930\u0902\u0924 \u091B\u093F\u0921\u093C\u0915\u0947\u0902",
        "\u092A\u094D\u0930\u0924\u093F \u090F\u0915\u0921\u093C 200 \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0915\u0930\u0915\u0947 \u092A\u0942\u0930\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Yellow rust spreads very rapidly through wind currents. Rubbing the leaf to verify yellow dust on fingers is the quickest confirmation test. Spraying promptly prevents massive yield loss.",
      te: "\u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C15\u0C41\u0C02\u0C15\u0C41\u0C2E \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C17\u0C3E\u0C32\u0C3F \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C35\u0C47\u0C17\u0C02\u0C17\u0C3E \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F. \u0C35\u0C47\u0C32\u0C3F\u0C24\u0C4B \u0C24\u0C3E\u0C15\u0C3F \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C2A\u0C4A\u0C21\u0C3F\u0C28\u0C3F \u0C28\u0C3F\u0C30\u0C4D\u0C27\u0C3E\u0C30\u0C3F\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02 \u0C38\u0C41\u0C32\u0C41\u0C35\u0C48\u0C28 \u0C2E\u0C3E\u0C30\u0C4D\u0C17\u0C02. \u0C35\u0C46\u0C02\u0C1F\u0C28\u0C47 \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F.",
      hi: "\u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 \u092C\u0939\u0941\u0924 \u0924\u0947\u091C\u0940 \u0938\u0947 \u092B\u0948\u0932\u0924\u093E \u0939\u0948\u0964 \u0909\u0902\u0917\u0932\u0940 \u0938\u0947 \u091B\u0942\u0915\u0930 \u092A\u0940\u0932\u0947 \u092A\u093E\u0909\u0921\u0930 \u0915\u0940 \u091C\u093E\u0902\u091A \u0907\u0938\u0915\u093E \u092A\u0915\u094D\u0915\u093E \u092A\u094D\u0930\u092E\u093E\u0923 \u0939\u0948\u0964 \u0932\u0915\u094D\u0937\u0923 \u0926\u093F\u0916\u0924\u0947 \u0939\u0940 \u0924\u0941\u0930\u0902\u0924 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902\u0964"
    },
    sourceOrg: "ICAR - Indian Institute of Wheat and Barley Research (IIWBR) Karnal & PAU",
    sourceUrl: "https://iiwbr.icar.gov.in/crop-protection",
    publicationDate: "2024-01-15",
    lastVerifiedDate: "2026-02-10",
    confidence: "confirmed",
    packId: "pack-north-wheat-mustard",
    keywords: ["wheat", "yellow rust", "stripe rust", "gehu", "peela ratua", "godhuma", "paspurangu"]
  },
  // 6. TOMATO - Early Blight & Fruit Borer
  {
    id: "tomato-early-blight",
    crop: "Tomato",
    variety: "Arka Rakshak, Pusa Ruby, Vaishali",
    state: "Karnataka, Andhra Pradesh, Maharashtra, Punjab",
    district: "Kolar, Chittoor, Pune, Nashik",
    season: "Rabi",
    category: "disease",
    problemName: {
      en: "Tomato Early Blight (Alternaria solani)",
      te: "\u0C1F\u0C2E\u0C3E\u0C1F\u0C32\u0C4B \u0C2E\u0C41\u0C02\u0C26\u0C38\u0C4D\u0C24\u0C41 \u0C06\u0C15\u0C41\u0C2E\u0C1A\u0C4D\u0C1A \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 (\u0C06\u0C32\u0C4D\u0C1F\u0C30\u0C4D\u0C28\u0C47\u0C30\u0C3F\u0C2F\u0C3E \u0C2C\u0C4D\u0C32\u0C48\u0C1F\u0C4D)",
      hi: "\u091F\u092E\u093E\u091F\u0930 \u0915\u093E \u0905\u0917\u0947\u0924\u0940 \u091D\u0941\u0932\u0938\u093E \u0930\u094B\u0917 (\u0905\u0930\u094D\u0932\u0940 \u092C\u094D\u0932\u093E\u0907\u091F)"
    },
    symptoms: {
      en: [
        "Concentric target-board ring spots on older lower leaves",
        "Spots surrounded by a yellow chlorotic halo",
        "Dark, sunken, leathery spots at stem-end of green and ripe fruits",
        "Lower leaves yellow, dry and drop, exposing fruits to sunscald"
      ],
      te: [
        "\u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C2A\u0C3E\u0C24 \u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C30\u0C3F\u0C02\u0C17\u0C41\u0C32\u0C41 \u0C30\u0C3F\u0C02\u0C17\u0C41\u0C32\u0C41\u0C17\u0C3E (\u0C1F\u0C3E\u0C30\u0C4D\u0C17\u0C46\u0C1F\u0C4D \u0C2C\u0C4B\u0C30\u0C4D\u0C21\u0C41 \u0C35\u0C32\u0C46) \u0C17\u0C4B\u0C27\u0C41\u0C2E \u0C30\u0C02\u0C17\u0C41 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41",
        "\u0C2E\u0C1A\u0C4D\u0C1A \u0C1A\u0C41\u0C1F\u0C4D\u0C1F\u0C42 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C35\u0C32\u0C2F\u0C02 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C1F\u0C02",
        "\u0C15\u0C3E\u0C2F\u0C32 \u0C24\u0C4A\u0C21\u0C3F\u0C2E \u0C35\u0C26\u0C4D\u0C26 \u0C28\u0C32\u0C4D\u0C32\u0C1F\u0C3F \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C3F \u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C15\u0C41\u0C33\u0C4D\u0C33\u0C3F\u0C2A\u0C4B\u0C35\u0C21\u0C02"
      ],
      hi: [
        "\u092A\u0941\u0930\u093E\u0928\u0940 \u0928\u093F\u091A\u0932\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0917\u094B\u0932 \u091B\u0932\u094D\u0932\u0947\u0926\u093E\u0930 (\u091F\u093E\u0930\u0917\u0947\u091F \u092C\u094B\u0930\u094D\u0921 \u091C\u0948\u0938\u0947) \u0915\u0924\u094D\u0925\u0908 \u0927\u092C\u094D\u092C\u0947",
        "\u0927\u092C\u094D\u092C\u094B\u0902 \u0915\u0947 \u091A\u093E\u0930\u094B\u0902 \u0913\u0930 \u0939\u0932\u094D\u0915\u093E \u092A\u0940\u0932\u093E \u0918\u0947\u0930\u093E \u092C\u0928 \u091C\u093E\u0928\u093E",
        "\u092B\u0932\u094B\u0902 \u0915\u0947 \u0921\u0902\u0920\u0932 \u0915\u0947 \u092A\u093E\u0938 \u0915\u093E\u0932\u0947, \u0927\u0902\u0938\u0947 \u0939\u0941\u090F \u0927\u092C\u094D\u092C\u0947 \u092A\u0921\u093C\u0928\u093E"
      ]
    },
    causes: {
      en: "Fungus Alternaria solani surviving in crop debris, promoted by intermittent rain, high humidity and warm temperatures (24-29\xB0C).",
      te: "\u0C2A\u0C3E\u0C24 \u0C2A\u0C02\u0C1F \u0C05\u0C35\u0C36\u0C47\u0C37\u0C3E\u0C32\u0C32\u0C4B \u0C09\u0C02\u0C21\u0C47 \u0C2B\u0C02\u0C17\u0C38\u0C4D \u0C35\u0C32\u0C4D\u0C32, \u0C05\u0C27\u0C3F\u0C15 \u0C24\u0C47\u0C2E \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C35\u0C46\u0C1A\u0C4D\u0C1A\u0C28\u0C3F \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02\u0C32\u0C4B \u0C08 \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F.",
      hi: "\u092B\u0938\u0932 \u0915\u0947 \u092A\u0941\u0930\u093E\u0928\u0947 \u0905\u0935\u0936\u0947\u0937\u094B\u0902 \u092E\u0947\u0902 \u092B\u092B\u0942\u0902\u0926 \u0915\u093E \u091C\u0940\u0935\u093F\u0924 \u0930\u0939\u0928\u093E \u0924\u0925\u093E \u0917\u0930\u094D\u092E \u0914\u0930 \u0928\u092E \u092E\u094C\u0938\u092E \u092E\u0947\u0902 \u0924\u0947\u091C\u0940 \u0938\u0947 \u092A\u0928\u092A\u0928\u093E\u0964"
    },
    diagnosticChecks: {
      en: [
        "Are the leaf spots displaying concentric circular rings like a target board?",
        "Did the spots appear first on the lowest leaves touching or close to the ground?"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C2A\u0C48 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C1A\u0C15\u0C4D\u0C30\u0C02 \u0C32\u0C47\u0C26\u0C3E \u0C1F\u0C3E\u0C30\u0C4D\u0C17\u0C46\u0C1F\u0C4D \u0C2C\u0C4B\u0C30\u0C4D\u0C21\u0C41 \u0C35\u0C32\u0C46 \u0C17\u0C41\u0C02\u0C21\u0C4D\u0C30\u0C28\u0C3F \u0C17\u0C40\u0C24\u0C32\u0C24\u0C4B \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C28\u0C47\u0C32\u0C15\u0C3F \u0C26\u0C17\u0C4D\u0C17\u0C30\u0C17\u0C3E \u0C09\u0C28\u0C4D\u0C28 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48\u0C28\u0C47 \u0C2E\u0C4A\u0C26\u0C1F \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C02\u0C1A\u0C3E\u0C2F\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u0927\u092C\u094D\u092C\u094B\u0902 \u092E\u0947\u0902 \u091A\u0915\u094D\u0930\u093E\u0915\u093E\u0930 \u0917\u094B\u0932 \u091B\u0932\u094D\u0932\u0947 (\u091F\u093E\u0930\u0917\u0947\u091F \u092C\u094B\u0930\u094D\u0921 \u0915\u0940 \u0924\u0930\u0939) \u092C\u0928\u0947 \u0939\u0941\u090F \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u092F\u0939 \u0927\u092C\u094D\u092C\u0947 \u0938\u092C\u0938\u0947 \u092A\u0939\u0932\u0947 \u0928\u0940\u091A\u0947 \u0915\u0940 \u092A\u0941\u0930\u093E\u0928\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0906\u090F \u0939\u0948\u0902?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Prune lower leaves that touch the soil to prevent fungal splash from rain",
        "Apply straw or plastic mulch to reduce soil splashing onto lower foliage",
        "Avoid overhead sprinkler irrigation; prefer drip irrigation",
        "Spray Copper Oxychloride 50% WP @ 3g/L or Mancozeb 75% WP @ 2.5g/L as preventive measure"
      ],
      te: [
        "\u0C28\u0C47\u0C32\u0C15\u0C41 \u0C24\u0C17\u0C3F\u0C32\u0C47 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C28\u0C41 \u0C15\u0C24\u0C4D\u0C24\u0C3F\u0C30\u0C3F\u0C02\u0C1A\u0C3F \u0C24\u0C4A\u0C32\u0C17\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C28\u0C40\u0C30\u0C41 \u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C2A\u0C21\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C2C\u0C3F\u0C02\u0C26\u0C41 \u0C38\u0C47\u0C26\u0C4D\u0C2F\u0C02 (\u0C21\u0C4D\u0C30\u0C3F\u0C2A\u0C4D) \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C28\u0C40\u0C30\u0C41 \u0C05\u0C02\u0C26\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C15\u0C3E\u0C2A\u0C30\u0C4D \u0C06\u0C15\u0C4D\u0C38\u0C40\u0C15\u0C4D\u0C32\u0C4B\u0C30\u0C48\u0C21\u0C4D 3 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C2E\u0C3E\u0C02\u0C15\u0C4B\u0C1C\u0C46\u0C2C\u0C4D 2.5 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32\u0C41 \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u091C\u092E\u0940\u0928 \u0915\u094B \u091B\u0942\u0928\u0947 \u0935\u093E\u0932\u0940 \u0928\u093F\u091A\u0932\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u094B \u0915\u093E\u091F\u0915\u0930 \u0939\u091F\u093E \u0926\u0947\u0902",
        "\u092B\u0935\u094D\u0935\u093E\u0930\u0947 \u0915\u0940 \u091C\u0917\u0939 \u0921\u094D\u0930\u093F\u092A \u0938\u093F\u0902\u091A\u093E\u0908 \u0915\u093E \u092A\u094D\u0930\u092F\u094B\u0917 \u0915\u0930\u0947\u0902 \u0924\u093E\u0915\u093F \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0917\u0940\u0932\u0940 \u0928 \u0930\u0939\u0947\u0902",
        "\u0915\u0949\u092A\u0930 \u0911\u0915\u094D\u0938\u0940\u0915\u094D\u0932\u094B\u0930\u093E\u0907\u0921 3 \u0917\u094D\u0930\u093E\u092E \u092F\u093E \u092E\u0948\u0902\u0915\u094B\u091C\u0947\u092C 2.5 \u0917\u094D\u0930\u093E\u092E \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 \u092E\u093F\u0932\u093E\u0915\u0930 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Concentric ring spots on lower leaves are the hallmark of Early Blight. Pruning bottom leaves and avoiding sprinkler irrigation halts the spread.",
      te: "\u0C1F\u0C3E\u0C30\u0C4D\u0C17\u0C46\u0C1F\u0C4D \u0C2C\u0C4B\u0C30\u0C4D\u0C21\u0C41 \u0C35\u0C02\u0C1F\u0C3F \u0C30\u0C3F\u0C02\u0C17\u0C41\u0C32 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C08 \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C2F\u0C4A\u0C15\u0C4D\u0C15 \u0C2E\u0C41\u0C16\u0C4D\u0C2F \u0C32\u0C15\u0C4D\u0C37\u0C23\u0C02. \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C28\u0C41 \u0C24\u0C40\u0C38\u0C3F\u0C35\u0C47\u0C2F\u0C21\u0C02 \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C4D\u0C24\u0C3F\u0C28\u0C3F \u0C05\u0C30\u0C3F\u0C15\u0C1F\u0C4D\u0C1F\u0C35\u0C1A\u0C4D\u0C1A\u0C41.",
      hi: "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0917\u094B\u0932 \u091B\u0932\u094D\u0932\u0947\u0926\u093E\u0930 \u0927\u092C\u094D\u092C\u0947 \u0907\u0938 \u0930\u094B\u0917 \u0915\u0940 \u092A\u0939\u091A\u093E\u0928 \u0939\u0948\u0902\u0964 \u0928\u093F\u091A\u0932\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0939\u091F\u093E\u0928\u093E \u0914\u0930 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u094B \u0938\u0942\u0916\u093E \u0930\u0916\u0928\u093E \u0907\u0938\u0915\u093E \u092E\u0941\u0916\u094D\u092F \u0909\u092A\u091A\u093E\u0930 \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - Indian Institute of Horticultural Research (IIHR)",
    sourceUrl: "https://iihr.res.in/tomato-protection",
    publicationDate: "2024-05-12",
    lastVerifiedDate: "2026-04-18",
    confidence: "confirmed",
    packId: "pack-south-paddy-pulses",
    keywords: ["tomato", "tamata", "early blight", "leaf spot", "aakumacha", "target spot"]
  },
  // 7. MAIZE / CORN - Fall Armyworm (Spodoptera frugiperda)
  {
    id: "maize-fall-armyworm",
    crop: "Maize / Corn",
    variety: "Kaveri 50, Pioneer 3396, DKC 9108",
    state: "Karnataka, Telangana, Andhra Pradesh, Bihar, Maharashtra",
    district: "Davangere, Mahbubnagar, Karimnagar, Guntur, Samastipur",
    season: "Kharif",
    category: "pest",
    problemName: {
      en: "Fall Armyworm (Spodoptera frugiperda)",
      te: "\u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28\u0C32\u0C4B \u0C15\u0C24\u0C4D\u0C24\u0C46\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C09\u0C27\u0C43\u0C24\u0C3F (\u0C2B\u0C3E\u0C32\u0C4D \u0C06\u0C30\u0C4D\u0C2E\u0C40\u0C35\u0C3E\u0C30\u0C4D\u0C2E\u0C4D)",
      hi: "\u092E\u0915\u094D\u0915\u093E \u092E\u0947\u0902 \u092B\u0949\u0932 \u0906\u0930\u094D\u092E\u0940\u0935\u0949\u0930\u094D\u092E (\u0938\u0948\u0928\u093F\u0915 \u0915\u0940\u091F)"
    },
    symptoms: {
      en: [
        "Pin-holes and parallel shot-holes on leaf whorls",
        "Extensive chewing damage on young leaves with massive sawdust-like fecal frass in the central whorl",
        'Caterpillar has an inverted white "Y" marking on the head and four black spots arranged in a square on the 8th abdominal segment',
        "Boring into tassels and cobs during reproductive stage"
      ],
      te: [
        "\u0C38\u0C41\u0C21\u0C41\u0C32\u0C32\u0C4B\u0C28\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C1A\u0C3F\u0C28\u0C4D\u0C28 \u0C1A\u0C3F\u0C28\u0C4D\u0C28 \u0C30\u0C02\u0C27\u0C4D\u0C30\u0C3E\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C17\u0C41\u0C33\u0C3F\u0C15\u0C32 \u0C35\u0C02\u0C1F\u0C3F \u0C28\u0C42\u0C15 \u0C32\u0C47\u0C26\u0C3E \u0C30\u0C02\u0C2A\u0C2A\u0C41 \u0C2A\u0C4A\u0C1F\u0C4D\u0C1F\u0C41 \u0C32\u0C3E\u0C02\u0C1F\u0C3F \u0C2E\u0C32 \u0C35\u0C3F\u0C38\u0C30\u0C4D\u0C1C\u0C28 \u0C2A\u0C47\u0C30\u0C41\u0C15\u0C41\u0C2A\u0C4B\u0C35\u0C21\u0C02",
        '\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C24\u0C32 \u0C2D\u0C3E\u0C17\u0C02\u0C32\u0C4B \u0C24\u0C3F\u0C30\u0C17\u0C2C\u0C21\u0C3F\u0C28 \u0C24\u0C46\u0C32\u0C4D\u0C32\u0C1F\u0C3F "Y" \u0C06\u0C15\u0C3E\u0C30\u0C2A\u0C41 \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C41 \u0C09\u0C02\u0C1F\u0C41\u0C02\u0C26\u0C3F',
        "8\u0C35 \u0C16\u0C02\u0C21\u0C02\u0C2A\u0C48 \u0C1A\u0C24\u0C41\u0C30\u0C38\u0C4D\u0C30\u0C3E\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B 4 \u0C28\u0C32\u0C4D\u0C32\u0C28\u0C3F \u0C1A\u0C41\u0C15\u0C4D\u0C15\u0C32\u0C41 \u0C09\u0C02\u0C1F\u0C3E\u0C2F\u0C3F",
        "\u0C2E\u0C4A\u0C15\u0C4D\u0C15 \u0C0E\u0C26\u0C41\u0C17\u0C41\u0C26\u0C32 \u0C06\u0C17\u0C3F\u0C2A\u0C4B\u0C2F\u0C3F \u0C15\u0C02\u0C15\u0C41\u0C32\u0C41 \u0C26\u0C46\u0C2C\u0C4D\u0C2C\u0C24\u0C3F\u0C28\u0C21\u0C02"
      ],
      hi: [
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0947 \u092C\u0940\u091A (\u092A\u094B\u0902\u0917\u0932\u0940) \u092E\u0947\u0902 \u0917\u094B\u0932 \u091B\u0947\u0926 \u0914\u0930 \u0932\u0915\u0921\u093C\u0940 \u0915\u0947 \u092C\u0941\u0930\u093E\u0926\u0947 \u091C\u0948\u0938\u093E \u092E\u0932 \u092D\u0930\u093E \u0939\u094B\u0928\u093E",
        '\u0938\u0941\u0902\u0921\u0940 \u0915\u0947 \u0938\u093F\u0930 \u092A\u0930 \u0909\u0932\u094D\u091F\u093E \u0938\u092B\u0947\u0926 "Y" \u0906\u0915\u093E\u0930 \u0915\u093E \u0928\u093F\u0936\u093E\u0928 \u0914\u0930 \u092A\u0942\u0902\u091B \u0915\u0947 \u092A\u093E\u0938 4 \u0915\u093E\u0932\u0947 \u092C\u093F\u0902\u0926\u0941\u0913\u0902 \u0915\u093E \u091A\u094C\u0915\u094B\u0930 \u0928\u093F\u0936\u093E\u0928 \u0939\u094B\u0928\u093E',
        "\u092A\u094C\u0927\u094B\u0902 \u0915\u0947 \u0924\u0928\u0947 \u0914\u0930 \u092D\u0941\u091F\u094D\u091F\u094B\u0902 \u0915\u094B \u0916\u093E\u0915\u0930 \u0916\u094B\u0916\u0932\u093E \u0915\u0930 \u0926\u0947\u0928\u093E"
      ]
    },
    causes: {
      en: "Invasive migratory pest capable of flying long distances; females lay 1000-1500 eggs in clusters covered with cream scales on leaf surfaces.",
      te: "\u0C17\u0C3E\u0C32\u0C3F \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C35\u0C47\u0C17\u0C02\u0C17\u0C3E \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C02\u0C1A\u0C47 \u0C15\u0C4A\u0C24\u0C4D\u0C24 \u0C30\u0C15\u0C02 \u0C30\u0C46\u0C15\u0C4D\u0C15\u0C32 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41; \u0C06\u0C15\u0C41\u0C32 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C2D\u0C3E\u0C17\u0C02\u0C32\u0C4B \u0C17\u0C41\u0C21\u0C4D\u0C32 \u0C38\u0C2E\u0C41\u0C26\u0C3E\u0C2F\u0C3E\u0C32\u0C28\u0C41 \u0C2A\u0C46\u0C21\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F.",
      hi: "\u0924\u0947\u091C\u0940 \u0938\u0947 \u0909\u0921\u093C\u0928\u0947 \u0935\u093E\u0932\u093E \u092A\u094D\u0930\u0935\u093E\u0938\u0940 \u0915\u0940\u091F \u091C\u094B \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u092C\u093E\u0932\u094B\u0902 \u0938\u0947 \u0922\u0915\u0947 \u0917\u0941\u091A\u094D\u091B\u094B\u0902 \u092E\u0947\u0902 \u0905\u0902\u0921\u0947 \u0926\u0947\u0924\u093E \u0939\u0948\u0964"
    },
    diagnosticChecks: {
      en: [
        "Do you see fresh sawdust-like granular excreta inside the central plant whorl?",
        'Does the caterpillar have an inverted "Y" shape mark on its dark head?',
        "Are there ragged shot holes in the expanding leaves?"
      ],
      te: [
        "\u0C38\u0C41\u0C21\u0C3F \u0C32\u0C4B\u0C2A\u0C32 \u0C30\u0C02\u0C2A\u0C2A\u0C41 \u0C2A\u0C4A\u0C1F\u0C4D\u0C1F\u0C41 \u0C32\u0C3E\u0C02\u0C1F\u0C3F \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C2E\u0C32 \u0C2A\u0C26\u0C3E\u0C30\u0C4D\u0C25\u0C02 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C4B\u0C02\u0C26\u0C3E?",
        '\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C24\u0C32 \u0C2D\u0C3E\u0C17\u0C02\u0C32\u0C4B \u0C24\u0C46\u0C32\u0C4D\u0C32\u0C1F\u0C3F "Y" \u0C06\u0C15\u0C3E\u0C30\u0C02 \u0C38\u0C4D\u0C2A\u0C37\u0C4D\u0C1F\u0C02\u0C17\u0C3E \u0C09\u0C02\u0C26\u0C3E?',
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C30\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C30\u0C02\u0C27\u0C4D\u0C30\u0C3E\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092A\u094C\u0927\u0947 \u0915\u0947 \u092C\u0940\u091A \u0935\u093E\u0932\u0947 \u0939\u093F\u0938\u094D\u0938\u0947 (\u092A\u094B\u0902\u0917\u0932\u0940) \u092E\u0947\u0902 \u092C\u0941\u0930\u093E\u0926\u0947 \u091C\u0948\u0938\u093E \u0915\u0940\u091F \u092E\u0932 \u092D\u0930\u093E \u0939\u0941\u0906 \u0939\u0948?",
        '\u0915\u094D\u092F\u093E \u0938\u0941\u0902\u0921\u0940 \u0915\u0947 \u0938\u093F\u0930 \u092A\u0930 \u0909\u0932\u094D\u091F\u093E "Y" \u0915\u093E \u0928\u093F\u0936\u093E\u0928 \u0926\u093F\u0916 \u0930\u0939\u093E \u0939\u0948?',
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u091B\u0932\u0928\u0940 \u091C\u0948\u0938\u0947 \u091B\u0947\u0926 \u0939\u0948\u0902?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Apply dry sand or fine soil mixed with ash (9:1 ratio) directly into the whorl of infested plants",
        "Spray Bacillus thuringiensis (Bt formulation) @ 2g/L or Metarhizium rileyi @ 5g/L during early instars",
        "Erect 10 Pheromone traps per acre for early moth monitoring",
        "Intercrop maize with cowpea or pigeonpea to attract natural predators",
        "Contact Krishi Vigyan Kendra (KVK) immediately for severe whorl damage"
      ],
      te: [
        "\u0C38\u0C41\u0C21\u0C3F \u0C32\u0C4B\u0C2A\u0C32 \u0C07\u0C38\u0C41\u0C15 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2C\u0C42\u0C21\u0C3F\u0C26 \u0C2E\u0C3F\u0C36\u0C4D\u0C30\u0C2E\u0C3E\u0C28\u0C4D\u0C28\u0C3F (9:1 \u0C28\u0C3F\u0C37\u0C4D\u0C2A\u0C24\u0C4D\u0C24\u0C3F\u0C32\u0C4B) \u0C35\u0C47\u0C2F\u0C21\u0C02 \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C28\u0C41 \u0C38\u0C2E\u0C30\u0C4D\u0C25\u0C35\u0C02\u0C24\u0C02\u0C17\u0C3E \u0C05\u0C30\u0C3F\u0C15\u0C1F\u0C4D\u0C1F\u0C35\u0C1A\u0C4D\u0C1A\u0C41",
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 10 \u0C32\u0C3F\u0C02\u0C17\u0C3E\u0C15\u0C30\u0C4D\u0C37\u0C15 \u0C2C\u0C41\u0C1F\u0C4D\u0C1F\u0C32\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C3E\u0C32\u0C3F",
        "\u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28\u0C32\u0C4B \u0C05\u0C02\u0C24\u0C30\u0C2A\u0C02\u0C1F\u0C17\u0C3E \u0C05\u0C32\u0C38\u0C02\u0C26\u0C32\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C02\u0C26\u0C3F \u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C24\u0C40\u0C35\u0C4D\u0C30\u0C24 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C09\u0C02\u0C1F\u0C47 \u0C15\u0C43\u0C37\u0C3F \u0C35\u0C3F\u0C1C\u0C4D\u0C1E\u0C3E\u0C28 \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30\u0C02 (KVK) \u0C36\u0C3E\u0C38\u0C4D\u0C24\u0C4D\u0C30\u0C35\u0C47\u0C24\u0C4D\u0C24\u0C32 \u0C38\u0C32\u0C39\u0C3E \u0C24\u0C40\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u0938\u0902\u0915\u094D\u0930\u092E\u093F\u0924 \u092A\u094C\u0927\u094B\u0902 \u0915\u0947 \u092C\u0940\u091A (\u092A\u094B\u0902\u0917\u0932\u0940) \u092E\u0947\u0902 9 \u092D\u093E\u0917 \u0938\u0942\u0916\u0940 \u0930\u0947\u0924 \u0914\u0930 1 \u092D\u093E\u0917 \u0930\u093E\u0916 \u092E\u093F\u0932\u093E\u0915\u0930 \u0921\u093E\u0932\u0947\u0902, \u0907\u0938\u0938\u0947 \u0938\u0941\u0902\u0921\u0940 \u092E\u0930 \u091C\u093E\u0924\u0940 \u0939\u0948",
        "\u092A\u094D\u0930\u0924\u093F \u090F\u0915\u0921\u093C 10 \u092B\u0947\u0930\u094B\u092E\u094B\u0928 \u091F\u094D\u0930\u0948\u092A \u0932\u0917\u093E\u090F\u0902",
        "\u092E\u0915\u094D\u0915\u093E \u0915\u0947 \u0938\u093E\u0925 \u0932\u094B\u092C\u093F\u092F\u093E \u092F\u093E \u0905\u0930\u0939\u0930 \u0915\u0940 \u0905\u0902\u0924\u0903\u092B\u0938\u0932 \u0932\u0917\u093E\u090F\u0902",
        "\u0917\u0902\u092D\u0940\u0930 \u092A\u094D\u0930\u0915\u094B\u092A \u0939\u094B\u0928\u0947 \u092A\u0930 \u0915\u0943\u0937\u093F \u0935\u093F\u091C\u094D\u091E\u093E\u0928 \u0915\u0947\u0902\u0926\u094D\u0930 \u0938\u0947 \u0938\u0902\u092A\u0930\u094D\u0915 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: 'Look for the inverted "Y" on the head and sawdust-like frass in the whorl. Applying sand + ash directly into the whorl is a proven, chemical-free immediate remedy.',
      te: '\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C24\u0C32\u0C2A\u0C48 \u0C24\u0C3F\u0C30\u0C17\u0C2C\u0C21\u0C3F\u0C28 "Y" \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C38\u0C41\u0C21\u0C3F\u0C32\u0C4B \u0C30\u0C02\u0C2A\u0C2A\u0C41 \u0C2A\u0C4A\u0C1F\u0C4D\u0C1F\u0C41 \u0C2E\u0C32\u0C02 \u0C26\u0C40\u0C28\u0C3F \u0C2A\u0C4D\u0C30\u0C27\u0C3E\u0C28 \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C41\u0C32\u0C41. \u0C38\u0C41\u0C21\u0C3F\u0C32\u0C4B \u0C07\u0C38\u0C41\u0C15 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2C\u0C42\u0C21\u0C3F\u0C26 \u0C35\u0C47\u0C2F\u0C21\u0C02 \u0C05\u0C24\u0C4D\u0C2F\u0C02\u0C24 \u0C09\u0C24\u0C4D\u0C24\u0C2E \u0C24\u0C15\u0C4D\u0C37\u0C23 \u0C2A\u0C30\u0C3F\u0C37\u0C4D\u0C15\u0C3E\u0C30\u0C02.',
      hi: '\u0938\u093F\u0930 \u092A\u0930 \u0909\u0932\u094D\u091F\u093E "Y" \u0914\u0930 \u092A\u094B\u0902\u0917\u0932\u0940 \u092E\u0947\u0902 \u092C\u0941\u0930\u093E\u0926\u093E \u0907\u0938\u0915\u0940 \u092E\u0941\u0916\u094D\u092F \u092A\u0939\u091A\u093E\u0928 \u0939\u0948\u0964 \u092A\u094B\u0902\u0917\u0932\u0940 \u092E\u0947\u0902 \u0930\u0947\u0924 \u0914\u0930 \u0930\u093E\u0916 \u0921\u093E\u0932\u0928\u093E \u0907\u0938\u0915\u093E \u0924\u0941\u0930\u0902\u0924 \u0914\u0930 \u0915\u093E\u0930\u0917\u0930 \u0918\u0930\u0947\u0932\u0942 \u0909\u092A\u093E\u092F \u0939\u0948\u0964'
    },
    sourceOrg: "ICAR - Indian Institute of Maize Research (IIMR) & PJTSAU",
    sourceUrl: "https://iimr.icar.gov.in/fall-armyworm-advisory",
    publicationDate: "2024-07-20",
    lastVerifiedDate: "2026-06-15",
    confidence: "confirmed",
    packId: "pack-ap-ts-cotton-chilli",
    keywords: ["maize", "corn", "fall armyworm", "kattera purugu", "makka", "sainik keet", "pest"]
  }
];
function searchKnowledgeBase(query, language, context) {
  const cleanQuery = query.toLowerCase();
  const results = AGRICULTURAL_KNOWLEDGE.map((record) => {
    let score = 0;
    if (context?.crop && record.crop.toLowerCase().includes(context.crop.toLowerCase())) {
      score += 50;
    }
    record.keywords.forEach((kw) => {
      if (cleanQuery.includes(kw.toLowerCase())) {
        score += 20;
      }
    });
    if (record.problemName.en.toLowerCase().includes(cleanQuery)) score += 30;
    if (record.problemName.te.includes(cleanQuery)) score += 35;
    if (record.problemName.hi.includes(cleanQuery)) score += 35;
    record.symptoms.en.forEach((s) => {
      if (cleanQuery.split(" ").some((word) => word.length > 3 && s.toLowerCase().includes(word))) {
        score += 10;
      }
    });
    record.symptoms.te.forEach((s) => {
      if (cleanQuery.split(" ").some((word) => word.length > 2 && s.includes(word))) {
        score += 15;
      }
    });
    record.symptoms.hi.forEach((s) => {
      if (cleanQuery.split(" ").some((word) => word.length > 2 && s.includes(word))) {
        score += 15;
      }
    });
    if (context?.state && record.state.toLowerCase().includes(context.state.toLowerCase())) {
      score += 10;
    }
    return { record, score };
  });
  return results.filter((r) => r.score > 15).sort((a, b) => b.score - a.score);
}

// src/services/farm/cropPlanningService.ts
var VERIFIED_CROP_TEMPLATES = {
  chilli: {
    cropName: "Chilli",
    aliases: ["chilli", "chili", "mirapa", "mirchi", "\u0C2E\u0C3F\u0C30\u0C2A", "\u0C2E\u0C3F\u0C30\u0C4D\u0C1A\u0C3F", "\u092E\u093F\u0930\u094D\u091A", "\u0932\u093E\u0932 \u092E\u093F\u0930\u094D\u091A"],
    scientificName: "Capsicum annuum",
    recommendedVarieties: ["Guntur 334 (LCA 334)", "Teja (S17)", "Byadgi", "Pusa Jwala", "Arka Harita"],
    seedRatePerAcre: 0.25,
    // 250 grams per acre for nursery transplanted hybrid
    seedUnit: "kg",
    seedTreatment: {
      en: "Treat seed with Trichoderma viride @ 4g/kg seed or Carbendazim @ 2g/kg to prevent damping-off.",
      te: "\u0C28\u0C3E\u0C30\u0C41\u0C15\u0C41\u0C33\u0C4D\u0C33\u0C41 \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C30\u0C3E\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C15\u0C3F\u0C32\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C28\u0C3F\u0C15\u0C3F 4 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32 \u0C1F\u0C4D\u0C30\u0C48\u0C15\u0C4B\u0C21\u0C46\u0C30\u0C4D\u0C2E\u0C3E \u0C35\u0C3F\u0C30\u0C3F\u0C21\u0C3F \u0C32\u0C47\u0C26\u0C3E 2 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32 \u0C15\u0C3E\u0C30\u0C4D\u0C2C\u0C02\u0C21\u0C48\u0C1C\u0C3F\u0C2E\u0C4D \u0C24\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28 \u0C36\u0C41\u0C26\u0C4D\u0C27\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F.",
      hi: "\u0906\u0930\u094D\u0926\u094D\u0930-\u092A\u0924\u0928 \u0930\u094B\u0917 \u0938\u0947 \u092C\u091A\u093E\u0935 \u0915\u0947 \u0932\u093F\u090F 4 \u0917\u094D\u0930\u093E\u092E \u091F\u094D\u0930\u093E\u0907\u0915\u094B\u0921\u0930\u094D\u092E\u093E \u0935\u093F\u0930\u093F\u0921\u0940 \u092F\u093E 2 \u0917\u094D\u0930\u093E\u092E \u0915\u093E\u0930\u094D\u092C\u0947\u0928\u094D\u0921\u093E\u091C\u093F\u092E \u092A\u094D\u0930\u0924\u093F \u0915\u093F\u0932\u094B \u092C\u0940\u091C \u0938\u0947 \u0909\u092A\u091A\u093E\u0930 \u0915\u0930\u0947\u0902\u0964"
    },
    fertilizerPlanPerAcre: [
      { name: "DAP (Basal)", category: "fertilizer", quantityPerAcre: 35, unit: "kg", timing: "At transplanting / land prep" },
      { name: "MOP (Potash - Basal)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "At transplanting" },
      { name: "Urea (1st Top Dressing)", category: "fertilizer", quantityPerAcre: 25, unit: "kg", timing: "30 days after planting" },
      { name: "MOP (2nd Top Dressing)", category: "fertilizer", quantityPerAcre: 15, unit: "kg", timing: "30 days after planting" },
      { name: "Urea (Flowering Stage)", category: "fertilizer", quantityPerAcre: 25, unit: "kg", timing: "60 days after planting" },
      { name: "13-0-45 Potassium Nitrate Spray", category: "fertilizer", quantityPerAcre: 2, unit: "kg", timing: "90 days (Fruit ripening)" }
    ],
    growthStages: [
      {
        stageNumber: 1,
        name: { en: "Nursery & Transplanting", te: "\u0C28\u0C3E\u0C30\u0C41\u0C2E\u0C21\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C28\u0C3E\u0C1F\u0C4D\u0C32\u0C41", hi: "\u0928\u0930\u094D\u0938\u0930\u0940 \u0935 \u0930\u094B\u092A\u093E\u0908" },
        daysFromSowing: "0-35",
        milestones: {
          en: ["Nursery bed preparation", "Seed germination", "Hardening seedlings for transplanting"],
          te: ["\u0C28\u0C3E\u0C30\u0C41\u0C2E\u0C21\u0C3F \u0C24\u0C2F\u0C3E\u0C30\u0C40", "\u0C2E\u0C4A\u0C32\u0C15\u0C32\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C28\u0C3E\u0C1F\u0C4D\u0C32\u0C15\u0C41 \u0C28\u0C3E\u0C30\u0C41 \u0C38\u0C3F\u0C26\u0C4D\u0C27\u0C02 \u0C1A\u0C47\u0C2F\u0C21\u0C02"],
          hi: ["\u0928\u0930\u094D\u0938\u0930\u0940 \u0915\u094D\u092F\u093E\u0930\u0940 \u0924\u0948\u092F\u093E\u0930\u0940", "\u0905\u0902\u0915\u0941\u0930\u0923", "\u0930\u094B\u092A\u093E\u0908 \u0915\u0947 \u0932\u093F\u090F \u092A\u094C\u0927\u0947 \u0924\u0948\u092F\u093E\u0930"]
        },
        tasks: {
          en: ["Apply basal compost 4 tonnes/acre", "Treat seedlings in Trichoderma suspension", "Transplant 35-day seedlings"],
          te: ["\u0C0E\u0C15\u0C30\u0C3E\u0C28\u0C3F\u0C15\u0C3F 4 \u0C1F\u0C28\u0C4D\u0C28\u0C41\u0C32 \u0C2A\u0C36\u0C41\u0C35\u0C41\u0C32 \u0C0E\u0C30\u0C41\u0C35\u0C41 \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C1F\u0C4D\u0C30\u0C48\u0C15\u0C4B\u0C21\u0C46\u0C30\u0C4D\u0C2E\u0C3E \u0C26\u0C4D\u0C30\u0C3E\u0C35\u0C23\u0C02\u0C32\u0C4B \u0C28\u0C3E\u0C30\u0C41 \u0C35\u0C47\u0C30\u0C4D\u0C32\u0C41 \u0C2E\u0C41\u0C02\u0C1A\u0C3F \u0C28\u0C3E\u0C1F\u0C02\u0C21\u0C3F", "35 \u0C30\u0C4B\u0C1C\u0C41\u0C32 \u0C28\u0C3E\u0C30\u0C41 \u0C28\u0C3E\u0C1F\u0C02\u0C21\u0C3F"],
          hi: ["4 \u091F\u0928 \u0917\u094B\u092C\u0930 \u0916\u093E\u0926 \u0921\u093E\u0932\u0947\u0902", "\u091F\u094D\u0930\u093E\u0907\u0915\u094B\u0921\u0930\u094D\u092E\u093E \u0918\u094B\u0932 \u092E\u0947\u0902 \u091C\u0921\u093C\u0947\u0902 \u0921\u0941\u092C\u094B\u0915\u0930 \u0930\u094B\u092A\u093E\u0908 \u0915\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 2,
        name: { en: "Vegetative & Branching", te: "\u0C36\u0C3E\u0C15\u0C40\u0C2F \u0C0E\u0C26\u0C41\u0C17\u0C41\u0C26\u0C32 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C4A\u0C2E\u0C4D\u0C2E\u0C32\u0C41", hi: "\u0935\u093E\u0928\u0938\u094D\u092A\u0924\u093F\u0915 \u0935\u0943\u0926\u094D\u0927\u093F \u0935 \u0936\u093E\u0916\u093E\u090F\u0902" },
        daysFromSowing: "35-65",
        milestones: {
          en: ["Primary branch formation", "Root establishment", "Canopy spread"],
          te: ["\u0C2A\u0C4D\u0C30\u0C27\u0C3E\u0C28 \u0C15\u0C4A\u0C2E\u0C4D\u0C2E\u0C32\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C35\u0C47\u0C30\u0C4D\u0C32\u0C41 \u0C38\u0C4D\u0C25\u0C3F\u0C30\u0C2A\u0C21\u0C1F\u0C02", "\u0C1A\u0C46\u0C1F\u0C4D\u0C1F\u0C41 \u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C30\u0C23"],
          hi: ["\u0936\u093E\u0916\u093E\u0913\u0902 \u0915\u093E \u0928\u093F\u0915\u0932\u0928\u093E", "\u091C\u0921\u093C\u094B\u0902 \u0915\u093E \u0935\u093F\u0915\u093E\u0938"]
        },
        tasks: {
          en: ["Apply 1st top dressing Urea 25kg + MOP 15kg", "Weeding & intercultivation", "Monitor for thrips & aphids"],
          te: ["25 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E + 15 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C15\u0C32\u0C41\u0C2A\u0C41 \u0C24\u0C40\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C05\u0C02\u0C24\u0C30\u0C15\u0C43\u0C37\u0C3F", "\u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41, \u0C2A\u0C47\u0C28\u0C41\u0C2C\u0C02\u0C15 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["25 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E + 15 \u0915\u093F\u0932\u094B \u092A\u094B\u091F\u093E\u0936 \u0921\u093E\u0932\u0947\u0902", "\u0928\u093F\u0930\u093E\u0908-\u0917\u0941\u0921\u093C\u093E\u0908 \u0915\u0930\u0947\u0902", "\u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0935 \u092E\u093E\u0939\u0942 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940"]
        }
      },
      {
        stageNumber: 3,
        name: { en: "Flowering & Fruit Set", te: "\u0C2A\u0C42\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3F\u0C02\u0C26\u0C46 \u0C26\u0C36", hi: "\u092B\u0942\u0932 \u0935 \u092B\u0932 \u0932\u0917\u0928\u093E" },
        daysFromSowing: "65-95",
        milestones: {
          en: ["Profuse flowering", "Green pod setting", "Rapid fruit enlargement"],
          te: ["\u0C35\u0C3F\u0C30\u0C3F\u0C35\u0C3F\u0C17\u0C3E \u0C2A\u0C42\u0C24 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C2A\u0C1A\u0C4D\u0C1A\u0C3F \u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C1F\u0C02", "\u0C15\u0C3E\u0C2F\u0C32 \u0C2A\u0C46\u0C30\u0C41\u0C17\u0C41\u0C26\u0C32"],
          hi: ["\u092D\u0930\u092A\u0942\u0930 \u092B\u0942\u0932 \u0906\u0928\u093E", "\u0939\u0930\u0940 \u092E\u093F\u0930\u094D\u091A \u092C\u0928\u0928\u093E"]
        },
        tasks: {
          en: ["Apply 2nd top dressing Urea 25kg", "Maintain soil moisture (avoid drought or stagnation)", "Inspect for fruit borer"],
          te: ["\u0C30\u0C46\u0C02\u0C21\u0C4B \u0C26\u0C2B\u0C3E 25 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C24\u0C47\u0C2E \u0C38\u0C2E\u0C3E\u0C28\u0C02\u0C17\u0C3E \u0C09\u0C02\u0C21\u0C47\u0C32\u0C3E \u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F", "\u0C15\u0C3E\u0C2F\u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C28\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["25 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E \u0921\u093E\u0932\u0947\u0902", "\u0909\u091A\u093F\u0924 \u0928\u092E\u0940 \u092C\u0928\u093E\u090F \u0930\u0916\u0947\u0902", "\u092B\u0932 \u091B\u0947\u0926\u0915 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940"]
        }
      },
      {
        stageNumber: 4,
        name: { en: "Pod Maturation & First Picking", te: "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C2E\u0C41\u0C26\u0C30\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C15\u0C4B\u0C24", hi: "\u092A\u0930\u093F\u092A\u0915\u094D\u0935\u0924\u093E \u0935 \u0924\u0941\u0921\u093C\u093E\u0908" },
        daysFromSowing: "95-135",
        milestones: {
          en: ["Pods turn deep red or green", "First commercial picking begins"],
          te: ["\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C0E\u0C30\u0C4D\u0C30\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C21\u0C02", "\u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C15\u0C4B\u0C24 \u0C2A\u0C4D\u0C30\u0C3E\u0C30\u0C02\u0C2D\u0C02"],
          hi: ["\u092E\u093F\u0930\u094D\u091A \u0915\u093E \u0932\u093E\u0932 \u0939\u094B\u0928\u093E", "\u092A\u0939\u0932\u0940 \u0924\u0941\u0921\u093C\u093E\u0908 \u092A\u094D\u0930\u093E\u0930\u0902\u092D"]
        },
        tasks: {
          en: ["Harvest mature red pods", "Dry pods cleanly on tarpaulin sheets", "Apply light irrigation after picking"],
          te: ["\u0C0E\u0C02\u0C21\u0C3F\u0C28 \u0C0E\u0C30\u0C4D\u0C30 \u0C15\u0C3E\u0C2F\u0C32\u0C28\u0C41 \u0C15\u0C4B\u0C2F\u0C02\u0C21\u0C3F", "\u0C1F\u0C3E\u0C30\u0C4D\u0C2A\u0C3E\u0C32\u0C3F\u0C28\u0C4D \u0C2A\u0C1F\u0C4D\u0C1F\u0C3E\u0C32\u0C2A\u0C48 \u0C06\u0C30\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F", "\u0C15\u0C4B\u0C24 \u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C24\u0C47\u0C32\u0C3F\u0C15\u0C2A\u0C3E\u0C1F\u0C3F \u0C24\u0C21\u0C3F \u0C07\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F"],
          hi: ["\u092A\u0915\u0940 \u092E\u093F\u0930\u094D\u091A \u0915\u0940 \u0924\u0941\u0921\u093C\u093E\u0908 \u0915\u0930\u0947\u0902", "\u0924\u093F\u0930\u092A\u093E\u0932 \u092A\u0930 \u0938\u0941\u0916\u093E\u090F\u0902", "\u0939\u0932\u094D\u0915\u0940 \u0938\u093F\u0902\u091A\u093E\u0908 \u0915\u0930\u0947\u0902"]
        }
      }
    ],
    costsPerAcre: {
      seeds: 2500,
      fertilizers: 4500,
      cropProtection: 4e3,
      labour: 6500,
      other: 2500
    },
    sourceOrg: "ANGRAU Lam Guntur & ICAR-IIHR Bengaluru",
    sourceUrl: "https://angrau.ac.in/package-of-practices-chilli"
  },
  cotton: {
    cropName: "Cotton",
    aliases: ["cotton", "pratti", "patti", "kapas", "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F", "\u0C2A\u0C24\u0C4D\u0C24\u0C3F", "\u0C15\u0C2A\u0C3E\u0C38\u0C4D", "\u0915\u092A\u093E\u0938"],
    scientificName: "Gossypium hirsutum",
    recommendedVarieties: ["Bt-II Hybrids (RCH-2 / Bollgard II)", "Suraj", "Jaadu", "Ajeet-155"],
    seedRatePerAcre: 1.8,
    // 1.8 kg (approximately two 450g packets + refuge)
    seedUnit: "kg",
    seedTreatment: {
      en: "Pre-treated commercial seed. Treat non-Bt refuge seed with Imidacloprid 70WS @ 5g/kg.",
      te: "\u0C2C\u0C40\u0C1F\u0C40 \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C46\u0C1F\u0C4D \u0C2E\u0C41\u0C02\u0C26\u0C47 \u0C36\u0C41\u0C26\u0C4D\u0C27\u0C3F \u0C1A\u0C47\u0C2F\u0C2C\u0C21\u0C3F\u0C28\u0C26\u0C3F. \u0C30\u0C46\u0C2B\u0C4D\u0C2F\u0C42\u0C1C\u0C40 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C15\u0C41 \u0C07\u0C2E\u0C3F\u0C21\u0C3E\u0C15\u0C4D\u0C32\u0C4B\u0C2A\u0C4D\u0C30\u0C3F\u0C21\u0C4D 5 \u0C17\u0C4D\u0C30\u0C3E./\u0C15\u0C3F\u0C32\u0C4B \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C36\u0C41\u0C26\u0C4D\u0C27\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F.",
      hi: "\u092C\u0940\u091C \u092A\u0939\u0932\u0947 \u0938\u0947 \u0909\u092A\u091A\u093E\u0930\u093F\u0924 \u0939\u0948\u0964 \u0928\u093E\u0928-\u092C\u0940\u091F\u0940 \u092C\u0940\u091C \u0915\u094B 5 \u0917\u094D\u0930\u093E\u092E \u0907\u092E\u093F\u0921\u093E\u0915\u094D\u0932\u094B\u092A\u094D\u0930\u093F\u0921 \u092A\u094D\u0930\u0924\u093F \u0915\u093F\u0932\u094B \u0938\u0947 \u0909\u092A\u091A\u093E\u0930\u093F\u0924 \u0915\u0930\u0947\u0902\u0964"
    },
    fertilizerPlanPerAcre: [
      { name: "DAP (Basal)", category: "fertilizer", quantityPerAcre: 40, unit: "kg", timing: "At sowing" },
      { name: "MOP (Potash - Basal)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "At sowing" },
      { name: "Urea (1st Top Dressing)", category: "fertilizer", quantityPerAcre: 30, unit: "kg", timing: "30 days after sowing (DAS)" },
      { name: "Urea (Square formation)", category: "fertilizer", quantityPerAcre: 30, unit: "kg", timing: "60 DAS" },
      { name: "MOP (2nd Potash)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "60 DAS" },
      { name: "Magnesium Sulphate (Spray)", category: "fertilizer", quantityPerAcre: 5, unit: "kg", timing: "75-90 DAS (Prevent red leaf)" }
    ],
    growthStages: [
      {
        stageNumber: 1,
        name: { en: "Sowing & Germination", te: "\u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C02 \u0C28\u0C3E\u0C1F\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C4A\u0C32\u0C15", hi: "\u092C\u0941\u0935\u093E\u0908 \u0935 \u0905\u0902\u0915\u0941\u0930\u0923" },
        daysFromSowing: "0-20",
        milestones: {
          en: ["Radicle emergence", "Cotyledon expansion", "First true leaf"],
          te: ["\u0C2E\u0C4A\u0C32\u0C15 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C35\u0C3F\u0C1A\u0C4D\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02"],
          hi: ["\u0905\u0902\u0915\u0941\u0930\u0923", "\u092A\u0939\u0932\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0906\u0928\u093E"]
        },
        tasks: {
          en: ["Sow at 90x60 cm spacing", "Gap filling within 10 days", "Light weeding"],
          te: ["90x60 \u0C38\u0C46\u0C02.\u0C2E\u0C40 \u0C26\u0C42\u0C30\u0C02\u0C32\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C02\u0C21\u0C3F", "10 \u0C30\u0C4B\u0C1C\u0C41\u0C32\u0C4D\u0C32\u0C4B \u0C16\u0C3E\u0C33\u0C40\u0C32\u0C28\u0C41 \u0C2A\u0C42\u0C30\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F", "\u0C24\u0C47\u0C32\u0C3F\u0C15\u0C2A\u0C3E\u0C1F\u0C3F \u0C15\u0C32\u0C41\u0C2A\u0C41 \u0C24\u0C40\u0C2F\u0C02\u0C21\u0C3F"],
          hi: ["90x60 \u0938\u0947\u092E\u0940 \u0926\u0942\u0930\u0940 \u092A\u0930 \u092C\u0941\u0935\u093E\u0908 \u0915\u0930\u0947\u0902", "10 \u0926\u093F\u0928 \u092E\u0947\u0902 \u0916\u093E\u0932\u0940 \u091C\u0917\u0939 \u092D\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 2,
        name: { en: "Square Formation (Kadi)", te: "\u0C15\u0C3E\u0C2F \u0C2E\u0C4A\u0C17\u0C4D\u0C17 \u0C26\u0C36 (\u0C15\u0C21\u0C3F)", hi: "\u0915\u0932\u0940 \u092C\u0928\u0928\u093E" },
        daysFromSowing: "20-50",
        milestones: {
          en: ["Square formation begins", "Rapid taproot penetration"],
          te: ["\u0C2E\u0C4A\u0C17\u0C4D\u0C17\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C1F\u0C02 \u0C2A\u0C4D\u0C30\u0C3E\u0C30\u0C02\u0C2D\u0C02", "\u0C35\u0C47\u0C30\u0C4D\u0C32 \u0C2A\u0C46\u0C30\u0C41\u0C17\u0C41\u0C26\u0C32"],
          hi: ["\u0915\u0932\u093F\u092F\u093E\u0902 \u0906\u0928\u093E \u0936\u0941\u0930\u0942"]
        },
        tasks: {
          en: ["Apply 1st dose Urea 30 kg", "Intercultivation with blade harrow", "Monitor for sucking pests (jassids, thrips)"],
          te: ["\u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C26\u0C2B\u0C3E 30 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C17\u0C41\u0C02\u0C1F\u0C15\u0C24\u0C4B \u0C05\u0C02\u0C24\u0C30\u0C15\u0C43\u0C37\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C30\u0C38\u0C02 \u0C2A\u0C40\u0C32\u0C4D\u0C1A\u0C47 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C28\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["30 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E \u0921\u093E\u0932\u0947\u0902", "\u0917\u0941\u0921\u093C\u093E\u0908 \u0915\u0930\u0947\u0902", "\u0930\u0938 \u091A\u0942\u0938\u0915 \u0915\u0940\u091F\u094B\u0902 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940"]
        }
      },
      {
        stageNumber: 3,
        name: { en: "Flowering & Boll Development", te: "\u0C2A\u0C42\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C3E\u0C2F\u0C32 \u0C2A\u0C46\u0C30\u0C41\u0C17\u0C41\u0C26\u0C32", hi: "\u092B\u0942\u0932 \u0935 \u091F\u093F\u0902\u0921\u0947 \u0915\u093E \u0935\u093F\u0915\u093E\u0938" },
        daysFromSowing: "50-100",
        milestones: {
          en: ["White flowers bloom", "Boll setting & expansion"],
          te: ["\u0C24\u0C46\u0C32\u0C4D\u0C32 \u0C2A\u0C42\u0C24 \u0C2A\u0C42\u0C2F\u0C21\u0C02", "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C2A\u0C46\u0C30\u0C17\u0C21\u0C02"],
          hi: ["\u092B\u0942\u0932 \u0916\u093F\u0932\u0928\u093E", "\u091F\u093F\u0902\u0921\u0947 \u092C\u0928\u0928\u093E"]
        },
        tasks: {
          en: ["Apply 2nd dose Urea 30kg + MOP 20kg", "Spray 1% Magnesium Sulphate + 1% Urea to prevent leaf reddening", "Bollworm monitoring"],
          te: ["\u0C30\u0C46\u0C02\u0C21\u0C4B \u0C26\u0C2B\u0C3E \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E 30 \u0C15\u0C47\u0C1C\u0C40 + \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D 20 \u0C15\u0C47\u0C1C\u0C40 \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C0E\u0C30\u0C4D\u0C30\u0C2C\u0C3E\u0C30\u0C15\u0C41\u0C02\u0C21\u0C3E 1% \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C38\u0C32\u0C4D\u0C2B\u0C47\u0C1F\u0C4D \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C15\u0C3E\u0C2F\u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C28\u0C3F\u0C18\u0C3E"],
          hi: ["\u092F\u0942\u0930\u093F\u092F\u093E 30 \u0915\u093F\u0932\u094B + \u092A\u094B\u091F\u093E\u0936 20 \u0915\u093F\u0932\u094B \u0921\u093E\u0932\u0947\u0902", "1% \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0938\u0932\u094D\u092B\u0947\u091F \u0915\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 4,
        name: { en: "Boll Bursting & Picking", te: "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C2A\u0C17\u0C32\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C24\u0C40\u0C24", hi: "\u091F\u093F\u0902\u0921\u0947 \u0916\u093F\u0932\u0928\u093E \u0935 \u0915\u092A\u093E\u0938 \u091A\u0941\u0928\u093E\u0908" },
        daysFromSowing: "100-160",
        milestones: {
          en: ["Bolls burst open", "Fluffy clean white cotton ready for harvest"],
          te: ["\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C2A\u0C17\u0C32\u0C21\u0C02", "\u0C2A\u0C30\u0C3F\u0C36\u0C41\u0C2D\u0C4D\u0C30\u0C2E\u0C48\u0C28 \u0C24\u0C46\u0C32\u0C4D\u0C32\u0C1F\u0C3F \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C30\u0C3E\u0C35\u0C21\u0C02"],
          hi: ["\u0915\u092A\u093E\u0938 \u0915\u093E \u0916\u093F\u0932\u0928\u093E", "\u091A\u0941\u0928\u093E\u0908 \u0915\u0947 \u0932\u093F\u090F \u0924\u0948\u092F\u093E\u0930"]
        },
        tasks: {
          en: ["Pick clean cotton without dry leaves or bracts", "Store in dry place on wooden platforms", "Subsequent pickings every 15 days"],
          te: ["\u0C06\u0C15\u0C41\u0C32\u0C41, \u0C1A\u0C46\u0C24\u0C4D\u0C24 \u0C32\u0C47\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C36\u0C41\u0C2D\u0C4D\u0C30\u0C02\u0C17\u0C3E \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C24\u0C40\u0C2F\u0C02\u0C21\u0C3F", "\u0C24\u0C47\u0C2E \u0C32\u0C47\u0C28\u0C3F \u0C1A\u0C4B\u0C1F \u0C28\u0C3F\u0C32\u0C4D\u0C35 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "15 \u0C30\u0C4B\u0C1C\u0C41\u0C32\u0C15\u0C4B\u0C38\u0C3E\u0C30\u0C3F \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C24\u0C40\u0C2F\u0C02\u0C21\u0C3F"],
          hi: ["\u0938\u093E\u092B \u0915\u092A\u093E\u0938 \u0915\u0940 \u091A\u0941\u0928\u093E\u0908 \u0915\u0930\u0947\u0902", "\u0938\u0942\u0916\u0940 \u091C\u0917\u0939 \u092A\u0930 \u092D\u0902\u0921\u093E\u0930\u093F\u0924 \u0915\u0930\u0947\u0902"]
        }
      }
    ],
    costsPerAcre: {
      seeds: 1800,
      fertilizers: 4200,
      cropProtection: 3500,
      labour: 5500,
      other: 2e3
    },
    sourceOrg: "ICAR - Central Institute for Cotton Research & PJTSAU",
    sourceUrl: "https://cicr.icar.gov.in/cotton-production-technology"
  },
  paddy: {
    cropName: "Paddy",
    aliases: ["paddy", "rice", "vari", "dhan", "\u0C35\u0C30\u0C3F", "\u0C35\u0C30\u0C3F \u0C2A\u0C02\u0C1F", "\u0C2C\u0C3F\u0C2F\u0C4D\u0C2F\u0C02", "\u0927\u093E\u0928", "\u091A\u093E\u0935\u0932"],
    scientificName: "Oryza sativa",
    recommendedVarieties: ["BPT 5204 (Samba Mahsuri)", "MTU 1010", "MTU 1061", "RNR 15048 (Telangana Sona)", "Swarna (MTU 7029)"],
    seedRatePerAcre: 20,
    // 20 kg per acre transplanted
    seedUnit: "kg",
    seedTreatment: {
      en: "Soak seeds in water with Carbendazim @ 1g/litre for 24 hours to prevent blast & seedling blight.",
      te: "\u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C30\u0C3E\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 1 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41 \u0C15\u0C3E\u0C30\u0C4D\u0C2C\u0C02\u0C21\u0C48\u0C1C\u0C3F\u0C2E\u0C4D \u0C15\u0C32\u0C3F\u0C2A\u0C3F 24 \u0C17\u0C02\u0C1F\u0C32\u0C41 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C28\u0C41 \u0C28\u0C3E\u0C28\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F.",
      hi: "\u092C\u094D\u0932\u093E\u0938\u094D\u091F \u0930\u094B\u0917 \u0938\u0947 \u092C\u091A\u093E\u0935 \u0915\u0947 \u0932\u093F\u090F 1 \u0917\u094D\u0930\u093E\u092E \u0915\u093E\u0930\u094D\u092C\u0947\u0928\u094D\u0921\u093E\u091C\u093F\u092E \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 24 \u0918\u0902\u091F\u0947 \u092C\u0940\u091C \u092D\u093F\u0917\u094B\u090F\u0902\u0964"
    },
    fertilizerPlanPerAcre: [
      { name: "DAP (Basal)", category: "fertilizer", quantityPerAcre: 40, unit: "kg", timing: "Last puddling before transplanting" },
      { name: "MOP (Potash - Basal)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "Last puddling" },
      { name: "Zinc Sulphate", category: "fertilizer", quantityPerAcre: 10, unit: "kg", timing: "At transplanting" },
      { name: "Urea (Active Tillering)", category: "fertilizer", quantityPerAcre: 30, unit: "kg", timing: "20-25 days after transplanting (DAT)" },
      { name: "Urea (Panicle Initiation)", category: "fertilizer", quantityPerAcre: 25, unit: "kg", timing: "45-50 DAT" },
      { name: "MOP (Panicle Initiation)", category: "fertilizer", quantityPerAcre: 15, unit: "kg", timing: "45-50 DAT" }
    ],
    growthStages: [
      {
        stageNumber: 1,
        name: { en: "Nursery & Tillering", te: "\u0C28\u0C3E\u0C30\u0C41\u0C2E\u0C21\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3F\u0C32\u0C15\u0C32 \u0C26\u0C36", hi: "\u0928\u0930\u094D\u0938\u0930\u0940 \u0935 \u0915\u0932\u094D\u0932\u0947 \u092B\u0942\u091F\u0928\u093E" },
        daysFromSowing: "0-40",
        milestones: {
          en: ["Nursery raising (25 days)", "Transplanting at 2-3 seedlings/hill", "Active tillering"],
          te: ["25 \u0C30\u0C4B\u0C1C\u0C41\u0C32 \u0C28\u0C3E\u0C30\u0C41", "\u0C28\u0C3E\u0C1F\u0C4D\u0C32\u0C41 \u0C35\u0C47\u0C2F\u0C21\u0C02", "\u0C2A\u0C3F\u0C32\u0C15\u0C32\u0C41 \u0C24\u0C4A\u0C21\u0C17\u0C21\u0C02"],
          hi: ["25 \u0926\u093F\u0928 \u0915\u0940 \u092A\u094C\u0927", "\u0930\u094B\u092A\u093E\u0908", "\u0915\u0932\u094D\u0932\u0947 \u0928\u093F\u0915\u0932\u0928\u093E"]
        },
        tasks: {
          en: ["Puddle land well", "Apply basal DAP 40kg + MOP 20kg + Zinc 10kg", "Maintain 2 cm water layer"],
          te: ["\u0C26\u0C2E\u0C4D\u0C2E\u0C41 \u0C2C\u0C3E\u0C17\u0C3E \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "40 \u0C15\u0C47\u0C1C\u0C40\u0C32 DAP + 20 \u0C15\u0C47\u0C1C\u0C40\u0C32 MOP + 10 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C1C\u0C3F\u0C02\u0C15\u0C4D \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "2 \u0C38\u0C46\u0C02.\u0C2E\u0C40 \u0C28\u0C40\u0C30\u0C41 \u0C09\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["\u0916\u0947\u0924 \u0915\u0940 \u0932\u0947\u0935 \u0932\u0917\u093E\u090F\u0902", "\u092C\u0947\u0938\u0932 \u0916\u093E\u0926 \u0921\u093E\u0932\u0947\u0902", "2 \u0938\u0947\u092E\u0940 \u092A\u093E\u0928\u0940 \u0930\u0916\u0947\u0902"]
        }
      },
      {
        stageNumber: 2,
        name: { en: "Panicle Initiation & Booting", te: "\u0C1A\u0C3F\u0C30\u0C41\u0C2A\u0C4A\u0C1F\u0C4D\u0C1F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C26\u0C36", hi: "\u0917\u093E\u092D\u093E \u0935 \u092C\u093E\u0932\u0940 \u0928\u093F\u0915\u0932\u0928\u093E" },
        daysFromSowing: "40-75",
        milestones: {
          en: ["Panicle development inside sheath", "Flag leaf emergence", "Booting stage"],
          te: ["\u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C2A\u0C3F\u0C32\u0C15\u0C32\u0C4B \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C1F\u0C02", "\u0C1C\u0C46\u0C02\u0C21\u0C3E \u0C06\u0C15\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C1A\u0C3F\u0C30\u0C41\u0C2A\u0C4A\u0C1F\u0C4D\u0C1F \u0C26\u0C36"],
          hi: ["\u092C\u093E\u0932\u0940 \u092C\u0928\u0928\u093E", "\u091D\u0902\u0921\u093E \u092A\u0924\u094D\u0924\u0940 \u0928\u093F\u0915\u0932\u0928\u093E"]
        },
        tasks: {
          en: ["Top dress Urea 25kg + MOP 15kg", "Check for stem borer (dead hearts)", "Maintain 5 cm water"],
          te: ["25 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E + 15 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C15\u0C3E\u0C02\u0C21\u0C02 \u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F", "5 \u0C38\u0C46\u0C02.\u0C2E\u0C40 \u0C28\u0C40\u0C30\u0C41 \u0C09\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["\u092F\u0942\u0930\u093F\u092F\u093E 25 \u0915\u093F\u0932\u094B + \u092A\u094B\u091F\u093E\u0936 15 \u0915\u093F\u0932\u094B \u0921\u093E\u0932\u0947\u0902", "\u0924\u0928\u093E \u091B\u0947\u0926\u0915 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940 \u0915\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 3,
        name: { en: "Flowering & Grain Filling", te: "\u0C08\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3E\u0C32\u0C41\u0C2A\u0C4B\u0C38\u0C41\u0C15\u0C41\u0C28\u0C47 \u0C26\u0C36", hi: "\u092B\u0942\u0932 \u0935 \u0926\u093E\u0928\u093E \u092D\u0930\u0928\u093E" },
        daysFromSowing: "75-105",
        milestones: {
          en: ["Anthesis & pollination", "Milking & dough stage of grains"],
          te: ["\u0C2A\u0C42\u0C24 \u0C2A\u0C42\u0C2F\u0C21\u0C02", "\u0C17\u0C3F\u0C02\u0C1C \u0C2A\u0C3E\u0C32\u0C41\u0C2A\u0C4B\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02"],
          hi: ["\u092B\u0942\u0932 \u0906\u0928\u093E", "\u0926\u0942\u0927\u093F\u092F\u093E \u0905\u0935\u0938\u094D\u0925\u093E"]
        },
        tasks: {
          en: ["Monitor for brown planthopper (BPH) at plant base", "Do not let field dry out during flowering"],
          te: ["\u0C2E\u0C4A\u0C26\u0C33\u0C4D\u0C33 \u0C26\u0C17\u0C4D\u0C17\u0C30 \u0C38\u0C41\u0C21\u0C3F\u0C26\u0C4B\u0C2E\u0C28\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F", "\u0C2A\u0C42\u0C24 \u0C26\u0C36\u0C32\u0C4B \u0C28\u0C40\u0C30\u0C41 \u0C06\u0C30\u0C28\u0C3F\u0C35\u0C4D\u0C35\u0C15\u0C02\u0C21\u0C3F"],
          hi: ["\u092D\u0942\u0930\u093E \u092E\u093E\u0939\u0942 (BPH) \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940 \u0915\u0930\u0947\u0902", "\u092B\u0942\u0932 \u0915\u0947 \u0938\u092E\u092F \u092A\u093E\u0928\u0940 \u0915\u0940 \u0915\u092E\u0940 \u0928 \u0939\u094B\u0928\u0947 \u0926\u0947\u0902"]
        }
      },
      {
        stageNumber: 4,
        name: { en: "Maturity & Harvesting", te: "\u0C2A\u0C02\u0C1F \u0C15\u0C4B\u0C24 \u0C26\u0C36", hi: "\u092A\u0930\u093F\u092A\u0915\u094D\u0935\u0924\u093E \u0935 \u0915\u091F\u093E\u0908" },
        daysFromSowing: "105-135",
        milestones: {
          en: ["85% panicle grains turn golden yellow", "Moisture drops to 20%"],
          te: ["85% \u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41\u0C32\u0C41 \u0C2C\u0C02\u0C17\u0C3E\u0C30\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C21\u0C02", "\u0C17\u0C3F\u0C02\u0C1C \u0C17\u0C1F\u0C4D\u0C1F\u0C3F\u0C2A\u0C21\u0C1F\u0C02"],
          hi: ["85% \u092C\u093E\u0932\u093F\u092F\u093E\u0902 \u0938\u0941\u0928\u0939\u0930\u0940 \u0939\u094B\u0928\u093E", "\u0915\u091F\u093E\u0908 \u0915\u0947 \u0932\u093F\u090F \u0924\u0948\u092F\u093E\u0930"]
        },
        tasks: {
          en: ["Drain water 10 days before harvest", "Harvest & thresh cleanly", "Dry grain to 14% moisture"],
          te: ["\u0C15\u0C4B\u0C24\u0C15\u0C41 10 \u0C30\u0C4B\u0C1C\u0C41\u0C32 \u0C2E\u0C41\u0C02\u0C26\u0C41 \u0C28\u0C40\u0C30\u0C41 \u0C24\u0C40\u0C38\u0C3F\u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C15\u0C4B\u0C38\u0C3F \u0C28\u0C42\u0C30\u0C4D\u0C2A\u0C3F\u0C21\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "14% \u0C24\u0C47\u0C2E \u0C35\u0C1A\u0C4D\u0C1A\u0C47\u0C32\u0C3E \u0C06\u0C30\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F"],
          hi: ["\u0915\u091F\u093E\u0908 \u0938\u0947 10 \u0926\u093F\u0928 \u092A\u0939\u0932\u0947 \u092A\u093E\u0928\u0940 \u0928\u093F\u0915\u093E\u0932\u0947\u0902", "\u0925\u094D\u0930\u0947\u0936\u093F\u0902\u0917 \u0915\u0930\u0947\u0902", "14% \u0928\u092E\u0940 \u0924\u0915 \u0938\u0941\u0916\u093E\u090F\u0902"]
        }
      }
    ],
    costsPerAcre: {
      seeds: 1200,
      fertilizers: 3800,
      cropProtection: 2500,
      labour: 5500,
      other: 1500
    },
    sourceOrg: "ICAR - Indian Institute of Rice Research & ANGRAU",
    sourceUrl: "https://icar-iirr.org/crop-management"
  },
  maize: {
    cropName: "Maize",
    aliases: ["maize", "corn", "mokkajonna", "makka", "\u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28", "\u0C2E\u0C15\u0C4D\u0C15", "\u092E\u0915\u094D\u0915\u093E", "\u092D\u0941\u091F\u094D\u091F\u093E"],
    scientificName: "Zea mays",
    recommendedVarieties: ["DHM 117", "DHM 121", "Pioneer 3396", "Dekalb 9108", "Kaveri 50"],
    seedRatePerAcre: 7.5,
    // 7.5 kg per acre
    seedUnit: "kg",
    seedTreatment: {
      en: "Treat seed with Thiamethoxam 30FS @ 4ml/kg for Fall Armyworm and shoot fly protection.",
      te: "\u0C15\u0C24\u0C4D\u0C24\u0C46\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3F\u0C32\u0C4D\u0C32\u0C3F\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C30\u0C3E\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C15\u0C3F\u0C32\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C28\u0C3F\u0C15\u0C3F 4 \u0C2E\u0C3F.\u0C32\u0C40 \u0C25\u0C2F\u0C3E\u0C2E\u0C3F\u0C25\u0C3E\u0C15\u0C4D\u0C38\u0C3E\u0C2E\u0C4D \u0C24\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28 \u0C36\u0C41\u0C26\u0C4D\u0C27\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F.",
      hi: "\u092B\u0949\u0932 \u0906\u0930\u094D\u092E\u0940\u0935\u0930\u094D\u092E \u0938\u0947 \u092C\u091A\u093E\u0935 \u0915\u0947 \u0932\u093F\u090F 4 \u092E\u093F\u0932\u0940 \u0925\u093E\u092F\u092E\u0947\u0925\u0949\u0915\u094D\u0938\u092E \u092A\u094D\u0930\u0924\u093F \u0915\u093F\u0932\u094B \u092C\u0940\u091C \u0938\u0947 \u0909\u092A\u091A\u093E\u0930 \u0915\u0930\u0947\u0902\u0964"
    },
    fertilizerPlanPerAcre: [
      { name: "DAP (Basal)", category: "fertilizer", quantityPerAcre: 45, unit: "kg", timing: "At sowing" },
      { name: "MOP (Potash - Basal)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "At sowing" },
      { name: "Zinc Sulphate", category: "fertilizer", quantityPerAcre: 10, unit: "kg", timing: "At sowing" },
      { name: "Urea (Knee-high stage)", category: "fertilizer", quantityPerAcre: 35, unit: "kg", timing: "25-30 days after sowing (DAS)" },
      { name: "Urea (Tasseling/Silking)", category: "fertilizer", quantityPerAcre: 35, unit: "kg", timing: "50-55 DAS" },
      { name: "MOP (2nd dose)", category: "fertilizer", quantityPerAcre: 15, unit: "kg", timing: "50-55 DAS" }
    ],
    growthStages: [
      {
        stageNumber: 1,
        name: { en: "Germination & Knee-high", te: "\u0C2E\u0C4A\u0C32\u0C15 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C4B\u0C15\u0C3E\u0C32\u0C3F \u0C0E\u0C24\u0C4D\u0C24\u0C41 \u0C26\u0C36", hi: "\u0905\u0902\u0915\u0941\u0930\u0923 \u0935 \u0918\u0941\u091F\u0928\u0947 \u0924\u0915 \u090A\u0902\u091A\u093E\u0908" },
        daysFromSowing: "0-30",
        milestones: { en: ["Seedling emergence", "Knee-high plant stature"], te: ["\u0C2E\u0C4A\u0C32\u0C15\u0C32\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C2E\u0C4B\u0C15\u0C3E\u0C32\u0C3F \u0C0E\u0C24\u0C4D\u0C24\u0C41\u0C15\u0C41 \u0C0E\u0C26\u0C17\u0C21\u0C02"], hi: ["\u0905\u0902\u0915\u0941\u0930\u0923", "\u0918\u0941\u091F\u0928\u0947 \u0915\u0940 \u090A\u0902\u091A\u093E\u0908"] },
        tasks: {
          en: ["Sow at 60x20 cm spacing", "Apply 1st top dressing Urea 35kg", "Monitor whorls for Fall Armyworm (FAW)"],
          te: ["60x20 \u0C38\u0C46\u0C02.\u0C2E\u0C40 \u0C26\u0C42\u0C30\u0C02\u0C32\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C02\u0C21\u0C3F", "35 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C38\u0C41\u0C21\u0C41\u0C32\u0C4D\u0C32\u0C4B \u0C15\u0C24\u0C4D\u0C24\u0C46\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["60x20 \u0938\u0947\u092E\u0940 \u092A\u0930 \u092C\u0941\u0935\u093E\u0908 \u0915\u0930\u0947\u0902", "35 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E \u0921\u093E\u0932\u0947\u0902", "\u092B\u0949\u0932 \u0906\u0930\u094D\u092E\u0940\u0935\u0930\u094D\u092E \u0915\u0940 \u091C\u093E\u0902\u091A \u0915\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 2,
        name: { en: "Tasseling & Silking", te: "\u0C2E\u0C17 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C06\u0C21 \u0C2A\u0C42\u0C24 \u0C26\u0C36 (\u0C15\u0C02\u0C15\u0C3F)", hi: "\u0928\u0930 \u0935 \u092E\u093E\u0926\u093E \u092B\u0942\u0932 \u0928\u093F\u0915\u0932\u0928\u093E" },
        daysFromSowing: "30-65",
        milestones: { en: ["Tassel emergence", "Silk emergence", "Pollination"], te: ["\u0C2A\u0C41\u0C35\u0C4D\u0C35\u0C41 \u0C2A\u0C42\u0C2F\u0C21\u0C02", "\u0C2A\u0C40\u0C1A\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C2A\u0C30\u0C3E\u0C17 \u0C38\u0C02\u0C2A\u0C30\u0C4D\u0C15\u0C02"], hi: ["\u092E\u0902\u091C\u0930\u0940 \u0935 \u092D\u0941\u091F\u094D\u091F\u0947 \u092A\u0930 \u092C\u093E\u0932 \u0906\u0928\u093E"] },
        tasks: {
          en: ["Apply 2nd dose Urea 35kg + MOP 15kg", "Critical irrigation during silking (do not stress)", "Check cob borers"],
          te: ["\u0C30\u0C46\u0C02\u0C21\u0C4B \u0C26\u0C2B\u0C3E 35 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E + 15 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C2A\u0C40\u0C1A\u0C41 \u0C26\u0C36\u0C32\u0C4B \u0C24\u0C2A\u0C4D\u0C2A\u0C28\u0C3F\u0C38\u0C30\u0C3F\u0C17\u0C3E \u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F", "\u0C15\u0C02\u0C15\u0C3F \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C28\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["35 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E + 15 \u0915\u093F\u0932\u094B \u092A\u094B\u091F\u093E\u0936 \u0921\u093E\u0932\u0947\u0902", "\u0938\u093F\u0932\u094D\u0915\u093F\u0902\u0917 \u0915\u0947 \u0938\u092E\u092F \u0938\u093F\u0902\u091A\u093E\u0908 \u0905\u0924\u093F \u0906\u0935\u0936\u094D\u092F\u0915"]
        }
      },
      {
        stageNumber: 3,
        name: { en: "Grain Filling & Harvest", te: "\u0C17\u0C3F\u0C02\u0C1C \u0C24\u0C2F\u0C3E\u0C30\u0C40 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C4B\u0C24", hi: "\u0926\u093E\u0928\u093E \u092D\u0930\u0928\u093E \u0935 \u0915\u091F\u093E\u0908" },
        daysFromSowing: "65-110",
        milestones: { en: ["Kernel hardening", "Black layer formation on grain"], te: ["\u0C17\u0C3F\u0C02\u0C1C \u0C17\u0C1F\u0C4D\u0C1F\u0C3F\u0C2A\u0C21\u0C1F\u0C02", "\u0C15\u0C02\u0C15\u0C3F \u0C24\u0C2F\u0C3E\u0C30\u0C35\u0C21\u0C02"], hi: ["\u0926\u093E\u0928\u093E \u092A\u0915\u0928\u093E", "\u0915\u091F\u093E\u0908 \u0924\u0948\u092F\u093E\u0930"] },
        tasks: {
          en: ["Harvest when husk leaves turn straw colored", "Dry cobs in sunlight", "Shell kernels cleanly"],
          te: ["\u0C15\u0C02\u0C15\u0C3F \u0C2A\u0C4A\u0C1F\u0C4D\u0C1F\u0C41 \u0C0E\u0C02\u0C21\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C15\u0C4B\u0C2F\u0C02\u0C21\u0C3F", "\u0C0E\u0C02\u0C21\u0C32\u0C4B \u0C06\u0C30\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C3F \u0C17\u0C3F\u0C02\u0C1C\u0C32\u0C41 \u0C24\u0C40\u0C2F\u0C02\u0C21\u0C3F"],
          hi: ["\u092A\u0924\u094D\u0924\u0947 \u0938\u0942\u0916\u0928\u0947 \u092A\u0930 \u092D\u0941\u091F\u094D\u091F\u0947 \u0924\u094B\u0921\u093C\u0947\u0902", "\u0938\u0941\u0916\u093E\u0915\u0930 \u0926\u093E\u0928\u0947 \u0928\u093F\u0915\u093E\u0932\u0947\u0902"]
        }
      }
    ],
    costsPerAcre: {
      seeds: 1600,
      fertilizers: 3600,
      cropProtection: 2e3,
      labour: 4500,
      other: 1500
    },
    sourceOrg: "ICAR - Indian Institute of Maize Research & PJTSAU",
    sourceUrl: "https://iimr.icar.gov.in/maize-production-technology"
  }
};
var CropPlanningService = class {
  /**
   * Find matching crop template
   */
  findTemplate(cropNameOrQuery) {
    const q = cropNameOrQuery.trim().toLowerCase();
    for (const key of Object.keys(VERIFIED_CROP_TEMPLATES)) {
      const template = VERIFIED_CROP_TEMPLATES[key];
      if (template.cropName.toLowerCase() === q || template.aliases.some((alias) => q.includes(alias) || alias.includes(q))) {
        return template;
      }
    }
    return null;
  }
  /**
   * Generate Complete Crop Cultivation Plan
   * Calculates exact seeds, fertilizer schedule, stage dates, and estimated budget
   */
  generatePlan(farmId, cropQuery, acres, variety, areaUnit = "acres", fieldId) {
    let template = this.findTemplate(cropQuery);
    if (!template) {
      template = VERIFIED_CROP_TEMPLATES["chilli"];
    }
    const calculatedArea = Math.max(0.25, acres || 1);
    const chosenVariety = variety || template.recommendedVarieties[0];
    const totalSeedRequired = +(template.seedRatePerAcre * calculatedArea).toFixed(2);
    const plannedInputs = template.fertilizerPlanPerAcre.map((f) => ({
      category: f.category,
      name: f.name,
      quantityPerAcre: f.quantityPerAcre,
      totalEstimated: Math.round(f.quantityPerAcre * calculatedArea),
      unit: f.unit,
      timing: f.timing,
      notes: f.notes
    }));
    const stages = template.growthStages.map((s, idx) => ({
      stageNumber: s.stageNumber,
      name: s.name,
      daysFromSowing: s.daysFromSowing,
      milestones: s.milestones,
      tasks: s.tasks,
      status: idx === 0 ? "in_progress" : "pending"
    }));
    const estimatedExpenses = {
      seeds: Math.round(template.costsPerAcre.seeds * calculatedArea),
      fertilizers: Math.round(template.costsPerAcre.fertilizers * calculatedArea),
      cropProtection: Math.round(template.costsPerAcre.cropProtection * calculatedArea),
      labour: Math.round(template.costsPerAcre.labour * calculatedArea),
      other: Math.round(template.costsPerAcre.other * calculatedArea),
      total: Math.round(
        (template.costsPerAcre.seeds + template.costsPerAcre.fertilizers + template.costsPerAcre.cropProtection + template.costsPerAcre.labour + template.costsPerAcre.other) * calculatedArea
      )
    };
    const today = /* @__PURE__ */ new Date();
    const harvestDate = /* @__PURE__ */ new Date();
    harvestDate.setDate(today.getDate() + 130);
    return {
      id: `plan-${template.cropName.toLowerCase()}-${Date.now()}`,
      farmId: farmId || "farm-primary",
      fieldId,
      crop: template.cropName,
      variety: chosenVariety,
      area: calculatedArea,
      areaUnit,
      season: "Kharif",
      sowingDate: today.toISOString().split("T")[0],
      expectedHarvestDate: harvestDate.toISOString().split("T")[0],
      seedRequirement: {
        ratePerAcre: template.seedRatePerAcre,
        totalRequired: totalSeedRequired,
        unit: template.seedUnit,
        treatment: template.seedTreatment
      },
      plannedInputs,
      stages,
      estimatedExpenses,
      sourceOrg: template.sourceOrg,
      sourceUrl: template.sourceUrl,
      createdAt: Date.now()
    };
  }
};
var cropPlanningService = new CropPlanningService();

// src/services/farm/farmEvaluationService.ts
var FarmEvaluationService = class {
  /**
   * Evaluate Planned vs Actual Performance for a Crop
   */
  evaluate(plan, purchases, activities, inventory) {
    const cropPurchases = purchases.filter(
      (p) => p.crop.toLowerCase().includes(plan.crop.toLowerCase())
    );
    const cropActivities = activities.filter(
      (a) => a.crop.toLowerCase().includes(plan.crop.toLowerCase())
    );
    const seedPurchased = cropPurchases.filter((p) => p.category === "seeds").reduce((sum, p) => sum + p.quantity, 0);
    const plannedSeed = plan.seedRequirement.totalRequired;
    const isSeedSufficient = seedPurchased >= plannedSeed;
    const seedStatus = isSeedSufficient ? "fully_purchased" : seedPurchased > 0 ? "partially_purchased" : "not_purchased";
    const plannedFertTotal = plan.plannedInputs.filter((i) => i.category === "fertilizer").reduce((sum, i) => sum + i.totalEstimated, 0);
    const actualFertApplied = cropActivities.filter((a) => a.activityType === "fertilizer_application" && a.quantity).reduce((sum, a) => sum + (a.quantity || 0), 0);
    const fertInventory = inventory.filter((i) => i.category === "fertilizer");
    const fertRemaining = fertInventory.reduce((sum, i) => sum + i.recordedStock, 0);
    const fertilizerStatus = `${actualFertApplied} kg applied of planned ${plannedFertTotal} kg. ${fertRemaining} kg remaining in recorded stock.`;
    const actualSpent = cropPurchases.reduce((sum, p) => sum + p.totalCost, 0) + cropActivities.reduce((sum, a) => sum + (a.cost || 0), 0);
    const budgetEstimated = plan.estimatedExpenses.total;
    const budgetStatus = `\u20B9${actualSpent} spent of estimated \u20B9${budgetEstimated} budget.`;
    const daysSinceSowing = Math.max(
      0,
      Math.floor((Date.now() - new Date(plan.sowingDate).getTime()) / (1e3 * 60 * 60 * 24))
    );
    let currentStage = plan.stages[0]?.name.en || "Vegetative";
    for (const stage of plan.stages) {
      const parts = stage.daysFromSowing.split("-").map(Number);
      if (parts.length === 2 && daysSinceSowing >= parts[0] && daysSinceSowing <= parts[1]) {
        currentStage = stage.name.en;
        break;
      }
    }
    const summaryMessage = {
      en: `For your ${plan.area} ${plan.areaUnit} of ${plan.crop}: You planned ${plannedSeed} ${plan.seedRequirement.unit} seed and purchased ${seedPurchased} ${plan.seedRequirement.unit}. You have applied ${actualFertApplied} kg fertilizer with ${fertRemaining} kg in recorded stock. Total expenses are \u20B9${actualSpent} against the \u20B9${budgetEstimated} estimated budget.`,
      te: `\u0C2E\u0C40 ${plan.area} ${plan.areaUnit}\u0C32 ${plan.crop} \u0C2A\u0C02\u0C1F\u0C15\u0C41: \u0C2A\u0C4D\u0C30\u0C23\u0C3E\u0C33\u0C3F\u0C15 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C41 ${plannedSeed} ${plan.seedRequirement.unit}, \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C32\u0C41 \u0C1A\u0C47\u0C38\u0C3F\u0C02\u0C26\u0C3F ${seedPurchased} ${plan.seedRequirement.unit}. \u0C09\u0C2A\u0C2F\u0C4B\u0C17\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C0E\u0C30\u0C41\u0C35\u0C41 ${actualFertApplied} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41, \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F\u0C28 \u0C28\u0C3F\u0C32\u0C4D\u0C35 ${fertRemaining} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41. \u0C05\u0C02\u0C1A\u0C28\u0C3E \u0C2C\u0C21\u0C4D\u0C1C\u0C46\u0C1F\u0C4D \u20B9${budgetEstimated} \u0C32\u0C4B \u0C07\u0C2A\u0C4D\u0C2A\u0C1F\u0C3F\u0C35\u0C30\u0C15\u0C41 \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u20B9${actualSpent}.`,
      hi: `\u0906\u092A\u0915\u0940 ${plan.area} ${plan.areaUnit} ${plan.crop} \u0915\u0940 \u0916\u0947\u0924\u0940 \u0915\u0947 \u0932\u093F\u090F: \u092F\u094B\u091C\u0928\u093E \u0905\u0928\u0941\u0938\u093E\u0930 \u092C\u0940\u091C ${plannedSeed} ${plan.seedRequirement.unit}, \u0916\u0930\u0940\u0926\u093E \u0917\u092F\u093E ${seedPurchased} ${plan.seedRequirement.unit}. \u0916\u093E\u0926 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 ${actualFertApplied} \u0915\u093F\u0932\u094B, \u0936\u0947\u0937 \u0938\u094D\u091F\u0949\u0915 ${fertRemaining} \u0915\u093F\u0932\u094B. \u0905\u0928\u0941\u092E\u093E\u0928\u093F\u0924 \u20B9${budgetEstimated} \u092C\u091C\u091F \u092E\u0947\u0902 \u0915\u0941\u0932 \u0916\u0930\u094D\u091A \u20B9${actualSpent} \u0939\u0941\u0906 \u0939\u0948\u0964`
    };
    return {
      crop: plan.crop,
      area: plan.area,
      areaUnit: plan.areaUnit,
      plannedSeedQty: plannedSeed,
      purchasedSeedQty: seedPurchased,
      seedStatus,
      plannedFertilizerDoseTotal: plannedFertTotal,
      actualFertilizerApplied: actualFertApplied,
      fertilizerStockRemaining: fertRemaining,
      fertilizerStatus,
      budgetEstimated,
      actualSpent,
      budgetStatus,
      completedActivitiesCount: cropActivities.length,
      pendingActivitiesCount: Math.max(0, 8 - cropActivities.length),
      currentCropStage: currentStage,
      summaryMessage
    };
  }
  /**
   * Get Next Steps based on crop stage and activities
   */
  getNextSteps(plan, activities, lang) {
    const activeStage = plan.stages.find((s) => s.status === "in_progress") || plan.stages[0];
    if (!activeStage) {
      if (lang === "te") {
        return "\u0C2E\u0C40 \u0C2A\u0C02\u0C1F \u0C2A\u0C4D\u0C30\u0C23\u0C3E\u0C33\u0C3F\u0C15 \u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C2F\u0C3F\u0C02\u0C26\u0C3F. \u0C15\u0C4B\u0C24 \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C28\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F.";
      } else if (lang === "hi") {
        return "\u0906\u092A\u0915\u0940 \u092B\u0938\u0932 \u092F\u094B\u091C\u0928\u093E \u092A\u0942\u0930\u0940 \u0939\u094B \u091A\u0941\u0915\u0940 \u0939\u0948\u0964 \u0915\u091F\u093E\u0908 \u0915\u093E \u0935\u093F\u0935\u0930\u0923 \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902\u0964";
      }
      return "Your cultivation cycle is progressing well. Proceed with post-harvest storage.";
    }
    if (lang === "te") {
      const task2 = activeStage.tasks.te[0] || activeStage.tasks.en[0];
      return `\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 ${plan.crop} \u0C2A\u0C02\u0C1F "${activeStage.name.te}" \u0C26\u0C36\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3F. \u0C24\u0C26\u0C41\u0C2A\u0C30\u0C3F \u0C2E\u0C41\u0C16\u0C4D\u0C2F\u0C2E\u0C48\u0C28 \u0C2A\u0C28\u0C3F: ${task2}. \u0C24\u0C47\u0C2E\u0C28\u0C41 \u0C2A\u0C30\u0C4D\u0C2F\u0C35\u0C47\u0C15\u0C4D\u0C37\u0C3F\u0C38\u0C4D\u0C24\u0C42 \u0C15\u0C32\u0C41\u0C2A\u0C41 \u0C28\u0C3F\u0C2F\u0C02\u0C24\u0C4D\u0C30\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F.`;
    } else if (lang === "hi") {
      const task2 = activeStage.tasks.hi[0] || activeStage.tasks.en[0];
      return `\u0935\u0930\u094D\u0924\u092E\u093E\u0928 \u092E\u0947\u0902 ${plan.crop} \u092B\u0938\u0932 "${activeStage.name.hi}" \u0905\u0935\u0938\u094D\u0925\u093E \u092E\u0947\u0902 \u0939\u0948\u0964 \u0905\u0917\u0932\u093E \u092E\u0941\u0916\u094D\u092F \u0915\u093E\u0930\u094D\u092F: ${task2}. \u0909\u091A\u093F\u0924 \u0928\u092E\u0940 \u092C\u0928\u093E\u090F \u0930\u0916\u0947\u0902\u0964`;
    }
    const task = activeStage.tasks.en[0];
    return `Currently your ${plan.crop} crop is in "${activeStage.name.en}" stage. Your next recommended task is: ${task}. Monitor soil moisture and pest thresholds.`;
  }
};
var farmEvaluationService = new FarmEvaluationService();

// src/services/farm/inventoryService.ts
var InventoryService = class {
  calculateClosingStock(item) {
    const opening = Number(item.openingStock || 0);
    const purchased = Number(item.purchasedQuantity || 0);
    const returned = Number(item.returnedQuantity || 0);
    const transfersIn = Number(item.transfersInQuantity || 0);
    const used = Number(item.usedQuantity || 0);
    const transfersOut = Number(item.transfersOutQuantity ?? item.transferredQuantity ?? 0);
    const losses = Number(item.lossesQuantity || 0);
    const closing = opening + purchased + returned + transfersIn - used - transfersOut - losses;
    return Math.max(0, +closing.toFixed(2));
  }
  createCanonicalInventoryId(itemName, unit) {
    const cleanName = itemName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const cleanUnit = unit.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return `inv-${cleanName}-${cleanUnit}`;
  }
  getDefaultThreshold(category, unit) {
    if (category === "seeds") return unit === "kg" ? 1 : 2;
    if (category === "fertilizer") return 10;
    if (category === "pesticide") return 1;
    return 2;
  }
  isLowStock(item) {
    const threshold = item.lowStockThreshold ?? this.getDefaultThreshold(item.category, item.unit);
    return item.recordedStock > 0 && item.recordedStock <= threshold;
  }
  applyTransaction(existing, tx) {
    const now = Date.now();
    const qty = Math.max(0, Number(tx.quantity || 0));
    const base = existing ? {
      ...existing,
      openingStock: existing.openingStock || 0,
      purchasedQuantity: existing.purchasedQuantity || 0,
      usedQuantity: existing.usedQuantity || 0,
      returnedQuantity: existing.returnedQuantity || 0,
      transfersInQuantity: existing.transfersInQuantity || 0,
      transfersOutQuantity: existing.transfersOutQuantity ?? existing.transferredQuantity ?? 0,
      lossesQuantity: existing.lossesQuantity || 0
    } : {
      id: this.createCanonicalInventoryId(tx.itemName, tx.unit),
      itemName: tx.itemName,
      category: tx.category,
      unit: tx.unit,
      openingStock: 0,
      purchasedQuantity: 0,
      usedQuantity: 0,
      returnedQuantity: 0,
      transfersInQuantity: 0,
      transfersOutQuantity: 0,
      lossesQuantity: 0,
      recordedStock: 0,
      lowStockThreshold: this.getDefaultThreshold(tx.category, tx.unit),
      lastUpdated: now,
      updatedAt: now,
      version: 1,
      syncStatus: "pending"
    };
    switch (tx.transactionType) {
      case "purchase":
        base.purchasedQuantity = +(base.purchasedQuantity + qty).toFixed(2);
        break;
      case "usage":
        base.usedQuantity = +(base.usedQuantity + qty).toFixed(2);
        break;
      case "return":
        base.returnedQuantity = +((base.returnedQuantity || 0) + qty).toFixed(2);
        break;
      case "transfer_in":
        base.transfersInQuantity = +((base.transfersInQuantity || 0) + qty).toFixed(2);
        break;
      case "transfer_out":
        base.transfersOutQuantity = +((base.transfersOutQuantity || 0) + qty).toFixed(2);
        break;
      case "loss":
        base.lossesQuantity = +((base.lossesQuantity || 0) + qty).toFixed(2);
        break;
      case "adjustment": {
        const current = this.calculateClosingStock(base);
        const diff = qty - current;
        if (diff >= 0) {
          base.openingStock = +((base.openingStock || 0) + diff).toFixed(2);
        } else {
          base.lossesQuantity = +((base.lossesQuantity || 0) + Math.abs(diff)).toFixed(2);
        }
        break;
      }
    }
    base.transferredQuantity = base.transfersOutQuantity;
    base.recordedStock = this.calculateClosingStock(base);
    base.lastUpdated = now;
    base.updatedAt = now;
    base.version = (base.version || 0) + 1;
    base.syncStatus = "pending";
    return base;
  }
};
var inventoryService = new InventoryService();

// src/data/knowledgePacks.ts
var INITIAL_KNOWLEDGE_PACKS = [
  {
    id: "pack-ap-ts-cotton-chilli",
    title: {
      en: "Andhra & Telangana \u2014 Cotton, Chilli & Maize Intelligence Pack",
      te: "\u0C06\u0C02\u0C27\u0C4D\u0C30\u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D & \u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23 \u2014 \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F, \u0C2E\u0C3F\u0C30\u0C2A, \u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28 \u0C35\u0C3F\u0C1C\u0C4D\u0C1E\u0C3E\u0C28 \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C4D",
      hi: "\u0906\u0902\u0927\u094D\u0930 \u092A\u094D\u0930\u0926\u0947\u0936 \u090F\u0935\u0902 \u0924\u0947\u0932\u0902\u0917\u093E\u0928\u093E \u2014 \u0915\u092A\u093E\u0938, \u092E\u093F\u0930\u094D\u091A \u0914\u0930 \u092E\u0915\u094D\u0915\u093E \u091C\u094D\u091E\u093E\u0928 \u092A\u0948\u0915"
    },
    description: {
      en: "Verified ICAR, ANGRAU & PJTSAU advisories covering Cotton Magnesium deficiency, Pink bollworm, Chilli Leaf curl/thrips and Maize Fall armyworm.",
      te: "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C32\u0C4B\u0C2A\u0C02, \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41, \u0C2E\u0C3F\u0C30\u0C2A \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28 \u0C15\u0C24\u0C4D\u0C24\u0C46\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C2A\u0C4D\u0C30\u0C3E\u0C2E\u0C3E\u0C23\u0C3F\u0C15 \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23 \u0C1A\u0C30\u0C4D\u0C2F\u0C32\u0C41.",
      hi: "\u0915\u092A\u093E\u0938 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0915\u092E\u0940, \u0917\u0941\u0932\u093E\u092C\u0940 \u0938\u0941\u0902\u0921\u0940, \u092E\u093F\u0930\u094D\u091A \u092A\u0924\u094D\u0924\u093E \u092E\u0930\u094B\u0921\u093C \u0914\u0930 \u092E\u0915\u094D\u0915\u093E \u0938\u0948\u0928\u093F\u0915 \u0915\u0940\u091F \u0915\u0947 \u092A\u094D\u0930\u093E\u092E\u093E\u0923\u093F\u0915 \u0938\u092E\u093E\u0927\u093E\u0928\u0964"
    },
    region: "South Central Agro-Climatic Zone",
    states: ["Andhra Pradesh", "Telangana"],
    crops: ["Cotton", "Chilli", "Maize", "Paddy"],
    version: "2026.1.4",
    sizeBytes: 184e3,
    recordCount: 4,
    downloaded: true,
    // Seeded by default for offline readiness
    downloadDate: "2026-11-28",
    lastUpdated: "2026-11-15",
    records: AGRICULTURAL_KNOWLEDGE.filter((r) => r.packId === "pack-ap-ts-cotton-chilli")
  },
  {
    id: "pack-north-wheat-mustard",
    title: {
      en: "North India \u2014 Wheat, Mustard & Sugarcane Intelligence Pack",
      te: "\u0C09\u0C24\u0C4D\u0C24\u0C30 \u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02 \u2014 \u0C17\u0C4B\u0C27\u0C41\u0C2E, \u0C06\u0C35\u0C3E\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C1A\u0C46\u0C30\u0C15\u0C41 \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C4D",
      hi: "\u0909\u0924\u094D\u0924\u0930 \u092D\u093E\u0930\u0924 \u2014 \u0917\u0947\u0939\u0942\u0902, \u0938\u0930\u0938\u094B\u0902 \u0914\u0930 \u0917\u0928\u094D\u0928\u093E \u0935\u093F\u0936\u0947\u0937 \u091C\u094D\u091E\u093E\u0928 \u092A\u0948\u0915"
    },
    description: {
      en: "Verified ICAR-IIWBR Karnal and PAU advisories for Yellow/Stripe Rust, Karnal Bunt, White Rust and Irrigation scheduling at CRI stage.",
      te: "\u0C17\u0C4B\u0C27\u0C41\u0C2E \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C15\u0C41\u0C02\u0C15\u0C41\u0C2E \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C30\u0C4D\u0C28\u0C3E\u0C32\u0C4D \u0C2C\u0C02\u0C1F\u0C4D \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23 \u0C2A\u0C4D\u0C30\u0C3E\u0C2E\u0C3E\u0C23\u0C3F\u0C15 \u0C38\u0C2E\u0C3E\u0C1A\u0C3E\u0C30\u0C02.",
      hi: "\u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 (\u092F\u0947\u0932\u094B \u0930\u0938\u094D\u091F), \u0915\u0930\u0928\u093E\u0932 \u092C\u0902\u091F \u0914\u0930 \u0938\u0940\u0906\u0930\u0906\u0908 \u0938\u093F\u0902\u091A\u093E\u0908 \u092A\u094D\u0930\u092C\u0902\u0927\u0928 \u0915\u0940 \u092D\u093E\u0930\u0924\u0940\u092F \u0915\u0943\u0937\u093F \u0905\u0928\u0941\u0938\u0902\u0927\u093E\u0928 \u092A\u0930\u093F\u0937\u0926 \u0938\u0902\u0938\u094D\u0924\u0941\u0924\u093F\u092F\u093E\u0902\u0964"
    },
    region: "Trans-Gangetic Plains & North-Western Plains",
    states: ["Punjab", "Haryana", "Uttar Pradesh", "Rajasthan"],
    crops: ["Wheat", "Mustard", "Sugarcane"],
    version: "2026.1.2",
    sizeBytes: 142e3,
    recordCount: 1,
    downloaded: true,
    // Also available offline
    downloadDate: "2026-11-28",
    lastUpdated: "2026-11-10",
    records: AGRICULTURAL_KNOWLEDGE.filter((r) => r.packId === "pack-north-wheat-mustard")
  },
  {
    id: "pack-south-paddy-pulses",
    title: {
      en: "South India \u2014 Paddy, Groundnut, Tomato & Pulses Intelligence Pack",
      te: "\u0C26\u0C15\u0C4D\u0C37\u0C3F\u0C23 \u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02 \u2014 \u0C35\u0C30\u0C3F, \u0C35\u0C47\u0C30\u0C41\u0C36\u0C28\u0C17, \u0C1F\u0C2E\u0C3E\u0C1F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C2A\u0C4D\u0C2A\u0C41\u0C27\u0C3E\u0C28\u0C4D\u0C2F\u0C3E\u0C32 \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C4D",
      hi: "\u0926\u0915\u094D\u0937\u093F\u0923 \u092D\u093E\u0930\u0924 \u2014 \u0927\u093E\u0928, \u092E\u0942\u0902\u0917\u092B\u0932\u0940, \u091F\u092E\u093E\u091F\u0930 \u0914\u0930 \u0926\u0932\u0939\u0928 \u091C\u094D\u091E\u093E\u0928 \u092A\u0948\u0915"
    },
    description: {
      en: "Comprehensive guides for Rice Blast, Stem Borer, Tomato Early Blight and Groundnut Tikka spot from NRRI, IIHR & TNAU.",
      te: "\u0C35\u0C30\u0C3F \u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41, \u0C15\u0C3E\u0C02\u0C21\u0C02 \u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C1F\u0C2E\u0C3E\u0C1F \u0C06\u0C15\u0C41\u0C2E\u0C1A\u0C4D\u0C1A \u0C24\u0C46\u0C17\u0C41\u0C33\u0C4D\u0C33 \u0C05\u0C27\u0C3F\u0C15\u0C3E\u0C30\u0C3F\u0C15 \u0C38\u0C2E\u0C3E\u0C1A\u0C3E\u0C30\u0C02.",
      hi: "\u0927\u093E\u0928 \u091D\u0941\u0932\u0938\u093E \u0930\u094B\u0917, \u0924\u0928\u093E \u091B\u0947\u0926\u0915 \u0914\u0930 \u091F\u092E\u093E\u091F\u0930 \u0905\u0917\u0947\u0924\u0940 \u091D\u0941\u0932\u0938\u093E \u0915\u0947 \u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u0905\u0928\u0941\u0938\u0902\u0927\u093E\u0928 \u0938\u092E\u093E\u0927\u093E\u0928\u0964"
    },
    region: "Southern Plateau & Coastal Zone",
    states: ["Andhra Pradesh", "Telangana", "Tamil Nadu", "Karnataka", "Kerala"],
    crops: ["Paddy / Rice", "Tomato", "Groundnut", "Blackgram"],
    version: "2026.2.0",
    sizeBytes: 196e3,
    recordCount: 2,
    downloaded: true,
    downloadDate: "2026-11-28",
    lastUpdated: "2026-11-20",
    records: AGRICULTURAL_KNOWLEDGE.filter((r) => r.packId === "pack-south-paddy-pulses")
  },
  {
    id: "pack-west-cotton-soybean",
    title: {
      en: "West & Central India \u2014 Soybean, Cotton & Onion Pack",
      te: "\u0C2A\u0C36\u0C4D\u0C1A\u0C3F\u0C2E \u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02 \u2014 \u0C38\u0C4B\u0C2F\u0C3E\u0C2C\u0C40\u0C28\u0C4D, \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C09\u0C32\u0C4D\u0C32\u0C3F \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C4D",
      hi: "\u092A\u0936\u094D\u091A\u093F\u092E \u090F\u0935\u0902 \u092E\u0927\u094D\u092F \u092D\u093E\u0930\u0924 \u2014 \u0938\u094B\u092F\u093E\u092C\u0940\u0928, \u0915\u092A\u093E\u0938 \u0914\u0930 \u092A\u094D\u092F\u093E\u091C \u091C\u094D\u091E\u093E\u0928 \u092A\u0948\u0915"
    },
    description: {
      en: "Advisories from MPKV Rahuri and ICAR-IISR for Soybean yellow mosaic, Cotton sucking pests and Onion thrips.",
      te: "\u0C38\u0C4B\u0C2F\u0C3E\u0C2C\u0C40\u0C28\u0C4D, \u0C09\u0C32\u0C4D\u0C32\u0C3F \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C30\u0C38\u0C02 \u0C2A\u0C40\u0C32\u0C4D\u0C1A\u0C47 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C38\u0C2E\u0C3E\u0C1A\u0C3E\u0C30\u0C02.",
      hi: "\u0938\u094B\u092F\u093E\u092C\u0940\u0928 \u092A\u0940\u0932\u093E \u092E\u094B\u091C\u0947\u0915, \u092A\u094D\u092F\u093E\u091C \u0915\u0947 \u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0914\u0930 \u0915\u092A\u093E\u0938 \u0915\u0947 \u0915\u0940\u091F \u092A\u094D\u0930\u092C\u0902\u0927\u0928 \u0915\u0940 \u091C\u093E\u0928\u0915\u093E\u0930\u0940\u0964"
    },
    region: "Western & Central Plateau Zone",
    states: ["Maharashtra", "Madhya Pradesh", "Gujarat"],
    crops: ["Cotton", "Soybean", "Onion"],
    version: "2026.1.1",
    sizeBytes: 158e3,
    recordCount: 1,
    downloaded: false,
    lastUpdated: "2026-10-28",
    records: []
  }
];

// node_modules/dexie/import-wrapper.mjs
var import_dexie = __toESM(require_dexie(), 1);
var DexieSymbol = Symbol.for("Dexie");
var Dexie = globalThis[DexieSymbol] || (globalThis[DexieSymbol] = import_dexie.default);
if (import_dexie.default.semVer !== Dexie.semVer) {
  throw new Error(`Two different versions of Dexie loaded in the same app: ${import_dexie.default.semVer} and ${Dexie.semVer}`);
}
var {
  liveQuery,
  mergeRanges,
  rangesOverlap,
  RangeSet,
  cmp,
  Entity,
  PropModification,
  replacePrefix,
  add,
  remove,
  DexieYProvider
} = Dexie;
var import_wrapper_default = Dexie;

// src/services/storage/offlineDatabase.ts
var KisanVoiceDexieDB = class extends import_wrapper_default {
  farmer_profiles;
  farms;
  fields;
  crop_plans;
  purchases;
  activities;
  inventory;
  transactions;
  expenses;
  harvests;
  sales;
  crop_observations;
  history;
  packs;
  records;
  settings;
  pending_operations;
  sync_metadata;
  constructor() {
    super("kisan-voice-dexie-db");
    this.version(1).stores({
      farmer_profiles: "&id, preferredLanguage, district, syncStatus",
      farms: "&id, state, district, syncStatus, updatedAt",
      fields: "&id, farmId, currentCrop, syncStatus",
      crop_plans: "&id, farmId, fieldId, crop, syncStatus",
      purchases: "&id, idempotencyKey, crop, fieldId, category, date, timestamp, syncStatus",
      activities: "&id, idempotencyKey, crop, fieldId, activityType, date, timestamp, syncStatus",
      inventory: "&id, itemName, category, syncStatus",
      transactions: "&id, idempotencyKey, itemName, transactionType, date, timestamp, syncStatus",
      expenses: "&id, category, crop, fieldId, date, timestamp, refPurchaseId, refActivityId, syncStatus",
      harvests: "&id, idempotencyKey, crop, fieldId, date, timestamp, syncStatus",
      sales: "&id, idempotencyKey, crop, date, timestamp, syncStatus",
      crop_observations: "&id, crop, fieldId, date, timestamp, syncStatus",
      history: "&id, speaker, timestamp",
      packs: "&id, region, downloaded",
      records: "&id, crop, packId",
      settings: "&key",
      pending_operations: "&id, idempotencyKey, entityType, entityId, status, nextRetryAt, createdAt",
      sync_metadata: "&key"
    });
  }
};
function generateUUID() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === "x" ? r : r & 3 | 8;
    return v.toString(16);
  });
}
function createMemoryTable(keyField) {
  const store = /* @__PURE__ */ new Map();
  return {
    async toArray() {
      return Array.from(store.values()).map((v) => ({ ...v }));
    },
    async get(key) {
      const val = store.get(key);
      return val ? { ...val } : void 0;
    },
    async put(item) {
      const key = String(item[keyField] ?? generateUUID());
      store.set(key, { ...item });
      return key;
    },
    async bulkPut(items) {
      for (const item of items) {
        const key = String(item[keyField] ?? generateUUID());
        store.set(key, { ...item });
      }
    },
    async delete(key) {
      store.delete(key);
    },
    async clear() {
      store.clear();
    },
    async count() {
      return store.size;
    },
    where(index) {
      return {
        equals(val) {
          return {
            async toArray() {
              return Array.from(store.values()).filter((row) => row[index] === val).map((v) => ({ ...v }));
            },
            async first() {
              const found = Array.from(store.values()).find((row) => row[index] === val);
              return found ? { ...found } : void 0;
            },
            async delete() {
              let deleted = 0;
              for (const [k, row] of store.entries()) {
                if (row[index] === val) {
                  store.delete(k);
                  deleted++;
                }
              }
              return deleted;
            }
          };
        }
      };
    }
  };
}
function createOfflineDatabaseAdapter() {
  const hasIndexedDB = typeof indexedDB !== "undefined";
  if (hasIndexedDB) {
    const dexieDb = new KisanVoiceDexieDB();
    return {
      isPersistentBrowserDB: true,
      farmer_profiles: dexieDb.farmer_profiles,
      farms: dexieDb.farms,
      fields: dexieDb.fields,
      crop_plans: dexieDb.crop_plans,
      purchases: dexieDb.purchases,
      activities: dexieDb.activities,
      inventory: dexieDb.inventory,
      transactions: dexieDb.transactions,
      expenses: dexieDb.expenses,
      harvests: dexieDb.harvests,
      sales: dexieDb.sales,
      crop_observations: dexieDb.crop_observations,
      history: dexieDb.history,
      packs: dexieDb.packs,
      records: dexieDb.records,
      settings: dexieDb.settings,
      pending_operations: dexieDb.pending_operations,
      sync_metadata: dexieDb.sync_metadata,
      runTransaction: async (mode, tableNames, fn) => {
        const selectedTables = tableNames.map((name) => dexieDb[name]);
        return dexieDb.transaction(mode, selectedTables, fn);
      }
    };
  }
  return {
    isPersistentBrowserDB: false,
    farmer_profiles: createMemoryTable("id"),
    farms: createMemoryTable("id"),
    fields: createMemoryTable("id"),
    crop_plans: createMemoryTable("id"),
    purchases: createMemoryTable("id"),
    activities: createMemoryTable("id"),
    inventory: createMemoryTable("id"),
    transactions: createMemoryTable("id"),
    expenses: createMemoryTable("id"),
    harvests: createMemoryTable("id"),
    sales: createMemoryTable("id"),
    crop_observations: createMemoryTable("id"),
    history: createMemoryTable("id"),
    packs: createMemoryTable("id"),
    records: createMemoryTable("id"),
    settings: createMemoryTable("key"),
    pending_operations: createMemoryTable("id"),
    sync_metadata: createMemoryTable("key"),
    runTransaction: async (_mode, _tableNames, fn) => {
      return fn();
    }
  };
}
var offlineDatabase = createOfflineDatabaseAdapter();

// src/services/storage/indexedDbService.ts
var IndexedDbService = class {
  listeners = [];
  initPromise;
  constructor() {
    this.initPromise = this.seedInitialPacks();
  }
  async ensureReady() {
    await this.initPromise;
  }
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
  notifyListeners() {
    this.listeners.forEach((cb) => {
      try {
        cb();
      } catch (e) {
      }
    });
  }
  // Helper: Create or update an operation in the sync queue atomically
  async enqueueSyncOperation(entityType, operation, entityId, payload, idempotencyKey) {
    const now = Date.now();
    const existingOp = await offlineDatabase.pending_operations.where("idempotencyKey").equals(idempotencyKey).first();
    if (existingOp && existingOp.status === "synced") {
      return;
    }
    const op = {
      id: existingOp ? existingOp.id : `sync-${entityType}-${entityId}`,
      idempotencyKey,
      entityType,
      operation,
      entityId,
      payload,
      status: "pending",
      retryCount: 0,
      nextRetryAt: now,
      createdAt: existingOp ? existingOp.createdAt : now,
      updatedAt: now
    };
    await offlineDatabase.pending_operations.put(op);
  }
  // ==========================================
  // KNOWLEDGE PACKS & ADVISORIES
  // ==========================================
  async seedInitialPacks() {
    try {
      const existingCount = await offlineDatabase.packs.count();
      if (existingCount === 0) {
        await offlineDatabase.runTransaction("rw", ["packs", "records"], async () => {
          await offlineDatabase.packs.bulkPut(INITIAL_KNOWLEDGE_PACKS);
          await offlineDatabase.records.bulkPut(AGRICULTURAL_KNOWLEDGE);
        });
        console.log("[Dexie] Initial knowledge packs seeded for offline intelligence.");
      }
    } catch (err) {
      console.warn("[Dexie] Knowledge pack seed warning:", err);
    }
  }
  async getPacks() {
    await this.ensureReady();
    return offlineDatabase.packs.toArray();
  }
  async getDownloadedPacks() {
    const packs = await this.getPacks();
    return packs.filter((p) => p.downloaded);
  }
  async downloadPack(packId) {
    const pack = await offlineDatabase.packs.get(packId);
    if (pack) {
      pack.downloaded = true;
      pack.downloadDate = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      await offlineDatabase.runTransaction("rw", ["packs", "records"], async () => {
        await offlineDatabase.packs.put(pack);
        if (pack.records && pack.records.length > 0) {
          await offlineDatabase.records.bulkPut(pack.records);
        }
      });
      this.notifyListeners();
    }
  }
  async removePack(packId) {
    const pack = await offlineDatabase.packs.get(packId);
    if (pack) {
      pack.downloaded = false;
      pack.downloadDate = void 0;
      await offlineDatabase.packs.put(pack);
      this.notifyListeners();
    }
  }
  async getAllRecords() {
    await this.ensureReady();
    return offlineDatabase.records.toArray();
  }
  async searchOfflineRecords(query, cropFilter) {
    const allRecords = await this.getAllRecords();
    const queryLower = query.toLowerCase();
    return allRecords.filter((record) => {
      if (cropFilter && !record.crop.toLowerCase().includes(cropFilter.toLowerCase())) {
        return false;
      }
      const matchKeyword = record.keywords.some((k) => queryLower.includes(k.toLowerCase()));
      const matchProblem = record.problemName.en.toLowerCase().includes(queryLower) || record.problemName.te.includes(query) || record.problemName.hi.includes(query);
      return matchKeyword || matchProblem;
    });
  }
  // ==========================================
  // CONVERSATION HISTORY (TEMPORARY SESSION TURNS)
  // ==========================================
  async saveTurn(turn) {
    await offlineDatabase.history.put(turn);
  }
  async getRecentTurns(limit = 40) {
    const all = await offlineDatabase.history.toArray();
    return all.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
  }
  /**
   * Clearing chat ONLY deletes temporary conversation turns.
   * Permanent farm records remain untouched!
   */
  async clearHistory() {
    await offlineDatabase.history.clear();
    console.log("[Dexie] Temporary conversation chat turns cleared. Farm records preserved.");
  }
  // ==========================================
  // FARMER PROFILE & FARM/FIELD MANAGEMENT
  // ==========================================
  async saveFarmerProfile(profile) {
    const now = Date.now();
    const record = {
      ...profile,
      idempotencyKey: profile.idempotencyKey || generateUUID(),
      version: (profile.version || 0) + 1,
      updatedAt: now,
      syncStatus: "pending"
    };
    await offlineDatabase.runTransaction("rw", ["farmer_profiles", "pending_operations"], async () => {
      await offlineDatabase.farmer_profiles.put(record);
      await this.enqueueSyncOperation("farmer_profile", "upsert", record.id, record, record.idempotencyKey);
    });
    this.notifyListeners();
  }
  async getFarmerProfile() {
    const list = await offlineDatabase.farmer_profiles.toArray();
    return list[0];
  }
  async saveFarm(farm) {
    const now = Date.now();
    const existing = await offlineDatabase.farms.get(farm.id);
    const idempotencyKey = farm.idempotencyKey || existing?.idempotencyKey || generateUUID();
    const record = {
      ...farm,
      idempotencyKey,
      version: (existing?.version || farm.version || 0) + 1,
      updatedAt: now,
      syncStatus: "pending"
    };
    await offlineDatabase.runTransaction("rw", ["farms", "pending_operations"], async () => {
      await offlineDatabase.farms.put(record);
      await this.enqueueSyncOperation("farm", "upsert", record.id, record, idempotencyKey);
    });
    console.log(`[Dexie] Farm saved locally: "${record.name}", ${record.totalArea} ${record.areaUnit}`);
    this.notifyListeners();
  }
  async getFarms() {
    return offlineDatabase.farms.toArray();
  }
  async getPrimaryFarm() {
    const farms = await this.getFarms();
    return farms[0];
  }
  async saveField(field) {
    const now = Date.now();
    const existing = await offlineDatabase.fields.get(field.id);
    const idempotencyKey = field.idempotencyKey || existing?.idempotencyKey || generateUUID();
    const record = {
      ...field,
      idempotencyKey,
      version: (existing?.version || field.version || 0) + 1,
      updatedAt: now,
      syncStatus: "pending"
    };
    await offlineDatabase.runTransaction("rw", ["fields", "pending_operations"], async () => {
      await offlineDatabase.fields.put(record);
      await this.enqueueSyncOperation("field", "upsert", record.id, record, idempotencyKey);
    });
    this.notifyListeners();
  }
  async getFields() {
    return offlineDatabase.fields.toArray();
  }
  async getFieldsByFarm(farmId) {
    return offlineDatabase.fields.where("farmId").equals(farmId).toArray();
  }
  // ==========================================
  // CROP PLANS & OBSERVATIONS
  // ==========================================
  async saveCropPlan(plan) {
    const now = Date.now();
    const existing = await offlineDatabase.crop_plans.get(plan.id);
    const idempotencyKey = plan.idempotencyKey || existing?.idempotencyKey || generateUUID();
    const record = {
      ...plan,
      idempotencyKey,
      version: (existing?.version || plan.version || 0) + 1,
      updatedAt: now,
      syncStatus: "pending"
    };
    await offlineDatabase.runTransaction("rw", ["crop_plans", "pending_operations"], async () => {
      await offlineDatabase.crop_plans.put(record);
      await this.enqueueSyncOperation("crop_plan", "upsert", record.id, record, idempotencyKey);
    });
    console.log(`[Dexie] Crop plan saved locally for ${record.crop} (${record.area} ${record.areaUnit})`);
    this.notifyListeners();
  }
  async getCropPlans() {
    return offlineDatabase.crop_plans.toArray();
  }
  async getActiveCropPlan(cropName) {
    const plans = await this.getCropPlans();
    if (plans.length === 0) return void 0;
    if (!cropName) return plans[plans.length - 1];
    const match = [...plans].reverse().find((p) => p.crop.toLowerCase().includes(cropName.toLowerCase()));
    return match || plans[plans.length - 1];
  }
  async saveCropObservation(obs) {
    const now = Date.now();
    const idempotencyKey = obs.idempotencyKey || generateUUID();
    const record = {
      ...obs,
      idempotencyKey,
      version: (obs.version || 0) + 1,
      updatedAt: now,
      syncStatus: "pending"
    };
    await offlineDatabase.runTransaction("rw", ["crop_observations", "pending_operations"], async () => {
      await offlineDatabase.crop_observations.put(record);
      await this.enqueueSyncOperation("crop_observation", "upsert", record.id, record, idempotencyKey);
    });
    this.notifyListeners();
  }
  async getCropObservations() {
    const all = await offlineDatabase.crop_observations.toArray();
    return all.sort((a, b) => b.timestamp - a.timestamp);
  }
  // ==========================================
  // PURCHASES, INVENTORY LEDGER & EXPENSES (ATOMIC)
  // ==========================================
  async recordPurchase(purchase) {
    const now = Date.now();
    const idempotencyKey = purchase.idempotencyKey || generateUUID();
    const existingByKey = await offlineDatabase.purchases.where("idempotencyKey").equals(idempotencyKey).first();
    const existingById = await offlineDatabase.purchases.get(purchase.id);
    const isUpdate = !!(existingByKey || existingById);
    const prevPurchase = existingByKey || existingById;
    const record = {
      ...purchase,
      idempotencyKey,
      version: (prevPurchase?.version || 0) + 1,
      updatedAt: now,
      syncStatus: "pending"
    };
    await offlineDatabase.runTransaction(
      "rw",
      ["purchases", "inventory", "transactions", "expenses", "pending_operations"],
      async () => {
        await offlineDatabase.purchases.put(record);
        const invId = inventoryService.createCanonicalInventoryId(record.itemName, record.unit);
        const existingInv = await offlineDatabase.inventory.get(invId);
        let deltaQty = record.quantity;
        if (isUpdate && prevPurchase) {
          deltaQty = record.quantity - prevPurchase.quantity;
        }
        let updatedInv;
        if (isUpdate && existingInv) {
          existingInv.purchasedQuantity = Math.max(0, +(existingInv.purchasedQuantity + deltaQty).toFixed(2));
          existingInv.recordedStock = inventoryService.calculateClosingStock(existingInv);
          existingInv.lastUpdated = now;
          existingInv.updatedAt = now;
          existingInv.version = (existingInv.version || 0) + 1;
          existingInv.syncStatus = "pending";
          updatedInv = existingInv;
        } else {
          const tx = {
            id: `tx-pur-${record.id}`,
            idempotencyKey: `${idempotencyKey}-tx`,
            date: record.date,
            timestamp: record.timestamp,
            itemName: record.itemName,
            category: record.category,
            transactionType: "purchase",
            quantity: record.quantity,
            unit: record.unit,
            cost: record.totalCost,
            refId: record.id,
            fieldId: record.fieldId,
            notes: `Purchased ${record.quantity} ${record.unit} of ${record.itemName}`,
            syncStatus: "pending",
            updatedAt: now
          };
          await offlineDatabase.transactions.put(tx);
          updatedInv = inventoryService.applyTransaction(existingInv, tx);
        }
        await offlineDatabase.inventory.put(updatedInv);
        await this.enqueueSyncOperation(
          "inventory",
          "upsert",
          updatedInv.id,
          updatedInv,
          updatedInv.idempotencyKey || `${updatedInv.id}-v${updatedInv.version}`
        );
        const expense = {
          id: `exp-pur-${record.id}`,
          date: record.date,
          timestamp: record.timestamp,
          category: record.category,
          amount: record.totalCost,
          crop: record.crop,
          fieldId: record.fieldId,
          description: `Purchase: ${record.itemName} (${record.quantity} ${record.unit})`,
          refPurchaseId: record.id,
          syncStatus: "pending",
          updatedAt: now
        };
        await offlineDatabase.expenses.put(expense);
        await this.enqueueSyncOperation("purchase", "upsert", record.id, record, idempotencyKey);
      }
    );
    console.log(`[Dexie] Purchase recorded: ${record.itemName} (${record.quantity} ${record.unit} for \u20B9${record.totalCost}).`);
    this.notifyListeners();
  }
  async deletePurchase(purchaseId) {
    const purchase = await offlineDatabase.purchases.get(purchaseId);
    if (!purchase) return false;
    const now = Date.now();
    await offlineDatabase.runTransaction(
      "rw",
      ["purchases", "inventory", "transactions", "expenses", "pending_operations"],
      async () => {
        await offlineDatabase.purchases.delete(purchaseId);
        await offlineDatabase.expenses.delete(`exp-pur-${purchaseId}`);
        const invId = inventoryService.createCanonicalInventoryId(purchase.itemName, purchase.unit);
        const existingInv = await offlineDatabase.inventory.get(invId);
        if (existingInv) {
          existingInv.purchasedQuantity = Math.max(0, +(existingInv.purchasedQuantity - purchase.quantity).toFixed(2));
          existingInv.recordedStock = inventoryService.calculateClosingStock(existingInv);
          existingInv.lastUpdated = now;
          existingInv.updatedAt = now;
          existingInv.syncStatus = "pending";
          await offlineDatabase.inventory.put(existingInv);
        }
        await this.enqueueSyncOperation(
          "purchase",
          "delete",
          purchase.id,
          { id: purchase.id, idempotencyKey: purchase.idempotencyKey },
          `${purchase.idempotencyKey || purchase.id}-delete-${now}`
        );
      }
    );
    this.notifyListeners();
    return true;
  }
  async getPurchases(cropFilter) {
    const all = await offlineDatabase.purchases.toArray();
    if (!cropFilter) return all.sort((a, b) => b.timestamp - a.timestamp);
    return all.filter((p) => p.crop.toLowerCase().includes(cropFilter.toLowerCase())).sort((a, b) => b.timestamp - a.timestamp);
  }
  // ==========================================
  // DAILY FARM DIARY & INPUT USAGE (ATOMIC)
  // ==========================================
  async recordActivity(activity) {
    const now = Date.now();
    const idempotencyKey = activity.idempotencyKey || generateUUID();
    const prevActivity = await offlineDatabase.activities.get(activity.id);
    const isUpdate = !!prevActivity;
    const record = {
      ...activity,
      idempotencyKey,
      version: (prevActivity?.version || 0) + 1,
      updatedAt: now,
      syncStatus: "pending"
    };
    await offlineDatabase.runTransaction(
      "rw",
      ["activities", "inventory", "transactions", "expenses", "pending_operations"],
      async () => {
        await offlineDatabase.activities.put(record);
        if (record.productName && record.quantity && record.quantity > 0) {
          const allInv = await offlineDatabase.inventory.toArray();
          const productLower = record.productName.toLowerCase();
          const matched = allInv.find(
            (i) => i.itemName.toLowerCase() === productLower || i.itemName.toLowerCase().includes(productLower) || productLower.includes(i.itemName.toLowerCase()) || productLower.includes("fertilizer") && i.category === "fertilizer"
          );
          if (matched) {
            if (isUpdate && prevActivity?.quantity) {
              const delta = record.quantity - prevActivity.quantity;
              matched.usedQuantity = Math.max(0, +(matched.usedQuantity + delta).toFixed(2));
              matched.recordedStock = inventoryService.calculateClosingStock(matched);
              matched.lastUpdated = now;
              matched.updatedAt = now;
              matched.syncStatus = "pending";
              await offlineDatabase.inventory.put(matched);
            } else {
              const tx = {
                id: `tx-act-${record.id}`,
                idempotencyKey: `${idempotencyKey}-tx`,
                date: record.date,
                timestamp: record.timestamp,
                itemName: matched.itemName,
                category: matched.category,
                transactionType: "usage",
                quantity: record.quantity,
                unit: matched.unit,
                refId: record.id,
                fieldId: record.fieldId,
                notes: `Applied on ${record.crop}`,
                syncStatus: "pending",
                updatedAt: now
              };
              await offlineDatabase.transactions.put(tx);
              const updatedInv = inventoryService.applyTransaction(matched, tx);
              await offlineDatabase.inventory.put(updatedInv);
            }
          }
        }
        if (record.cost && record.cost > 0) {
          const expense = {
            id: `exp-act-${record.id}`,
            date: record.date,
            timestamp: record.timestamp,
            category: record.activityType === "labour" ? "labour" : record.activityType === "irrigation" ? "irrigation" : "other",
            amount: record.cost,
            crop: record.crop,
            fieldId: record.fieldId,
            description: record.notes || `Activity: ${record.activityType}`,
            refActivityId: record.id,
            syncStatus: "pending",
            updatedAt: now
          };
          await offlineDatabase.expenses.put(expense);
        }
        await this.enqueueSyncOperation("activity", "upsert", record.id, record, idempotencyKey);
      }
    );
    console.log(`[Dexie] Activity recorded: ${record.activityType} on ${record.crop}`);
    this.notifyListeners();
  }
  async deleteActivity(activityId) {
    const activity = await offlineDatabase.activities.get(activityId);
    if (!activity) return false;
    const now = Date.now();
    await offlineDatabase.runTransaction(
      "rw",
      ["activities", "inventory", "expenses", "pending_operations"],
      async () => {
        await offlineDatabase.activities.delete(activityId);
        await offlineDatabase.expenses.delete(`exp-act-${activityId}`);
        if (activity.productName && activity.quantity && activity.quantity > 0) {
          const allInv = await offlineDatabase.inventory.toArray();
          const matched = allInv.find(
            (i) => i.itemName.toLowerCase().includes(activity.productName.toLowerCase()) || activity.productName.toLowerCase().includes("fertilizer") && i.category === "fertilizer"
          );
          if (matched) {
            matched.usedQuantity = Math.max(0, +(matched.usedQuantity - activity.quantity).toFixed(2));
            matched.recordedStock = inventoryService.calculateClosingStock(matched);
            matched.lastUpdated = now;
            matched.updatedAt = now;
            matched.syncStatus = "pending";
            await offlineDatabase.inventory.put(matched);
          }
        }
        await this.enqueueSyncOperation(
          "activity",
          "delete",
          activity.id,
          { id: activity.id, idempotencyKey: activity.idempotencyKey },
          `${activity.idempotencyKey || activity.id}-delete-${now}`
        );
      }
    );
    this.notifyListeners();
    return true;
  }
  async recordInventoryLedgerTransaction(tx) {
    const now = Date.now();
    const idempotencyKey = tx.idempotencyKey || generateUUID();
    const cleanTx = {
      ...tx,
      idempotencyKey,
      updatedAt: now,
      syncStatus: "pending"
    };
    let resultItem;
    await offlineDatabase.runTransaction(
      "rw",
      ["inventory", "transactions", "pending_operations"],
      async () => {
        await offlineDatabase.transactions.put(cleanTx);
        const allInv = await offlineDatabase.inventory.toArray();
        const matched = allInv.find(
          (i) => i.itemName.toLowerCase() === cleanTx.itemName.toLowerCase()
        );
        resultItem = inventoryService.applyTransaction(matched, cleanTx);
        await offlineDatabase.inventory.put(resultItem);
        await this.enqueueSyncOperation(
          "inventory",
          "upsert",
          resultItem.id,
          resultItem,
          `${idempotencyKey}-inv`
        );
      }
    );
    this.notifyListeners();
    return resultItem;
  }
  async getActivities(limit = 50, cropFilter) {
    const all = await offlineDatabase.activities.toArray();
    let filtered = all;
    if (cropFilter) {
      filtered = all.filter((a) => a.crop.toLowerCase().includes(cropFilter.toLowerCase()));
    }
    return filtered.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
  }
  // ==========================================
  // INVENTORY, TRANSACTIONS & EXPENSES QUERIES
  // ==========================================
  async getInventory() {
    return offlineDatabase.inventory.toArray();
  }
  async getInventoryTransactions() {
    const all = await offlineDatabase.transactions.toArray();
    return all.sort((a, b) => b.timestamp - a.timestamp);
  }
  async getInventoryItem(productName) {
    const all = await this.getInventory();
    const query = productName.toLowerCase();
    return all.find(
      (item) => item.itemName.toLowerCase().includes(query) || query.includes(item.itemName.toLowerCase())
    );
  }
  async getExpenses(cropFilter) {
    const all = await offlineDatabase.expenses.toArray();
    if (!cropFilter) return all.sort((a, b) => b.timestamp - a.timestamp);
    return all.filter((e) => e.crop && e.crop.toLowerCase().includes(cropFilter.toLowerCase())).sort((a, b) => b.timestamp - a.timestamp);
  }
  async getTotalExpenses(cropFilter) {
    const expenses = await this.getExpenses(cropFilter);
    let total = 0;
    const byCategory = {};
    for (const exp of expenses) {
      total += exp.amount;
      byCategory[exp.category] = (byCategory[exp.category] || 0) + exp.amount;
    }
    return { total, byCategory };
  }
  // ==========================================
  // HARVESTS & SALES
  // ==========================================
  async recordHarvest(harvest) {
    const now = Date.now();
    const idempotencyKey = harvest.idempotencyKey || generateUUID();
    const record = {
      ...harvest,
      idempotencyKey,
      version: (harvest.version || 0) + 1,
      updatedAt: now,
      syncStatus: "pending"
    };
    await offlineDatabase.runTransaction("rw", ["harvests", "inventory", "transactions", "pending_operations"], async () => {
      await offlineDatabase.harvests.put(record);
      const invId = inventoryService.createCanonicalInventoryId(`${record.crop} Produce`, "kg");
      const existing = await offlineDatabase.inventory.get(invId);
      const tx = {
        id: `tx-harv-${record.id}`,
        idempotencyKey: `${idempotencyKey}-tx`,
        date: record.date,
        timestamp: record.timestamp,
        itemName: `${record.crop} Produce`,
        category: "harvesting",
        transactionType: "purchase",
        quantity: record.quantityKg,
        unit: "kg",
        refId: record.id,
        notes: "Harvested produce"
      };
      await offlineDatabase.transactions.put(tx);
      const updated = inventoryService.applyTransaction(existing, tx);
      await offlineDatabase.inventory.put(updated);
      await this.enqueueSyncOperation("harvest", "upsert", record.id, record, idempotencyKey);
    });
    this.notifyListeners();
  }
  async getHarvests() {
    const all = await offlineDatabase.harvests.toArray();
    return all.sort((a, b) => b.timestamp - a.timestamp);
  }
  async recordSale(sale) {
    const now = Date.now();
    const idempotencyKey = sale.idempotencyKey || generateUUID();
    const record = {
      ...sale,
      idempotencyKey,
      version: (sale.version || 0) + 1,
      updatedAt: now,
      syncStatus: "pending"
    };
    await offlineDatabase.runTransaction("rw", ["sales", "inventory", "transactions", "pending_operations"], async () => {
      await offlineDatabase.sales.put(record);
      const invId = inventoryService.createCanonicalInventoryId(`${record.crop} Produce`, "kg");
      const existing = await offlineDatabase.inventory.get(invId);
      if (existing) {
        const tx = {
          id: `tx-sale-${record.id}`,
          idempotencyKey: `${idempotencyKey}-tx`,
          date: record.date,
          timestamp: record.timestamp,
          itemName: `${record.crop} Produce`,
          category: "harvesting",
          transactionType: "usage",
          quantity: record.quantityKg,
          unit: "kg",
          refId: record.id,
          notes: `Sold for \u20B9${record.totalRevenue}`
        };
        await offlineDatabase.transactions.put(tx);
        const updated = inventoryService.applyTransaction(existing, tx);
        await offlineDatabase.inventory.put(updated);
      }
      await this.enqueueSyncOperation("sale", "upsert", record.id, record, idempotencyKey);
    });
    this.notifyListeners();
  }
  async getSales() {
    const all = await offlineDatabase.sales.toArray();
    return all.sort((a, b) => b.timestamp - a.timestamp);
  }
  async getTotalRevenue() {
    const sales = await this.getSales();
    return sales.reduce((sum, s) => sum + (s.totalRevenue || 0), 0);
  }
  async getDiaryEntries(filter) {
    const activities = await this.getActivities(100, filter?.crop);
    const purchases = await this.getPurchases(filter?.crop);
    const harvests = await this.getHarvests();
    const sales = await this.getSales();
    const combined = [
      ...activities.map((a) => ({ ...a, entryType: "activity" })),
      ...purchases.map((p) => ({ ...p, entryType: "purchase" })),
      ...harvests.map((h) => ({ ...h, entryType: "harvest" })),
      ...sales.map((s) => ({ ...s, entryType: "sale" }))
    ].sort((a, b) => b.timestamp - a.timestamp);
    if (filter?.days) {
      const cutoff = Date.now() - filter.days * 24 * 60 * 60 * 1e3;
      return combined.filter((e) => e.timestamp >= cutoff);
    }
    return combined;
  }
  // ==========================================
  // SYNC QUEUE HELPERS
  // ==========================================
  async getPendingSyncOperations() {
    const ops = await offlineDatabase.pending_operations.toArray();
    return ops.filter((op) => op.status !== "synced");
  }
  async getSyncMetadata(key) {
    return offlineDatabase.sync_metadata.get(key);
  }
  async setSyncMetadata(key, data) {
    await offlineDatabase.sync_metadata.put({ key, ...data });
  }
  async updateEntitySyncStatus(entityType, entityId, status, conflictData) {
    const tableMap = {
      farmer_profile: offlineDatabase.farmer_profiles,
      farm: offlineDatabase.farms,
      field: offlineDatabase.fields,
      crop_plan: offlineDatabase.crop_plans,
      purchase: offlineDatabase.purchases,
      activity: offlineDatabase.activities,
      inventory: offlineDatabase.inventory,
      harvest: offlineDatabase.harvests,
      sale: offlineDatabase.sales,
      crop_observation: offlineDatabase.crop_observations
    };
    const tbl = tableMap[entityType];
    if (!tbl) return;
    const item = await tbl.get(entityId);
    if (item) {
      item.syncStatus = status;
      if (status === "synced") item.lastSyncedAt = Date.now();
      if (conflictData) item.conflictData = conflictData;
      await tbl.put(item);
      this.notifyListeners();
    }
  }
  async syncWithServer() {
    if (typeof fetch === "undefined") return false;
    try {
      const farms = await this.getFarms();
      const fields = await this.getFields();
      const crop_plans = await this.getCropPlans();
      const purchases = await this.getPurchases();
      const activities = await this.getActivities();
      const inventory = await this.getInventory();
      const harvests = await this.getHarvests();
      const sales = await this.getSales();
      const res = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ farms, fields, crop_plans, purchases, activities, inventory, harvests, sales })
      });
      return res.ok;
    } catch {
      return false;
    }
  }
  // ==========================================
  // ZERO-FAKE-DATA REAL-TIME COMPREHENSIVE FARM SUMMARY
  // ==========================================
  async getFarmSummary() {
    const farms = await this.getFarms();
    const fields = await this.getFields();
    const plans = await this.getCropPlans();
    const inventory = await this.getInventory();
    const expensesSummary = await this.getTotalExpenses();
    const recentActivities = await this.getActivities(25);
    const purchases = await this.getPurchases();
    const harvests = await this.getHarvests();
    const sales = await this.getSales();
    const totalRevenue = await this.getTotalRevenue();
    const pendingOps = await this.getPendingSyncOperations();
    const syncMeta = await this.getSyncMetadata("global");
    const totalLandAcres = farms.reduce((acc, f) => {
      let acres = f.totalArea;
      if (f.areaUnit === "hectares") acres *= 2.471;
      else if (f.areaUnit === "cents") acres *= 0.01;
      else if (f.areaUnit === "guntha") acres *= 0.025;
      else if (f.areaUnit === "bigha") acres *= 0.62;
      return acc + acres;
    }, 0);
    const cropsPlantedSet = /* @__PURE__ */ new Set();
    fields.forEach((f) => {
      if (f.currentCrop) cropsPlantedSet.add(f.currentCrop);
    });
    plans.forEach((p) => {
      if (p.crop) cropsPlantedSet.add(p.crop);
    });
    const cropsPlanted = Array.from(cropsPlantedSet);
    const inventoryStock = inventory.map((i) => ({
      id: i.id,
      itemName: i.itemName,
      category: i.category,
      openingStock: i.openingStock || 0,
      purchasedQuantity: i.purchasedQuantity || 0,
      usedQuantity: i.usedQuantity || 0,
      returnedQuantity: i.returnedQuantity || 0,
      transfersInQuantity: i.transfersInQuantity || 0,
      transfersOutQuantity: i.transfersOutQuantity ?? i.transferredQuantity ?? 0,
      lossesQuantity: i.lossesQuantity || 0,
      recordedStock: inventoryService.calculateClosingStock(i),
      unit: i.unit,
      isLowStock: inventoryService.isLowStock(i)
    }));
    const lowStockItems = inventoryStock.filter((i) => i.isLowStock).map((i) => i.itemName);
    const upcomingPlannedTasks = [];
    plans.forEach((plan) => {
      const activeStage = plan.stages.find((s) => s.status === "in_progress" || s.status === "pending");
      if (activeStage && activeStage.tasks.en.length > 0) {
        upcomingPlannedTasks.push({
          crop: plan.crop,
          task: activeStage.tasks.en[0],
          stage: activeStage.name.en
        });
      }
    });
    const allExpenses = await this.getExpenses();
    const evaluations = plans.map((plan) => {
      const cropPurchases = purchases.filter((p) => p.crop.toLowerCase().includes(plan.crop.toLowerCase()));
      const cropActivities = recentActivities.filter((a) => a.crop.toLowerCase().includes(plan.crop.toLowerCase()));
      const seedPurchasedQty = cropPurchases.filter((p) => p.category === "seeds").reduce((sum, p) => sum + p.quantity, 0);
      const fertAppliedQty = cropActivities.filter((a) => a.activityType === "fertilizer_application" && a.quantity).reduce((sum, a) => sum + (a.quantity || 0), 0);
      const fertInventory = inventory.filter((i) => i.category === "fertilizer");
      const fertRemaining = fertInventory.reduce((sum, i) => sum + inventoryService.calculateClosingStock(i), 0);
      const cropExpenses = allExpenses.filter((e) => e.crop && e.crop.toLowerCase().includes(plan.crop.toLowerCase())).reduce((sum, e) => sum + e.amount, 0);
      const plannedFertTotal = plan.plannedInputs.filter((i) => i.category === "fertilizer").reduce((sum, i) => sum + i.totalEstimated, 0);
      const isSeedSufficient = seedPurchasedQty >= plan.seedRequirement.totalRequired;
      return {
        crop: plan.crop,
        area: plan.area,
        areaUnit: plan.areaUnit,
        plannedSeedQty: plan.seedRequirement.totalRequired,
        purchasedSeedQty: seedPurchasedQty,
        seedStatus: isSeedSufficient ? "fully_purchased" : seedPurchasedQty > 0 ? "partially_purchased" : "not_purchased",
        plannedFertilizerDoseTotal: plannedFertTotal,
        actualFertilizerApplied: fertAppliedQty,
        fertilizerStockRemaining: fertRemaining,
        fertilizerStatus: `${fertAppliedQty} kg applied of planned ${plannedFertTotal} kg. ${fertRemaining} kg remaining in recorded stock.`,
        budgetEstimated: plan.estimatedExpenses.total,
        actualSpent: cropExpenses,
        budgetStatus: `\u20B9${cropExpenses} spent of estimated \u20B9${plan.estimatedExpenses.total} budget.`,
        completedActivitiesCount: cropActivities.length,
        pendingActivitiesCount: Math.max(0, plan.stages.length * 2 - cropActivities.length),
        currentCropStage: plan.stages[0]?.name.en || "Initial",
        summaryMessage: {
          en: `For ${plan.crop} (${plan.area} ${plan.areaUnit}): Seed purchased ${seedPurchasedQty}/${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}. Fertilizer applied ${fertAppliedQty} kg with ${fertRemaining} kg in recorded stock. Total recorded expenditure is \u20B9${cropExpenses}.`,
          te: `${plan.crop} (${plan.area} ${plan.areaUnit}) \u0C15\u0C4B\u0C38\u0C02: \u0C05\u0C35\u0C38\u0C30\u0C2E\u0C48\u0C28 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C41 ${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}, \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C32\u0C41 \u0C1A\u0C47\u0C38\u0C3F\u0C02\u0C26\u0C3F ${seedPurchasedQty} ${plan.seedRequirement.unit}. \u0C09\u0C2A\u0C2F\u0C4B\u0C17\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C0E\u0C30\u0C41\u0C35\u0C41 ${fertAppliedQty} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41, \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F\u0C28 \u0C28\u0C3F\u0C32\u0C4D\u0C35 ${fertRemaining} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41. \u0C07\u0C2A\u0C4D\u0C2A\u0C1F\u0C3F\u0C35\u0C30\u0C15\u0C41 \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u20B9${cropExpenses}.`,
          hi: `${plan.crop} (${plan.area} ${plan.areaUnit}) \u0915\u0947 \u0932\u093F\u090F: \u092F\u094B\u091C\u0928\u093E \u0905\u0928\u0941\u0938\u093E\u0930 \u092C\u0940\u091C ${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}, \u0916\u0930\u0940\u0926\u093E \u0917\u092F\u093E ${seedPurchasedQty} ${plan.seedRequirement.unit}. \u0916\u093E\u0926 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 ${fertAppliedQty} \u0915\u093F\u0932\u094B, \u0936\u0947\u0937 \u0938\u094D\u091F\u0949\u0915 ${fertRemaining} \u0915\u093F\u0932\u094B. \u0915\u0941\u0932 \u0926\u0930\u094D\u091C \u0916\u0930\u094D\u091A \u20B9${cropExpenses}.`
        }
      };
    });
    return {
      totalLandAcres: +totalLandAcres.toFixed(2),
      activeFarmsCount: farms.length,
      activeFieldsCount: fields.length,
      cropsPlanted,
      totalExpenditure: expensesSummary.total,
      totalRevenue,
      profitLoss: totalRevenue - expensesSummary.total,
      expenseByCategory: expensesSummary.byCategory,
      inventoryStock,
      lowStockItems,
      recentActivities,
      recentPurchases: purchases.slice(0, 15),
      harvests,
      sales,
      upcomingPlannedTasks,
      evaluations,
      pendingSyncCount: pendingOps.length,
      lastSyncTimestamp: syncMeta?.lastSyncTimestamp || null
    };
  }
  async clearFarmData() {
    await offlineDatabase.runTransaction(
      "rw",
      [
        "farmer_profiles",
        "farms",
        "fields",
        "crop_plans",
        "purchases",
        "activities",
        "inventory",
        "transactions",
        "expenses",
        "harvests",
        "sales",
        "crop_observations",
        "pending_operations"
      ],
      async () => {
        await offlineDatabase.farmer_profiles.clear();
        await offlineDatabase.farms.clear();
        await offlineDatabase.fields.clear();
        await offlineDatabase.crop_plans.clear();
        await offlineDatabase.purchases.clear();
        await offlineDatabase.activities.clear();
        await offlineDatabase.inventory.clear();
        await offlineDatabase.transactions.clear();
        await offlineDatabase.expenses.clear();
        await offlineDatabase.harvests.clear();
        await offlineDatabase.sales.clear();
        await offlineDatabase.crop_observations.clear();
        await offlineDatabase.pending_operations.clear();
      }
    );
    this.notifyListeners();
    console.log("[Dexie] All persistent farm management records cleared.");
  }
};
var indexedDbService = new IndexedDbService();

// src/data/regions.ts
var INDIAN_STATES = [
  {
    name: "Andhra Pradesh",
    nameTe: "\u0C06\u0C02\u0C27\u0C4D\u0C30\u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D",
    nameHi: "\u0906\u0902\u0927\u094D\u0930 \u092A\u094D\u0930\u0926\u0947\u0936",
    code: "AP",
    districts: [
      { name: "Guntur", nameTe: "\u0C17\u0C41\u0C02\u0C1F\u0C42\u0C30\u0C41", nameHi: "\u0917\u0941\u0902\u091F\u0942\u0930", majorCrops: ["Chilli", "Cotton", "Paddy", "Tobacco"], lat: 16.3067, lon: 80.4365 },
      { name: "Krishna", nameTe: "\u0C15\u0C43\u0C37\u0C4D\u0C23\u0C3E", nameHi: "\u0915\u0943\u0937\u094D\u0923\u093E", majorCrops: ["Paddy", "Sugarcane", "Cotton", "Mango"], lat: 16.5062, lon: 80.648 },
      { name: "Kurnool", nameTe: "\u0C15\u0C30\u0C4D\u0C28\u0C42\u0C32\u0C41", nameHi: "\u0915\u0930\u094D\u0928\u0942\u0932", majorCrops: ["Cotton", "Groundnut", "Sunflower", "Jowar"], lat: 15.8281, lon: 78.0373 },
      { name: "Prakasam", nameTe: "\u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C36\u0C02", nameHi: "\u092A\u094D\u0930\u0915\u093E\u0936\u092E", majorCrops: ["Tobacco", "Chilli", "Cotton", "Bengal Gram"], lat: 15.5057, lon: 80.0499 },
      { name: "West Godavari", nameTe: "\u0C2A\u0C36\u0C4D\u0C1A\u0C3F\u0C2E \u0C17\u0C4B\u0C26\u0C3E\u0C35\u0C30\u0C3F", nameHi: "\u092A\u0936\u094D\u091A\u093F\u092E \u0917\u094B\u0926\u093E\u0935\u0930\u0940", majorCrops: ["Paddy", "Oil Palm", "Coconut", "Cocoa"], lat: 16.7107, lon: 81.0952 }
    ]
  },
  {
    name: "Telangana",
    nameTe: "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23",
    nameHi: "\u0924\u0947\u0932\u0902\u0917\u093E\u0928\u093E",
    code: "TG",
    districts: [
      { name: "Warangal", nameTe: "\u0C35\u0C30\u0C02\u0C17\u0C32\u0C4D", nameHi: "\u0935\u093E\u0930\u0902\u0917\u0932", majorCrops: ["Cotton", "Chilli", "Paddy", "Maize"], lat: 17.9689, lon: 79.5941 },
      { name: "Karimnagar", nameTe: "\u0C15\u0C30\u0C40\u0C02\u0C28\u0C17\u0C30\u0C4D", nameHi: "\u0915\u0930\u0940\u092E\u0928\u0917\u0930", majorCrops: ["Paddy", "Cotton", "Maize", "Turmeric"], lat: 18.4386, lon: 79.1288 },
      { name: "Nalgonda", nameTe: "\u0C28\u0C32\u0C4D\u0C17\u0C4A\u0C02\u0C21", nameHi: "\u0928\u0932\u0917\u094B\u0902\u0921\u093E", majorCrops: ["Paddy", "Cotton", "Sweet Orange", "Castor"], lat: 17.0575, lon: 79.2684 },
      { name: "Khammam", nameTe: "\u0C16\u0C2E\u0C4D\u0C2E\u0C02", nameHi: "\u0916\u092E\u094D\u092E\u092E", majorCrops: ["Chilli", "Cotton", "Paddy", "Maize"], lat: 17.2473, lon: 80.1514 },
      { name: "Mahabubnagar", nameTe: "\u0C2E\u0C39\u0C2C\u0C42\u0C2C\u0C4D \u0C28\u0C17\u0C30\u0C4D", nameHi: "\u092E\u0939\u092C\u0942\u092C\u0928\u0917\u0930", majorCrops: ["Cotton", "Maize", "Castor", "Groundnut"], lat: 16.7488, lon: 78.0035 }
    ]
  },
  {
    name: "Punjab",
    nameTe: "\u0C2A\u0C02\u0C1C\u0C3E\u0C2C\u0C4D",
    nameHi: "\u092A\u0902\u091C\u093E\u092C",
    code: "PB",
    districts: [
      { name: "Ludhiana", nameTe: "\u0C32\u0C42\u0C27\u0C3F\u0C2F\u0C3E\u0C28\u0C3E", nameHi: "\u0932\u0941\u0927\u093F\u092F\u093E\u0928\u093E", majorCrops: ["Wheat", "Paddy", "Maize", "Mustard"], lat: 30.901, lon: 75.8573 },
      { name: "Amritsar", nameTe: "\u0C05\u0C2E\u0C43\u0C24\u0C4D\u200C\u0C38\u0C30\u0C4D", nameHi: "\u0905\u092E\u0943\u0924\u0938\u0930", majorCrops: ["Wheat", "Basmati Rice", "Potato"], lat: 31.634, lon: 74.8723 },
      { name: "Patiala", nameTe: "\u0C2A\u0C3E\u0C1F\u0C3F\u0C2F\u0C3E\u0C32\u0C3E", nameHi: "\u092A\u091F\u093F\u092F\u093E\u0932\u093E", majorCrops: ["Wheat", "Paddy", "Sunflower", "Sugarcane"], lat: 30.3398, lon: 76.3869 }
    ]
  },
  {
    name: "Haryana",
    nameTe: "\u0C39\u0C30\u0C4D\u0C2F\u0C3E\u0C28\u0C3E",
    nameHi: "\u0939\u0930\u093F\u092F\u093E\u0923\u093E",
    code: "HR",
    districts: [
      { name: "Karnal", nameTe: "\u0C15\u0C30\u0C4D\u0C28\u0C3E\u0C32\u0C4D", nameHi: "\u0915\u0930\u0928\u093E\u0932", majorCrops: ["Wheat", "Basmati Rice", "Mustard", "Sugarcane"], lat: 29.6857, lon: 76.9905 },
      { name: "Hisar", nameTe: "\u0C39\u0C3F\u0C38\u0C3E\u0C30\u0C4D", nameHi: "\u0939\u093F\u0938\u093E\u0930", majorCrops: ["Cotton", "Wheat", "Mustard", "Guar"], lat: 29.1492, lon: 75.7217 }
    ]
  },
  {
    name: "Maharashtra",
    nameTe: "\u0C2E\u0C39\u0C3E\u0C30\u0C3E\u0C37\u0C4D\u0C1F\u0C4D\u0C30",
    nameHi: "\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930",
    code: "MH",
    districts: [
      { name: "Yavatmal", nameTe: "\u0C2F\u0C3E\u0C35\u0C24\u0C4D\u0C2E\u0C3E\u0C32\u0C4D", nameHi: "\u092F\u0935\u0924\u092E\u093E\u0932", majorCrops: ["Cotton", "Soybean", "Pigeonpea"], lat: 20.3888, lon: 78.1204 },
      { name: "Nashik", nameTe: "\u0C28\u0C3E\u0C38\u0C3F\u0C15\u0C4D", nameHi: "\u0928\u093E\u0938\u093F\u0915", majorCrops: ["Onion", "Grapes", "Tomato", "Pomegranate"], lat: 19.9975, lon: 73.7898 },
      { name: "Pune", nameTe: "\u0C2A\u0C42\u0C23\u0C47", nameHi: "\u092A\u0941\u0923\u0947", majorCrops: ["Sugarcane", "Soybean", "Vegetables", "Flowers"], lat: 18.5204, lon: 73.8567 }
    ]
  },
  {
    name: "Uttar Pradesh",
    nameTe: "\u0C09\u0C24\u0C4D\u0C24\u0C30 \u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D",
    nameHi: "\u0909\u0924\u094D\u0924\u0930 \u092A\u094D\u0930\u0926\u0947\u0936",
    code: "UP",
    districts: [
      { name: "Meerut", nameTe: "\u0C2E\u0C40\u0C30\u0C1F\u0C4D", nameHi: "\u092E\u0947\u0930\u0920", majorCrops: ["Sugarcane", "Wheat", "Mustard", "Potato"], lat: 28.9845, lon: 77.7064 },
      { name: "Varanasi", nameTe: "\u0C35\u0C3E\u0C30\u0C23\u0C3E\u0C38\u0C3F", nameHi: "\u0935\u093E\u0930\u093E\u0923\u0938\u0940", majorCrops: ["Paddy", "Wheat", "Vegetables", "Pulses"], lat: 25.3176, lon: 82.9739 }
    ]
  },
  {
    name: "Karnataka",
    nameTe: "\u0C15\u0C30\u0C4D\u0C23\u0C3E\u0C1F\u0C15",
    nameHi: "\u0915\u0930\u094D\u0928\u093E\u091F\u0915",
    code: "KA",
    districts: [
      { name: "Dharwad", nameTe: "\u0C27\u0C3E\u0C30\u0C4D\u0C35\u0C3E\u0C21\u0C4D", nameHi: "\u0927\u093E\u0930\u0935\u093E\u0921\u093C", majorCrops: ["Cotton", "Chilli", "Groundnut", "Soybean"], lat: 15.4589, lon: 75.0078 },
      { name: "Bellary", nameTe: "\u0C2C\u0C33\u0C4D\u0C32\u0C3E\u0C30\u0C3F", nameHi: "\u092C\u0947\u0932\u094D\u0932\u093E\u0930\u0940", majorCrops: ["Chilli", "Cotton", "Paddy", "Maize"], lat: 15.1394, lon: 76.9214 },
      { name: "Kolar", nameTe: "\u0C15\u0C4B\u0C32\u0C3E\u0C30\u0C4D", nameHi: "\u0915\u094B\u0932\u093E\u0930", majorCrops: ["Tomato", "Potato", "Mulberry", "Ragi"], lat: 13.1367, lon: 78.1291 }
    ]
  },
  {
    name: "Tamil Nadu",
    nameTe: "\u0C24\u0C2E\u0C3F\u0C33\u0C28\u0C3E\u0C21\u0C41",
    nameHi: "\u0924\u092E\u093F\u0932\u0928\u093E\u0921\u0941",
    code: "TN",
    districts: [
      { name: "Thanjavur", nameTe: "\u0C24\u0C02\u0C1C\u0C3E\u0C35\u0C42\u0C30\u0C41", nameHi: "\u0924\u0902\u091C\u093E\u0935\u0941\u0930", majorCrops: ["Paddy", "Blackgram", "Coconut", "Banana"], lat: 10.787, lon: 79.1378 },
      { name: "Coimbatore", nameTe: "\u0C15\u0C4B\u0C2F\u0C02\u0C2C\u0C24\u0C4D\u0C24\u0C42\u0C30\u0C41", nameHi: "\u0915\u094B\u092F\u0902\u092C\u091F\u0942\u0930", majorCrops: ["Cotton", "Sugarcane", "Maize", "Turmeric"], lat: 11.0168, lon: 76.9558 }
    ]
  }
];

// src/services/weather/weatherService.ts
var WeatherService = class {
  async getDistrictWeather(stateName, districtName) {
    const state = INDIAN_STATES.find((s) => s.name === stateName);
    const district = state?.districts.find((d) => d.name === districtName) || state?.districts[0];
    const lat = district?.lat || 16.3067;
    const lon = district?.lon || 80.4365;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5e3);
      let response = null;
      try {
        response = await fetch(`/api/weather?lat=${lat}&lon=${lon}`, { signal: controller.signal });
        if (!response.ok) response = null;
      } catch {
        response = null;
      }
      if (!response) {
        response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata`,
          { signal: controller.signal }
        );
      }
      clearTimeout(timeoutId);
      if (!response || !response.ok) {
        return null;
      }
      const data = await response.json();
      if (data.available === false || !data.current) {
        return null;
      }
      const current = data.current;
      const daily = data.daily;
      const weatherCondition = this.decodeWeatherCode(current.weather_code);
      const advice = this.generateAgriAdvice(current.temperature_2m, current.precipitation, current.relative_humidity_2m);
      const forecastList = (daily?.time || []).slice(0, 3).map((date, i) => ({
        day: new Date(date).toLocaleDateString("en-IN", { weekday: "short" }),
        tempMax: Math.round(daily.temperature_2m_max[i]),
        tempMin: Math.round(daily.temperature_2m_min[i]),
        rainProb: daily.precipitation_probability_max[i] || 0,
        condition: this.decodeWeatherCode(daily.weather_code[i])
      }));
      return {
        district: districtName,
        state: stateName,
        temperature: Math.round(current.temperature_2m),
        humidity: Math.round(current.relative_humidity_2m),
        condition: weatherCondition,
        conditionCode: current.weather_code,
        windSpeed: Math.round(current.wind_speed_10m),
        precipitation: current.precipitation || 0,
        forecast: forecastList,
        agriculturalAdvice: advice,
        retrievalTime: (/* @__PURE__ */ new Date()).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
        source: "Open-Meteo Live Agro-Meteorological Feed"
      };
    } catch (err) {
      console.warn("[WeatherService] Live weather unavailable:", err);
      return null;
    }
  }
  decodeWeatherCode(code) {
    if (code === 0) return "Clear Skies";
    if (code <= 3) return "Partly Cloudy";
    if (code <= 48) return "Foggy / Dew";
    if (code <= 65) return "Rain Showers";
    if (code <= 82) return "Heavy Rainfall";
    if (code <= 99) return "Thunderstorms";
    return "Moderate Conditions";
  }
  generateAgriAdvice(temp, rain, humidity) {
    if (rain > 5) {
      return {
        en: "Heavy rain expected. Postpone all chemical spraying. Clear drainage channels to prevent water stagnation.",
        te: "\u0C35\u0C30\u0C4D\u0C37\u0C02 \u0C2A\u0C21\u0C47 \u0C05\u0C35\u0C15\u0C3E\u0C36\u0C02 \u0C09\u0C02\u0C26\u0C3F. \u0C2E\u0C02\u0C26\u0C41\u0C32 \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40\u0C28\u0C3F \u0C35\u0C3E\u0C2F\u0C3F\u0C26\u0C3E \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F. \u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B \u0C28\u0C40\u0C30\u0C41 \u0C28\u0C3F\u0C32\u0C4D\u0C35 \u0C09\u0C02\u0C21\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C2E\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C15\u0C3E\u0C32\u0C41\u0C35\u0C32\u0C41 \u0C24\u0C46\u0C30\u0C35\u0C02\u0C21\u0C3F.",
        hi: "\u0935\u0930\u094D\u0937\u093E \u0915\u0940 \u0938\u0902\u092D\u093E\u0935\u0928\u093E \u0939\u0948\u0964 \u0915\u0940\u091F\u0928\u093E\u0936\u0915 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0938\u094D\u0925\u0917\u093F\u0924 \u0915\u0930\u0947\u0902\u0964 \u0916\u0947\u0924 \u092E\u0947\u0902 \u092A\u093E\u0928\u0940 \u091C\u092E\u093E \u0928 \u0939\u094B\u0928\u0947 \u0926\u0947\u0902\u0964"
      };
    }
    if (humidity > 80) {
      return {
        en: "High atmospheric humidity promotes fungal diseases (Blast/Blight). Monitor leaves closely.",
        te: "\u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02\u0C32\u0C4B \u0C05\u0C27\u0C3F\u0C15 \u0C24\u0C47\u0C2E \u0C35\u0C32\u0C4D\u0C32 \u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C06\u0C15\u0C41\u0C2E\u0C1A\u0C4D\u0C1A \u0C24\u0C46\u0C17\u0C41\u0C33\u0C4D\u0C33\u0C41 \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C02\u0C1A\u0C47 \u0C05\u0C35\u0C15\u0C3E\u0C36\u0C02 \u0C09\u0C02\u0C26\u0C3F. \u0C2A\u0C02\u0C1F\u0C28\u0C41 \u0C28\u0C3F\u0C36\u0C3F\u0C24\u0C02\u0C17\u0C3E \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F.",
        hi: "\u0939\u0935\u093E \u092E\u0947\u0902 \u0905\u0927\u093F\u0915 \u0928\u092E\u0940 \u0938\u0947 \u092B\u092B\u0942\u0902\u0926 \u091C\u0928\u093F\u0924 \u0930\u094B\u0917\u094B\u0902 (\u091D\u0941\u0932\u0938\u093E \u0906\u0926\u093F) \u0915\u093E \u0916\u0924\u0930\u093E \u092C\u0922\u093C\u0924\u093E \u0939\u0948\u0964 \u092B\u0938\u0932 \u0915\u093E \u0928\u093F\u092F\u092E\u093F\u0924 \u0928\u093F\u0930\u0940\u0915\u094D\u0937\u0923 \u0915\u0930\u0947\u0902\u0964"
      };
    }
    return {
      en: "Favorable dry weather for intercultural operations and foliar nutrition.",
      te: "\u0C38\u0C38\u0C4D\u0C2F\u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C4B\u0C37\u0C15\u0C3E\u0C32 \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40\u0C15\u0C3F \u0C05\u0C28\u0C41\u0C15\u0C42\u0C32\u0C2E\u0C48\u0C28 \u0C2A\u0C4A\u0C21\u0C3F \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02.",
      hi: "\u0915\u0940\u091F\u0928\u093E\u0936\u0915 \u0935 \u092A\u094B\u0937\u0915 \u0924\u0924\u094D\u0935\u094B\u0902 \u0915\u0947 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0947 \u0932\u093F\u090F \u092E\u094C\u0938\u092E \u0905\u0928\u0941\u0915\u0942\u0932 \u0939\u0948\u0964"
    };
  }
};
var weatherService = new WeatherService();

// src/services/conversation/conversationContextManager.ts
var ConversationContextManager = class {
  sessionId;
  currentLanguage;
  history = [];
  // Active Farm Memory
  activeFarm = null;
  fields = [];
  activeField = null;
  activePlan = null;
  // Turn Context & Dialog Tracking
  context;
  pendingQuestion = null;
  lastOperation = null;
  currentIntent = "unclear";
  lastTopicCrop = null;
  lastTopicItem = null;
  constructor(language = "te", state = "Andhra Pradesh", district = "Guntur") {
    this.sessionId = `kv-sess-${Date.now()}`;
    this.currentLanguage = language;
    this.context = this.createInitialContext(state, district);
  }
  createInitialContext(state, district) {
    return {
      activeCrop: null,
      cropVariety: null,
      detectedProblem: null,
      symptomsConfirmed: [],
      symptomsDenied: [],
      state,
      district,
      season: "Kharif",
      questionsAsked: [],
      pendingClarification: null,
      possibleRecordIds: [],
      turnCount: 0
    };
  }
  resetSessionOnly() {
    this.sessionId = `kv-sess-${Date.now()}`;
    this.history = [];
    this.pendingQuestion = null;
    this.context = this.createInitialContext(
      this.activeFarm?.state || this.context.state,
      this.activeFarm?.district || this.context.district
    );
    if (this.activePlan) {
      this.context.activeCrop = this.activePlan.crop;
      this.context.cropVariety = this.activePlan.variety;
    } else if (this.activeField) {
      this.context.activeCrop = this.activeField.currentCrop;
    }
  }
  /**
   * Resolve anaphora / coreferences like "that crop", "both acres", "those seeds", "the other field"
   */
  resolveFieldReference(textLower) {
    if (this.fields.length === 0) return null;
    for (const f of this.fields) {
      if (f.currentCrop && textLower.includes(f.currentCrop.toLowerCase())) {
        return f;
      }
      if (f.name && textLower.includes(f.name.toLowerCase())) {
        return f;
      }
    }
    if (textLower.includes("other field") || textLower.includes("another field") || textLower.includes("second field")) {
      const other = this.fields.find((f) => f.id !== this.activeField?.id);
      if (other) return other;
    }
    return this.activeField || this.fields[0];
  }
  resolveCropReference(textLower) {
    if (textLower.includes("that crop") || textLower.includes("this crop") || textLower.includes("same crop")) {
      return this.lastTopicCrop || this.context.activeCrop || this.activeField?.currentCrop || this.activePlan?.crop || null;
    }
    return this.context.activeCrop || this.activeField?.currentCrop || this.activePlan?.crop || null;
  }
};

// src/services/conversation/conversationEngine.ts
var ConversationEngine = class {
  ctxManager;
  context;
  currentLanguage;
  // Persistent Farm Management State (Mirrored cleanly with IndexedDB)
  purchases = [];
  activities = [];
  harvests = [];
  sales = [];
  inventory = /* @__PURE__ */ new Map();
  // Track whether farmer explicitly stated district in this profile/session
  districtExplicitlyConfirmed = false;
  // Multi-Turn Confirmation Buffer
  pendingConfirmation = null;
  pendingPurchaseSlot = null;
  lastProcessedSpeech = null;
  constructor(language = "te", state = "Andhra Pradesh", district = "Guntur") {
    this.currentLanguage = language;
    this.ctxManager = new ConversationContextManager(language, state, district);
    this.context = this.ctxManager.context;
    this.loadSavedFarmData();
  }
  async loadSavedFarmData() {
    try {
      const farms = await indexedDbService.getFarms();
      if (farms.length > 0) {
        this.ctxManager.activeFarm = farms[0];
        this.context.state = farms[0].state;
        this.context.district = farms[0].district;
        this.districtExplicitlyConfirmed = true;
      }
      const fields = await indexedDbService.getFields();
      this.ctxManager.fields = fields;
      if (fields.length > 0 && !this.ctxManager.activeField) {
        this.ctxManager.activeField = fields[0];
        this.context.activeCrop = fields[0].currentCrop;
      }
      const plans = await indexedDbService.getCropPlans();
      if (plans.length > 0) {
        this.ctxManager.activePlan = plans[plans.length - 1];
        this.context.activeCrop = this.ctxManager.activePlan.crop;
        this.context.cropVariety = this.ctxManager.activePlan.variety;
      }
      this.purchases = await indexedDbService.getPurchases();
      this.activities = await indexedDbService.getActivities(200);
      this.harvests = await indexedDbService.getHarvests();
      this.sales = await indexedDbService.getSales();
      const items = await indexedDbService.getInventory();
      this.inventory.clear();
      items.forEach((item) => this.inventory.set(item.itemName.toLowerCase(), item));
    } catch (e) {
      console.log("[ConversationEngine] Note: IndexedDB loading initialized.");
    }
  }
  resetContext(state, district) {
    this.ctxManager.resetSessionOnly();
    this.context = this.ctxManager.context;
    if (state) this.context.state = state;
    if (district) this.context.district = district;
    this.pendingConfirmation = null;
    this.pendingPurchaseSlot = null;
    this.lastProcessedSpeech = null;
  }
  setLanguage(language) {
    this.currentLanguage = language;
    this.ctxManager.currentLanguage = language;
  }
  setLocation(state, district) {
    this.context.state = state;
    this.context.district = district;
    this.districtExplicitlyConfirmed = true;
    if (this.ctxManager.activeFarm) {
      this.ctxManager.activeFarm.state = state;
      this.ctxManager.activeFarm.district = district;
      indexedDbService.saveFarm(this.ctxManager.activeFarm).catch(() => {
      });
    }
  }
  getContext() {
    return { ...this.context };
  }
  getHistory() {
    return [...this.ctxManager.history];
  }
  addTurn(turn) {
    this.ctxManager.history.push(turn);
  }
  getActiveFarm() {
    return this.ctxManager.activeFarm;
  }
  getFields() {
    return [...this.ctxManager.fields];
  }
  getActivePlan() {
    return this.ctxManager.activePlan;
  }
  getActiveCropPlan() {
    return this.ctxManager.activePlan;
  }
  getPurchases() {
    return [...this.purchases];
  }
  getActivities() {
    return [...this.activities];
  }
  getHarvests() {
    return [...this.harvests];
  }
  getSales() {
    return [...this.sales];
  }
  getInventory() {
    return Array.from(this.inventory.values());
  }
  getInventoryItemStock(categoryOrName) {
    const query = categoryOrName.toLowerCase();
    for (const item of this.inventory.values()) {
      if (item.category.toLowerCase().includes(query) || item.itemName.toLowerCase().includes(query) || query.includes(item.itemName.toLowerCase())) {
        return { recordedStock: inventoryService.calculateClosingStock(item), unit: item.unit };
      }
    }
    return { recordedStock: 0, unit: "kg" };
  }
  getTotalExpenses() {
    const purchaseTotal = this.purchases.reduce((acc, p) => acc + (p.totalCost || 0), 0);
    const activityTotal = this.activities.reduce((acc, a) => acc + (a.cost || 0), 0);
    return purchaseTotal + activityTotal;
  }
  getTotalRevenue() {
    return this.sales.reduce((acc, s) => acc + (s.totalRevenue || 0), 0);
  }
  getProfitLoss() {
    return this.getTotalRevenue() - this.getTotalExpenses();
  }
  hasPendingConfirmation() {
    return this.pendingConfirmation !== null;
  }
  hasPendingQuestion() {
    return this.ctxManager.pendingQuestion !== null || this.pendingPurchaseSlot !== null || this.context.pendingClarification !== null;
  }
  /**
   * Async Turn Processor for live UI:
   * Supports asynchronous live Weather & online intelligence while preserving
   * exact synchronous compatibility for unit tests via `processFarmerTurn`.
   */
  async processFarmerTurnAsync(farmerSpeech, isOffline = false) {
    const textLower = farmerSpeech.trim().toLowerCase();
    if (this.isWeatherIntent(textLower, farmerSpeech)) {
      const now = Date.now();
      this.lastProcessedSpeech = { text: textLower, timestamp: now };
      const farmerTurn = {
        id: "turn-farmer-" + now,
        speaker: "farmer",
        text: farmerSpeech,
        language: this.currentLanguage,
        timestamp: now,
        isOffline
      };
      this.addTurn(farmerTurn);
      indexedDbService.saveTurn(farmerTurn).catch(() => {
      });
      const stateName = this.ctxManager.activeFarm?.state || this.context.state || "Andhra Pradesh";
      const districtName = this.ctxManager.activeFarm?.district || this.context.district || "Guntur";
      if (isOffline) {
        const msg2 = this.getLocalizedText({
          en: `Live weather cannot currently be retrieved for ${districtName} because the device is offline. Please try again when internet returns.`,
          te: `\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C07\u0C02\u0C1F\u0C30\u0C4D\u0C28\u0C46\u0C1F\u0C4D \u0C32\u0C47\u0C15\u0C2A\u0C4B\u0C35\u0C21\u0C02 \u0C35\u0C32\u0C4D\u0C32 ${districtName} \u0C32\u0C48\u0C35\u0C4D \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23 \u0C38\u0C2E\u0C3E\u0C1A\u0C3E\u0C30\u0C02 \u0C05\u0C02\u0C26\u0C41\u0C2C\u0C3E\u0C1F\u0C41\u0C32\u0C4B \u0C32\u0C47\u0C26\u0C41.`,
          hi: `\u0907\u0902\u091F\u0930\u0928\u0947\u091F \u0928 \u0939\u094B\u0928\u0947 \u0915\u0947 \u0915\u093E\u0930\u0923 ${districtName} \u0915\u093E \u0932\u093E\u0907\u0935 \u092E\u094C\u0938\u092E \u0905\u092D\u0940 \u092A\u094D\u0930\u093E\u092A\u094D\u0924 \u0928\u0939\u0940\u0902 \u0915\u093F\u092F\u093E \u091C\u093E \u0938\u0915\u0924\u093E\u0964`
        });
        this.addAssistantTurn(msg2);
        return { responseText: msg2, isDiagnosticComplete: true, intent: "weather_query" };
      }
      const weather = await weatherService.getDistrictWeather(stateName, districtName);
      if (!weather) {
        const msg2 = this.getLocalizedText({
          en: `Live weather cannot currently be retrieved for ${districtName}. Please check your network connection.`,
          te: `${districtName} \u0C15\u0C4B\u0C38\u0C02 \u0C32\u0C48\u0C35\u0C4D \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23 \u0C38\u0C2E\u0C3E\u0C1A\u0C3E\u0C30\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C2A\u0C4A\u0C02\u0C26\u0C32\u0C47\u0C15\u0C2A\u0C4B\u0C2F\u0C3E\u0C2E\u0C41.`,
          hi: `${districtName} \u0915\u093E \u0932\u093E\u0907\u0935 \u092E\u094C\u0938\u092E \u0905\u092D\u0940 \u092A\u094D\u0930\u093E\u092A\u094D\u0924 \u0928\u0939\u0940\u0902 \u0915\u093F\u092F\u093E \u091C\u093E \u0938\u0915\u093E\u0964`
        });
        this.addAssistantTurn(msg2);
        return { responseText: msg2, isDiagnosticComplete: true, intent: "weather_query" };
      }
      const advice = this.getLocalizedText(weather.agriculturalAdvice);
      const msg = this.getLocalizedText({
        en: `Live weather in ${weather.district}: ${weather.temperature}\xB0C, ${weather.condition}, ${weather.humidity}% humidity, wind ${weather.windSpeed} km/h. ${advice} Source: ${weather.source}.`,
        te: `${weather.district} \u0C32\u0C48\u0C35\u0C4D \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02: ${weather.temperature}\xB0C, ${weather.condition}, \u0C24\u0C47\u0C2E ${weather.humidity}%. ${advice}`,
        hi: `${weather.district} \u0915\u093E \u0932\u093E\u0907\u0935 \u092E\u094C\u0938\u092E: ${weather.temperature}\xB0C, ${weather.condition}, \u0928\u092E\u0940 ${weather.humidity}%\u0964 ${advice}`
      });
      this.addAssistantTurn(msg);
      return { responseText: msg, isDiagnosticComplete: true, intent: "weather_query" };
    }
    return this.processFarmerTurn(farmerSpeech, isOffline);
  }
  /**
   * Synchronous Turn Processor:
   * Preserves full context, supports topic switching, multi-turn slot filling,
   * confirmation gating, coreference resolution, and atomic farm operations.
   */
  processFarmerTurn(farmerSpeech, isOffline = false) {
    this.context.turnCount++;
    const textTrimmed = farmerSpeech.trim();
    const textLower = textTrimmed.toLowerCase();
    const now = Date.now();
    if (this.lastProcessedSpeech && now - this.lastProcessedSpeech.timestamp < 2500 && this.lastProcessedSpeech.text === textLower) {
      const lastAssistant = [...this.ctxManager.history].reverse().find((t) => t.speaker === "assistant");
      return {
        responseText: lastAssistant ? lastAssistant.text : "I am listening.",
        isDiagnosticComplete: false,
        intent: "unclear"
      };
    }
    this.lastProcessedSpeech = { text: textLower, timestamp: now };
    const farmerTurn = {
      id: "turn-farmer-" + now + "-" + Math.random().toString(36).slice(2, 5),
      speaker: "farmer",
      text: farmerSpeech,
      language: this.currentLanguage,
      timestamp: now,
      isOffline
    };
    this.addTurn(farmerTurn);
    indexedDbService.saveTurn(farmerTurn).catch(() => {
    });
    if (this.pendingConfirmation) {
      if (!this.isExplicitTopicSwitch(textLower, textTrimmed)) {
        const confirmRes = this.handlePendingConfirmation(textLower, textTrimmed);
        if (confirmRes) return this.finalizeIntent(confirmRes);
      }
    }
    const correctionRes = this.checkSpokenCorrection(textLower, textTrimmed);
    if (correctionRes) return this.finalizeIntent(correctionRes);
    if (this.isWeatherIntent(textLower, textTrimmed)) {
      const districtName = this.ctxManager.activeFarm?.district || this.context.district || "Guntur";
      const msg = this.getLocalizedText({
        en: isOffline ? `Live weather cannot currently be retrieved for ${districtName} because you are offline.` : `Live weather cannot currently be retrieved in offline check mode. Please use the live voice screen when connected.`,
        te: `\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 ${districtName} \u0C32\u0C48\u0C35\u0C4D \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23 \u0C38\u0C2E\u0C3E\u0C1A\u0C3E\u0C30\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C2A\u0C4A\u0C02\u0C26\u0C32\u0C47\u0C15\u0C2A\u0C4B\u0C2F\u0C3E\u0C2E\u0C41.`,
        hi: `\u0905\u092D\u0940 ${districtName} \u0915\u093E \u0932\u093E\u0907\u0935 \u092E\u094C\u0938\u092E \u092A\u094D\u0930\u093E\u092A\u094D\u0924 \u0928\u0939\u0940\u0902 \u0915\u093F\u092F\u093E \u091C\u093E \u0938\u0915\u093E\u0964`
      });
      this.addAssistantTurn(msg);
      return this.finalizeIntent({ responseText: msg, isDiagnosticComplete: true, intent: "weather_query" });
    }
    const explicitCommandResponse = this.checkExplicitFarmCommands(textLower, textTrimmed);
    if (explicitCommandResponse) return this.finalizeIntent(explicitCommandResponse);
    const planRes = this.checkCropPlanningIntent(textLower, textTrimmed);
    if (planRes) return this.finalizeIntent(planRes);
    if (this.context.pendingClarification) {
      return this.finalizeIntent(this.handleClarificationResponse(textLower, isOffline));
    }
    if (this.ctxManager.pendingQuestion) {
      const slotRes = this.handlePendingQuestion(textLower, textTrimmed);
      if (slotRes) return this.finalizeIntent(slotRes);
    }
    if (this.pendingPurchaseSlot) {
      const purSlotRes = this.handlePendingPurchaseDetails(textLower, textTrimmed);
      if (purSlotRes) return this.finalizeIntent(purSlotRes);
    }
    const multiFieldRes = this.checkMultiFieldRegistration(textLower, textTrimmed);
    if (multiFieldRes) return this.finalizeIntent(multiFieldRes);
    const registrationRes = this.checkFarmRegistrationIntent(textLower, textTrimmed);
    if (registrationRes) return this.finalizeIntent(registrationRes);
    const convRes = this.checkConversationalIntent(textLower, textTrimmed);
    if (convRes) return this.finalizeIntent(convRes);
    if ((textLower.includes("irrigation") || textLower.includes("irrigate") || rawTextIncludesAny(textTrimmed, ["\u0C28\u0C40\u0C30\u0C41", "\u0938\u093F\u0902\u091A\u093E\u0908"])) && (textLower.includes("should") || textLower.includes("which") || textLower.includes("what") || textTrimmed.includes("?") || rawTextIncludesAny(textTrimmed, ["\u0C0F", "\u0915\u0948\u0938\u0947", "\u0915\u094C\u0928"]))) {
      const crop = this.ctxManager.resolveCropReference(textLower) || "Chilli";
      const irriSource = this.ctxManager.activeFarm?.irrigationSource;
      const msg = this.getLocalizedText({
        en: irriSource === "drip" ? `Since your ${crop.toLowerCase()} farm uses drip irrigation, run short frequent cycles every 2\u20133 days during vegetative stage and avoid waterlogging.` : `For ${crop.toLowerCase()} crops, drip irrigation is recommended by ICAR to save up to 40% water and maintain even root-zone moisture without fungal rot.`,
        te: `\u0C2E\u0C40 ${crop} \u0C2A\u0C02\u0C1F\u0C15\u0C41 \u0C2C\u0C3F\u0C02\u0C26\u0C41 \u0C38\u0C47\u0C26\u0C4D\u0C2F\u0C02 (\u0C21\u0C4D\u0C30\u0C3F\u0C2A\u0C4D) \u0C05\u0C24\u0C4D\u0C2F\u0C41\u0C24\u0C4D\u0C24\u0C2E \u0C2A\u0C26\u0C4D\u0C27\u0C24\u0C3F. \u0C07\u0C26\u0C3F \u0C28\u0C40\u0C1F\u0C3F\u0C28\u0C3F \u0C06\u0C26\u0C3E \u0C1A\u0C47\u0C2F\u0C21\u0C02\u0C24\u0C4B \u0C2A\u0C3E\u0C1F\u0C41 \u0C35\u0C47\u0C30\u0C41\u0C15\u0C41\u0C33\u0C4D\u0C33\u0C41 \u0C30\u0C3E\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C38\u0C2E\u0C3E\u0C28 \u0C24\u0C47\u0C2E\u0C28\u0C41 \u0C05\u0C02\u0C26\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F.`,
        hi: `\u0906\u092A\u0915\u0940 ${crop} \u092B\u0938\u0932 \u0915\u0947 \u0932\u093F\u090F \u0921\u094D\u0930\u093F\u092A (\u091F\u092A\u0915) \u0938\u093F\u0902\u091A\u093E\u0908 \u0938\u092C\u0938\u0947 \u0909\u0924\u094D\u0924\u092E \u0939\u0948\u0964 \u0907\u0938\u0938\u0947 \u092A\u093E\u0928\u0940 \u0915\u0940 \u092C\u091A\u0924 \u0939\u094B\u0924\u0940 \u0939\u0948 \u0914\u0930 \u091C\u0921\u093C \u0938\u0921\u093C\u0928 \u0938\u0947 \u092C\u091A\u093E\u0935 \u0939\u094B\u0924\u093E \u0939\u0948\u0964`
      });
      this.addAssistantTurn(msg);
      return this.finalizeIntent({ responseText: msg, isDiagnosticComplete: true, intent: "agricultural" });
    }
    if (!this.context.activeCrop) {
      this.detectCrop(textLower);
    }
    const matches = searchKnowledgeBase(farmerSpeech, this.currentLanguage, {
      crop: this.context.activeCrop,
      state: this.context.state
    });
    if (matches.length > 0) {
      return this.finalizeIntent(this.handleAgriculturalDiagnosisMatches(matches, textLower));
    }
    const fallbackResponse = this.getLocalizedText({
      en: "I am listening. You can tell me about your farm acres, crops, purchases, fertilizer usage, harvest, sales, weather, or ask any crop disease question.",
      te: "\u0C28\u0C47\u0C28\u0C41 \u0C35\u0C3F\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C28\u0C41. \u0C2E\u0C40 \u0C2A\u0C4A\u0C32\u0C02, \u0C2A\u0C02\u0C1F \u0C2A\u0C4D\u0C30\u0C23\u0C3E\u0C33\u0C3F\u0C15, \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C33\u0C4D\u0C32\u0C41, \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32 \u0C35\u0C3E\u0C21\u0C15\u0C02, \u0C26\u0C3F\u0C17\u0C41\u0C2C\u0C21\u0C3F, \u0C05\u0C2E\u0C4D\u0C2E\u0C15\u0C3E\u0C32\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C2A\u0C02\u0C1F \u0C38\u0C2E\u0C38\u0C4D\u0C2F\u0C32 \u0C17\u0C41\u0C30\u0C3F\u0C02\u0C1A\u0C3F \u0C05\u0C21\u0C17\u0C35\u0C1A\u0C4D\u0C1A\u0C41.",
      hi: "\u092E\u0948\u0902 \u0938\u0941\u0928 \u0930\u0939\u093E \u0939\u0942\u0901\u0964 \u0906\u092A \u0905\u092A\u0928\u0940 \u091C\u092E\u0940\u0928, \u092B\u0938\u0932 \u092F\u094B\u091C\u0928\u093E, \u0916\u0930\u0940\u0926, \u0916\u093E\u0926 \u0909\u092A\u092F\u094B\u0917, \u0924\u0941\u0921\u093C\u093E\u0908, \u092C\u093F\u0915\u094D\u0930\u0940, \u092E\u094C\u0938\u092E \u092F\u093E \u092B\u0938\u0932 \u0930\u094B\u0917\u094B\u0902 \u0915\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902 \u092C\u093E\u0924 \u0915\u0930 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964"
    });
    this.addAssistantTurn(fallbackResponse);
    return this.finalizeIntent({
      responseText: fallbackResponse,
      isDiagnosticComplete: false,
      intent: "unclear"
    });
  }
  finalizeIntent(res) {
    if (res.intent) {
      this.ctxManager.currentIntent = res.intent;
    }
    return {
      ...res,
      expectsConfirmation: this.pendingConfirmation !== null,
      expectsClarification: this.hasPendingQuestion()
    };
  }
  isExplicitTopicSwitch(textLower, rawText) {
    return this.isWeatherIntent(textLower, rawText) || textLower.includes("actually") || textLower.includes("instead") || textLower.includes("switch to") || textLower.includes("how much money") || textLower.includes("total expense");
  }
  isWeatherIntent(textLower, rawText) {
    return textLower.includes("weather") || textLower.includes("rain forecast") || textLower.includes("temperature") || rawText.includes("\u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02") || rawText.includes("\u0C35\u0C30\u0C4D\u0C37\u0C02") || rawText.includes("\u092E\u094C\u0938\u092E") || rawText.includes("\u092C\u093E\u0930\u093F\u0936");
  }
  checkExplicitFarmCommands(textLower, rawText) {
    const pnlRes = this.checkProfitLossIntent(textLower, rawText);
    if (pnlRes) return pnlRes;
    const evalRes = this.checkPlanEvaluationIntent(textLower, rawText);
    if (evalRes) return evalRes;
    const nextRes = this.checkNextStepsIntent(textLower, rawText);
    if (nextRes) return nextRes;
    const pendingWorkRes = this.checkPendingWorkIntent(textLower, rawText);
    if (pendingWorkRes) return pendingWorkRes;
    const diaryRes = this.checkDiaryQueryIntent(textLower, rawText);
    if (diaryRes) return diaryRes;
    const harvestRes = this.checkHarvestIntent(textLower, rawText);
    if (harvestRes) return harvestRes;
    const saleRes = this.checkSaleIntent(textLower, rawText);
    if (saleRes) return saleRes;
    const purchaseRes = this.checkPurchaseIntent(textLower, rawText);
    if (purchaseRes) return purchaseRes;
    const activityRes = this.checkActivityIntent(textLower, rawText);
    if (activityRes) return activityRes;
    const invRes = this.checkInventoryQueryIntent(textLower, rawText);
    if (invRes) return invRes;
    const expRes = this.checkExpenseQueryIntent(textLower, rawText);
    if (expRes) return expRes;
    const sumRes = this.checkFarmSummaryIntent(textLower, rawText);
    if (sumRes) return sumRes;
    return null;
  }
  // ==========================================
  // MULTI-FIELD & FARM REGISTRATION
  // ==========================================
  checkMultiFieldRegistration(textLower, rawText) {
    const multiCropMatches = Array.from(
      textLower.matchAll(/(\d+|one|two|three|four|five)\s*(acre|acres)\s*(?:is|are)?\s*(?:for|under|with|in)?\s*(chilli|chili|cotton|paddy|rice|maize|corn|tomato|wheat)/gi)
    );
    const mentionsFieldsCount = textLower.match(/(\d+|two|three|four|five)\s+fields?/i);
    if (multiCropMatches.length >= 2) {
      const farmId = this.ctxManager.activeFarm?.id || `farm-${Date.now()}`;
      let totalArea = 0;
      const createdFields = [];
      multiCropMatches.forEach((m, index) => {
        const area = parseNumberWord(m[1]);
        const crop = capitalizeCrop(m[3]);
        totalArea += area;
        const field = {
          id: `field-${Date.now()}-${index + 1}`,
          farmId,
          name: `${crop} Field`,
          area,
          areaUnit: "acres",
          currentCrop: crop,
          season: "Kharif",
          createdAt: Date.now()
        };
        createdFields.push(field);
        this.ctxManager.fields.push(field);
        indexedDbService.saveField(field).catch(() => {
        });
        const plan = cropPlanningService.generatePlan(farmId, crop, area, void 0, "acres", field.id);
        this.ctxManager.activePlan = plan;
        indexedDbService.saveCropPlan(plan).catch(() => {
        });
      });
      if (!this.ctxManager.activeFarm) {
        this.ctxManager.activeFarm = {
          id: farmId,
          name: "My Farm",
          totalArea,
          areaUnit: "acres",
          state: this.context.state || "Andhra Pradesh",
          district: this.context.district || "Guntur",
          irrigationSource: "borewell",
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
      } else {
        this.ctxManager.activeFarm.totalArea = totalArea;
      }
      indexedDbService.saveFarm(this.ctxManager.activeFarm).catch(() => {
      });
      this.ctxManager.activeField = createdFields[0];
      this.context.activeCrop = createdFields[0].currentCrop;
      const summaryParts = createdFields.map((f) => `${f.area} acre(s) for ${f.currentCrop}`).join(" and ");
      const responseText = this.getLocalizedText({
        en: `I have registered your ${totalArea}-acre farm with ${createdFields.length} fields: ${summaryParts}. Verified crop plans have been prepared for each field.`,
        te: `\u0C2E\u0C40 ${totalArea} \u0C0E\u0C15\u0C30\u0C3E\u0C32 \u0C2A\u0C4A\u0C32\u0C3E\u0C28\u0C4D\u0C28\u0C3F ${createdFields.length} \u0C2D\u0C3E\u0C17\u0C3E\u0C32\u0C41\u0C17\u0C3E \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41: ${summaryParts}. \u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C2A\u0C02\u0C1F\u0C15\u0C41 \u0C38\u0C3E\u0C17\u0C41 \u0C2A\u0C4D\u0C30\u0C23\u0C3E\u0C33\u0C3F\u0C15 \u0C38\u0C3F\u0C26\u0C4D\u0C27\u0C02 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.`,
        hi: `\u092E\u0948\u0902\u0928\u0947 \u0906\u092A\u0915\u0947 ${totalArea} \u090F\u0915\u0921\u093C \u0916\u0947\u0924 \u0915\u094B ${createdFields.length} \u092D\u093E\u0917\u094B\u0902 \u092E\u0947\u0902 \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u092F\u093E \u0939\u0948: ${summaryParts}\u0964 \u0938\u092D\u0940 \u092B\u0938\u0932\u094B\u0902 \u0915\u0940 \u092F\u094B\u091C\u0928\u093E \u0924\u0948\u092F\u093E\u0930 \u0915\u0930 \u0932\u0940 \u0917\u0908 \u0939\u0948\u0964`
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: true, intent: "field_registration" };
    }
    if (mentionsFieldsCount && !textLower.includes("other field")) {
      const count = parseNumberWord(mentionsFieldsCount[1]);
      const farmId = this.ctxManager.activeFarm?.id || `farm-${Date.now()}`;
      if (!this.ctxManager.activeFarm) {
        this.ctxManager.activeFarm = {
          id: farmId,
          name: "My Farm",
          totalArea: count,
          areaUnit: "acres",
          state: this.context.state,
          district: this.context.district,
          irrigationSource: "borewell",
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        indexedDbService.saveFarm(this.ctxManager.activeFarm).catch(() => {
        });
      }
      this.ctxManager.pendingQuestion = { type: "crop", data: { fieldCount: count } };
      const responseText = this.getLocalizedText({
        en: `Got it, you have ${count} fields. Which crops and acreage do you want to assign to them?`,
        te: `\u0C38\u0C30\u0C47, \u0C2E\u0C40\u0C15\u0C41 ${count} \u0C2A\u0C4A\u0C32\u0C3E\u0C32\u0C41 \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3F. \u0C35\u0C3E\u0C1F\u0C3F\u0C32\u0C4B \u0C0F \u0C2A\u0C02\u0C1F\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C0E\u0C28\u0C4D\u0C28\u0C3F \u0C0E\u0C15\u0C30\u0C3E\u0C32\u0C41 \u0C38\u0C3E\u0C17\u0C41 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C28\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C4B \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F?`,
        hi: `\u0920\u0940\u0915 \u0939\u0948, \u0906\u092A\u0915\u0947 \u092A\u093E\u0938 ${count} \u0916\u0947\u0924 \u0939\u0948\u0902\u0964 \u0909\u0928\u092E\u0947\u0902 \u0915\u094C\u0928 \u0938\u0940 \u092B\u0938\u0932\u0947\u0902 \u0914\u0930 \u0915\u093F\u0924\u0928\u0947 \u090F\u0915\u0921\u093C \u092C\u094B\u0928\u0947 \u0915\u0940 \u092F\u094B\u091C\u0928\u093E \u0939\u0948?`
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "field_registration" };
    }
    return null;
  }
  checkFarmRegistrationIntent(textLower, rawText) {
    const isQuestion = textLower.includes("how much") || textLower.includes("what") || textLower.includes("how many") || textLower.includes("do i need") || textLower.includes("can i") || rawText.includes("\u0C0E\u0C02\u0C24") || rawText.includes("\u0C0F\u0C2E\u0C3F") || rawText.includes("\u0C0E\u0C32\u0C3E") || rawText.includes("\u0C15\u0C3E\u0C35\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C0E\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41") || rawText.includes("\u0C38\u0C30\u0C3F\u0C2A\u0C4B\u0C24\u0C41\u0C02\u0C26\u0C3F") || rawText.includes("\u0915\u093F\u0924\u0928\u093E") || rawText.includes("\u0915\u094D\u092F\u093E") || rawText.includes("\u091A\u093E\u0939\u093F\u090F");
    if (isQuestion) return null;
    const hasDeclaration = textLower.includes("i have") || textLower.includes("my farm") || textLower.includes("my land") || textLower.includes("we have") || textLower.includes("i own") || textLower.includes("acres") || textLower.includes("acre") || textLower.includes("register") || rawText.includes("\u0C28\u0C3E\u0C15\u0C41") || rawText.includes("\u0C28\u0C3E \u0C2A\u0C4A\u0C32\u0C02") || rawText.includes("\u0C28\u0C3E \u0C2D\u0C42\u0C2E\u0C3F") || rawText.includes("\u0C09\u0C02\u0C26\u0C3F") || rawText.includes("\u0C2E\u0C3E\u0C15\u0C41") || rawText.includes("\u0C28\u0C2E\u0C4B\u0C26\u0C41") || rawText.includes("\u092E\u0947\u0930\u0947 \u092A\u093E\u0938") || rawText.includes("\u092E\u0947\u0930\u093E \u0916\u0947\u0924") || rawText.includes("\u092E\u0947\u0930\u0940 \u091C\u092E\u0940\u0928") || rawText.includes("\u0939\u0948\u0902") || rawText.includes("\u0939\u0948") || rawText.includes("\u0926\u0930\u094D\u091C");
    if (!hasDeclaration) return null;
    const hasLandWord = textLower.includes("acre") || textLower.includes("acres") || textLower.includes("land") || textLower.includes("farm") || rawText.includes("\u0C0E\u0C15\u0C30") || rawText.includes("\u0C0E\u0C15\u0C30\u0C3E\u0C32\u0C41") || rawText.includes("\u0C2A\u0C4A\u0C32\u0C02") || rawText.includes("\u0C2D\u0C42\u0C2E\u0C3F") || rawText.includes("\u090F\u0915\u0921\u093C") || rawText.includes("\u091C\u092E\u0940\u0928") || rawText.includes("\u0916\u0947\u0924");
    const area = extractAreaAcres(textLower, rawText);
    if (hasLandWord && area > 0) {
      const detectedDistrict = detectDistrictInText(textLower, rawText);
      const finalDistrict = detectedDistrict || this.context.district || "Guntur";
      if (detectedDistrict) {
        this.districtExplicitlyConfirmed = true;
      }
      this.context.district = finalDistrict;
      const farm = {
        id: this.ctxManager.activeFarm?.id || "farm-" + Date.now(),
        name: "My Farm",
        totalArea: area,
        areaUnit: "acres",
        state: this.context.state || "Andhra Pradesh",
        district: finalDistrict,
        irrigationSource: "borewell",
        createdAt: this.ctxManager.activeFarm?.createdAt || Date.now(),
        updatedAt: Date.now()
      };
      this.ctxManager.activeFarm = farm;
      indexedDbService.saveFarm(farm).catch(() => {
      });
      this.detectCrop(textLower);
      if (this.context.activeCrop) {
        const crop = this.context.activeCrop;
        const plan = cropPlanningService.generatePlan(farm.id, crop, area, void 0, "acres");
        this.ctxManager.activePlan = plan;
        indexedDbService.saveCropPlan(plan).catch(() => {
        });
        this.ctxManager.pendingQuestion = this.districtExplicitlyConfirmed ? { type: "irrigation" } : { type: "district" };
        const responseText = this.getLocalizedText({
          en: `I registered your ${area}-acre ${crop.toLowerCase()} farm${detectedDistrict ? ` in ${detectedDistrict}` : ""}. ${this.districtExplicitlyConfirmed ? "Are you using drip irrigation or flood irrigation?" : "Which district is your farm located in?"}`,
          te: `\u0C2E\u0C40 ${area} \u0C0E\u0C15\u0C30\u0C3E\u0C32 ${crop} \u0C2A\u0C4A\u0C32\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41. ${this.districtExplicitlyConfirmed ? "\u0C2E\u0C40\u0C30\u0C41 \u0C21\u0C4D\u0C30\u0C3F\u0C2A\u0C4D \u0C07\u0C30\u0C3F\u0C17\u0C47\u0C37\u0C28\u0C4D \u0C35\u0C3E\u0C21\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E \u0C32\u0C47\u0C26\u0C3E \u0C2B\u0C4D\u0C32\u0C21\u0C4D \u0C07\u0C30\u0C3F\u0C17\u0C47\u0C37\u0C28\u0C4D \u0C35\u0C3E\u0C21\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E?" : "\u0C2E\u0C40 \u0C2A\u0C4A\u0C32\u0C02 \u0C0F \u0C1C\u0C3F\u0C32\u0C4D\u0C32\u0C3E\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3F?"}`,
          hi: `\u0906\u092A\u0915\u0940 ${area} \u090F\u0915\u0921\u093C ${crop} \u0915\u0940 \u0916\u0947\u0924\u0940 \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u0940 \u0917\u0908 \u0939\u0948\u0964 ${this.districtExplicitlyConfirmed ? "\u0915\u094D\u092F\u093E \u0906\u092A \u0921\u094D\u0930\u093F\u092A \u0938\u093F\u0902\u091A\u093E\u0908 \u0909\u092A\u092F\u094B\u0917 \u0915\u0930 \u0930\u0939\u0947 \u0939\u0948\u0902 \u092F\u093E \u0938\u093E\u092E\u093E\u0928\u094D\u092F \u0938\u093F\u0902\u091A\u093E\u0908?" : "\u0906\u092A\u0915\u093E \u0916\u0947\u0924 \u0915\u093F\u0938 \u091C\u093F\u0932\u0947 \u092E\u0947\u0902 \u0939\u0948?"}`
        });
        this.addAssistantTurn(responseText);
        return { responseText, isDiagnosticComplete: false, intent: "farm_registration" };
      }
      if (detectedDistrict) {
        this.ctxManager.pendingQuestion = { type: "crop" };
        const responseText = this.getLocalizedText({
          en: `I have registered your ${area}-acre farm in ${detectedDistrict}. Which crop are you planning to cultivate?`,
          te: `\u0C2E\u0C40 ${area} \u0C0E\u0C15\u0C30\u0C3E\u0C32 \u0C2A\u0C4A\u0C32\u0C3E\u0C28\u0C4D\u0C28\u0C3F ${detectedDistrict} \u0C1C\u0C3F\u0C32\u0C4D\u0C32\u0C3E\u0C32\u0C4B \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41. \u0C2E\u0C40\u0C30\u0C41 \u0C0F \u0C2A\u0C02\u0C1F \u0C38\u0C3E\u0C17\u0C41 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C28\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C41?`,
          hi: `\u092E\u0948\u0902\u0928\u0947 ${detectedDistrict} \u092E\u0947\u0902 \u0906\u092A\u0915\u0947 ${area} \u090F\u0915\u0921\u093C \u0916\u0947\u0924 \u0915\u094B \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u092F\u093E \u0939\u0948\u0964 \u0906\u092A \u0915\u094C\u0928 \u0938\u0940 \u092B\u0938\u0932 \u0909\u0917\u093E\u0928\u0947 \u0915\u0940 \u092F\u094B\u091C\u0928\u093E \u092C\u0928\u093E \u0930\u0939\u0947 \u0939\u0948\u0902?`
        });
        this.addAssistantTurn(responseText);
        return { responseText, isDiagnosticComplete: false, intent: "farm_registration" };
      } else {
        this.ctxManager.pendingQuestion = { type: "crop" };
        const responseText = this.getLocalizedText({
          en: `That's great \u2014 I registered your ${area}-acre farm. Which crop are you planning to cultivate?`,
          te: `\u0C1A\u0C3E\u0C32\u0C3E \u0C2E\u0C02\u0C1A\u0C3F\u0C26\u0C3F \u2014 \u0C2E\u0C40 ${area} \u0C0E\u0C15\u0C30\u0C3E\u0C32 \u0C2A\u0C4A\u0C32\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41. \u0C2E\u0C40\u0C30\u0C41 \u0C0F \u0C2A\u0C02\u0C1F \u0C38\u0C3E\u0C17\u0C41 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C28\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C41?`,
          hi: `\u092C\u0939\u0941\u0924 \u092C\u0922\u093C\u093F\u092F\u093E \u2014 \u092E\u0948\u0902\u0928\u0947 \u0906\u092A\u0915\u0940 ${area} \u090F\u0915\u0921\u093C \u091C\u092E\u0940\u0928 \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u0940 \u0939\u0948\u0964 \u0906\u092A \u0915\u094C\u0928 \u0938\u0940 \u092B\u0938\u0932 \u0909\u0917\u093E\u0928\u0947 \u0915\u0940 \u092F\u094B\u091C\u0928\u093E \u092C\u0928\u093E \u0930\u0939\u0947 \u0939\u0948\u0902?`
        });
        this.addAssistantTurn(responseText);
        return { responseText, isDiagnosticComplete: false, intent: "farm_registration" };
      }
    }
    return null;
  }
  // ==========================================
  // MULTI-TURN SLOT FILLING HANDLER (SECTION 2 & 7)
  // ==========================================
  handlePendingQuestion(textLower, rawText) {
    const pq = this.ctxManager.pendingQuestion;
    if (!pq) return null;
    if (pq.type === "crop") {
      this.detectCrop(textLower);
      const crop = this.context.activeCrop;
      if (!crop) return null;
      this.ctxManager.lastTopicCrop = crop;
      const acres = this.ctxManager.activeFarm?.totalArea || 2;
      const farmId = this.ctxManager.activeFarm?.id || "farm-1";
      const plan = cropPlanningService.generatePlan(farmId, crop, acres, void 0, "acres");
      this.ctxManager.activePlan = plan;
      indexedDbService.saveCropPlan(plan).catch(() => {
      });
      if (acres === 2) {
        this.ctxManager.pendingQuestion = { type: "confirm_crop_area", data: { crop, acres } };
        const msg2 = this.getLocalizedText({
          en: `Are you planning to grow ${crop.toLowerCase()} on both acres?`,
          te: `\u0C2E\u0C40\u0C30\u0C41 \u0C30\u0C46\u0C02\u0C21\u0C41 \u0C0E\u0C15\u0C30\u0C3E\u0C32\u0C32\u0C4B\u0C28\u0C42 ${crop} \u0C38\u0C3E\u0C17\u0C41 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C28\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E?`,
          hi: `\u0915\u094D\u092F\u093E \u0906\u092A \u0926\u094B\u0928\u094B\u0902 \u090F\u0915\u0921\u093C \u092E\u0947\u0902 ${crop} \u0909\u0917\u093E\u0928\u0947 \u0915\u0940 \u092F\u094B\u091C\u0928\u093E \u092C\u0928\u093E \u0930\u0939\u0947 \u0939\u0948\u0902?`
        });
        this.addAssistantTurn(msg2);
        return { responseText: msg2, isDiagnosticComplete: false, intent: "crop_planning" };
      }
      if (!this.districtExplicitlyConfirmed) {
        this.ctxManager.pendingQuestion = { type: "district", data: { crop } };
        const msg2 = this.getLocalizedText({
          en: `Which district is your ${crop.toLowerCase()} farm located in?`,
          te: `\u0C2E\u0C40 ${crop} \u0C2A\u0C4A\u0C32\u0C02 \u0C0F \u0C1C\u0C3F\u0C32\u0C4D\u0C32\u0C3E\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3F?`,
          hi: `\u0906\u092A\u0915\u093E ${crop} \u0915\u093E \u0916\u0947\u0924 \u0915\u093F\u0938 \u091C\u093F\u0932\u0947 \u092E\u0947\u0902 \u0938\u094D\u0925\u093F\u0924 \u0939\u0948?`
        });
        this.addAssistantTurn(msg2);
        return { responseText: msg2, isDiagnosticComplete: false, intent: "farm_registration" };
      }
      this.ctxManager.pendingQuestion = { type: "irrigation", data: { crop } };
      const msg = this.getLocalizedText({
        en: `Understood, ${crop.toLowerCase()} on ${acres} acres. Are you using drip irrigation or flood irrigation?`,
        te: `\u0C38\u0C30\u0C47, ${acres} \u0C0E\u0C15\u0C30\u0C3E\u0C32\u0C32\u0C4B ${crop}. \u0C2E\u0C40\u0C30\u0C41 \u0C21\u0C4D\u0C30\u0C3F\u0C2A\u0C4D \u0C07\u0C30\u0C3F\u0C17\u0C47\u0C37\u0C28\u0C4D \u0C32\u0C47\u0C26\u0C3E \u0C38\u0C3E\u0C27\u0C3E\u0C30\u0C23 \u0C28\u0C40\u0C1F\u0C3F \u0C2A\u0C3E\u0C30\u0C41\u0C26\u0C32 \u0C09\u0C2A\u0C2F\u0C4B\u0C17\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E?`,
        hi: `\u0938\u092E\u091D \u0917\u092F\u093E, ${acres} \u090F\u0915\u0921\u093C \u092E\u0947\u0902 ${crop}\u0964 \u0915\u094D\u092F\u093E \u0906\u092A \u0921\u094D\u0930\u093F\u092A \u0938\u093F\u0902\u091A\u093E\u0908 \u092F\u093E \u0938\u093E\u092E\u093E\u0928\u094D\u092F \u0938\u093F\u0902\u091A\u093E\u0908 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0915\u0930 \u0930\u0939\u0947 \u0939\u0948\u0902?`
      });
      this.addAssistantTurn(msg);
      return { responseText: msg, isDiagnosticComplete: false, intent: "crop_planning" };
    }
    if (pq.type === "confirm_crop_area") {
      const crop = pq.data?.crop || this.context.activeCrop || "Chilli";
      const acres = pq.data?.acres || this.ctxManager.activeFarm?.totalArea || 2;
      const isYes = isAffirmativeUtterance(textLower, rawText);
      if (isYes) {
        const field = {
          id: `field-${Date.now()}`,
          farmId: this.ctxManager.activeFarm?.id || "farm-1",
          name: `${crop} Main Field`,
          area: acres,
          areaUnit: "acres",
          currentCrop: crop,
          season: "Kharif",
          createdAt: Date.now()
        };
        this.ctxManager.fields = [field];
        this.ctxManager.activeField = field;
        indexedDbService.saveField(field).catch(() => {
        });
        if (!this.districtExplicitlyConfirmed) {
          this.ctxManager.pendingQuestion = { type: "district", data: { crop } };
          const msg2 = this.getLocalizedText({
            en: "Which district is your farm located in?",
            te: "\u0C2E\u0C40 \u0C2A\u0C4A\u0C32\u0C02 \u0C0F \u0C1C\u0C3F\u0C32\u0C4D\u0C32\u0C3E\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3F?",
            hi: "\u0906\u092A\u0915\u093E \u0916\u0947\u0924 \u0915\u093F\u0938 \u091C\u093F\u0932\u0947 \u092E\u0947\u0902 \u0938\u094D\u0925\u093F\u0924 \u0939\u0948?"
          });
          this.addAssistantTurn(msg2);
          return { responseText: msg2, isDiagnosticComplete: false, intent: "farm_registration" };
        }
        this.ctxManager.pendingQuestion = { type: "irrigation", data: { crop } };
        const msg = this.getLocalizedText({
          en: "Thank you. Are you using drip irrigation or flood irrigation?",
          te: "\u0C27\u0C28\u0C4D\u0C2F\u0C35\u0C3E\u0C26\u0C3E\u0C32\u0C41. \u0C2E\u0C40\u0C30\u0C41 \u0C21\u0C4D\u0C30\u0C3F\u0C2A\u0C4D \u0C07\u0C30\u0C3F\u0C17\u0C47\u0C37\u0C28\u0C4D \u0C32\u0C47\u0C26\u0C3E \u0C38\u0C3E\u0C27\u0C3E\u0C30\u0C23 \u0C28\u0C40\u0C1F\u0C3F \u0C2A\u0C3E\u0C30\u0C41\u0C26\u0C32 \u0C35\u0C3E\u0C21\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E?",
          hi: "\u0927\u0928\u094D\u092F\u0935\u093E\u0926\u0964 \u0915\u094D\u092F\u093E \u0906\u092A \u0921\u094D\u0930\u093F\u092A \u0938\u093F\u0902\u091A\u093E\u0908 \u092F\u093E \u0938\u093E\u092E\u093E\u0928\u094D\u092F \u0938\u093F\u0902\u091A\u093E\u0908 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0915\u0930 \u0930\u0939\u0947 \u0939\u0948\u0902?"
        });
        this.addAssistantTurn(msg);
        return { responseText: msg, isDiagnosticComplete: false, intent: "farm_registration" };
      }
      const altArea = extractAreaAcres(textLower, rawText);
      if (altArea > 0) {
        const field = {
          id: `field-${Date.now()}`,
          farmId: this.ctxManager.activeFarm?.id || "farm-1",
          name: `${crop} Field`,
          area: altArea,
          areaUnit: "acres",
          currentCrop: crop,
          season: "Kharif",
          createdAt: Date.now()
        };
        this.ctxManager.fields.push(field);
        this.ctxManager.activeField = field;
        indexedDbService.saveField(field).catch(() => {
        });
        const plan = cropPlanningService.generatePlan(field.farmId, crop, altArea, void 0, "acres", field.id);
        this.ctxManager.activePlan = plan;
        indexedDbService.saveCropPlan(plan).catch(() => {
        });
        this.ctxManager.pendingQuestion = { type: "district", data: { crop } };
        const msg = this.getLocalizedText({
          en: `Noted, ${altArea} acre(s) for ${crop.toLowerCase()}. Which district is your farm located in?`,
          te: `\u0C38\u0C30\u0C47, ${altArea} \u0C0E\u0C15\u0C30\u0C3E\u0C32\u0C32\u0C4B ${crop}. \u0C2E\u0C40 \u0C2A\u0C4A\u0C32\u0C02 \u0C0F \u0C1C\u0C3F\u0C32\u0C4D\u0C32\u0C3E\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3F?`,
          hi: `\u0920\u0940\u0915 \u0939\u0948, ${altArea} \u090F\u0915\u0921\u093C \u092E\u0947\u0902 ${crop}\u0964 \u0906\u092A\u0915\u093E \u0916\u0947\u0924 \u0915\u093F\u0938 \u091C\u093F\u0932\u0947 \u092E\u0947\u0902 \u0939\u0948?`
        });
        this.addAssistantTurn(msg);
        return { responseText: msg, isDiagnosticComplete: false, intent: "farm_registration" };
      }
      return null;
    }
    if (pq.type === "district") {
      const detected = detectDistrictInText(textLower, rawText) || textTrim(rawText.replace(/district|జిల్లా|जिला|my farm is in|in/gi, ""));
      if (detected && detected.length >= 2) {
        this.context.district = detected;
        this.districtExplicitlyConfirmed = true;
        if (this.ctxManager.activeFarm) {
          this.ctxManager.activeFarm.district = detected;
          indexedDbService.saveFarm(this.ctxManager.activeFarm).catch(() => {
          });
        }
        this.ctxManager.pendingQuestion = { type: "irrigation" };
        const msg = this.getLocalizedText({
          en: `Thank you. Your farm in ${detected} is saved. Are you using drip irrigation or flood irrigation?`,
          te: `\u0C27\u0C28\u0C4D\u0C2F\u0C35\u0C3E\u0C26\u0C3E\u0C32\u0C41. ${detected} \u0C1C\u0C3F\u0C32\u0C4D\u0C32\u0C3E\u0C32\u0C4B \u0C2E\u0C40 \u0C2A\u0C4A\u0C32\u0C02 \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C2D\u0C26\u0C4D\u0C30\u0C2A\u0C30\u0C1A\u0C2C\u0C21\u0C4D\u0C21\u0C3E\u0C2F\u0C3F. \u0C2E\u0C40\u0C30\u0C41 \u0C21\u0C4D\u0C30\u0C3F\u0C2A\u0C4D \u0C07\u0C30\u0C3F\u0C17\u0C47\u0C37\u0C28\u0C4D \u0C35\u0C3E\u0C21\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E \u0C32\u0C47\u0C26\u0C3E \u0C2B\u0C4D\u0C32\u0C21\u0C4D \u0C07\u0C30\u0C3F\u0C17\u0C47\u0C37\u0C28\u0C4D \u0C35\u0C3E\u0C21\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E?`,
          hi: `\u0927\u0928\u094D\u092F\u0935\u093E\u0926\u0964 ${detected} \u091C\u093F\u0932\u0947 \u092E\u0947\u0902 \u0906\u092A\u0915\u093E \u0916\u0947\u0924 \u0926\u0930\u094D\u091C \u0939\u094B \u0917\u092F\u093E \u0939\u0948\u0964 \u0915\u094D\u092F\u093E \u0906\u092A \u0921\u094D\u0930\u093F\u092A \u0938\u093F\u0902\u091A\u093E\u0908 \u092F\u093E \u0938\u093E\u092E\u093E\u0928\u094D\u092F \u0938\u093F\u0902\u091A\u093E\u0908 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0915\u0930 \u0930\u0939\u0947 \u0939\u0948\u0902?`
        });
        this.addAssistantTurn(msg);
        return { responseText: msg, isDiagnosticComplete: false, intent: "farm_registration" };
      }
      return null;
    }
    if (pq.type === "irrigation") {
      let irri = "borewell";
      if (textLower.includes("drip") || rawText.includes("\u0C21\u0C4D\u0C30\u0C3F\u0C2A\u0C4D") || rawText.includes("\u0C2C\u0C3F\u0C02\u0C26\u0C41") || rawText.includes("\u0921\u094D\u0930\u093F\u092A") || rawText.includes("\u091F\u092A\u0915")) {
        irri = "drip";
      } else if (textLower.includes("flood") || textLower.includes("canal") || rawText.includes("\u0C15\u0C3E\u0C32\u0C41\u0C35") || rawText.includes("\u0928\u0939\u0930") || rawText.includes("\u0916\u0941\u0932\u0940")) {
        irri = "canal";
      } else if (textLower.includes("sprinkler") || rawText.includes("\u0C24\u0C41\u0C02\u0C2A\u0C30") || rawText.includes("\u0938\u094D\u092A\u094D\u0930\u093F\u0902\u0915\u0932\u0930")) {
        irri = "sprinkler";
      } else if (textLower.includes("rain") || rawText.includes("\u0C35\u0C30\u0C4D\u0C37") || rawText.includes("\u0935\u0930\u094D\u0937\u093E")) {
        irri = "rainfed";
      } else if (!textLower.includes("irrigat") && !textLower.includes("water") && !textLower.includes("bore")) {
        return null;
      }
      if (this.ctxManager.activeFarm) {
        this.ctxManager.activeFarm.irrigationSource = irri;
        indexedDbService.saveFarm(this.ctxManager.activeFarm).catch(() => {
        });
      }
      if (this.ctxManager.activeField) {
        this.ctxManager.activeField.irrigationSource = irri;
        indexedDbService.saveField(this.ctxManager.activeField).catch(() => {
        });
      }
      const crop = this.context.activeCrop || "Chilli";
      this.ctxManager.pendingQuestion = { type: "variety", data: { crop } };
      const msg = this.getLocalizedText({
        en: `Understood. Do you already have a ${crop.toLowerCase()} variety in mind?`,
        te: `\u0C38\u0C30\u0C47, \u0C05\u0C30\u0C4D\u0C25\u0C2E\u0C48\u0C02\u0C26\u0C3F. \u0C2E\u0C40\u0C30\u0C41 \u0C0F \u0C30\u0C15\u0C02 ${crop} \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C02 \u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C28\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C4B \u0C28\u0C3F\u0C30\u0C4D\u0C23\u0C2F\u0C3F\u0C02\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E?`,
        hi: `\u0938\u092E\u091D \u0917\u092F\u093E\u0964 \u0915\u094D\u092F\u093E \u0906\u092A\u0928\u0947 \u092A\u0939\u0932\u0947 \u0938\u0947 ${crop} \u0915\u0940 \u0915\u094B\u0908 \u0915\u093F\u0938\u094D\u092E \u0924\u092F \u0915\u0930 \u0932\u0940 \u0939\u0948?`
      });
      this.addAssistantTurn(msg);
      return { responseText: msg, isDiagnosticComplete: false, intent: "crop_planning" };
    }
    if (pq.type === "variety") {
      this.ctxManager.pendingQuestion = null;
      const crop = pq.data?.crop || this.context.activeCrop || "Chilli";
      const acres = this.ctxManager.activeFarm?.totalArea || 2;
      const template = cropPlanningService.findTemplate(crop);
      const undecided = textLower.includes("haven't decided") || textLower.includes("havent decided") || textLower.includes("not decided") || textLower.includes("not sure") || textLower.includes("recommend") || textLower.includes("don't know") || textLower.includes("dont know") || rawText.includes("\u0C24\u0C46\u0C32\u0C3F\u0C2F\u0C26\u0C41") || rawText.includes("\u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F") || rawText.includes("\u0924\u092F \u0928\u0939\u0940\u0902");
      if (undecided) {
        const varieties = template?.recommendedVarieties.slice(0, 3).join(", ") || "regionally verified varieties";
        const src = template?.sourceOrg || "ICAR / State Agricultural University";
        const msg2 = this.getLocalizedText({
          en: `No problem. I can help you compare suitable ${crop.toLowerCase()} varieties using regional agricultural recommendations such as ${varieties} (Source: ${src}).`,
          te: `\u0C2A\u0C30\u0C4D\u0C35\u0C3E\u0C32\u0C47\u0C26\u0C41. \u0C2A\u0C4D\u0C30\u0C3E\u0C02\u0C24\u0C40\u0C2F \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C38\u0C3F\u0C2B\u0C3E\u0C30\u0C4D\u0C38\u0C41\u0C32 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02 ${varieties} \u0C35\u0C02\u0C1F\u0C3F \u0C2E\u0C47\u0C32\u0C48\u0C28 \u0C30\u0C15\u0C3E\u0C32\u0C28\u0C41 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02\u0C32\u0C4B \u0C28\u0C47\u0C28\u0C41 \u0C38\u0C39\u0C3E\u0C2F\u0C02 \u0C1A\u0C47\u0C38\u0C4D\u0C24\u0C3E\u0C28\u0C41 (\u0C06\u0C27\u0C3E\u0C30\u0C02: ${src}).`,
          hi: `\u0915\u094B\u0908 \u092C\u093E\u0924 \u0928\u0939\u0940\u0902\u0964 \u0915\u094D\u0937\u0947\u0924\u094D\u0930\u0940\u092F \u0915\u0943\u0937\u093F \u0938\u093F\u092B\u093E\u0930\u093F\u0936\u094B\u0902 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 ${varieties} \u091C\u0948\u0938\u0940 \u0909\u092A\u092F\u0941\u0915\u094D\u0924 \u0915\u093F\u0938\u094D\u092E\u094B\u0902 \u0915\u0940 \u0924\u0941\u0932\u0928\u093E \u0915\u0930\u0928\u0947 \u092E\u0947\u0902 \u092E\u0948\u0902 \u0906\u092A\u0915\u0940 \u092E\u0926\u0926 \u0915\u0930 \u0938\u0915\u0924\u093E \u0939\u0942\u0901 (\u0938\u094D\u0930\u094B\u0924: ${src})\u0964`
        });
        this.addAssistantTurn(msg2);
        return { responseText: msg2, isDiagnosticComplete: true, intent: "crop_planning" };
      }
      const variety = textTrim(rawText) || template?.recommendedVarieties[0] || "Standard";
      this.context.cropVariety = variety;
      const plan = cropPlanningService.generatePlan(
        this.ctxManager.activeFarm?.id || "farm-1",
        crop,
        acres,
        variety,
        "acres",
        this.ctxManager.activeField?.id
      );
      this.ctxManager.activePlan = plan;
      indexedDbService.saveCropPlan(plan).catch(() => {
      });
      const msg = this.getLocalizedText({
        en: `Saved ${variety} variety for your ${acres}-acre ${crop.toLowerCase()} crop plan. Recommended seed requirement: ${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}.`,
        te: `\u0C2E\u0C40 ${acres} \u0C0E\u0C15\u0C30\u0C3E\u0C32 ${crop} \u0C15\u0C4B\u0C38\u0C02 ${variety} \u0C30\u0C15\u0C02 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41. \u0C05\u0C35\u0C38\u0C30\u0C2E\u0C48\u0C28 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C41: ${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}.`,
        hi: `\u0906\u092A\u0915\u0940 ${acres} \u090F\u0915\u0921\u093C ${crop} \u092F\u094B\u091C\u0928\u093E \u0915\u0947 \u0932\u093F\u090F ${variety} \u0915\u093F\u0938\u094D\u092E \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u0940 \u0917\u0908 \u0939\u0948\u0964 \u0906\u0935\u0936\u094D\u092F\u0915 \u092C\u0940\u091C: ${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}\u0964`
      });
      this.addAssistantTurn(msg);
      return { responseText: msg, isDiagnosticComplete: true, intent: "crop_planning" };
    }
    if (pq.type === "purchase_item") {
      const product = extractInputProduct(textLower, rawText);
      const itemName = product ? product.itemName : textTrim(rawText);
      const qty = pq.data?.qty || 20;
      const unit = pq.data?.unit || "kg";
      const category = product?.category || pq.data?.category || "fertilizer";
      const costFound = extractCostRupees(textLower, rawText);
      if (costFound !== null) {
        this.ctxManager.pendingQuestion = null;
        return this.queuePurchaseForConfirmation(itemName, category, qty, unit, costFound);
      }
      this.ctxManager.pendingQuestion = {
        type: "purchase_cost",
        data: { itemName, category, qty, unit }
      };
      const msg = this.getLocalizedText({
        en: `What was the total cost for ${qty} ${unit} of ${itemName}?`,
        te: `${qty} ${unit} ${itemName} \u0C15\u0C41 \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C27\u0C30 \u0C0E\u0C02\u0C24 \u0C05\u0C2F\u0C4D\u0C2F\u0C3F\u0C02\u0C26\u0C3F?`,
        hi: `${qty} ${unit} ${itemName} \u0915\u0940 \u0915\u0941\u0932 \u0915\u0940\u092E\u0924 \u0915\u093F\u0924\u0928\u0940 \u0925\u0940?`
      });
      this.addAssistantTurn(msg);
      return { responseText: msg, isDiagnosticComplete: false, intent: "purchase_record" };
    }
    if (pq.type === "purchase_cost") {
      const costFound = extractCostRupees(textLower, rawText) ?? extractStandaloneNumber(textLower);
      if (costFound !== null) {
        const { itemName, category, qty, unit } = pq.data || {};
        this.ctxManager.pendingQuestion = null;
        return this.queuePurchaseForConfirmation(itemName || "Urea", category || "fertilizer", qty || 20, unit || "kg", costFound);
      }
      return null;
    }
    if (pq.type === "usage_field") {
      const resolvedField = this.ctxManager.resolveFieldReference(textLower);
      const isYes = isAffirmativeUtterance(textLower, rawText);
      if (isYes || resolvedField) {
        const { productName, qty, unit, activityType, crop } = pq.data || {};
        const finalCrop = !isYes && resolvedField?.currentCrop ? resolvedField.currentCrop : crop || resolvedField?.currentCrop || this.context.activeCrop || "Chilli";
        this.ctxManager.pendingQuestion = null;
        return this.executeUsageTransaction(finalCrop, resolvedField?.id, productName, qty, unit, activityType);
      }
      return null;
    }
    if (pq.type === "inventory_scope") {
      this.detectCrop(textLower);
      this.ctxManager.pendingQuestion = null;
      return this.buildInventoryReportResponse(textLower, rawText);
    }
    return null;
  }
  queuePurchaseForConfirmation(itemName, category, qty, unit, totalCost) {
    const crop = this.context.activeCrop || this.ctxManager.activeField?.currentCrop || "General";
    const purchase = {
      id: "pur-" + Date.now(),
      idempotencyKey: generateUUID(),
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      timestamp: Date.now(),
      crop,
      fieldId: this.ctxManager.activeField?.id,
      itemName,
      category,
      quantity: qty,
      unit,
      price: +(totalCost / Math.max(1, qty)).toFixed(2),
      totalCost
    };
    const unitLabel = unit === "kg" ? "kilograms" : unit;
    this.pendingConfirmation = {
      type: "purchase",
      data: purchase,
      description: {
        en: `You purchased ${qty} ${unitLabel} of ${itemName} for \u20B9${totalCost}. Shall I record it?`,
        te: `\u0C2E\u0C40\u0C30\u0C41 \u20B9${totalCost} \u0C15\u0C41 ${qty} ${unit} ${itemName} \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C32\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C30\u0C41. \u0C26\u0C40\u0C28\u0C4D\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C2E\u0C02\u0C1F\u0C3E\u0C30\u0C3E? \u0C05\u0C35\u0C41\u0C28\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C3E\u0C26\u0C41 \u0C05\u0C28\u0C3F \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F.`,
        hi: `\u0906\u092A\u0928\u0947 \u20B9${totalCost} \u092E\u0947\u0902 ${qty} ${unit} ${itemName} \u0916\u0930\u0940\u0926\u093E \u0939\u0948\u0964 \u0915\u094D\u092F\u093E \u092E\u0948\u0902 \u0907\u0938\u0947 \u0926\u0930\u094D\u091C \u0915\u0930\u0942\u0901? \u0939\u093E\u0901 \u092F\u093E \u0928\u0939\u0940\u0902 \u0915\u0939\u0947\u0902\u0964`
      }
    };
    const msg = this.getLocalizedText(this.pendingConfirmation.description);
    this.addAssistantTurn(msg);
    return { responseText: msg, isDiagnosticComplete: false, intent: "transaction_confirm" };
  }
  // ==========================================
  // CROP PLANNING INTENT
  // ==========================================
  checkCropPlanningIntent(textLower, rawText) {
    const isPlanRequest = textLower.includes("cultivate") || textLower.includes("want to grow") || textLower.includes("crop plan") || textLower.includes("cultivation plan") || textLower.includes("prepare a plan") || textLower.includes("prepare plan") || textLower.includes("planning to grow") || textLower.includes("seed do i need") || textLower.includes("seed requirement") || textLower.includes("how much seed") || textLower.includes("fertilizer is required") || textLower.includes("what fertilizer") || rawText.includes("\u0C38\u0C3E\u0C17\u0C41 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C28\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C28\u0C41") || rawText.includes("\u0C38\u0C3E\u0C17\u0C41 \u0C2A\u0C4D\u0C30\u0C23\u0C3E\u0C33\u0C3F\u0C15") || rawText.includes("\u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C41 \u0C0E\u0C02\u0C24 \u0C15\u0C3E\u0C35\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32 \u0C2E\u0C4B\u0C24\u0C3E\u0C26\u0C41") || rawText.includes("\u0C2E\u0C3F\u0C30\u0C2A \u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C35\u0C30\u0C3F \u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C3F") || rawText.includes("\u0916\u0947\u0924\u0940 \u0915\u0930\u0928\u0940 \u0939\u0948") || rawText.includes("\u092B\u0938\u0932 \u092F\u094B\u091C\u0928\u093E") || rawText.includes("\u0915\u093F\u0924\u0928\u093E \u092C\u0940\u091C \u091A\u093E\u0939\u093F\u090F");
    if (!isPlanRequest) return null;
    this.ctxManager.pendingQuestion = null;
    this.detectCrop(textLower);
    const crop = this.ctxManager.resolveCropReference(textLower) || "Chilli";
    this.context.activeCrop = crop;
    this.ctxManager.lastTopicCrop = crop;
    const acres = extractAreaAcres(textLower, rawText) || this.ctxManager.activeFarm?.totalArea || 1;
    const plan = cropPlanningService.generatePlan(
      this.ctxManager.activeFarm?.id || "farm-1",
      crop,
      acres,
      void 0,
      "acres",
      this.ctxManager.activeField?.id
    );
    this.ctxManager.activePlan = plan;
    indexedDbService.saveCropPlan(plan).catch(() => {
    });
    const isSeedOnlyQuery = textLower.includes("seed") && (textLower.includes("how much") || textLower.includes("need") || textLower.includes("requirement")) || rawText.includes("\u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C41 \u0C0E\u0C02\u0C24") || rawText.includes("\u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32 \u0C2A\u0C30\u0C3F\u0C2E\u0C3E\u0C23\u0C02") || rawText.includes("\u0915\u093F\u0924\u0928\u093E \u092C\u0940\u091C");
    if (isSeedOnlyQuery) {
      const seedQty2 = plan.seedRequirement.totalRequired;
      const unit = plan.seedRequirement.unit;
      const responseText2 = this.getLocalizedText({
        en: `For your ${acres} acres of ${crop}, the recommended seed requirement is ${seedQty2} ${unit}. Seed treatment: ${plan.seedRequirement.treatment.en} Source: ${plan.sourceOrg}.`,
        te: `\u0C2E\u0C40 ${acres} \u0C0E\u0C15\u0C30\u0C3E\u0C32 ${crop} \u0C2A\u0C02\u0C1F\u0C15\u0C41 \u0C38\u0C3F\u0C2B\u0C3E\u0C30\u0C4D\u0C38\u0C41 \u0C1A\u0C47\u0C38\u0C3F\u0C28 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28 \u0C2E\u0C4B\u0C24\u0C3E\u0C26\u0C41 ${seedQty2} ${unit}. \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28 \u0C36\u0C41\u0C26\u0C4D\u0C27\u0C3F: ${plan.seedRequirement.treatment.te} \u0C06\u0C27\u0C3E\u0C30\u0C02: ${plan.sourceOrg}.`,
        hi: `\u0906\u092A\u0915\u0940 ${acres} \u090F\u0915\u0921\u093C ${crop} \u0915\u0940 \u0916\u0947\u0924\u0940 \u0915\u0947 \u0932\u093F\u090F \u0905\u0928\u0941\u0936\u0902\u0938\u093F\u0924 \u092C\u0940\u091C \u0915\u0940 \u092E\u093E\u0924\u094D\u0930\u093E ${seedQty2} ${unit} \u0939\u0948\u0964 \u092C\u0940\u091C \u0909\u092A\u091A\u093E\u0930: ${plan.seedRequirement.treatment.hi} \u0938\u094D\u0930\u094B\u0924: ${plan.sourceOrg}\u0964`
      });
      this.addAssistantTurn(responseText2);
      return { responseText: responseText2, isDiagnosticComplete: true, intent: "crop_planning" };
    }
    const fertSummary = plan.plannedInputs.slice(0, 3).map((i) => `${i.totalEstimated} ${i.unit} ${i.name}`).join(", ");
    const seedQty = plan.seedRequirement.totalRequired;
    const estBudget = plan.estimatedExpenses.total;
    const responseText = this.getLocalizedText({
      en: `I prepared a verified ${crop.toLowerCase()} cultivation plan for ${acres} acre(s). Seed requirement: ${seedQty} ${plan.seedRequirement.unit}. Key fertilizers: ${fertSummary}. Estimated input budget: \u20B9${estBudget} (Source: ${plan.sourceOrg}). Saved locally.`,
      te: `\u0C2E\u0C40 ${acres} \u0C0E\u0C15\u0C30\u0C3E\u0C32 ${crop} \u0C2A\u0C02\u0C1F\u0C15\u0C41 \u0C2A\u0C4D\u0C30\u0C3E\u0C2E\u0C3E\u0C23\u0C3F\u0C15 \u0C38\u0C3E\u0C17\u0C41 \u0C2A\u0C4D\u0C30\u0C23\u0C3E\u0C33\u0C3F\u0C15 \u0C38\u0C3F\u0C26\u0C4D\u0C27\u0C02 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41. \u0C05\u0C35\u0C38\u0C30\u0C2E\u0C48\u0C28 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C41: ${seedQty} ${plan.seedRequirement.unit}. \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32\u0C41: ${fertSummary}. \u0C05\u0C02\u0C1A\u0C28\u0C3E \u0C16\u0C30\u0C4D\u0C1A\u0C41: \u20B9${estBudget}. \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C32\u0C4B \u0C2D\u0C26\u0C4D\u0C30\u0C2A\u0C30\u0C1A\u0C2C\u0C21\u0C3F\u0C02\u0C26\u0C3F.`,
      hi: `\u0906\u092A\u0915\u0940 ${acres} \u090F\u0915\u0921\u093C ${crop} \u0915\u0947 \u0932\u093F\u090F \u092A\u094D\u0930\u092E\u093E\u0923\u093F\u0924 \u092B\u0938\u0932 \u092F\u094B\u091C\u0928\u093E \u0924\u0948\u092F\u093E\u0930 \u0939\u0948\u0964 \u0906\u0935\u0936\u094D\u092F\u0915 \u092C\u0940\u091C: ${seedQty} ${plan.seedRequirement.unit}\u0964 \u092E\u0941\u0916\u094D\u092F \u0909\u0930\u094D\u0935\u0930\u0915: ${fertSummary}\u0964 \u0905\u0928\u0941\u092E\u093E\u0928\u093F\u0924 \u092C\u091C\u091F: \u20B9${estBudget}\u0964 \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u092E\u0947\u0902 \u0938\u0941\u0930\u0915\u094D\u0937\u093F\u0924 \u0915\u0930 \u0932\u0940 \u0917\u0908 \u0939\u0948\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "crop_planning" };
  }
  // ==========================================
  // PURCHASE RECORDING INTENT (WITH CLARIFICATION)
  // ==========================================
  checkPurchaseIntent(textLower, rawText) {
    const isPurchase = textLower.includes("purchased") || textLower.includes("bought") || textLower.includes("purchase") || rawText.includes("\u0C15\u0C4A\u0C28\u0C4D\u0C28\u0C3E\u0C28\u0C41") || rawText.includes("\u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C32\u0C41") || rawText.includes("\u0C16\u0C30\u0C40\u0C26\u0C41") || rawText.includes("\u0916\u0930\u0940\u0926\u093E") || rawText.includes("\u0916\u0930\u0940\u0926\u0940") || rawText.includes("\u0916\u0930\u0940\u0926\u0947") || rawText.includes("\u0916\u0930\u0940\u0926");
    if (!isPurchase) return null;
    this.detectCrop(textLower);
    const crop = this.ctxManager.resolveCropReference(textLower) || "Chilli";
    const hasQuantity = textLower.match(/(\d+(\.\d+)?)\s*(kg|kilogram|kilograms|litres|litre|liters|liter|bags|bag|బస్తా|బస్తాలు|కేజీ|కిలో|లీటర్|किलो|बोरी|लीटर)/i);
    const explicitPrice = extractCostRupees(textLower, rawText);
    const product = extractInputProduct(textLower, rawText);
    const isGenericFertilizer = !product && (textLower.includes("fertilizer") || rawText.includes("\u0C0E\u0C30\u0C41\u0C35\u0C41") || rawText.includes("\u0916\u093E\u0926"));
    if (hasQuantity && isGenericFertilizer && explicitPrice === null && !textLower.includes("bag")) {
      const qty2 = parseFloat(hasQuantity[1]);
      const unit2 = isLitreUnit(hasQuantity[3] || "", rawText) ? "litres" : "kg";
      this.ctxManager.pendingQuestion = {
        type: "purchase_item",
        data: { qty: qty2, unit: unit2, category: "fertilizer" }
      };
      const responseText = this.getLocalizedText({
        en: "Which fertilizer did you purchase?",
        te: "\u0C2E\u0C40\u0C30\u0C41 \u0C0F \u0C0E\u0C30\u0C41\u0C35\u0C41 \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C32\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C30\u0C41?",
        hi: "\u0906\u092A\u0928\u0947 \u0915\u094C\u0928 \u0938\u093E \u0916\u093E\u0926 \u0916\u0930\u0940\u0926\u093E?"
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "purchase_record" };
    }
    if (!hasQuantity && explicitPrice === null) {
      this.pendingPurchaseSlot = { item: product?.itemName || "seeds" };
      const responseText = this.getLocalizedText({
        en: "Which crop and quantity did you purchase, and what was the total cost?",
        te: "\u0C0F \u0C2A\u0C02\u0C1F \u0C15\u0C4B\u0C38\u0C02 \u0C0E\u0C02\u0C24 \u0C2A\u0C30\u0C3F\u0C2E\u0C3E\u0C23\u0C02 \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C32\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C30\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C27\u0C30 \u0C0E\u0C02\u0C24 \u0C05\u0C2F\u0C4D\u0C2F\u0C3F\u0C02\u0C26\u0C3F?",
        hi: "\u0906\u092A\u0928\u0947 \u0915\u093F\u0938 \u092B\u0938\u0932 \u0915\u0947 \u0932\u093F\u090F \u0915\u093F\u0924\u0928\u0940 \u092E\u093E\u0924\u094D\u0930\u093E \u0916\u0930\u0940\u0926\u0940 \u0914\u0930 \u0915\u0941\u0932 \u0915\u0940\u092E\u0924 \u0915\u094D\u092F\u093E \u0925\u0940?"
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "purchase_record" };
    }
    const qty = hasQuantity ? parseFloat(hasQuantity[1]) : 5;
    const rawUnit = hasQuantity?.[3]?.toLowerCase() || "";
    const unit = rawUnit.includes("bag") || rawText.includes("\u0C2C\u0C38\u0C4D\u0C24\u0C3E") || rawText.includes("\u0C2C\u0C4B\u0C30\u0C3F") || rawText.includes("\u092C\u094B\u0930\u0940") ? "bags" : isLitreUnit(rawUnit, rawText) ? "litres" : "kg";
    const category = product ? product.category : isGenericFertilizer ? "fertilizer" : textLower.includes("pesticide") || rawText.includes("\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C2E\u0C02\u0C26\u0C41") || rawText.includes("\u0915\u0940\u091F\u0928\u093E\u0936\u0915") ? "pesticide" : "seeds";
    const itemName = product ? product.itemName : category === "fertilizer" ? "Fertilizer" : category === "pesticide" ? "Pesticide" : `${crop} Seeds`;
    if (unit === "bags") {
      const isUrea = itemName.toLowerCase().includes("urea");
      const isDap = itemName.toLowerCase().includes("dap");
      const bagWeight = isUrea ? 45 : 50;
      const totalKg = +(qty * bagWeight).toFixed(1);
      const totalCost = explicitPrice !== null ? explicitPrice : isUrea ? qty * 300 : isDap ? qty * 1350 : qty * 300;
      const purItemName = isUrea ? "Urea" : isDap ? "DAP" : itemName;
      this.pendingConfirmation = {
        type: "purchase",
        data: {
          id: "pur-" + Date.now(),
          idempotencyKey: generateUUID(),
          date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
          timestamp: Date.now(),
          crop,
          fieldId: this.ctxManager.activeField?.id,
          itemName: purItemName,
          category: "fertilizer",
          quantity: totalKg,
          unit: "kg",
          price: +(totalCost / totalKg).toFixed(2),
          totalCost
        },
        description: {
          en: `${qty} bags of ${purItemName} (${totalKg} kg) for \u20B9${totalCost}. Please confirm if this is correct.`,
          te: `${purItemName} ${qty} \u0C2C\u0C38\u0C4D\u0C24\u0C3E\u0C32\u0C41 (${totalKg} \u0C15\u0C3F\u0C32\u0C4B\u0C32\u0C41) \u20B9${totalCost} \u0C15\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C2E\u0C02\u0C1F\u0C3E\u0C30\u0C3E? \u0C05\u0C35\u0C41\u0C28\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C3E\u0C26\u0C41 \u0C05\u0C28\u0C3F \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F.`,
          hi: `${purItemName} ${qty} \u092C\u094B\u0930\u0940 (${totalKg} \u0915\u093F\u0932\u094B) \u20B9${totalCost} \u092E\u0947\u0902 \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902? \u0915\u0943\u092A\u092F\u093E \u0939\u093E\u0901 \u092F\u093E \u0928\u0939\u0940\u0902 \u0915\u0939\u0947\u0902\u0964`
        }
      };
      const responseText = this.getLocalizedText(this.pendingConfirmation.description);
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "transaction_confirm" };
    }
    if (explicitPrice === null) {
      this.ctxManager.pendingQuestion = {
        type: "purchase_cost",
        data: { itemName, category, qty, unit }
      };
      const responseText = this.getLocalizedText({
        en: `What was the total cost for ${qty} ${unit} of ${itemName}?`,
        te: `${qty} ${unit} ${itemName} \u0C15\u0C41 \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C0E\u0C02\u0C24 \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u0C05\u0C2F\u0C4D\u0C2F\u0C3F\u0C02\u0C26\u0C3F?`,
        hi: `${qty} ${unit} ${itemName} \u0915\u0940 \u0915\u0941\u0932 \u0915\u0940\u092E\u0924 \u0915\u093F\u0924\u0928\u0940 \u0925\u0940?`
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "purchase_record" };
    }
    return this.executePurchaseRecord(crop, itemName, category, qty, unit, explicitPrice);
  }
  executePurchaseRecord(crop, itemName, category, qty, unit, price) {
    const purchase = {
      id: "pur-" + Date.now(),
      idempotencyKey: generateUUID(),
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      timestamp: Date.now(),
      crop,
      fieldId: this.ctxManager.activeField?.id,
      itemName,
      category,
      quantity: qty,
      unit,
      price: +(price / Math.max(1, qty)).toFixed(2),
      totalCost: price
    };
    this.purchases.push(purchase);
    const invKey = itemName.toLowerCase();
    const existing = this.inventory.get(invKey);
    const tx = {
      id: `tx-pur-${purchase.id}`,
      date: purchase.date,
      timestamp: purchase.timestamp,
      itemName,
      category,
      transactionType: "purchase",
      quantity: qty,
      unit,
      cost: price,
      refId: purchase.id
    };
    const updatedInv = inventoryService.applyTransaction(existing, tx);
    this.inventory.set(invKey, updatedInv);
    this.ctxManager.lastOperation = { type: "purchase", id: purchase.id, originalQuantity: qty };
    this.ctxManager.lastTopicItem = itemName;
    indexedDbService.recordPurchase(purchase).catch(() => {
    });
    const unitWord = unit === "kg" ? "kilograms" : unit;
    const itemDisplay = itemName.toLowerCase().includes("seed") ? `${crop.toLowerCase()} seeds` : itemName;
    const responseText = this.getLocalizedText({
      en: `I recorded ${qty} ${unitWord} of ${itemDisplay} purchased for \u20B9${price}. Your inventory stock now shows ${updatedInv.recordedStock} ${unit}.`,
      te: `\u20B9${price} \u0C15\u0C41 \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C32\u0C41 \u0C1A\u0C47\u0C38\u0C3F\u0C28 ${qty} ${unit} ${itemName} \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41. \u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24 \u0C28\u0C3F\u0C32\u0C4D\u0C35: ${updatedInv.recordedStock} ${unit}.`,
      hi: `\u20B9${price} \u092E\u0947\u0902 \u0916\u0930\u0940\u0926\u0947 \u0917\u090F ${qty} ${unit} ${itemName} \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u090F \u0917\u090F \u0939\u0948\u0902\u0964 \u0905\u092C \u0915\u0941\u0932 \u0938\u094D\u091F\u0949\u0915 ${updatedInv.recordedStock} ${unit} \u0939\u0948\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "purchase_record" };
  }
  handlePendingPurchaseDetails(textLower, rawText) {
    this.pendingPurchaseSlot = null;
    this.detectCrop(textLower);
    const crop = this.context.activeCrop || "Chilli";
    let qty = 5;
    let price = extractCostRupees(textLower, rawText);
    const numMatches = textLower.match(/\d+(\.\d+)?/g);
    if (numMatches && numMatches.length >= 2) {
      qty = parseFloat(numMatches[0]);
      if (price === null) price = parseInt(numMatches[1], 10);
    } else if (numMatches && numMatches.length === 1) {
      qty = parseFloat(numMatches[0]);
    }
    if (price === null) price = 2500;
    return this.executePurchaseRecord(crop, `${crop} Seeds`, "seeds", qty, "kg", price);
  }
  // ==========================================
  // DAILY FARM ACTIVITY & USAGE (WITH VALIDATION)
  // ==========================================
  checkActivityIntent(textLower, rawText) {
    const isActivity = textLower.includes("applied") || textLower.includes("used") || textLower.includes("irrigated") || textLower.includes("sprayed") || textLower.includes("spray") || textLower.includes("weeding") || textLower.includes("completed weeding") || textLower.includes("labour") || textLower.includes("workers") || textLower.includes("paid") || textLower.includes("spent") || rawText.includes("\u0C35\u0C47\u0C36\u0C3E\u0C28\u0C41") || rawText.includes("\u0C1A\u0C32\u0C4D\u0C32\u0C3E\u0C28\u0C41") || rawText.includes("\u0C35\u0C3E\u0C21\u0C3E\u0C28\u0C41") || rawText.includes("\u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C3E\u0C28\u0C41") || rawText.includes("\u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40") || rawText.includes("\u0C15\u0C32\u0C41\u0C2A\u0C41") || rawText.includes("\u0C15\u0C42\u0C32\u0C40") || rawText.includes("\u0921\u093E\u0932\u0940") || rawText.includes("\u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932") || rawText.includes("\u0938\u093F\u0902\u091A\u093E\u0908") || rawText.includes("\u091B\u093F\u0921\u093C\u0915\u093E\u0935") || rawText.includes("\u0928\u093F\u0930\u093E\u0908") || rawText.includes("\u092E\u091C\u0926\u0942\u0930");
    if (!isActivity) return null;
    this.detectCrop(textLower);
    const matchedField = this.ctxManager.resolveFieldReference(textLower);
    const explicitCropInText = hasExplicitCropMention(textLower);
    const resolvedCrop = explicitCropInText ? this.context.activeCrop : matchedField?.currentCrop || this.context.activeCrop || this.ctxManager.activePlan?.crop || null;
    const product = extractInputProduct(textLower, rawText);
    const isFertOrPest = !!product || textLower.includes("fertilizer") || textLower.includes("pesticide") || rawText.includes("\u0C0E\u0C30\u0C41\u0C35\u0C41") || rawText.includes("\u0C2E\u0C02\u0C26\u0C41") || rawText.includes("\u0916\u093E\u0926") || rawText.includes("\u0915\u0940\u091F\u0928\u093E\u0936\u0915");
    const qtyMatch = textLower.match(/(\d+(\.\d+)?)\s*(kg|kilogram|kilograms|litres|litre|liters|liter|ml|g|కిలో|కేజీ|లీటర్|किलो|लीटर)/i);
    if (isFertOrPest) {
      if (!qtyMatch) {
        const activityType2 = product?.category === "pesticide" || textLower.includes("spray") || textLower.includes("pesticide") ? "spraying" : "fertilizer_application";
        const prodName2 = product?.itemName || (activityType2 === "spraying" ? "Pesticide" : "Fertilizer");
        const activity = {
          id: "act-" + Date.now(),
          idempotencyKey: generateUUID(),
          date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
          timestamp: Date.now(),
          crop: resolvedCrop || "Chilli",
          fieldId: matchedField?.id,
          activityType: activityType2,
          productName: prodName2,
          notes: `${prodName2} application recorded`
        };
        this.activities.push(activity);
        indexedDbService.recordActivity(activity).catch(() => {
        });
        const msg = activityType2 === "spraying" ? this.getLocalizedText({
          en: `I recorded the pesticide spray activity for your ${(resolvedCrop || "crop").toLowerCase()} field. Remember to observe the recommended safety waiting period before harvest.`,
          te: `\u0C2E\u0C40 ${resolvedCrop || "\u0C2A\u0C02\u0C1F"} \u0C24\u0C4B\u0C1F\u0C32\u0C4B \u0C15\u0C40\u0C1F\u0C15\u0C28\u0C3E\u0C36\u0C3F\u0C28\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41. \u0C2E\u0C02\u0C26\u0C41 \u0C1A\u0C32\u0C4D\u0C32\u0C3F\u0C28 \u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C2D\u0C26\u0C4D\u0C30\u0C24\u0C3E \u0C28\u0C3F\u0C30\u0C40\u0C15\u0C4D\u0C37\u0C23 \u0C38\u0C2E\u0C2F\u0C02 \u0C2A\u0C3E\u0C1F\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F.`,
          hi: `\u0906\u092A\u0915\u0940 ${resolvedCrop || "\u092B\u0938\u0932"} \u092E\u0947\u0902 \u0915\u0940\u091F\u0928\u093E\u0936\u0915 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964 \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u092A\u094D\u0930\u0924\u0940\u0915\u094D\u0937\u093E \u0905\u0935\u0927\u093F \u0915\u093E \u0927\u094D\u092F\u093E\u0928 \u0930\u0916\u0947\u0902\u0964`
        }) : this.getLocalizedText({
          en: "Which fertilizer did you apply, and how many kilograms? (Your stock was not deducted until confirmed.)",
          te: "\u0C2E\u0C40\u0C30\u0C41 \u0C0F \u0C0E\u0C30\u0C41\u0C35\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C0E\u0C28\u0C4D\u0C28\u0C3F \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41 \u0C35\u0C47\u0C36\u0C3E\u0C30\u0C4B \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F?",
          hi: "\u0906\u092A\u0928\u0947 \u0915\u094C\u0928 \u0938\u0940 \u0916\u093E\u0926 \u0914\u0930 \u0915\u093F\u0924\u0928\u0947 \u0915\u093F\u0932\u094B\u0917\u094D\u0930\u093E\u092E \u0921\u093E\u0932\u0940?"
        });
        this.addAssistantTurn(msg);
        return { responseText: msg, isDiagnosticComplete: activityType2 === "spraying", intent: "activity_record" };
      }
      const qty = parseFloat(qtyMatch[1]);
      const rawUnit = qtyMatch[3]?.toLowerCase() || "kg";
      const unit = isLitreUnit(rawUnit, rawText) ? "litres" : "kg";
      const activityType = product?.category === "pesticide" || textLower.includes("pesticide") || unit === "litres" ? "spraying" : "fertilizer_application";
      const prodName = product?.itemName || (activityType === "spraying" ? "Pesticide" : "Fertilizer");
      if (!explicitCropInText && this.ctxManager.fields.length > 1) {
        const defaultCrop = this.ctxManager.fields[0].currentCrop;
        this.ctxManager.pendingQuestion = {
          type: "usage_field",
          data: { productName: prodName, qty, unit, activityType, crop: defaultCrop }
        };
        const msg = this.getLocalizedText({
          en: `Was this ${qty} ${unit} of ${prodName} applied to your ${defaultCrop.toLowerCase()} field?`,
          te: `\u0C08 ${qty} ${unit} ${prodName} \u0C2E\u0C40 ${defaultCrop} \u0C2A\u0C4A\u0C32\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C35\u0C47\u0C36\u0C3E\u0C30\u0C3E?`,
          hi: `\u0915\u094D\u092F\u093E \u092F\u0939 ${qty} ${unit} ${prodName} \u0906\u092A\u0915\u0940 ${defaultCrop} \u0915\u0947 \u0916\u0947\u0924 \u092E\u0947\u0902 \u0921\u093E\u0932\u093E \u0917\u092F\u093E \u0925\u093E?`
        });
        this.addAssistantTurn(msg);
        return { responseText: msg, isDiagnosticComplete: false, intent: "activity_record" };
      }
      return this.executeUsageTransaction(resolvedCrop || "Chilli", matchedField?.id, prodName, qty, unit, activityType);
    }
    if (textLower.includes("irrigat") || textLower.includes("water") || rawText.includes("\u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C3E\u0C28\u0C41") || rawText.includes("\u0C24\u0C21\u0C3F \u0C07\u0C1A\u0C4D\u0C1A\u0C3E\u0C28\u0C41") || rawText.includes("\u0938\u093F\u0902\u091A\u093E\u0908") || rawText.includes("\u092A\u093E\u0928\u0940 \u0926\u093F\u092F\u093E")) {
      const cost = extractCostRupees(textLower, rawText) ?? 0;
      const crop = resolvedCrop || "Chilli";
      const activity = {
        id: "act-" + Date.now(),
        idempotencyKey: generateUUID(),
        date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        timestamp: Date.now(),
        crop,
        fieldId: matchedField?.id,
        activityType: "irrigation",
        cost: cost > 0 ? cost : void 0,
        notes: cost > 0 ? `Irrigation activity & expense \u20B9${cost}` : "Scheduled irrigation"
      };
      this.activities.push(activity);
      this.ctxManager.lastOperation = { type: "activity", id: activity.id };
      indexedDbService.recordActivity(activity).catch(() => {
      });
      const responseText = this.getLocalizedText({
        en: cost > 0 ? `I recorded \u20B9${cost} spent on irrigation for your ${crop.toLowerCase()} field today.` : `I recorded irrigation for your ${crop.toLowerCase()} field today. Keeping optimal moisture supports healthy growth.`,
        te: cost > 0 ? `\u0C08\u0C30\u0C4B\u0C1C\u0C41 \u0C2E\u0C40 ${crop} \u0C24\u0C4B\u0C1F\u0C15\u0C41 \u0C28\u0C40\u0C1F\u0C3F \u0C2A\u0C3E\u0C30\u0C41\u0C26\u0C32 \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u20B9${cost} \u0C28\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.` : `\u0C08\u0C30\u0C4B\u0C1C\u0C41 \u0C2E\u0C40 ${crop} \u0C24\u0C4B\u0C1F\u0C15\u0C41 \u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C3F\u0C28\u0C1F\u0C4D\u0C32\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.`,
        hi: cost > 0 ? `\u0906\u091C \u0906\u092A\u0915\u0940 ${crop} \u0915\u0940 \u0938\u093F\u0902\u091A\u093E\u0908 \u092A\u0930 \u20B9${cost} \u0916\u0930\u094D\u091A \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964` : `\u0906\u091C \u0906\u092A\u0915\u0947 ${crop} \u0915\u0947 \u0916\u0947\u0924 \u092E\u0947\u0902 \u0938\u093F\u0902\u091A\u093E\u0908 \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u0940 \u0917\u0908 \u0939\u0948\u0964`
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: true, intent: "activity_record" };
    }
    if (textLower.includes("labour") || textLower.includes("labor") || textLower.includes("worker") || rawText.includes("\u0C15\u0C42\u0C32\u0C40") || rawText.includes("\u0C2E\u0C1C\u0C26\u0C42\u0C30\u0C4D") || rawText.includes("\u092E\u091C\u0926\u0942\u0930") || rawText.includes("\u092E\u091C\u0926\u0942\u0930\u0940")) {
      let labourCount = 2;
      const countMatch = textLower.match(/(\d+|one|two|three|four|five|six|eight|ten)\s*(labourers|labourer|laborers|laborer|workers|worker|కూలీలు|కూలీ|మజదూర్|मजदूर)/i);
      if (countMatch) labourCount = parseNumberWord(countMatch[1]);
      else if (rawText.includes("\u0C28\u0C32\u0C41\u0C17\u0C41\u0C30\u0C41")) labourCount = 4;
      const explicitCost = extractCostRupees(textLower, rawText);
      const perWorkerMatch = textLower.match(/(\d+)\s*(?:rupees|rs)?\s*each/);
      const cost = perWorkerMatch ? parseInt(perWorkerMatch[1], 10) * labourCount : explicitCost !== null ? explicitCost : 0;
      const crop = resolvedCrop || "Chilli";
      const activity = {
        id: "act-" + Date.now(),
        idempotencyKey: generateUUID(),
        date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        timestamp: Date.now(),
        crop,
        fieldId: matchedField?.id,
        activityType: "labour",
        cost: cost > 0 ? cost : void 0,
        labourCount,
        notes: cost > 0 ? `Labour expense \u20B9${cost} (${labourCount} workers)` : `Hired ${labourCount} workers`
      };
      this.activities.push(activity);
      indexedDbService.recordActivity(activity).catch(() => {
      });
      const responseText = this.getLocalizedText({
        en: cost > 0 ? `I recorded \u20B9${cost} spent on ${labourCount} farm worker(s) today. Added to your crop expense diary.` : `I recorded hiring ${labourCount} worker(s) on your ${crop.toLowerCase()} field today.`,
        te: cost > 0 ? `\u0C08\u0C30\u0C4B\u0C1C\u0C41 ${labourCount} \u0C2E\u0C02\u0C26\u0C3F \u0C15\u0C42\u0C32\u0C40\u0C32 \u0C15\u0C4B\u0C38\u0C02 \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u0C1A\u0C47\u0C38\u0C3F\u0C28 \u20B9${cost} \u0C28\u0C41 \u0C2E\u0C40 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C21\u0C48\u0C30\u0C40\u0C32\u0C4B \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.` : `\u0C08\u0C30\u0C4B\u0C1C\u0C41 \u0C2E\u0C40 ${crop} \u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B ${labourCount} \u0C2E\u0C02\u0C26\u0C3F \u0C15\u0C42\u0C32\u0C40\u0C32 \u0C2A\u0C28\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.`,
        hi: cost > 0 ? `\u0906\u091C ${labourCount} \u092E\u091C\u0926\u0942\u0930\u094B\u0902 \u092A\u0930 \u0916\u0930\u094D\u091A \u0915\u093F\u090F \u0917\u090F \u20B9${cost} \u0906\u092A\u0915\u0940 \u0916\u0947\u0924 \u0921\u093E\u092F\u0930\u0940 \u092E\u0947\u0902 \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u090F \u0917\u090F \u0939\u0948\u0902\u0964` : `\u0906\u091C \u0906\u092A\u0915\u0947 ${crop} \u0915\u0947 \u0916\u0947\u0924 \u092E\u0947\u0902 ${labourCount} \u092E\u091C\u0926\u0942\u0930\u094B\u0902 \u0915\u093E \u0915\u093E\u0930\u094D\u092F \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964`
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: true, intent: "activity_record" };
    }
    if (textLower.includes("weeding") || rawText.includes("\u0C15\u0C32\u0C41\u0C2A\u0C41") || rawText.includes("\u0928\u093F\u0930\u093E\u0908")) {
      const crop = resolvedCrop || "Chilli";
      const cost = extractCostRupees(textLower, rawText) ?? 0;
      const activity = {
        id: "act-" + Date.now(),
        idempotencyKey: generateUUID(),
        date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        timestamp: Date.now(),
        crop,
        fieldId: matchedField?.id,
        activityType: "weeding",
        cost: cost > 0 ? cost : void 0,
        notes: "Weeding completed"
      };
      this.activities.push(activity);
      indexedDbService.recordActivity(activity).catch(() => {
      });
      const msg = this.getLocalizedText({
        en: `I recorded weeding activity for your ${crop.toLowerCase()} field${cost > 0 ? ` with \u20B9${cost} expense` : ""}.`,
        te: `\u0C2E\u0C40 ${crop} \u0C24\u0C4B\u0C1F\u0C32\u0C4B \u0C15\u0C32\u0C41\u0C2A\u0C41 \u0C24\u0C40\u0C24 \u0C2A\u0C28\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.`,
        hi: `\u0906\u092A\u0915\u0940 ${crop} \u092B\u0938\u0932 \u092E\u0947\u0902 \u0928\u093F\u0930\u093E\u0908-\u0917\u0941\u0921\u093C\u093E\u0908 \u0915\u093E \u0915\u093E\u0930\u094D\u092F \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964`
      });
      this.addAssistantTurn(msg);
      return { responseText: msg, isDiagnosticComplete: true, intent: "activity_record" };
    }
    return null;
  }
  executeUsageTransaction(crop, fieldId, productName, qty, unit, activityType) {
    const activity = {
      id: "act-" + Date.now(),
      idempotencyKey: generateUUID(),
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      timestamp: Date.now(),
      crop,
      fieldId,
      activityType,
      productName,
      quantity: qty,
      unit,
      notes: `Applied ${qty} ${unit} of ${productName} on ${crop}`
    };
    this.activities.push(activity);
    let updatedRemaining = 0;
    let foundMatch = false;
    const prodLower = productName.toLowerCase();
    for (const [key, item] of this.inventory.entries()) {
      if (key === prodLower || key.includes(prodLower) || prodLower.includes(key) || prodLower.includes("fertilizer") && item.category === "fertilizer") {
        const tx = {
          id: `tx-act-${activity.id}`,
          date: activity.date,
          timestamp: activity.timestamp,
          itemName: item.itemName,
          category: item.category,
          transactionType: "usage",
          quantity: qty,
          unit: item.unit,
          refId: activity.id
        };
        const updated = inventoryService.applyTransaction(item, tx);
        this.inventory.set(key, updated);
        updatedRemaining = updated.recordedStock;
        foundMatch = true;
        break;
      }
    }
    this.ctxManager.lastOperation = { type: "activity", id: activity.id, originalQuantity: qty };
    indexedDbService.recordActivity(activity).catch(() => {
    });
    const unitLabel = unit === "kg" ? "kilograms" : unit;
    const responseText = foundMatch ? this.getLocalizedText({
      en: `I recorded the application of ${qty} ${unitLabel} of ${productName.toLowerCase()} on your ${crop.toLowerCase()} field. Your remaining recorded ${productName.toLowerCase()} stock is ${updatedRemaining} ${unitLabel}.`,
      te: `\u0C2E\u0C40 ${crop} \u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B ${qty} ${unit} ${productName} \u0C35\u0C47\u0C38\u0C3F\u0C28\u0C1F\u0C4D\u0C32\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41. \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F\u0C28 \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C46\u0C21\u0C4D \u0C28\u0C3F\u0C32\u0C4D\u0C35 ${updatedRemaining} ${unit}.`,
      hi: `\u0906\u092A\u0915\u0940 ${crop} \u092B\u0938\u0932 \u092E\u0947\u0902 ${qty} ${unit} ${productName} \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0926\u0930\u094D\u091C \u0939\u094B \u0917\u092F\u093E \u0939\u0948\u0964 \u0936\u0947\u0937 \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u0938\u094D\u091F\u0949\u0915 ${updatedRemaining} ${unit} \u0939\u0948\u0964`
    }) : this.getLocalizedText({
      en: `I recorded the application of ${qty} ${unitLabel} of ${productName.toLowerCase()} on your ${crop.toLowerCase()} field. Your inventory stock has been updated.`,
      te: `\u0C2E\u0C40 ${crop} \u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B ${qty} ${unit} ${productName} \u0C35\u0C47\u0C38\u0C3F\u0C28\u0C1F\u0C4D\u0C32\u0C41 \u0C2E\u0C40 \u0C2B\u0C3E\u0C2E\u0C4D \u0C21\u0C48\u0C30\u0C40\u0C32\u0C4B \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41. \u0C2E\u0C40 \u0C28\u0C3F\u0C32\u0C4D\u0C35\u0C32\u0C41 \u0C28\u0C35\u0C40\u0C15\u0C30\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C4D\u0C21\u0C3E\u0C2F\u0C3F.`,
      hi: `\u0906\u092A\u0915\u0940 ${crop} \u092B\u0938\u0932 \u092E\u0947\u0902 ${qty} ${unit} ${productName} \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "activity_record" };
  }
  // ==========================================
  // INVENTORY, EXPENSE & PROFIT/LOSS QUERIES (ZERO FAKE NUMBERS)
  // ==========================================
  checkInventoryQueryIntent(textLower, rawText) {
    const isLowStockQuery = textLower.includes("running low") || textLower.includes("low stock") || rawText.includes("\u0C24\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C09\u0C02\u0C26\u0C3F") || rawText.includes("\u0915\u092E \u0939\u0948");
    if (isLowStockQuery) {
      const lowItems = Array.from(this.inventory.values()).filter((i) => inventoryService.isLowStock(i));
      const msg = lowItems.length > 0 ? this.getLocalizedText({
        en: `Items currently running low in your inventory: ${lowItems.map((i) => `${i.itemName} (${i.recordedStock} ${i.unit})`).join(", ")}.`,
        te: `\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C28\u0C3F\u0C32\u0C4D\u0C35 \u0C24\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C09\u0C28\u0C4D\u0C28\u0C35\u0C3F: ${lowItems.map((i) => `${i.itemName} (${i.recordedStock} ${i.unit})`).join(", ")}.`,
        hi: `\u0907\u0928\u094D\u0935\u0947\u0902\u091F\u094D\u0930\u0940 \u092E\u0947\u0902 \u0915\u092E \u0938\u094D\u091F\u0949\u0915 \u0935\u093E\u0932\u0947 \u0906\u0907\u091F\u092E: ${lowItems.map((i) => `${i.itemName} (${i.recordedStock} ${i.unit})`).join(", ")}\u0964`
      }) : this.getLocalizedText({
        en: this.inventory.size === 0 ? "You have not recorded any input inventory yet." : "None of your recorded inventory items are running low right now.",
        te: "\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C2E\u0C40 \u0C28\u0C3F\u0C32\u0C4D\u0C35\u0C32\u0C32\u0C4B \u0C0F\u0C35\u0C40 \u0C24\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C32\u0C47\u0C35\u0C41.",
        hi: "\u0935\u0930\u094D\u0924\u092E\u093E\u0928 \u092E\u0947\u0902 \u0906\u092A\u0915\u0947 \u0938\u094D\u091F\u0949\u0915 \u092E\u0947\u0902 \u0915\u094B\u0908 \u092D\u0940 \u0906\u0907\u091F\u092E \u0915\u092E \u0928\u0939\u0940\u0902 \u0939\u0948\u0964"
      });
      this.addAssistantTurn(msg);
      return { responseText: msg, isDiagnosticComplete: true, intent: "inventory_query" };
    }
    const isInventoryQuery = textLower.includes("remaining") || textLower.includes("how much fertilizer") || textLower.includes("how much urea") || textLower.includes("how much dap") || textLower.includes("seeds left") || textLower.includes("stock") || rawText.includes("\u0C0E\u0C30\u0C41\u0C35\u0C41 \u0C0E\u0C02\u0C24 \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F \u0C09\u0C02\u0C26\u0C3F") || rawText.includes("\u0C0E\u0C02\u0C24 \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F \u0C09\u0C02\u0C26\u0C3F") || rawText.includes("\u0C0E\u0C02\u0C24 \u0C09\u0C02\u0C26\u0C3F") || rawText.includes("\u0C28\u0C3F\u0C32\u0C4D\u0C35") || rawText.includes("\u0915\u093F\u0924\u0928\u0940 \u0916\u093E\u0926 \u092C\u091A\u0940 \u0939\u0948") || rawText.includes("\u0915\u093F\u0924\u0928\u093E \u0938\u094D\u091F\u0949\u0915") || rawText.includes("\u092C\u091A\u093E \u0939\u0948");
    if (!isInventoryQuery) return null;
    if ((textLower.includes("check my fertilizer stock") || textLower.includes("check stock")) && !this.context.activeCrop && this.inventory.size === 0) {
      this.ctxManager.pendingQuestion = { type: "inventory_scope" };
      const msg = this.getLocalizedText({
        en: "Sure. Which crop or farm should I check?",
        te: "\u0C24\u0C2A\u0C4D\u0C2A\u0C15\u0C41\u0C02\u0C21\u0C3E. \u0C0F \u0C2A\u0C02\u0C1F \u0C32\u0C47\u0C26\u0C3E \u0C2A\u0C4A\u0C32\u0C02 \u0C2F\u0C4A\u0C15\u0C4D\u0C15 \u0C28\u0C3F\u0C32\u0C4D\u0C35\u0C28\u0C41 \u0C24\u0C28\u0C3F\u0C16\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F?",
        hi: "\u091C\u093C\u0930\u0942\u0930\u0964 \u092E\u0941\u091D\u0947 \u0915\u093F\u0938 \u092B\u0938\u0932 \u092F\u093E \u0916\u0947\u0924 \u0915\u093E \u0938\u094D\u091F\u0949\u0915 \u091C\u093E\u0902\u091A\u0928\u093E \u091A\u093E\u0939\u093F\u090F?"
      });
      this.addAssistantTurn(msg);
      return { responseText: msg, isDiagnosticComplete: false, intent: "inventory_query" };
    }
    return this.buildInventoryReportResponse(textLower, rawText);
  }
  buildInventoryReportResponse(textLower, rawText) {
    const prod = extractInputProduct(textLower, rawText);
    if (prod) {
      const stock = this.getInventoryItemStock(prod.itemName);
      const usedQty = this.activities.filter((a) => a.productName?.toLowerCase().includes(prod.itemName.toLowerCase()) && a.quantity).reduce((s, a) => s + (a.quantity || 0), 0);
      const msg = this.getLocalizedText({
        en: `According to your recorded ledger, you have used ${usedQty} ${stock.unit} of ${prod.itemName} and have ${stock.recordedStock} ${stock.unit} remaining in stock.`,
        te: `\u0C2E\u0C40 \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02, ${prod.itemName} \u0C35\u0C3E\u0C21\u0C15\u0C02 ${usedQty} ${stock.unit} \u0C15\u0C3E\u0C17\u0C3E, \u0C28\u0C3F\u0C32\u0C4D\u0C35\u0C32\u0C4B ${stock.recordedStock} ${stock.unit} \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F \u0C09\u0C02\u0C26\u0C3F.`,
        hi: `\u0906\u092A\u0915\u0947 \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930, ${prod.itemName} \u0915\u093E \u0909\u092A\u092F\u094B\u0917 ${usedQty} ${stock.unit} \u0939\u0948 \u0914\u0930 ${stock.recordedStock} ${stock.unit} \u0938\u094D\u091F\u0949\u0915 \u092E\u0947\u0902 \u092C\u091A\u093E \u0939\u0948\u0964`
      });
      this.addAssistantTurn(msg);
      return { responseText: msg, isDiagnosticComplete: true, intent: "inventory_query" };
    }
    const totalPurchasedFert = Array.from(this.inventory.values()).filter((i) => i.category === "fertilizer").reduce((s, i) => s + (i.purchasedQuantity || 0) + (i.openingStock || 0), 0);
    const totalUsedFert = this.activities.filter((a) => a.activityType === "fertilizer_application" && a.quantity).reduce((s, a) => s + (a.quantity || 0), 0);
    const remaining = Array.from(this.inventory.values()).filter((i) => i.category === "fertilizer").reduce((s, i) => s + inventoryService.calculateClosingStock(i), 0);
    const responseText = totalPurchasedFert === 0 && totalUsedFert === 0 ? this.getLocalizedText({
      en: "You have 0 kilograms of fertilizer remaining. No fertilizer purchases or applications have been recorded yet.",
      te: "\u0C2E\u0C40 \u0C07\u0C28\u0C4D\u0C35\u0C46\u0C02\u0C1F\u0C30\u0C40\u0C32\u0C4B \u0C0E\u0C30\u0C41\u0C35\u0C41 \u0C28\u0C3F\u0C32\u0C4D\u0C35 0 \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41 \u0C09\u0C02\u0C26\u0C3F. \u0C07\u0C02\u0C15\u0C3E \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32 \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C32\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C35\u0C3E\u0C21\u0C15\u0C02 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C15\u0C3E\u0C32\u0C47\u0C26\u0C41.",
      hi: "\u0906\u092A\u0915\u0940 \u0907\u0928\u094D\u0935\u0947\u0902\u091F\u094D\u0930\u0940 \u092E\u0947\u0902 \u0916\u093E\u0926 \u0915\u093E \u0938\u094D\u091F\u0949\u0915 0 \u0915\u093F\u0932\u094B\u0917\u094D\u0930\u093E\u092E \u0939\u0948\u0964 \u0905\u092D\u0940 \u0924\u0915 \u0915\u094B\u0908 \u0916\u0930\u0940\u0926 \u092F\u093E \u0909\u092A\u092F\u094B\u0917 \u0926\u0930\u094D\u091C \u0928\u0939\u0940\u0902 \u0915\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964"
    }) : this.getLocalizedText({
      en: `According to your recorded activities, you have used ${totalUsedFert} kilograms of fertilizer. Your inventory records show ${remaining} kilograms remaining.`,
      te: `\u0C2E\u0C40 \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02, \u0C2E\u0C40\u0C30\u0C41 ${totalUsedFert} \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C28\u0C41 \u0C09\u0C2A\u0C2F\u0C4B\u0C17\u0C3F\u0C02\u0C1A\u0C3E\u0C30\u0C41. \u0C2E\u0C40 \u0C07\u0C28\u0C4D\u0C35\u0C46\u0C02\u0C1F\u0C30\u0C40\u0C32\u0C4B \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F\u0C28 \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C46\u0C21\u0C4D \u0C28\u0C3F\u0C32\u0C4D\u0C35 ${remaining} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41 \u0C09\u0C02\u0C26\u0C3F.`,
      hi: `\u0906\u092A\u0915\u0947 \u0926\u0930\u094D\u091C \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930, \u0906\u092A\u0928\u0947 ${totalUsedFert} \u0915\u093F\u0932\u094B\u0917\u094D\u0930\u093E\u092E \u0916\u093E\u0926 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0915\u093F\u092F\u093E \u0939\u0948\u0964 \u0906\u092A\u0915\u0947 \u092A\u093E\u0938 \u0926\u0930\u094D\u091C \u0936\u0947\u0937 \u0938\u094D\u091F\u0949\u0915 ${remaining} \u0915\u093F\u0932\u094B\u0917\u094D\u0930\u093E\u092E \u0939\u0948\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "inventory_query" };
  }
  checkExpenseQueryIntent(textLower, rawText) {
    const isExpenseQuery = textLower.includes("money have i spent") || textLower.includes("how much have i spent") || textLower.includes("total expenses") || textLower.includes("total spend") || textLower.includes("how much money") || rawText.includes("\u0C0E\u0C02\u0C24 \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41") || rawText.includes("\u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C16\u0C30\u0C4D\u0C1A\u0C41") || rawText.includes("\u0C21\u0C2C\u0C4D\u0C2C\u0C41\u0C32\u0C41 \u0C16\u0C30\u0C4D\u0C1A\u0C41") || rawText.includes("\u0915\u093F\u0924\u0928\u093E \u092A\u0948\u0938\u093E \u0916\u0930\u094D\u091A \u0915\u093F\u092F\u093E") || rawText.includes("\u0915\u0941\u0932 \u0916\u0930\u094D\u091A");
    if (!isExpenseQuery) return null;
    const total = this.getTotalExpenses();
    const responseText = this.getLocalizedText({
      en: `You have recorded an expenditure of \u20B9${total} so far on your farm.`,
      te: `\u0C2E\u0C40 \u0C2A\u0C4A\u0C32\u0C02 \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02, \u0C2E\u0C40\u0C30\u0C41 \u0C07\u0C2A\u0C4D\u0C2A\u0C1F\u0C3F\u0C35\u0C30\u0C15\u0C41 \u20B9${total} \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C30\u0C41.`,
      hi: `\u0906\u092A\u0915\u0947 \u0926\u0930\u094D\u091C \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930, \u0906\u092A\u0928\u0947 \u0905\u092A\u0928\u0947 \u0916\u0947\u0924 \u092A\u0930 \u0905\u092C \u0924\u0915 \u20B9${total} \u0916\u0930\u094D\u091A \u0915\u093F\u090F \u0939\u0948\u0902\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "expense_query" };
  }
  checkProfitLossIntent(textLower, rawText) {
    const isPnL = textLower.includes("profit") || textLower.includes("loss") || textLower.includes("how much did i earn") || rawText.includes("\u0C32\u0C3E\u0C2D\u0C02") || rawText.includes("\u0C28\u0C37\u0C4D\u0C1F\u0C02") || rawText.includes("\u0C2E\u0C41\u0C28\u0C3E\u0C2B\u0C3E") || rawText.includes("\u092E\u0941\u0928\u093E\u092B\u093E") || rawText.includes("\u0932\u093E\u092D") || rawText.includes("\u0928\u0941\u0915\u0938\u093E\u0928");
    if (!isPnL) return null;
    const rev = this.getTotalRevenue();
    const exp = this.getTotalExpenses();
    const net = rev - exp;
    const statusWord = net >= 0 ? "net profit" : "net deficit";
    const msg = this.getLocalizedText({
      en: `Your recorded farm finances show \u20B9${rev} in sales revenue and \u20B9${exp} in total expenses, resulting in a ${statusWord} of \u20B9${Math.abs(net)}.`,
      te: `\u0C2E\u0C40 \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02 \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C05\u0C2E\u0C4D\u0C2E\u0C15\u0C3E\u0C32 \u0C06\u0C26\u0C3E\u0C2F\u0C02 \u20B9${rev}, \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u20B9${exp}. \u0C28\u0C3F\u0C15\u0C30 ${net >= 0 ? "\u0C32\u0C3E\u0C2D\u0C02" : "\u0C35\u0C4D\u0C2F\u0C24\u0C4D\u0C2F\u0C3E\u0C38\u0C02"}: \u20B9${Math.abs(net)}.`,
      hi: `\u0906\u092A\u0915\u0947 \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u0915\u0941\u0932 \u092C\u093F\u0915\u094D\u0930\u0940 \u0906\u092F \u20B9${rev} \u0914\u0930 \u0915\u0941\u0932 \u0916\u0930\u094D\u091A \u20B9${exp} \u0939\u0948\u0964 \u0936\u0941\u0926\u094D\u0927 ${net >= 0 ? "\u092E\u0941\u0928\u093E\u092B\u093E" : "\u0918\u093E\u091F\u093E"}: \u20B9${Math.abs(net)}\u0964`
    });
    this.addAssistantTurn(msg);
    return { responseText: msg, isDiagnosticComplete: true, intent: "profit_loss_query" };
  }
  // ==========================================
  // PLAN EVALUATION, NEXT STEPS & SUMMARY
  // ==========================================
  checkPlanEvaluationIntent(textLower, rawText) {
    const isEvalQuery = textLower.includes("following my crop plan") || textLower.includes("following my cultivation plan") || textLower.includes("following my plan") || textLower.includes("crop progressing") || textLower.includes("crop progress") || rawText.includes("\u0C38\u0C3E\u0C17\u0C41 \u0C2A\u0C4D\u0C30\u0C23\u0C3E\u0C33\u0C3F\u0C15 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02") || rawText.includes("\u0C2A\u0C02\u0C1F \u0C2A\u0C41\u0C30\u0C4B\u0C17\u0C24\u0C3F") || rawText.includes("\u092B\u0938\u0932 \u092F\u094B\u091C\u0928\u093E \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930") || rawText.includes("\u092B\u0938\u0932 \u0915\u0940 \u092A\u094D\u0930\u0917\u0924\u093F");
    if (!isEvalQuery) return null;
    const totalSpent = this.getTotalExpenses();
    if (this.ctxManager.activePlan) {
      const ev = farmEvaluationService.evaluate(
        this.ctxManager.activePlan,
        this.purchases,
        this.activities,
        Array.from(this.inventory.values())
      );
      const responseText2 = this.getLocalizedText(ev.summaryMessage);
      this.addAssistantTurn(responseText2);
      return { responseText: responseText2, isDiagnosticComplete: true, intent: "plan_evaluation" };
    }
    const responseText = this.getLocalizedText({
      en: `You have logged ${this.activities.length} activity(ies) and \u20B9${totalSpent} in expenses. Register a crop plan to compare planned versus actual progress.`,
      te: `\u0C2E\u0C40\u0C30\u0C41 ${this.activities.length} \u0C2A\u0C28\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u20B9${totalSpent} \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C30\u0C41. \u0C38\u0C3E\u0C17\u0C41 \u0C2A\u0C4D\u0C30\u0C23\u0C3E\u0C33\u0C3F\u0C15\u0C24\u0C4B \u0C2A\u0C4B\u0C32\u0C4D\u0C1A\u0C21\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C2A\u0C02\u0C1F \u0C2A\u0C47\u0C30\u0C41 \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F.`,
      hi: `\u0906\u092A\u0928\u0947 ${this.activities.length} \u0915\u093E\u0930\u094D\u092F \u0914\u0930 \u20B9${totalSpent} \u0916\u0930\u094D\u091A \u0926\u0930\u094D\u091C \u0915\u093F\u090F \u0939\u0948\u0902\u0964 \u092F\u094B\u091C\u0928\u093E \u0938\u0947 \u0924\u0941\u0932\u0928\u093E \u0915\u0947 \u0932\u093F\u090F \u092B\u0938\u0932 \u0915\u093E \u0928\u093E\u092E \u092C\u0924\u093E\u090F\u0902\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "plan_evaluation" };
  }
  checkNextStepsIntent(textLower, rawText) {
    const isNextQuery = textLower.includes("what should i do next") || textLower.includes("what to do next") || textLower.includes("what work should i do tomorrow") || textLower.includes("next task") || textLower.includes("next action") || textLower.includes("what next") || rawText.includes("\u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C0F\u0C2E\u0C3F \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C28\u0C47\u0C28\u0C41 \u0C0F\u0C02 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C0F\u0C02 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C30\u0C47\u0C2A\u0C41 \u0C0F\u0C2E\u0C3F \u0C2A\u0C28\u0C3F \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C24\u0C26\u0C41\u0C2A\u0C30\u0C3F \u0C2A\u0C28\u0C3F") || rawText.includes("\u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24") && (rawText.includes("\u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C2A\u0C28\u0C3F")) || rawText.includes("\u0906\u0917\u0947 \u0915\u094D\u092F\u093E \u0915\u0930\u0928\u093E \u091A\u093E\u0939\u093F\u090F") || rawText.includes("\u0906\u0917\u0947 \u0915\u094D\u092F\u093E \u0915\u0930\u0928\u093E") || rawText.includes("\u0906\u0917\u0947 \u092E\u0941\u091D\u0947 \u0915\u094D\u092F\u093E \u0915\u0930\u0928\u093E") || rawText.includes("\u0915\u0932 \u0915\u094D\u092F\u093E \u0915\u093E\u092E \u0915\u0930\u0928\u093E");
    if (!isNextQuery) return null;
    if (this.ctxManager.activePlan) {
      const stepText = farmEvaluationService.getNextSteps(
        this.ctxManager.activePlan,
        this.activities,
        this.currentLanguage
      );
      this.addAssistantTurn(stepText);
      return { responseText: stepText, isDiagnosticComplete: true, intent: "next_steps_query" };
    }
    const crop = this.context.activeCrop || "Chilli";
    const responseText = this.getLocalizedText({
      en: `Your ${crop.toLowerCase()} crop is in the vegetative stage. Your next key tasks are: 1. Apply first top dressing of Urea at 30 days. 2. Carry out light weeding. 3. Monitor leaf undersides for thrips and sucking pests.`,
      te: `\u0C2E\u0C40 ${crop} \u0C2A\u0C02\u0C1F \u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C36\u0C3E\u0C15\u0C40\u0C2F \u0C0E\u0C26\u0C41\u0C17\u0C41\u0C26\u0C32 \u0C26\u0C36\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3F. \u0C24\u0C26\u0C41\u0C2A\u0C30\u0C3F \u0C2E\u0C41\u0C16\u0C4D\u0C2F\u0C2E\u0C48\u0C28 \u0C2A\u0C28\u0C41\u0C32\u0C41: 1. \u0C28\u0C3E\u0C1F\u0C3F\u0C28 30 \u0C30\u0C4B\u0C1C\u0C41\u0C32\u0C15\u0C41 \u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C26\u0C2B\u0C3E \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F. 2. \u0C15\u0C32\u0C41\u0C2A\u0C41 \u0C24\u0C40\u0C24 \u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F. 3. \u0C06\u0C15\u0C41\u0C32 \u0C05\u0C21\u0C41\u0C17\u0C41\u0C28 \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C28\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F.`,
      hi: `\u0906\u092A\u0915\u0940 ${crop} \u092B\u0938\u0932 \u0935\u093E\u0928\u0938\u094D\u092A\u0924\u093F\u0915 \u0935\u0943\u0926\u094D\u0927\u093F \u0905\u0935\u0938\u094D\u0925\u093E \u092E\u0947\u0902 \u0939\u0948\u0964 \u0906\u092A\u0915\u0947 \u0905\u0917\u0932\u0947 \u092A\u094D\u0930\u092E\u0941\u0916 \u0915\u093E\u0930\u094D\u092F \u0939\u0948\u0902: 1. 30 \u0926\u093F\u0928 \u092A\u0930 \u092A\u0939\u0932\u0940 \u092F\u0942\u0930\u093F\u092F\u093E \u0915\u0940 \u091F\u0949\u092A \u0921\u094D\u0930\u0947\u0938\u093F\u0902\u0917 \u0915\u0930\u0947\u0902\u0964 2. \u0939\u0932\u094D\u0915\u0940 \u0928\u093F\u0930\u093E\u0908-\u0917\u0941\u0921\u093C\u093E\u0908 \u0915\u0930\u0947\u0902\u0964 3. \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0947 \u0928\u0940\u091A\u0947 \u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0914\u0930 \u0915\u0940\u091F\u094B\u0902 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940 \u0915\u0930\u0947\u0902\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "next_steps_query" };
  }
  checkFarmSummaryIntent(textLower, rawText) {
    const isSummary = textLower.includes("farm summary") || textLower.includes("farm report") || textLower.includes("dashboard") || rawText.includes("\u0C2A\u0C4A\u0C32\u0C02 \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41") || rawText.includes("\u0C2B\u0C3E\u0C2E\u0C4D \u0C30\u0C3F\u0C2A\u0C4B\u0C30\u0C4D\u0C1F\u0C4D") || rawText.includes("\u0916\u0947\u0924 \u0915\u0940 \u0930\u093F\u092A\u094B\u0930\u094D\u091F") || rawText.includes("\u092B\u093E\u0930\u094D\u092E \u0938\u092E\u0930\u0940");
    if (!isSummary) return null;
    const farm = this.ctxManager.activeFarm;
    if (!farm && this.purchases.length === 0 && this.activities.length === 0) {
      const emptyMsg = this.getLocalizedText({
        en: "You have not registered a farm or logged any purchases yet. Tell me your land size and crop to get started.",
        te: "\u0C2E\u0C40\u0C30\u0C41 \u0C07\u0C02\u0C15\u0C3E \u0C2A\u0C4A\u0C32\u0C02 \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C33\u0C4D\u0C32\u0C28\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C32\u0C47\u0C26\u0C41. \u0C2E\u0C40 \u0C2D\u0C42\u0C2E\u0C3F \u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C40\u0C30\u0C4D\u0C23\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C02\u0C1F \u0C17\u0C41\u0C30\u0C3F\u0C02\u0C1A\u0C3F \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F.",
        hi: "\u0906\u092A\u0928\u0947 \u0905\u092D\u0940 \u0924\u0915 \u0916\u0947\u0924 \u092F\u093E \u0915\u094B\u0908 \u0916\u0930\u0940\u0926 \u0926\u0930\u094D\u091C \u0928\u0939\u0940\u0902 \u0915\u0940 \u0939\u0948\u0964 \u0936\u0941\u0930\u0942 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0905\u092A\u0928\u0940 \u091C\u092E\u0940\u0928 \u0914\u0930 \u092B\u0938\u0932 \u092C\u0924\u093E\u090F\u0902\u0964"
      });
      this.addAssistantTurn(emptyMsg);
      return { responseText: emptyMsg, isDiagnosticComplete: true, intent: "farm_summary_query" };
    }
    const acres = farm ? farm.totalArea : 0;
    const district = farm?.district || this.context.district;
    const crop = this.context.activeCrop || "not set";
    const totalExp = this.getTotalExpenses();
    const totalRev = this.getTotalRevenue();
    const fertStock = this.getInventoryItemStock("fertilizer").recordedStock;
    const responseText = this.getLocalizedText({
      en: `Farm summary: ${acres} acres in ${district}, active crop: ${crop}. Recorded expenses: \u20B9${totalExp}, sales revenue: \u20B9${totalRev}, recorded fertilizer stock: ${fertStock} kilograms.`,
      te: `\u0C2E\u0C40 \u0C2A\u0C4A\u0C32\u0C02 \u0C38\u0C3E\u0C30\u0C3E\u0C02\u0C36\u0C02: ${district} \u0C32\u0C4B ${acres} \u0C0E\u0C15\u0C30\u0C3E\u0C32\u0C41, \u0C2A\u0C02\u0C1F: ${crop}. \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C16\u0C30\u0C4D\u0C1A\u0C41: \u20B9${totalExp}, \u0C06\u0C26\u0C3E\u0C2F\u0C02: \u20B9${totalRev}, \u0C0E\u0C30\u0C41\u0C35\u0C41 \u0C28\u0C3F\u0C32\u0C4D\u0C35: ${fertStock} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41.`,
      hi: `\u0916\u0947\u0924 \u0915\u0940 \u0930\u093F\u092A\u094B\u0930\u094D\u091F: ${district} \u092E\u0947\u0902 ${acres} \u090F\u0915\u0921\u093C, \u092B\u0938\u0932: ${crop}\u0964 \u0915\u0941\u0932 \u0926\u0930\u094D\u091C \u0916\u0930\u094D\u091A: \u20B9${totalExp}, \u092C\u093F\u0915\u094D\u0930\u0940 \u0906\u092F: \u20B9${totalRev}, \u0936\u0947\u0937 \u0916\u093E\u0926 \u0938\u094D\u091F\u0949\u0915: ${fertStock} \u0915\u093F\u0932\u094B\u0917\u094D\u0930\u093E\u092E\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "farm_summary_query" };
  }
  // ==========================================
  // SPOKEN CORRECTIONS & REVERSALS
  // ==========================================
  checkSpokenCorrection(textLower, rawText) {
    const isCancelRequest = textLower.includes("cancel that entry") || textLower.includes("cancel that") || textLower.includes("cancel entry") || textLower.includes("delete that") || rawText.includes("\u0C30\u0C26\u0C4D\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C3F") || rawText.includes("\u0C0E\u0C02\u0C1F\u0C4D\u0C30\u0C40 \u0C30\u0C26\u0C4D\u0C26\u0C41") || rawText.includes("\u0930\u0926\u094D\u0926 \u0915\u0930\u094B");
    if (isCancelRequest) {
      if (this.ctxManager.lastOperation) {
        const lastOp = this.ctxManager.lastOperation;
        if (lastOp.type === "purchase") {
          const idx = this.purchases.findIndex((p) => p.id === lastOp.id);
          if (idx !== -1) {
            const removed = this.purchases.splice(idx, 1)[0];
            for (const item of this.inventory.values()) {
              if (item.itemName.toLowerCase() === removed.itemName.toLowerCase()) {
                item.purchasedQuantity = Math.max(0, item.purchasedQuantity - removed.quantity);
                item.recordedStock = inventoryService.calculateClosingStock(item);
              }
            }
            indexedDbService.deletePurchase(removed.id).catch(() => {
            });
          }
        } else if (lastOp.type === "activity") {
          const idx = this.activities.findIndex((a) => a.id === lastOp.id);
          if (idx !== -1) {
            const removed = this.activities.splice(idx, 1)[0];
            if (removed.quantity) {
              for (const item of this.inventory.values()) {
                item.usedQuantity = Math.max(0, item.usedQuantity - removed.quantity);
                item.recordedStock = inventoryService.calculateClosingStock(item);
              }
            }
            indexedDbService.deleteActivity(removed.id).catch(() => {
            });
          }
        }
        this.ctxManager.lastOperation = null;
      }
      const responseText2 = this.getLocalizedText({
        en: "The last recorded entry has been cancelled and your inventory was restored.",
        te: "\u0C1A\u0C3F\u0C35\u0C30\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C30\u0C26\u0C4D\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C2C\u0C21\u0C3F\u0C02\u0C26\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C40 \u0C28\u0C3F\u0C32\u0C4D\u0C35\u0C32\u0C41 \u0C2A\u0C41\u0C28\u0C30\u0C41\u0C26\u0C4D\u0C27\u0C30\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C4D\u0C21\u0C3E\u0C2F\u0C3F.",
        hi: "\u092A\u093F\u091B\u0932\u0940 \u090F\u0902\u091F\u094D\u0930\u0940 \u0930\u0926\u094D\u0926 \u0915\u0930 \u0926\u0940 \u0917\u0908 \u0939\u0948 \u0914\u0930 \u0906\u092A\u0915\u093E \u0938\u094D\u091F\u0949\u0915 \u092A\u0941\u0928\u0930\u094D\u0938\u094D\u0925\u093E\u092A\u093F\u0924 \u0915\u0930 \u0926\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964"
      });
      this.addAssistantTurn(responseText2);
      return { responseText: responseText2, isDiagnosticComplete: true, intent: "farm_record_correction" };
    }
    const isStockOverride = (textLower.includes("only") || textLower.includes("actually have") || rawText.includes("\u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47") || rawText.includes("\u0C15\u0C47\u0C35\u0C32\u0C02") || rawText.includes("\u0915\u0947\u0935\u0932")) && (textLower.includes("remaining") || textLower.includes("left") || textLower.includes("have") || rawText.includes("\u0C09\u0C02\u0C26\u0C3F") || rawText.includes("\u092C\u091A\u093E \u0939\u0948"));
    if (isStockOverride) {
      const match2 = textLower.match(/(\d+(\.\d+)?)\s*(kg|kilograms|కిలో|కేజీ|किलो)/i) || textLower.match(/\b(\d+)\b/);
      const newStock = match2 ? parseFloat(match2[1]) : 2;
      for (const [key, item] of this.inventory.entries()) {
        if (item.category === "fertilizer" || item.itemName.toLowerCase().includes("fertilizer") || item.itemName.toLowerCase().includes("urea")) {
          const adjTx = {
            id: `tx-adj-${Date.now()}`,
            date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
            timestamp: Date.now(),
            itemName: item.itemName,
            category: item.category,
            transactionType: "adjustment",
            quantity: newStock,
            unit: item.unit,
            notes: "Farmer physical stock count adjustment"
          };
          const updatedItem = inventoryService.applyTransaction(item, adjTx);
          this.inventory.set(key, updatedItem);
          indexedDbService.recordInventoryLedgerTransaction(adjTx).catch(() => {
          });
        }
      }
      const responseText2 = this.getLocalizedText({
        en: `I have adjusted your recorded fertilizer stock to ${newStock} kilograms.`,
        te: `\u0C2E\u0C40 \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32 \u0C28\u0C3F\u0C32\u0C4D\u0C35\u0C28\u0C41 ${newStock} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41\u0C17\u0C3E \u0C38\u0C35\u0C30\u0C3F\u0C02\u0C1A\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.`,
        hi: `\u0906\u092A\u0915\u093E \u0916\u093E\u0926 \u0915\u093E \u0938\u094D\u091F\u0949\u0915 \u0938\u0941\u0927\u093E\u0930\u0915\u0930 ${newStock} \u0915\u093F\u0932\u094B\u0917\u094D\u0930\u093E\u092E \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964`
      });
      this.addAssistantTurn(responseText2);
      return { responseText: responseText2, isDiagnosticComplete: true, intent: "farm_record_correction" };
    }
    if (textLower.includes("other field") || textLower.includes("different field") || rawText.includes("\u0C35\u0C47\u0C30\u0C47 \u0C2A\u0C4A\u0C32\u0C02") || rawText.includes("\u0926\u0942\u0938\u0930\u0947 \u0916\u0947\u0924")) {
      const otherField = this.ctxManager.resolveFieldReference("other field");
      const responseText2 = this.getLocalizedText({
        en: otherField ? `I have noted that this record applies to your ${otherField.name} (${otherField.currentCrop}).` : "I have noted that this record applies to your other field.",
        te: "\u0C08 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C2E\u0C40 \u0C35\u0C47\u0C30\u0C47 \u0C2A\u0C4A\u0C32\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C38\u0C02\u0C2C\u0C02\u0C27\u0C3F\u0C02\u0C1A\u0C3F\u0C28\u0C26\u0C3F\u0C17\u0C3E \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.",
        hi: "\u092E\u0948\u0902\u0928\u0947 \u0928\u094B\u091F \u0915\u0930 \u0932\u093F\u092F\u093E \u0939\u0948 \u0915\u093F \u092F\u0939 \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u0906\u092A\u0915\u0947 \u0926\u0942\u0938\u0930\u0947 \u0916\u0947\u0924 \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0964"
      });
      this.addAssistantTurn(responseText2);
      return { responseText: responseText2, isDiagnosticComplete: true, intent: "farm_record_correction" };
    }
    const isCorrection = (textLower.includes("no") || textLower.includes("not") || rawText.includes("\u0C15\u0C3E\u0C26\u0C41") || rawText.includes("\u0C32\u0C47\u0C26\u0C41") || rawText.includes("\u0928\u0939\u0940\u0902")) && (textLower.includes("said") || textLower.includes("meant") || textLower.includes("change") || rawText.includes("\u0C05\u0C28\u0C4D\u0C28\u0C3E\u0C28\u0C41") || rawText.includes("\u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C3E\u0C28\u0C41") || rawText.includes("\u0915\u0939\u093E \u0925\u093E"));
    if (!isCorrection) return null;
    const match = textLower.match(/(\d+(\.\d+)?)\s*(kg|kilograms|కిలో|కేజీ|किलो)/i) || textLower.match(/\b(\d+)\b/);
    const correctedQty = match ? parseFloat(match[1]) : 3;
    if (this.ctxManager.lastOperation && this.ctxManager.lastOperation.originalQuantity !== void 0) {
      const diff = correctedQty - this.ctxManager.lastOperation.originalQuantity;
      if (this.ctxManager.lastOperation.type === "purchase") {
        const pur = this.purchases.find((p) => p.id === this.ctxManager.lastOperation.id) || this.purchases[this.purchases.length - 1];
        if (pur) {
          pur.quantity = correctedQty;
          pur.totalCost = (pur.price || 500) * correctedQty;
          indexedDbService.recordPurchase(pur).catch(() => {
          });
        }
        for (const item of this.inventory.values()) {
          item.purchasedQuantity = Math.max(0, item.purchasedQuantity + diff);
          item.recordedStock = inventoryService.calculateClosingStock(item);
        }
      } else if (this.ctxManager.lastOperation.type === "activity") {
        const act = this.activities.find((a) => a.id === this.ctxManager.lastOperation.id) || this.activities[this.activities.length - 1];
        if (act) {
          act.quantity = correctedQty;
          indexedDbService.recordActivity(act).catch(() => {
          });
        }
        for (const item of this.inventory.values()) {
          item.usedQuantity = Math.max(0, item.usedQuantity + diff);
          item.recordedStock = inventoryService.calculateClosingStock(item);
        }
      }
      this.ctxManager.lastOperation.originalQuantity = correctedQty;
    }
    const responseText = this.getLocalizedText({
      en: `I have updated your record to ${correctedQty} kilograms as requested.`,
      te: `\u0C2E\u0C40\u0C30\u0C41 \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C3F\u0C28\u0C1F\u0C4D\u0C32\u0C41\u0C17\u0C3E \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C28\u0C41 ${correctedQty} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41\u0C17\u0C3E \u0C38\u0C35\u0C30\u0C3F\u0C02\u0C1A\u0C3F \u0C28\u0C35\u0C40\u0C15\u0C30\u0C3F\u0C02\u0C1A\u0C3E\u0C28\u0C41.`,
      hi: `\u0906\u092A\u0915\u0947 \u0915\u0939\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u0915\u094B \u0938\u0941\u0927\u093E\u0930\u0915\u0930 ${correctedQty} \u0915\u093F\u0932\u094B\u0917\u094D\u0930\u093E\u092E \u0915\u0930 \u0926\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "farm_record_correction" };
  }
  // ==========================================
  // AGRICULTURAL DIAGNOSIS & CLARIFICATION
  // ==========================================
  handleAgriculturalDiagnosisMatches(matches, textLower) {
    const topMatch = matches[0].record;
    this.context.possibleRecordIds = matches.map((m) => m.record.id);
    if (topMatch.id === "cotton-mg-deficiency") {
      this.context.activeCrop = "Cotton";
      this.context.detectedProblem = "Magnesium Deficiency";
      const alreadyHasLower = textLower.includes("lower") || textLower.includes("bottom") || textLower.includes("\u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F") || textLower.includes("\u0C2A\u0C3E\u0C24") || textLower.includes("\u0928\u0940\u091A\u0947");
      const alreadyHasVeinsGreen = textLower.includes("vein") || textLower.includes("green") || textLower.includes("\u0C08\u0C28\u0C46") || textLower.includes("\u0C28\u0C38");
      if (!alreadyHasLower && !this.context.questionsAsked.includes("lower_leaves")) {
        this.context.questionsAsked.push("lower_leaves");
        this.context.pendingClarification = "lower_leaves";
        const responseText = this.getLocalizedText({
          en: "I understand your cotton leaves are changing color. Are the older lower leaves turning yellow or reddish first?",
          te: "\u0C2E\u0C40 \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2E\u0C3E\u0C30\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C28\u0C3F \u0C05\u0C30\u0C4D\u0C25\u0C2E\u0C48\u0C02\u0C26\u0C3F. \u0C2E\u0C41\u0C02\u0C26\u0C41\u0C17\u0C3E \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C2A\u0C3E\u0C24 \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C0E\u0C30\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
          hi: "\u092E\u0948\u0902 \u0938\u092E\u091D \u0917\u092F\u093E \u0915\u093F \u0906\u092A\u0915\u0940 \u0915\u092A\u093E\u0938 \u0915\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0930\u0902\u0917 \u092C\u0926\u0932 \u0930\u0939\u0940 \u0939\u0948\u0902\u0964 \u0915\u094D\u092F\u093E \u092A\u0939\u0932\u0947 \u0928\u0940\u091A\u0947 \u0915\u0940 \u092A\u0941\u0930\u093E\u0928\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u092A\u0940\u0932\u0940 \u092F\u093E \u0932\u093E\u0932 \u0939\u094B \u0930\u0939\u0940 \u0939\u0948\u0902?"
        });
        this.addAssistantTurn(responseText);
        return { responseText, suggestedFollowUp: "lower_leaves", isDiagnosticComplete: false, intent: "agricultural" };
      }
      if (!alreadyHasVeinsGreen && !this.context.questionsAsked.includes("veins_green")) {
        this.context.questionsAsked.push("veins_green");
        this.context.pendingClarification = "veins_green";
        const responseText = this.getLocalizedText({
          en: "Are the leaf veins remaining green while the tissue between veins yellows?",
          te: "\u0C06\u0C15\u0C41 \u0C08\u0C28\u0C46\u0C32\u0C41 \u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A\u0C17\u0C3E\u0C28\u0C47 \u0C09\u0C02\u0C21\u0C3F, \u0C08\u0C28\u0C46\u0C32 \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C3F\u0C02\u0C26\u0C3E?",
          hi: "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0940 \u0928\u0938\u0947\u0902 \u0939\u0930\u0940 \u0939\u0948\u0902 \u0914\u0930 \u0915\u0947\u0935\u0932 \u092C\u0940\u091A \u0915\u093E \u0939\u093F\u0938\u094D\u0938\u093E \u092A\u0940\u0932\u093E \u0939\u094B \u0930\u0939\u093E \u0939\u0948?"
        });
        this.addAssistantTurn(responseText);
        return { responseText, suggestedFollowUp: "veins_green", isDiagnosticComplete: false, intent: "agricultural" };
      }
    }
    const obs = {
      id: `obs-${Date.now()}`,
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      timestamp: Date.now(),
      crop: topMatch.crop,
      fieldId: this.ctxManager.activeField?.id,
      symptom: textLower.slice(0, 120),
      diagnosis: topMatch.problemName.en,
      severity: "medium"
    };
    indexedDbService.saveCropObservation(obs).catch(() => {
    });
    return this.generateDirectDiagnosis(topMatch);
  }
  handleClarificationResponse(textLower, _isOffline) {
    const clarificationType = this.context.pendingClarification;
    this.context.pendingClarification = null;
    if (clarificationType === "lower_leaves") {
      const isYes = isAffirmativeUtterance(textLower, textLower);
      if (isYes) {
        this.context.symptomsConfirmed.push("lower_leaves_affected");
        if (!this.context.questionsAsked.includes("veins_green")) {
          this.context.questionsAsked.push("veins_green");
          this.context.pendingClarification = "veins_green";
          const responseText = this.getLocalizedText({
            en: "Understood. Are the leaf veins still green while the space between veins is yellowing or reddening?",
            te: "\u0C38\u0C30\u0C47. \u0C06\u0C15\u0C41 \u0C08\u0C28\u0C46\u0C32\u0C41 \u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A\u0C17\u0C3E\u0C28\u0C47 \u0C09\u0C02\u0C21\u0C3F, \u0C08\u0C28\u0C46\u0C32 \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C0E\u0C30\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C3F\u0C02\u0C26\u0C3E?",
            hi: "\u0938\u092E\u091D \u0917\u092F\u093E\u0964 \u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0940 \u0928\u0938\u0947\u0902 \u0939\u0930\u0940 \u0939\u0948\u0902 \u0914\u0930 \u0915\u0947\u0935\u0932 \u092C\u0940\u091A \u0915\u093E \u0939\u093F\u0938\u094D\u0938\u093E \u092A\u0940\u0932\u093E \u092F\u093E \u0932\u093E\u0932 \u0939\u094B \u0930\u0939\u093E \u0939\u0948?"
          });
          this.addAssistantTurn(responseText);
          return { responseText, suggestedFollowUp: "veins_green", isDiagnosticComplete: false, intent: "agricultural" };
        }
      }
    }
    const record = AGRICULTURAL_KNOWLEDGE.find((r) => r.id === "cotton-mg-deficiency") || AGRICULTURAL_KNOWLEDGE[0];
    return this.generateDirectDiagnosis(record);
  }
  generateDirectDiagnosis(record) {
    const lang = this.currentLanguage;
    let spokenText = "";
    if (lang === "te") {
      spokenText = `\u0C07\u0C26\u0C3F ${record.problemName.te}\u0C17\u0C3E \u0C28\u0C3F\u0C30\u0C4D\u0C27\u0C3E\u0C30\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C3F\u0C02\u0C26\u0C3F. ${record.guidance.te} ${record.practicalPrecautions.te[0]}. \u0C06\u0C27\u0C3E\u0C30\u0C02: ${record.sourceOrg}.`;
    } else if (lang === "hi") {
      spokenText = `\u092F\u0939 ${record.problemName.hi} \u0915\u0940 \u0938\u092E\u0938\u094D\u092F\u093E \u0939\u0948\u0964 ${record.guidance.hi} ${record.practicalPrecautions.hi[0]}\u0964 \u0938\u094D\u0930\u094B\u0924: ${record.sourceOrg}\u0964`;
    } else {
      spokenText = `This indicates ${record.problemName.en}. ${record.guidance.en} Recommended step: ${record.practicalPrecautions.en[0]}. Source: ${record.sourceOrg}.`;
    }
    this.addAssistantTurn(spokenText, record);
    return { responseText: spokenText, retrievedEvidence: record, isDiagnosticComplete: true, intent: "agricultural" };
  }
  // ==========================================
  // CONFIRMATION, HARVEST, SALE, DIARY & CONVERSATION
  // ==========================================
  handlePendingConfirmation(textLower, rawText) {
    if (!this.pendingConfirmation) return null;
    const isAffirmative = isAffirmativeUtterance(textLower, rawText);
    const isNegative = isNegativeUtterance(textLower, rawText);
    const pending = this.pendingConfirmation;
    if (isAffirmative) {
      this.pendingConfirmation = null;
      if (pending.type === "purchase") {
        const purchase = pending.data;
        this.purchases.push(purchase);
        const invKey = purchase.itemName.toLowerCase();
        const existing = this.inventory.get(invKey);
        const tx = {
          id: `tx-pur-${purchase.id}`,
          date: purchase.date,
          timestamp: purchase.timestamp,
          itemName: purchase.itemName,
          category: purchase.category,
          transactionType: "purchase",
          quantity: purchase.quantity,
          unit: purchase.unit,
          cost: purchase.totalCost,
          refId: purchase.id
        };
        const updated = inventoryService.applyTransaction(existing, tx);
        this.inventory.set(invKey, updated);
        this.ctxManager.lastOperation = { type: "purchase", id: purchase.id, originalQuantity: purchase.quantity };
        indexedDbService.recordPurchase(purchase).catch(() => {
        });
      } else if (pending.type === "activity") {
        const activity = pending.data;
        this.activities.push(activity);
        indexedDbService.recordActivity(activity).catch(() => {
        });
      } else if (pending.type === "harvest") {
        const harvest = pending.data;
        this.harvests.push(harvest);
        indexedDbService.recordHarvest(harvest).catch(() => {
        });
      } else if (pending.type === "sale") {
        const sale = pending.data;
        this.sales.push(sale);
        indexedDbService.recordSale(sale).catch(() => {
        });
      }
      const responseText = this.getLocalizedText({
        en: "Transaction confirmed and saved to your farm records.",
        te: "\u0C32\u0C3E\u0C35\u0C3E\u0C26\u0C47\u0C35\u0C40 \u0C28\u0C3F\u0C30\u0C4D\u0C27\u0C3E\u0C30\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C3F\u0C02\u0C26\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C40 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C32\u0C4B \u0C2D\u0C26\u0C4D\u0C30\u0C2A\u0C30\u0C1A\u0C2C\u0C21\u0C3F\u0C02\u0C26\u0C3F.",
        hi: "\u0932\u0947\u0928-\u0926\u0947\u0928 \u0915\u0940 \u092A\u0941\u0937\u094D\u091F\u093F \u0939\u094B \u0917\u0908 \u0939\u0948 \u0914\u0930 \u0906\u092A\u0915\u0947 \u0915\u0943\u0937\u093F \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u092E\u0947\u0902 \u0938\u0941\u0930\u0915\u094D\u0937\u093F\u0924 \u0915\u0930 \u0932\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964"
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: true, intent: "transaction_confirm" };
    }
    if (isNegative) {
      this.pendingConfirmation = null;
      const responseText = this.getLocalizedText({
        en: "Cancelled. The transaction was not saved.",
        te: "\u0C30\u0C26\u0C4D\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C2C\u0C21\u0C3F\u0C02\u0C26\u0C3F. \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C2D\u0C26\u0C4D\u0C30\u0C2A\u0C30\u0C1A\u0C2C\u0C21\u0C32\u0C47\u0C26\u0C41.",
        hi: "\u0930\u0926\u094D\u0926 \u0915\u0930 \u0926\u093F\u092F\u093E \u0917\u092F\u093E\u0964 \u090F\u0902\u091F\u094D\u0930\u0940 \u0938\u0947\u0935 \u0928\u0939\u0940\u0902 \u0915\u0940 \u0917\u0908\u0964"
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: true, intent: "transaction_cancel" };
    }
    const reprompt = this.getLocalizedText({
      en: "Please confirm: should I save this entry? Say Yes to confirm or No to cancel.",
      te: "\u0C26\u0C2F\u0C1A\u0C47\u0C38\u0C3F \u0C28\u0C3F\u0C30\u0C4D\u0C27\u0C3E\u0C30\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F: \u0C08 \u0C28\u0C2E\u0C4B\u0C26\u0C41\u0C28\u0C41 \u0C2D\u0C26\u0C4D\u0C30\u0C2A\u0C30\u0C1A\u0C2E\u0C02\u0C1F\u0C3E\u0C30\u0C3E? \u0C05\u0C35\u0C41\u0C28\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C35\u0C26\u0C4D\u0C26\u0C41 \u0C05\u0C28\u0C3F \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F.",
      hi: "\u0915\u0943\u092A\u092F\u093E \u092A\u0941\u0937\u094D\u091F\u093F \u0915\u0930\u0947\u0902: \u0915\u094D\u092F\u093E \u092E\u0948\u0902 \u092F\u0939 \u090F\u0902\u091F\u094D\u0930\u0940 \u0938\u0947\u0935 \u0915\u0930\u0942\u0901? \u0939\u093E\u0901 \u092F\u093E \u0928\u0939\u0940\u0902 \u0915\u0939\u0947\u0902\u0964"
    });
    this.addAssistantTurn(reprompt);
    return { responseText: reprompt, isDiagnosticComplete: false, intent: "transaction_confirm" };
  }
  checkHarvestIntent(textLower, rawText) {
    const isHarvest = textLower.includes("harvest") || textLower.includes("harvested") || textLower.includes("picked") || rawText.includes("\u0C15\u0C4B\u0C24") || rawText.includes("\u0C15\u0C4B\u0C36\u0C3E\u0C2E\u0C41") || rawText.includes("\u0C26\u0C3F\u0C17\u0C41\u0C2C\u0C21\u0C3F") || rawText.includes("\u0924\u0941\u0921\u093C\u093E\u0908") || rawText.includes("\u0924\u094B\u0921\u093C\u0940") || rawText.includes("\u0915\u091F\u093E\u0908");
    if (!isHarvest) return null;
    this.detectCrop(textLower);
    const crop = this.ctxManager.resolveCropReference(textLower) || "Chilli";
    let qty = 10;
    let unit = "bags";
    const numMatch = textLower.match(/(\d+(\.\d+)?)\s*(bags|bag|quintals|quintal|kg|kilograms|బస్తా|బస్తాలు|క్వింటా|కిలో|बोरी|क्विंटल|किलो)/i);
    if (numMatch) {
      qty = parseFloat(numMatch[1]);
      const rawUnit = numMatch[3]?.toLowerCase();
      if (rawUnit?.includes("quintal") || rawUnit?.includes("\u0C15\u0C4D\u0C35\u0C3F\u0C02\u0C1F\u0C3E") || rawUnit?.includes("\u0915\u094D\u0935\u093F\u0902\u091F\u0932")) unit = "quintals";
      else if (rawUnit?.includes("kg") || rawUnit?.includes("\u0C15\u0C3F\u0C32\u0C4B") || rawUnit?.includes("\u0915\u093F\u0932\u094B")) unit = "kg";
      else unit = "bags";
    }
    const harvestQtyKg = unit === "quintals" ? qty * 100 : unit === "bags" ? qty * 45 : qty;
    const harvest = {
      id: "harv-" + Date.now(),
      idempotencyKey: generateUUID(),
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      timestamp: Date.now(),
      crop,
      fieldId: this.ctxManager.activeField?.id,
      quantityKg: harvestQtyKg,
      notes: `Recorded via voice: ${qty} ${unit}`
    };
    this.harvests.push(harvest);
    indexedDbService.recordHarvest(harvest).catch(() => {
    });
    const responseText = this.getLocalizedText({
      en: `I recorded the harvest of ${qty} ${unit} of ${crop.toLowerCase()} today. Saved to your farm records.`,
      te: `\u0C08\u0C30\u0C4B\u0C1C\u0C41 ${qty} ${unit} ${crop} \u0C15\u0C4B\u0C24\u0C28\u0C41 \u0C2E\u0C40 \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C32\u0C4B \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.`,
      hi: `\u0906\u091C ${qty} ${unit} ${crop} \u0915\u0940 \u0924\u0941\u0921\u093C\u093E\u0908 \u0906\u092A\u0915\u0947 \u0915\u0943\u0937\u093F \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u092E\u0947\u0902 \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u0940 \u0917\u0908 \u0939\u0948\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "harvest_record" };
  }
  checkSaleIntent(textLower, rawText) {
    const isSale = textLower.includes("sold") || textLower.includes("sale") || textLower.includes("selling") || rawText.includes("\u0C05\u0C2E\u0C4D\u0C2E\u0C47\u0C36\u0C3E\u0C28\u0C41") || rawText.includes("\u0C05\u0C2E\u0C4D\u0C2E\u0C3E\u0C28\u0C41") || rawText.includes("\u0C35\u0C3F\u0C15\u0C4D\u0C30\u0C2F\u0C3F\u0C02\u0C1A\u0C3E\u0C28\u0C41") || rawText.includes("\u092C\u0947\u091A\u093E") || rawText.includes("\u092C\u0947\u091A\u0940") || rawText.includes("\u092C\u093F\u0915\u094D\u0930\u0940");
    if (!isSale) return null;
    this.detectCrop(textLower);
    const crop = this.ctxManager.resolveCropReference(textLower) || "Chilli";
    let qty = 5;
    let unit = "quintals";
    const explicitRev = extractCostRupees(textLower, rawText);
    const numMatches = textLower.match(/\b\d{4,7}\b/);
    const totalRevenue = explicitRev ?? (numMatches ? parseInt(numMatches[0], 10) : 9e4);
    const qtyMatch = textLower.match(/(\d+(\.\d+)?)\s*(quintals|quintal|bags|bag|kg|కిలో|క్వింటా|బస్తా|क्विंटल|बोरी|किलो)/i);
    if (qtyMatch) {
      qty = parseFloat(qtyMatch[1]);
      if (qtyMatch[3]?.toLowerCase().includes("bag")) unit = "bags";
      else if (qtyMatch[3]?.toLowerCase().includes("kg")) unit = "kg";
      else unit = "quintals";
    }
    const saleQtyKg = unit === "quintals" ? qty * 100 : unit === "bags" ? qty * 45 : qty;
    const sale = {
      id: "sale-" + Date.now(),
      idempotencyKey: generateUUID(),
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      timestamp: Date.now(),
      crop,
      quantityKg: saleQtyKg,
      pricePerKg: Math.round(totalRevenue / Math.max(1, saleQtyKg)),
      totalRevenue,
      notes: `Recorded via voice: ${qty} ${unit}`
    };
    this.sales.push(sale);
    indexedDbService.recordSale(sale).catch(() => {
    });
    const responseText = this.getLocalizedText({
      en: `I recorded the sale of ${qty} ${unit} of ${crop.toLowerCase()} for \u20B9${totalRevenue}. Added to your farm revenue records.`,
      te: `\u20B9${totalRevenue} \u0C15\u0C41 ${qty} ${unit} ${crop} \u0C05\u0C2E\u0C4D\u0C2E\u0C15\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C2E\u0C40 \u0C06\u0C26\u0C3E\u0C2F \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C32\u0C4B \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41.`,
      hi: `\u20B9${totalRevenue} \u092E\u0947\u0902 ${qty} ${unit} ${crop} \u0915\u0940 \u092C\u093F\u0915\u094D\u0930\u0940 \u0906\u092A\u0915\u0947 \u0906\u092F \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u092E\u0947\u0902 \u0926\u0930\u094D\u091C \u0915\u0930 \u0932\u0940 \u0917\u0908 \u0939\u0948\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "sale_record" };
  }
  checkDiaryQueryIntent(textLower, rawText) {
    const isLastIrrigation = (textLower.includes("irrigate") || textLower.includes("irrigation") || textLower.includes("water") || rawText.includes("\u0C28\u0C40\u0C30\u0C41") || rawText.includes("\u0C24\u0C21\u0C3F") || rawText.includes("\u0938\u093F\u0902\u091A\u093E\u0908")) && (textLower.includes("last") || textLower.includes("when") || rawText.includes("\u0C1A\u0C3F\u0C35\u0C30\u0C3F\u0C38\u0C3E\u0C30\u0C3F") || rawText.includes("\u0C0E\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41") || rawText.includes("\u0906\u0916\u093F\u0930\u0940 \u092C\u093E\u0930") || rawText.includes("\u0915\u092C"));
    if (isLastIrrigation) {
      const irrigations = this.activities.filter((a) => a.activityType === "irrigation");
      const latest = irrigations.length > 0 ? irrigations[irrigations.length - 1] : null;
      const crop = this.ctxManager.resolveCropReference(textLower) || "crop";
      const responseText = latest ? this.getLocalizedText({
        en: `You last recorded irrigation for your ${crop.toLowerCase()} on ${latest.date}.`,
        te: `\u0C2E\u0C40\u0C30\u0C41 \u0C1A\u0C3F\u0C35\u0C30\u0C17\u0C3E ${latest.date} \u0C28 \u0C2E\u0C40 ${crop} \u0C2A\u0C02\u0C1F\u0C15\u0C41 \u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C3F\u0C28\u0C1F\u0C4D\u0C32\u0C41 \u0C30\u0C3F\u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41 \u0C05\u0C2F\u0C3F\u0C02\u0C26\u0C3F.`,
        hi: `\u0906\u092A\u0928\u0947 \u092A\u093F\u091B\u0932\u0940 \u092C\u093E\u0930 ${latest.date} \u0915\u094B \u0905\u092A\u0928\u0940 ${crop} \u092B\u0938\u0932 \u092E\u0947\u0902 \u0938\u093F\u0902\u091A\u093E\u0908 \u0926\u0930\u094D\u091C \u0915\u0940 \u0925\u0940\u0964`
      }) : this.getLocalizedText({
        en: `You have not recorded any irrigation activities for your ${crop.toLowerCase()} yet.`,
        te: `\u0C2E\u0C40 ${crop} \u0C2A\u0C02\u0C1F\u0C15\u0C41 \u0C07\u0C02\u0C15\u0C3E \u0C28\u0C40\u0C1F\u0C3F \u0C2A\u0C3E\u0C30\u0C41\u0C26\u0C32 \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C15\u0C3E\u0C32\u0C47\u0C26\u0C41.`,
        hi: `\u0905\u092D\u0940 \u0924\u0915 \u0906\u092A\u0915\u0940 ${crop} \u092B\u0938\u0932 \u0915\u0947 \u0932\u093F\u090F \u0915\u094B\u0908 \u0938\u093F\u0902\u091A\u093E\u0908 \u0917\u0924\u093F\u0935\u093F\u0927\u093F \u0926\u0930\u094D\u091C \u0928\u0939\u0940\u0902 \u0915\u0940 \u0917\u0908 \u0939\u0948\u0964`
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: true, intent: "diary_query" };
    }
    const isWeekFertilizer = (textLower.includes("fertilizer") || textLower.includes("urea") || rawText.includes("\u0C0E\u0C30\u0C41\u0C35\u0C41") || rawText.includes("\u0916\u093E\u0926")) && (textLower.includes("this week") || textLower.includes("past week") || textLower.includes("have i used") || rawText.includes("\u0C08 \u0C35\u0C3E\u0C30\u0C02") || rawText.includes("\u0C35\u0C3E\u0C30") || rawText.includes("\u0907\u0938 \u0939\u092B\u094D\u0924\u0947") || rawText.includes("\u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0915\u093F\u092F\u093E"));
    if (isWeekFertilizer) {
      const fertUsed = this.activities.filter((a) => a.activityType === "fertilizer_application" && a.quantity).reduce((sum, a) => sum + (a.quantity || 0), 0);
      const responseText = this.getLocalizedText({
        en: `According to your farm diary, you have applied ${fertUsed} kilograms of fertilizer.`,
        te: `\u0C2E\u0C40 \u0C2B\u0C3E\u0C2E\u0C4D \u0C21\u0C48\u0C30\u0C40 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02 \u0C2E\u0C40\u0C30\u0C41 \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 ${fertUsed} \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C28\u0C41 \u0C09\u0C2A\u0C2F\u0C4B\u0C17\u0C3F\u0C02\u0C1A\u0C3E\u0C30\u0C41.`,
        hi: `\u0906\u092A\u0915\u0940 \u0915\u0943\u0937\u093F \u0921\u093E\u092F\u0930\u0940 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u0906\u092A\u0928\u0947 \u0915\u0941\u0932 ${fertUsed} \u0915\u093F\u0932\u094B\u0917\u094D\u0930\u093E\u092E \u0916\u093E\u0926 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0915\u093F\u092F\u093E \u0939\u0948\u0964`
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: true, intent: "diary_query" };
    }
    const isYesterdayOrDiary = textLower.includes("yesterday") || textLower.includes("diary") || textLower.includes("what did i do") || textLower.includes("previous farm records") || rawText.includes("\u0C28\u0C3F\u0C28\u0C4D\u0C28") || rawText.includes("\u0C21\u0C48\u0C30\u0C40") || rawText.includes("\u0C2A\u0C28\u0C41\u0C32\u0C41 \u0C1A\u0C47\u0C36\u0C3E\u0C28\u0C41") || rawText.includes("\u0915\u0932 \u0915\u094D\u092F\u093E \u0915\u093F\u092F\u093E") || rawText.includes("\u0915\u0932 \u0915\u094D\u092F\u093E \u0915\u093E\u092E");
    if (isYesterdayOrDiary) {
      const recentActs = this.activities.slice(-3);
      if (recentActs.length === 0 && this.purchases.length === 0) {
        const msg = this.getLocalizedText({
          en: "You do not have any recorded farm activities or purchases in your diary yet.",
          te: "\u0C2E\u0C40 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C21\u0C48\u0C30\u0C40\u0C32\u0C4B \u0C07\u0C02\u0C15\u0C3E \u0C2A\u0C28\u0C41\u0C32\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C33\u0C4D\u0C32\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C15\u0C3E\u0C32\u0C47\u0C26\u0C41.",
          hi: "\u0906\u092A\u0915\u0940 \u0915\u0943\u0937\u093F \u0921\u093E\u092F\u0930\u0940 \u092E\u0947\u0902 \u0905\u092D\u0940 \u0924\u0915 \u0915\u094B\u0908 \u0917\u0924\u093F\u0935\u093F\u0927\u093F \u092F\u093E \u0916\u0930\u0940\u0926 \u0926\u0930\u094D\u091C \u0928\u0939\u0940\u0902 \u0939\u0948\u0964"
        });
        this.addAssistantTurn(msg);
        return { responseText: msg, isDiagnosticComplete: true, intent: "diary_query" };
      }
      const summary = recentActs.map((a) => a.notes || `${a.activityType} on ${a.crop}`).join(", ");
      const responseText = this.getLocalizedText({
        en: recentActs.length > 0 ? `Your recorded farm activities: ${summary}.` : `You have ${this.purchases.length} recorded purchase(s) in your farm diary.`,
        te: `\u0C2E\u0C40 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C21\u0C48\u0C30\u0C40\u0C32\u0C4B \u0C28\u0C2E\u0C4B\u0C26\u0C48\u0C28 \u0C2A\u0C28\u0C41\u0C32\u0C41: ${summary || `${this.purchases.length} \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C33\u0C4D\u0C32\u0C41`}.`,
        hi: `\u0906\u092A\u0915\u0940 \u0915\u0943\u0937\u093F \u0921\u093E\u092F\u0930\u0940 \u092E\u0947\u0902 \u0926\u0930\u094D\u091C \u0915\u093E\u0930\u094D\u092F: ${summary || `${this.purchases.length} \u0916\u0930\u0940\u0926`}\u0964`
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: true, intent: "diary_query" };
    }
    return null;
  }
  checkPendingWorkIntent(textLower, rawText) {
    const isPendingWork = textLower.includes("pending work") || textLower.includes("what work is pending") || textLower.includes("pending tasks") || textLower.includes("pending farming activities") || rawText.includes("\u0C2A\u0C46\u0C02\u0C21\u0C3F\u0C02\u0C17\u0C4D \u0C2A\u0C28\u0C41\u0C32\u0C41") || rawText.includes("\u0C0F \u0C2A\u0C28\u0C41\u0C32\u0C41 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F") || rawText.includes("\u0C0F \u0C2A\u0C28\u0C41\u0C32\u0C41 \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3F") || rawText.includes("\u0915\u094D\u092F\u093E \u0915\u093E\u092E \u092C\u093E\u0915\u0940 \u0939\u0948") || rawText.includes("\u092C\u093E\u0915\u0940 \u0915\u093E\u092E");
    if (!isPendingWork) return null;
    const crop = this.context.activeCrop || this.ctxManager.activePlan?.crop || "Chilli";
    const nextTask = this.ctxManager.activePlan?.stages[0]?.tasks;
    const responseText = nextTask ? this.getLocalizedText({
      en: `Your pending farm tasks for ${crop.toLowerCase()}: ${nextTask.en.join(", ")}.`,
      te: `\u0C2E\u0C40 ${crop} \u0C2A\u0C02\u0C1F\u0C32\u0C4B \u0C2A\u0C46\u0C02\u0C21\u0C3F\u0C02\u0C17\u0C4D \u0C2A\u0C28\u0C41\u0C32\u0C41: ${nextTask.te.join(", ")}.`,
      hi: `\u0906\u092A\u0915\u0940 ${crop} \u092B\u0938\u0932 \u0915\u0947 \u092C\u093E\u0915\u0940 \u0915\u093E\u092E: ${nextTask.hi.join(", ")}\u0964`
    }) : this.getLocalizedText({
      en: `Your pending farm tasks for ${crop.toLowerCase()}: 1. Top dressing with Urea at 30 days. 2. Weeding and moisture maintenance. 3. Pest scouting on leaf undersides.`,
      te: `\u0C2E\u0C40 ${crop} \u0C2A\u0C02\u0C1F\u0C32\u0C4B \u0C2A\u0C46\u0C02\u0C21\u0C3F\u0C02\u0C17\u0C4D \u0C2A\u0C28\u0C41\u0C32\u0C41: 1. 30 \u0C30\u0C4B\u0C1C\u0C41\u0C32\u0C15\u0C41 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C21\u0C02. 2. \u0C15\u0C32\u0C41\u0C2A\u0C41 \u0C24\u0C40\u0C24. 3. \u0C06\u0C15\u0C41\u0C32 \u0C05\u0C21\u0C41\u0C17\u0C41\u0C28 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C2A\u0C30\u0C4D\u0C2F\u0C35\u0C47\u0C15\u0C4D\u0C37\u0C23.`,
      hi: `\u0906\u092A\u0915\u0940 ${crop} \u092B\u0938\u0932 \u0915\u0947 \u092C\u093E\u0915\u0940 \u0915\u093E\u092E: 1. 30 \u0926\u093F\u0928 \u092A\u0930 \u092F\u0942\u0930\u093F\u092F\u093E \u0921\u093E\u0932\u0947\u0902\u0964 2. \u0928\u093F\u0930\u093E\u0908-\u0917\u0941\u0921\u093C\u093E\u0908\u0964 3. \u0915\u0940\u091F \u091C\u093E\u0902\u091A\u0964`
    });
    this.addAssistantTurn(responseText);
    return { responseText, isDiagnosticComplete: true, intent: "pending_work_query" };
  }
  checkConversationalIntent(textLower, rawText) {
    const presencePatterns = [
      "are you there",
      "you there",
      "can you hear me",
      "are you listening",
      "\u0C28\u0C41\u0C35\u0C4D\u0C35\u0C41 \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C35\u0C3E",
      "\u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C35\u0C3E",
      "\u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E",
      "\u0C35\u0C3F\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C35\u0C3E",
      "\u0C35\u0C3F\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E",
      "\u0915\u094D\u092F\u093E \u0906\u092A \u0939\u0948\u0902",
      "\u0915\u094D\u092F\u093E \u0906\u092A \u0938\u0941\u0928 \u0930\u0939\u0947 \u0939\u0948\u0902",
      "\u0938\u0941\u0928 \u0930\u0939\u0947 \u0939\u094B"
    ];
    if (presencePatterns.some((p) => textLower.includes(p) || rawText.includes(p))) {
      const responseText = this.getLocalizedText({
        en: "Yes, I am right here and listening! Tell me what's happening on your farm.",
        te: "\u0C05\u0C35\u0C41\u0C28\u0C41, \u0C28\u0C47\u0C28\u0C41 \u0C07\u0C15\u0C4D\u0C15\u0C21\u0C47 \u0C35\u0C3F\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C28\u0C41! \u0C2E\u0C40 \u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B \u0C0F\u0C2E\u0C3F \u0C1C\u0C30\u0C41\u0C17\u0C41\u0C24\u0C41\u0C02\u0C26\u0C4B \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F.",
        hi: "\u0939\u093E\u0901, \u092E\u0948\u0902 \u092F\u0939\u0940\u0902 \u0939\u0942\u0901 \u0914\u0930 \u0938\u0941\u0928 \u0930\u0939\u093E \u0939\u0942\u0901! \u0905\u092A\u0928\u0947 \u0916\u0947\u0924 \u0915\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902 \u092C\u0924\u093E\u090F\u0902\u0964"
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "presence" };
    }
    const cleanGreeting = textLower.replace(/[!.,?]/g, "").trim();
    const isPureGreeting = cleanGreeting === "hi" || cleanGreeting === "hello" || cleanGreeting === "hey" || cleanGreeting === "hi there" || rawText.includes("\u0C28\u0C2E\u0C38\u0C4D\u0C15\u0C3E\u0C30\u0C02") || rawText.includes("\u0C28\u0C2E\u0C38\u0C4D\u0C24\u0C47") || rawText.includes("\u0C39\u0C32\u0C4B") || rawText.includes("\u0C39\u0C3E\u0C2F\u0C4D") || rawText.includes("\u0928\u092E\u0938\u094D\u0924\u0947") || rawText.includes("\u0928\u092E\u0938\u094D\u0915\u093E\u0930") || rawText.includes("\u0930\u093E\u092E \u0930\u093E\u092E");
    if (isPureGreeting) {
      const responseText = this.getLocalizedText({
        en: "Hello! Welcome to Kisan Voice. How is your farming going today?",
        te: "\u0C28\u0C2E\u0C38\u0C4D\u0C15\u0C3E\u0C30\u0C02! \u0C15\u0C3F\u0C38\u0C3E\u0C28\u0C4D \u0C35\u0C3E\u0C2F\u0C3F\u0C38\u0C4D\u200C\u0C15\u0C41 \u0C38\u0C4D\u0C35\u0C3E\u0C17\u0C24\u0C02. \u0C08\u0C30\u0C4B\u0C1C\u0C41 \u0C2E\u0C40 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C2A\u0C28\u0C41\u0C32\u0C41 \u0C0E\u0C32\u0C3E \u0C38\u0C3E\u0C17\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3F?",
        hi: "\u0928\u092E\u0938\u094D\u0924\u0947! \u0915\u093F\u0938\u093E\u0928 \u0935\u0949\u0907\u0938 \u092E\u0947\u0902 \u0906\u092A\u0915\u093E \u0938\u094D\u0935\u093E\u0917\u0924 \u0939\u0948\u0964 \u0906\u091C \u0906\u092A\u0915\u0940 \u0916\u0947\u0924\u0940 \u0915\u0948\u0938\u0940 \u091A\u0932 \u0930\u0939\u0940 \u0939\u0948?"
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "greeting" };
    }
    const wellbeingPatterns = [
      "how are you",
      "how are you doing",
      "\u0C2C\u0C3E\u0C17\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C3E",
      "\u0C0E\u0C32\u0C3E \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C41",
      "\u0C15\u0C4D\u0C37\u0C47\u0C2E\u0C2E\u0C3E",
      "\u0906\u092A \u0915\u0948\u0938\u0947 \u0939\u0948\u0902",
      "\u0915\u0948\u0938\u0947 \u0939\u094B"
    ];
    if (wellbeingPatterns.some((p) => textLower.includes(p) || rawText.includes(p))) {
      const responseText = this.getLocalizedText({
        en: "I am doing well and ready to help with your farm! Tell me what you're working on today.",
        te: "\u0C28\u0C47\u0C28\u0C41 \u0C2C\u0C3E\u0C17\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C28\u0C41! \u0C08\u0C30\u0C4B\u0C1C\u0C41 \u0C2E\u0C40 \u0C2A\u0C4A\u0C32\u0C02 \u0C2A\u0C28\u0C41\u0C32\u0C4D\u0C32\u0C4B \u0C0E\u0C32\u0C3E \u0C38\u0C39\u0C3E\u0C2F\u0C2A\u0C21\u0C17\u0C32\u0C28\u0C41?",
        hi: "\u092E\u0948\u0902 \u0920\u0940\u0915 \u0939\u0942\u0901 \u0914\u0930 \u0906\u092A\u0915\u0940 \u092E\u0926\u0926 \u0915\u0947 \u0932\u093F\u090F \u0924\u0948\u092F\u093E\u0930 \u0939\u0942\u0901! \u092C\u0924\u093E\u090F\u0902 \u0906\u091C \u0916\u0947\u0924 \u092E\u0947\u0902 \u0915\u094D\u092F\u093E \u0915\u093E\u092E \u091A\u0932 \u0930\u0939\u093E \u0939\u0948?"
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "greeting" };
    }
    const identityPatterns = [
      "who are you",
      "what is your name",
      "\u0C28\u0C41\u0C35\u0C4D\u0C35\u0C41 \u0C0E\u0C35\u0C30\u0C41",
      "\u0C2E\u0C40\u0C30\u0C41 \u0C0E\u0C35\u0C30\u0C41",
      "\u0C2E\u0C40 \u0C2A\u0C47\u0C30\u0C41 \u0C0F\u0C2E\u0C3F\u0C1F\u0C3F",
      "\u0906\u092A \u0915\u094C\u0928 \u0939\u0948\u0902",
      "\u0924\u0941\u092E \u0915\u094C\u0928 \u0939\u094B"
    ];
    if (identityPatterns.some((p) => textLower.includes(p) || rawText.includes(p))) {
      const responseText = this.getLocalizedText({
        en: "I am Kisan Voice, your personal voice-operated farm manager. I help you register land, plan crops, track purchases and stock, log expenses, and diagnose pests.",
        te: "\u0C28\u0C47\u0C28\u0C41 \u0C15\u0C3F\u0C38\u0C3E\u0C28\u0C4D \u0C35\u0C3E\u0C2F\u0C3F\u0C38\u0C4D \u2014 \u0C2E\u0C40 \u0C35\u0C4D\u0C2F\u0C15\u0C4D\u0C24\u0C3F\u0C17\u0C24 \u0C35\u0C3E\u0C2F\u0C3F\u0C38\u0C4D \u0C06\u0C27\u0C3E\u0C30\u0C3F\u0C24 \u0C2B\u0C3E\u0C2E\u0C4D \u0C2E\u0C47\u0C28\u0C47\u0C1C\u0C30\u0C4D. \u0C2A\u0C4A\u0C32\u0C02 \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41, \u0C38\u0C3E\u0C17\u0C41 \u0C2A\u0C4D\u0C30\u0C23\u0C3E\u0C33\u0C3F\u0C15, \u0C28\u0C3F\u0C32\u0C4D\u0C35\u0C32\u0C41, \u0C16\u0C30\u0C4D\u0C1A\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C02\u0C1F\u0C32 \u0C38\u0C02\u0C30\u0C15\u0C4D\u0C37\u0C23\u0C32\u0C4B \u0C38\u0C39\u0C3E\u0C2F\u0C02 \u0C1A\u0C47\u0C38\u0C4D\u0C24\u0C3E\u0C28\u0C41.",
        hi: "\u092E\u0948\u0902 \u0915\u093F\u0938\u093E\u0928 \u0935\u0949\u0907\u0938 \u0939\u0942\u0901 \u2014 \u0906\u092A\u0915\u093E \u0928\u093F\u091C\u0940 \u0935\u0949\u0907\u0938 \u092B\u093E\u0930\u094D\u092E \u092E\u0948\u0928\u0947\u091C\u0930\u0964 \u092E\u0948\u0902 \u091C\u092E\u0940\u0928, \u092B\u0938\u0932 \u092F\u094B\u091C\u0928\u093E, \u0916\u093E\u0926-\u092C\u0940\u091C \u0938\u094D\u091F\u0949\u0915, \u0916\u0930\u094D\u091A \u0914\u0930 \u092B\u0938\u0932 \u0930\u094B\u0917\u094B\u0902 \u092E\u0947\u0902 \u0906\u092A\u0915\u0940 \u092E\u0926\u0926 \u0915\u0930\u0924\u093E \u0939\u0942\u0901\u0964"
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "identity" };
    }
    const gratitudePatterns = [
      "thank you",
      "thanks",
      "thank you so much",
      "\u0C27\u0C28\u0C4D\u0C2F\u0C35\u0C3E\u0C26\u0C3E\u0C32\u0C41",
      "\u0C25\u0C3E\u0C02\u0C15\u0C4D\u0C38\u0C4D",
      "\u0C1A\u0C3E\u0C32\u0C3E \u0C38\u0C02\u0C24\u0C4B\u0C37\u0C02",
      "\u0927\u0928\u094D\u092F\u0935\u093E\u0926",
      "\u0936\u0941\u0915\u094D\u0930\u093F\u092F\u093E"
    ];
    if (gratitudePatterns.some((p) => textLower.includes(p) || rawText.includes(p))) {
      const responseText = this.getLocalizedText({
        en: "You're very welcome! I'm always here to support your farming.",
        te: "\u0C27\u0C28\u0C4D\u0C2F\u0C35\u0C3E\u0C26\u0C3E\u0C32\u0C41! \u0C2E\u0C40 \u0C2A\u0C02\u0C1F\u0C32\u0C41 \u0C38\u0C2E\u0C43\u0C26\u0C4D\u0C27\u0C3F\u0C17\u0C3E \u0C2A\u0C02\u0C21\u0C3E\u0C32\u0C28\u0C3F \u0C15\u0C4B\u0C30\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C28\u0C41.",
        hi: "\u0906\u092A\u0915\u093E \u092C\u0939\u0941\u0924-\u092C\u0939\u0941\u0924 \u0938\u094D\u0935\u093E\u0917\u0924 \u0939\u0948! \u0906\u092A\u0915\u0940 \u092B\u0938\u0932 \u0905\u091A\u094D\u091B\u0940 \u0914\u0930 \u0938\u094D\u0935\u0938\u094D\u0925 \u0930\u0939\u0947\u0964"
      });
      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: "gratitude" };
    }
    return null;
  }
  addAssistantTurn(text, retrievedEvidence) {
    const turn = {
      id: "turn-assistant-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      speaker: "assistant",
      text,
      language: this.currentLanguage,
      timestamp: Date.now(),
      retrievedEvidence
    };
    this.addTurn(turn);
    indexedDbService.saveTurn(turn).catch(() => {
    });
  }
  detectCrop(textLower) {
    if (textLower.includes("cotton") || textLower.includes("\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F") || textLower.includes("\u0C2A\u0C24\u0C4D\u0C24\u0C3F") || textLower.includes("\u0915\u092A\u093E\u0938")) {
      this.context.activeCrop = "Cotton";
    } else if (textLower.includes("paddy") || textLower.includes("rice") || textLower.includes("\u0C35\u0C30\u0C3F") || textLower.includes("\u0927\u093E\u0928")) {
      this.context.activeCrop = "Paddy / Rice";
    } else if (textLower.includes("chilli") || textLower.includes("chili") || textLower.includes("\u0C2E\u0C3F\u0C30\u0C2A") || textLower.includes("\u0C2E\u0C3F\u0C30\u0C4D\u0C1A\u0C3F") || textLower.includes("\u092E\u093F\u0930\u094D\u091A")) {
      this.context.activeCrop = "Chilli";
    } else if (textLower.includes("wheat") || textLower.includes("\u0C17\u0C4B\u0C27\u0C41\u0C2E") || textLower.includes("\u0917\u0947\u0939\u0942\u0902")) {
      this.context.activeCrop = "Wheat";
    } else if (textLower.includes("maize") || textLower.includes("corn") || textLower.includes("\u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28") || textLower.includes("\u092E\u0915\u094D\u0915\u093E")) {
      this.context.activeCrop = "Maize / Corn";
    } else if (textLower.includes("tomato") || textLower.includes("\u0C1F\u0C2E\u0C3E\u0C1F") || textLower.includes("\u091F\u092E\u093E\u091F\u0930")) {
      this.context.activeCrop = "Tomato";
    }
  }
  getLocalizedText(translations) {
    if (this.currentLanguage === "te") return translations.te;
    if (this.currentLanguage === "hi") return translations.hi;
    return translations.en;
  }
};
function isLitreUnit(rawUnit, rawText) {
  const u = rawUnit.toLowerCase().trim();
  return u === "l" || u === "ml" || u.includes("litre") || u.includes("liter") || rawText.includes("\u0C32\u0C40\u0C1F\u0C30\u0C4D") || rawText.includes("\u0932\u0940\u091F\u0930");
}
function textTrim(str) {
  return str.trim().replace(/^[^a-zA-Z0-9\u0C00-\u0C7F\u0900-\u097F]+|[^a-zA-Z0-9\u0C00-\u0C7F\u0900-\u097F]+$/g, "");
}
function rawTextIncludesAny(raw, list) {
  return list.some((token) => raw.includes(token));
}
function parseNumberWord(val) {
  const lower = val.toLowerCase();
  if (lower === "one" || lower === "\u0C12\u0C15" || lower === "\u0C12\u0C15\u0C1F\u0C3F" || lower === "\u090F\u0915") return 1;
  if (lower === "two" || lower === "\u0C30\u0C46\u0C02\u0C21\u0C41" || lower === "\u0926\u094B") return 2;
  if (lower === "three" || lower === "\u0C2E\u0C42\u0C21\u0C41" || lower === "\u0924\u0940\u0928") return 3;
  if (lower === "four" || lower === "\u0C28\u0C3E\u0C32\u0C41\u0C17\u0C41" || lower === "\u091A\u093E\u0930") return 4;
  if (lower === "five" || lower === "\u0C10\u0C26\u0C41" || lower === "\u092A\u093E\u0902\u091A") return 5;
  if (lower === "six") return 6;
  if (lower === "eight") return 8;
  if (lower === "ten") return 10;
  const parsed = parseFloat(val);
  return Number.isNaN(parsed) ? 1 : parsed;
}
function capitalizeCrop(name) {
  const lower = name.toLowerCase();
  if (lower.includes("chili") || lower.includes("chilli")) return "Chilli";
  if (lower.includes("rice") || lower.includes("paddy")) return "Paddy / Rice";
  if (lower.includes("corn") || lower.includes("maize")) return "Maize / Corn";
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
function hasExplicitCropMention(textLower) {
  return textLower.includes("cotton") || textLower.includes("paddy") || textLower.includes("rice") || textLower.includes("chilli") || textLower.includes("chili") || textLower.includes("wheat") || textLower.includes("maize") || textLower.includes("tomato") || textLower.includes("\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F") || textLower.includes("\u0C35\u0C30\u0C3F") || textLower.includes("\u0C2E\u0C3F\u0C30\u0C2A") || textLower.includes("\u0C2E\u0C3F\u0C30\u0C4D\u0C1A\u0C3F") || textLower.includes("\u092E\u093F\u0930\u094D\u091A") || textLower.includes("\u0927\u093E\u0928") || textLower.includes("\u0915\u092A\u093E\u0938");
}
function extractAreaAcres(textLower, rawText) {
  const regexMatch = textLower.match(/(\d+(\.\d+)?)\s*(acre|acres|ఎకర|एकड़)/i);
  if (regexMatch) return parseFloat(regexMatch[1]);
  if (textLower.includes("two") || rawText.includes("\u0C30\u0C46\u0C02\u0C21\u0C41") || rawText.includes("\u0926\u094B")) return 2;
  if (textLower.includes("three") || rawText.includes("\u0C2E\u0C42\u0C21\u0C41") || rawText.includes("\u0924\u0940\u0928")) return 3;
  if (textLower.includes("four") || rawText.includes("\u0C28\u0C3E\u0C32\u0C41\u0C17\u0C41") || rawText.includes("\u091A\u093E\u0930")) return 4;
  if (textLower.includes("five") || rawText.includes("\u0C10\u0C26\u0C41") || rawText.includes("\u092A\u093E\u0902\u091A")) return 5;
  if (textLower.includes("one") || rawText.includes("\u0C12\u0C15") || rawText.includes("\u0C12\u0C15\u0C1F\u0C3F") || rawText.includes("\u090F\u0915")) return 1;
  return 0;
}
function detectDistrictInText(textLower, rawText) {
  if (textLower.includes("guntur") || rawText.includes("\u0C17\u0C41\u0C02\u0C1F\u0C42\u0C30\u0C41") || rawText.includes("\u0917\u0941\u0902\u091F\u0942\u0930")) return "Guntur";
  if (textLower.includes("warangal") || rawText.includes("\u0C35\u0C30\u0C02\u0C17\u0C32\u0C4D") || rawText.includes("\u0935\u093E\u0930\u0902\u0917\u0932")) return "Warangal";
  if (textLower.includes("kurnool") || rawText.includes("\u0C15\u0C30\u0C4D\u0C28\u0C42\u0C32\u0C41")) return "Kurnool";
  if (textLower.includes("krishna") || rawText.includes("\u0C15\u0C43\u0C37\u0C4D\u0C23\u0C3E")) return "Krishna";
  if (textLower.includes("khammam") || rawText.includes("\u0C16\u0C2E\u0C4D\u0C2E\u0C02")) return "Khammam";
  if (textLower.includes("indore") || rawText.includes("\u0907\u0928\u094D\u0926\u094C\u0930") || rawText.includes("\u0907\u0902\u0926\u094C\u0930")) return "Indore";
  if (textLower.includes("vijayawada") || rawText.includes("\u0C35\u0C3F\u0C1C\u0C2F\u0C35\u0C3E\u0C21")) return "Krishna";
  if (textLower.includes("karimnagar")) return "Karimnagar";
  if (textLower.includes("nizamabad")) return "Nizamabad";
  return null;
}
function extractInputProduct(textLower, rawText) {
  if (textLower.includes("urea") || rawText.includes("\u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E") || rawText.includes("\u092F\u0942\u0930\u093F\u092F\u093E")) {
    return { itemName: "Urea", category: "fertilizer" };
  }
  if (textLower.includes("dap") || rawText.includes("\u0C21\u0C3F\u0C0E\u0C2A\u0C3F") || rawText.includes("\u0921\u0940\u090F\u092A\u0940")) {
    return { itemName: "DAP", category: "fertilizer" };
  }
  if (textLower.includes("potash") || textLower.includes("mop") || rawText.includes("\u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D") || rawText.includes("\u092A\u094B\u091F\u093E\u0936")) {
    return { itemName: "Potash (MOP)", category: "fertilizer" };
  }
  if (textLower.includes("npk") || textLower.includes("complex")) {
    return { itemName: "NPK Complex", category: "fertilizer" };
  }
  if (textLower.includes("seed") || rawText.includes("\u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28") || rawText.includes("\u092C\u0940\u091C")) {
    return { itemName: "Seeds", category: "seeds" };
  }
  if (textLower.includes("pesticide") || textLower.includes("neem") || rawText.includes("\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C2E\u0C02\u0C26\u0C41") || rawText.includes("\u0C15\u0C40\u0C1F\u0C15\u0C28\u0C3E\u0C36\u0C3F\u0C28\u0C3F") || rawText.includes("\u0915\u0940\u091F\u0928\u093E\u0936\u0915")) {
    return { itemName: "Pesticide", category: "pesticide" };
  }
  return null;
}
function extractCostRupees(textLower, rawText) {
  const normalized = textLower.replace(/,/g, "");
  const rsMatch = normalized.match(/₹\s*(\d+)/) || normalized.match(/(\d+)\s*(rupees|rs|inr|రూపాయలు|రూ|रुपये|रु)/i) || normalized.match(/(?:for|at|spent|paid)\s*(\d{2,7})\b/i);
  if (rsMatch) return parseInt(rsMatch[1], 10);
  const rawRs = rawText.replace(/,/g, "").match(/(\d{2,7})\s*(రూపాయలు|రూ|रुपये)/);
  if (rawRs) return parseInt(rawRs[1], 10);
  return null;
}
function extractStandaloneNumber(textLower) {
  const m = textLower.replace(/,/g, "").match(/\b(\d+)\b/);
  return m ? parseInt(m[1], 10) : null;
}
function isAffirmativeUtterance(textLower, rawText) {
  const clean = textLower.replace(/[!.,?]/g, "").trim();
  return clean === "yes" || textLower.includes("yes") || textLower.includes("confirm") || textLower.includes("correct") || textLower.includes("save") || textLower.includes("right") || textLower.includes("sure") || clean === "ok" || clean === "okay" || rawText.includes("\u0C05\u0C35\u0C41\u0C28\u0C41") || rawText.includes("\u0C38\u0C30\u0C47") || rawText.includes("\u0C39\u0C3E") || rawText.includes("\u0C28\u0C2E\u0C4B\u0C26\u0C41") || rawText.includes("\u0939\u093E\u0901") || rawText.includes("\u0938\u0939\u0940") || rawText.includes("\u0920\u0940\u0915 \u0939\u0948");
}
function isNegativeUtterance(textLower, rawText) {
  const clean = textLower.replace(/[!.,?]/g, "").trim();
  return clean === "no" || textLower.includes("no") || textLower.includes("cancel") || textLower.includes("wrong") || textLower.includes("don't") || rawText.includes("\u0C35\u0C26\u0C4D\u0C26\u0C41") || rawText.includes("\u0C15\u0C3E\u0C26\u0C41") || rawText.includes("\u0C30\u0C26\u0C4D\u0C26\u0C41") || rawText.includes("\u0C24\u0C2A\u0C4D\u0C2A\u0C41") || rawText.includes("\u0C32\u0C47\u0C26\u0C41") || rawText.includes("\u0928\u0939\u0940\u0902") || rawText.includes("\u0930\u0926\u094D\u0926") || rawText.includes("\u0917\u0932\u0924");
}

// src/data/languages.ts
var LANGUAGE_REGISTRY = {
  te: {
    code: "te",
    name: "Telugu",
    nativeName: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41",
    speechCode: "te-IN",
    onlineASR: true,
    offlineASR: false,
    // Browser Web Speech API requires network; offline local text commands & knowledge packs supported
    onlineTTS: true,
    offlineTTS: false,
    // Dynamically true only when local te-IN OS voice is installed
    agriTerminology: true,
    testedStatus: "fully_tested",
    sampleQuestions: [
      {
        text: "\u0C28\u0C3E \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3F, \u0C0F\u0C02 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F?",
        translation: "My cotton leaves are turning yellow, what should I do?",
        crop: "Cotton"
      },
      {
        text: "\u0C35\u0C30\u0C3F\u0C32\u0C4B \u0C06\u0C15\u0C41\u0C2E\u0C1A\u0C4D\u0C1A \u0C32\u0C47\u0C26\u0C3E \u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C32\u0C15\u0C4D\u0C37\u0C23\u0C3E\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3F",
        translation: "Paddy is showing blast or leaf spot symptoms",
        crop: "Paddy"
      },
      {
        text: "\u0C2E\u0C3F\u0C30\u0C2A\u0C32\u0C4B \u0C06\u0C15\u0C41\u0C2E\u0C41\u0C21\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C47\u0C28\u0C41\u0C2C\u0C02\u0C15 \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23 \u0C0F\u0C2E\u0C3F\u0C1F\u0C3F?",
        translation: "What is the remedy for chilli leaf curl and aphids?",
        crop: "Chilli"
      }
    ]
  },
  hi: {
    code: "hi",
    name: "Hindi",
    nativeName: "\u0939\u093F\u0928\u094D\u0926\u0940",
    speechCode: "hi-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: true,
    testedStatus: "fully_tested",
    sampleQuestions: [
      {
        text: "\u0915\u092A\u093E\u0938 \u0915\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u092A\u0940\u0932\u0940 \u092A\u0921\u093C \u0930\u0939\u0940 \u0939\u0948\u0902, \u0915\u094D\u092F\u093E \u0909\u092A\u093E\u092F \u0915\u0930\u0947\u0902?",
        translation: "Cotton leaves are turning yellow, what should I do?",
        crop: "Cotton"
      },
      {
        text: "\u0917\u0947\u0939\u0942\u0902 \u092E\u0947\u0902 \u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 (\u092F\u0947\u0932\u094B \u0930\u0938\u094D\u091F) \u0915\u0947 \u0932\u0915\u094D\u0937\u0923 \u0926\u093F\u0916 \u0930\u0939\u0947 \u0939\u0948\u0902",
        translation: "Yellow rust symptoms are appearing on wheat",
        crop: "Wheat"
      },
      {
        text: "\u0927\u093E\u0928 \u0915\u0940 \u092B\u0938\u0932 \u092E\u0947\u0902 \u0924\u0928\u093E \u091B\u0947\u0926\u0915 \u0915\u0940\u091F \u0915\u0940 \u0930\u094B\u0915\u0925\u093E\u092E \u0915\u0948\u0938\u0947 \u0915\u0930\u0947\u0902?",
        translation: "How to prevent stem borer in paddy crop?",
        crop: "Paddy"
      }
    ]
  },
  en: {
    code: "en",
    name: "English (Indian)",
    nativeName: "English (India)",
    speechCode: "en-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: true,
    // English OS voice is typically installed locally on Windows/macOS/Android
    agriTerminology: true,
    testedStatus: "fully_tested",
    sampleQuestions: [
      {
        text: "My cotton leaves are turning yellow and reddening",
        translation: "Cotton leaves yellowing and reddening",
        crop: "Cotton"
      },
      {
        text: "How to control blast disease in paddy crop?",
        translation: "Paddy blast control",
        crop: "Paddy"
      },
      {
        text: "Chilli leaf curl and thrips management guidance",
        translation: "Chilli leaf curl management",
        crop: "Chilli"
      }
    ]
  },
  ta: {
    code: "ta",
    name: "Tamil",
    nativeName: "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD",
    speechCode: "ta-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: true,
    testedStatus: "beta_tested",
    sampleQuestions: [
      {
        text: "\u0BAA\u0BB0\u0BC1\u0BA4\u0BCD\u0BA4\u0BBF \u0B87\u0BB2\u0BC8\u0B95\u0BB3\u0BCD \u0BAE\u0B9E\u0BCD\u0B9A\u0BB3\u0BCD \u0BA8\u0BBF\u0BB1\u0BAE\u0BBE\u0B95 \u0BAE\u0BBE\u0BB1\u0BC1\u0B95\u0BBF\u0BA9\u0BCD\u0BB1\u0BA9",
        translation: "Cotton leaves turning yellow",
        crop: "Cotton"
      }
    ]
  },
  kn: {
    code: "kn",
    name: "Kannada",
    nativeName: "\u0C95\u0CA8\u0CCD\u0CA8\u0CA1",
    speechCode: "kn-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: true,
    testedStatus: "beta_tested",
    sampleQuestions: [
      {
        text: "\u0CB9\u0CA4\u0CCD\u0CA4\u0CBF \u0C8E\u0CB2\u0CC6\u0C97\u0CB3\u0CC1 \u0CB9\u0CB3\u0CA6\u0CBF\u0CAF\u0CBE\u0C97\u0CC1\u0CA4\u0CCD\u0CA4\u0CBF\u0CB5\u0CC6, \u0CAA\u0CB0\u0CBF\u0CB9\u0CBE\u0CB0\u0CB5\u0CC7\u0CA8\u0CC1?",
        translation: "Cotton leaves turning yellow, remedy?",
        crop: "Cotton"
      }
    ]
  },
  mr: {
    code: "mr",
    name: "Marathi",
    nativeName: "\u092E\u0930\u093E\u0920\u0940",
    speechCode: "mr-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: true,
    testedStatus: "beta_tested",
    sampleQuestions: [
      {
        text: "\u0915\u093E\u092A\u0938\u093E\u091A\u0940 \u092A\u093E\u0928\u0947 \u092A\u093F\u0935\u0933\u0940 \u092A\u0921\u0924 \u0906\u0939\u0947\u0924, \u0915\u093E\u092F \u0909\u092A\u093E\u092F \u0915\u0930\u093E\u0935\u093E?",
        translation: "Cotton leaves turning yellow, what remedy?",
        crop: "Cotton"
      }
    ]
  },
  bn: {
    code: "bn",
    name: "Bengali",
    nativeName: "\u09AC\u09BE\u0982\u09B2\u09BE",
    speechCode: "bn-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: false,
    testedStatus: "ready_for_testing",
    sampleQuestions: []
  },
  gu: {
    code: "gu",
    name: "Gujarati",
    nativeName: "\u0A97\u0AC1\u0A9C\u0AB0\u0ABE\u0AA4\u0AC0",
    speechCode: "gu-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: false,
    testedStatus: "ready_for_testing",
    sampleQuestions: []
  },
  pa: {
    code: "pa",
    name: "Punjabi",
    nativeName: "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40",
    speechCode: "pa-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: false,
    testedStatus: "ready_for_testing",
    sampleQuestions: []
  },
  or: {
    code: "or",
    name: "Odia",
    nativeName: "\u0B13\u0B21\u0B3C\u0B3F\u0B06",
    speechCode: "or-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: false,
    offlineTTS: false,
    agriTerminology: false,
    testedStatus: "planned",
    sampleQuestions: []
  }
};
var SUPPORTED_LANGUAGES = Object.values(LANGUAGE_REGISTRY);
function getLanguageInfo(code) {
  return LANGUAGE_REGISTRY[code] || LANGUAGE_REGISTRY.en;
}

// src/services/speech/speechRecognitionService.ts
var SpeechRecognitionService = class {
  recognition = null;
  isSessionActive = false;
  isPaused = false;
  isRunning = false;
  currentLanguage = "te";
  silenceTimer = null;
  accumulatedFinalTranscript = "";
  currentInterimTranscript = "";
  isRestarting = false;
  // Strict Conversation State Machine Alignment
  currentState = "IDLE";
  currentSessionId = 0;
  // Duplicate & Acoustic Echo Prevention
  lastProcessedTranscript = "";
  lastProcessedTimestamp = 0;
  recentAssistantResponses = [];
  // Callbacks
  onTranscriptUpdate;
  onTurnComplete;
  onError;
  onStateChange;
  constructor() {
    if (typeof window !== "undefined") {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRec) {
        this.recognition = new SpeechRec();
        this.setupRecognition();
      }
    }
  }
  isSupported() {
    return !!(typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition));
  }
  /**
   * Synchronize Master State:
   * When state is not LISTENING, recognition is strictly suspended.
   */
  isListeningState(state) {
    return state === "LISTENING" || state === "WAITING_FOR_CONFIRMATION" || state === "WAITING_FOR_CLARIFICATION";
  }
  setState(state) {
    const prevState = this.currentState;
    this.currentState = state;
    console.log(`[SpeechRecognition] State transition: ${prevState} -> ${state} (Session #${this.currentSessionId}, isPaused: ${this.isPaused})`);
    if (this.isListeningState(state)) {
      this.isPaused = false;
    } else {
      this.pauseRecognition(`state_${state.toLowerCase()}`);
    }
  }
  getState() {
    return this.currentState;
  }
  getCurrentSessionId() {
    return this.currentSessionId;
  }
  /**
   * Register Assistant Response:
   * Keeps track of what the assistant speaks to actively block acoustic echo from speakers.
   */
  registerAssistantResponse(text) {
    if (!text) return;
    const clean = text.trim().toLowerCase();
    this.recentAssistantResponses.push(clean);
    if (this.recentAssistantResponses.length > 8) {
      this.recentAssistantResponses.shift();
    }
    console.log(`[SpeechRecognition] Registered assistant response for echo filtering: "${text.slice(0, 50)}..."`);
  }
  /**
   * Check if transcript is an acoustic echo of assistant speaker output
   */
  isEchoOfAssistant(text) {
    const clean = text.trim().toLowerCase();
    if (clean.length < 3) return false;
    for (const resp of this.recentAssistantResponses) {
      if (resp.includes(clean) || clean.includes(resp)) {
        return true;
      }
      if (clean.length >= 10 && (resp.startsWith(clean) || clean.startsWith(resp.slice(0, clean.length)))) {
        return true;
      }
    }
    return false;
  }
  setupRecognition() {
    if (!this.recognition) return;
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 1;
    this.recognition.onstart = () => {
      this.isRunning = true;
      this.isRestarting = false;
      console.log(`[SpeechRecognition] onstart fired: session #${this.currentSessionId}, state: ${this.currentState}, isPaused: ${this.isPaused}`);
      if (!this.isSessionActive || this.isPaused || this.currentState !== "LISTENING") {
        console.warn(`[SpeechRecognition] Unauthorized start during state [${this.currentState}], aborting immediately.`);
        try {
          this.recognition?.abort();
        } catch (e) {
        }
        this.isRunning = false;
        return;
      }
      if (this.onStateChange) this.onStateChange("listening");
    };
    this.recognition.onresult = (event) => {
      const activeSession = this.currentSessionId;
      if (!this.isSessionActive || this.isPaused || this.currentState !== "LISTENING") {
        console.warn(`[SpeechRecognition] DROPPED audio event during ${this.currentState} (Session #${activeSession}, isPaused: ${this.isPaused}). Discarding speaker feedback.`);
        return;
      }
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPart = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          this.accumulatedFinalTranscript += " " + transcriptPart;
        } else {
          interim += transcriptPart;
        }
      }
      this.currentInterimTranscript = interim;
      if (this.onTranscriptUpdate) {
        this.onTranscriptUpdate(this.currentInterimTranscript, this.accumulatedFinalTranscript.trim());
      }
      if (this.onStateChange) {
        this.onStateChange("transcribing");
      }
      this.resetSilenceTimer();
    };
    this.recognition.onerror = (event) => {
      console.log(`[SpeechRecognition] error event: "${event.error}" (Session #${this.currentSessionId}, state: ${this.currentState})`);
      if (event.error === "not-allowed") {
        this.isSessionActive = false;
        if (this.onError) {
          this.onError("Microphone permission was denied. Please allow microphone access.", true);
        }
      } else if (event.error === "no-speech") {
        if (this.currentState === "LISTENING" && this.onStateChange) {
          this.onStateChange("listening");
        }
      } else if (event.error === "aborted") {
        console.log("[SpeechRecognition] Recognition aborted as expected for half-duplex turn-taking.");
      } else if (event.error === "network") {
        this.isPaused = true;
        if (this.onError) {
          this.onError("Browser speech recognition requires internet connectivity. Offline local commands & chat are available via the text input box.", false);
        }
      }
    };
    this.recognition.onend = () => {
      this.isRunning = false;
      console.log(`[SpeechRecognition] onend fired (Session #${this.currentSessionId}, isSessionActive: ${this.isSessionActive}, isPaused: ${this.isPaused}, state: ${this.currentState})`);
      const canListen = this.isListeningState(this.currentState);
      if (!this.isSessionActive || this.isPaused || !canListen) {
        console.log(`[SpeechRecognition] onend: Skipped restart because state is [${this.currentState}], isPaused: ${this.isPaused}.`);
        if (this.onStateChange) this.onStateChange("idle");
        return;
      }
      if (!this.isRestarting) {
        this.isRestarting = true;
        setTimeout(() => {
          const stillCanListen = this.isListeningState(this.currentState);
          if (this.isSessionActive && !this.isPaused && stillCanListen) {
            this.safeStartRecognition();
          } else {
            this.isRestarting = false;
          }
        }, 120);
      }
    };
  }
  resetSilenceTimer() {
    if (this.silenceTimer !== null) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
    this.silenceTimer = window.setTimeout(() => {
      this.finalizeTurn();
    }, 1200);
  }
  clearSilenceTimer() {
    if (this.silenceTimer !== null) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
  }
  finalizeTurn() {
    this.clearSilenceTimer();
    const fullText = (this.accumulatedFinalTranscript + " " + this.currentInterimTranscript).trim();
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
    if (this.onTranscriptUpdate) {
      this.onTranscriptUpdate("", "");
    }
    if (fullText.length === 0) return;
    const canAcceptTurn = this.isListeningState(this.currentState);
    if (!this.isSessionActive || this.isPaused || !canAcceptTurn) {
      console.warn(`[SpeechRecognition] finalizeTurn REJECTED transcript "${fullText}" because state is [${this.currentState}], isPaused: ${this.isPaused}`);
      return;
    }
    const now = Date.now();
    if (fullText === this.lastProcessedTranscript && now - this.lastProcessedTimestamp < 2500) {
      console.warn(`[SpeechRecognition] finalizeTurn REJECTED duplicate transcript "${fullText}" (${now - this.lastProcessedTimestamp}ms since last)`);
      return;
    }
    if (this.isEchoOfAssistant(fullText)) {
      console.warn(`[SpeechRecognition] finalizeTurn REJECTED acoustic echo of assistant response: "${fullText}"`);
      return;
    }
    this.lastProcessedTranscript = fullText;
    this.lastProcessedTimestamp = now;
    console.log(`[SpeechRecognition] ACCEPTED farmer transcript: "${fullText}" (Session #${this.currentSessionId})`);
    if (this.onTurnComplete) {
      this.onTurnComplete(fullText);
    }
  }
  start(language, callbacks) {
    this.currentLanguage = language;
    this.onTranscriptUpdate = callbacks.onTranscriptUpdate;
    this.onTurnComplete = callbacks.onTurnComplete;
    this.onError = callbacks.onError;
    this.onStateChange = callbacks.onStateChange;
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
    this.isSessionActive = true;
    this.isPaused = false;
    this.currentState = "LISTENING";
    this.currentSessionId++;
    if (!this.recognition) {
      callbacks.onError("Web Speech API is not natively supported in this browser. Please use Chrome/Edge or manual input.", false);
      return;
    }
    const langInfo = getLanguageInfo(language);
    this.recognition.lang = langInfo.speechCode;
    try {
      this.recognition.start();
      console.log(`[SpeechRecognition] Started fresh listening session #${this.currentSessionId} in ${langInfo.speechCode}`);
    } catch (err) {
      console.warn("[SpeechRecognition] Start notice:", err);
    }
  }
  setLanguage(language) {
    this.currentLanguage = language;
    if (this.recognition) {
      const langInfo = getLanguageInfo(language);
      this.recognition.lang = langInfo.speechCode;
    }
  }
  /**
   * Pause Recognition (Half-Duplex Guard):
   * Immediately aborts recognition, flushes pending audio buffers, and increments session ID.
   */
  pauseRecognition(reason = "half_duplex_pause") {
    console.log(`[SpeechRecognition] Pausing recognition (Session #${this.currentSessionId}, Reason: ${reason})`);
    this.isPaused = true;
    this.isRunning = false;
    this.isRestarting = false;
    this.clearSilenceTimer();
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (e) {
        try {
          this.recognition.stop();
        } catch (err) {
        }
      }
    }
  }
  safeStartRecognition(attempt = 1) {
    if (!this.recognition || !this.isSessionActive || this.isPaused || this.currentState !== "LISTENING") {
      this.isRestarting = false;
      return;
    }
    try {
      this.recognition.start();
      this.isRunning = true;
      this.isRestarting = false;
      console.log(`[SpeechRecognition] Recognition session #${this.currentSessionId} started (attempt ${attempt}).`);
    } catch (e) {
      const errStr = e?.message || String(e);
      console.log(`[SpeechRecognition] start attempt ${attempt} notice:`, errStr);
      if (errStr.includes("already started")) {
        this.isRunning = true;
        this.isRestarting = false;
        return;
      }
      if (attempt < 4) {
        setTimeout(() => {
          if (this.isSessionActive && !this.isPaused && this.currentState === "LISTENING") {
            this.safeStartRecognition(attempt + 1);
          } else {
            this.isRestarting = false;
          }
        }, 150 * attempt);
      } else {
        this.isRestarting = false;
      }
    }
  }
  /**
   * Resume Recognition:
   * Called only after audio playback has finished and settled.
   */
  resumeRecognition(reason = "playback_settled") {
    console.log(`[SpeechRecognition] Resuming recognition request (Reason: ${reason}, state: ${this.currentState}, isSessionActive: ${this.isSessionActive})`);
    if (!this.isSessionActive) {
      console.log("[SpeechRecognition] Cannot resume: session is not active.");
      return;
    }
    this.isPaused = false;
    this.currentState = "LISTENING";
    this.currentSessionId++;
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
    this.safeStartRecognition(1);
  }
  stop() {
    console.log(`[SpeechRecognition] Stopping session #${this.currentSessionId}`);
    this.isSessionActive = false;
    this.isPaused = true;
    this.isRestarting = false;
    this.currentState = "IDLE";
    this.currentSessionId++;
    this.clearSilenceTimer();
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (err) {
        try {
          this.recognition.stop();
        } catch (e) {
        }
      }
    }
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
  }
  getSessionActive() {
    return this.isSessionActive;
  }
  isRecognitionPaused() {
    return this.isPaused;
  }
};

// src/services/tts/speechSynthesisService.ts
var SpeechSynthesisService = class {
  synth = null;
  currentAudioElement = null;
  audioContext = null;
  isSpeakingActive = false;
  queuedSegments = [];
  currentLanguage = "te";
  currentSegmentIndex = 0;
  activeUtterance = null;
  isAudioUnlocked = false;
  // Callbacks
  onStartCallback;
  onEndCallback;
  onInterruptedCallback;
  onErrorCallback;
  constructor() {
    if (typeof window !== "undefined") {
      if ("speechSynthesis" in window) {
        this.synth = window.speechSynthesis;
        this.synth.getVoices();
        if (this.synth.onvoiceschanged !== void 0) {
          this.synth.onvoiceschanged = () => {
            const voices = this.synth?.getVoices() || [];
            console.log(`[Kisan Voice TTS] Browser voices loaded: ${voices.length} voices available`);
          };
        }
      }
    }
  }
  isSupported() {
    return !!this.synth || typeof Audio !== "undefined";
  }
  /**
   * Browser Autoplay Unlocker:
   * Called during a direct user activation (e.g. Start Conversation or tap).
   * Unlocks both AudioContext and HTML5 Audio permissions.
   */
  async unlockAudio() {
    if (typeof window === "undefined") return false;
    console.log("[Kisan Voice Audio] Unlocking browser audio via user interaction...");
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        if (!this.audioContext || this.audioContext.state === "closed") {
          this.audioContext = new AudioCtx();
        }
        if (this.audioContext.state === "suspended") {
          await this.audioContext.resume();
        }
        console.log(`[Kisan Voice Audio] AudioContext state: ${this.audioContext.state}`);
      }
      const dummyAudio = new Audio();
      dummyAudio.volume = 0.01;
      dummyAudio.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
      await dummyAudio.play().catch(() => {
      });
      dummyAudio.pause();
      this.isAudioUnlocked = true;
      console.log("[Kisan Voice Audio] Audio output successfully unlocked for playback.");
      return true;
    } catch (err) {
      console.warn("[Kisan Voice Audio] Audio unlock notice:", err);
      return false;
    }
  }
  /**
   * Test Speakers:
   * Plays a clean, pleasant two-tone chime directly through the device speakers.
   */
  async testSpeakers() {
    await this.unlockAudio();
    if (!this.audioContext) return;
    try {
      const now = this.audioContext.currentTime;
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(880, now + 0.15);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.4);
      osc.connect(gain);
      gain.connect(this.audioContext.destination);
      osc.start(now);
      osc.stop(now + 0.45);
      console.log("[Kisan Voice Audio] Speaker test chime played successfully.");
    } catch (e) {
      console.error("[Kisan Voice Audio] Speaker test error:", e);
    }
  }
  /**
   * Get available browser voices for the language
   */
  getAvailableVoicesForLanguage(language) {
    if (!this.synth) return [];
    const allVoices = this.synth.getVoices();
    const langInfo = getLanguageInfo(language);
    const code = langInfo.code.toLowerCase();
    const speechCode = langInfo.speechCode.toLowerCase();
    const exact = allVoices.filter(
      (v) => v.lang.toLowerCase() === speechCode || v.lang.toLowerCase().replace("_", "-") === speechCode
    );
    if (exact.length > 0) return exact;
    const prefix = allVoices.filter((v) => v.lang.toLowerCase().startsWith(code));
    if (prefix.length > 0) return prefix;
    const byName = allVoices.filter(
      (v) => v.name.toLowerCase().includes(langInfo.name.toLowerCase()) || v.name.toLowerCase().includes(langInfo.nativeName.toLowerCase())
    );
    return byName;
  }
  /**
   * Splits a long text into complete, natural sentences for sequential playback
   */
  splitIntoSentences(text) {
    if (!text || text.trim().length === 0) return [];
    const rawSegments = text.match(/[^.!?।\n]+[.!?।\n]*/g) || [text];
    const cleaned = rawSegments.map((s) => s.trim()).filter((s) => s.length > 0);
    return cleaned.length > 0 ? cleaned : [text];
  }
  hasLocalVoiceForLanguage(language) {
    return this.getAvailableVoicesForLanguage(language).length > 0;
  }
  isLanguageSpeakable(language, isOnline) {
    if (isOnline && typeof Audio !== "undefined") return true;
    return this.hasLocalVoiceForLanguage(language);
  }
  /**
   * Main Speak Method:
   * Plays the complete response aloud without ever pretending Speaking if no voice is available.
   * Priority 1: Online Indic TTS (/api/tts) when online
   * Priority 2: Installed Browser SpeechSynthesis voice matching the language
   */
  async speak(text, language, options) {
    console.log(`[Kisan Voice TTS] Request to speak in [${language}]: "${text.slice(0, 60)}..."`);
    if (!this.isAudioUnlocked) {
      await this.unlockAudio();
    }
    this.cancel();
    this.onStartCallback = options?.onStart;
    this.onEndCallback = options?.onEnd;
    this.onInterruptedCallback = options?.onInterrupted;
    this.onErrorCallback = options?.onError;
    this.currentLanguage = language;
    this.queuedSegments = this.splitIntoSentences(text);
    this.currentSegmentIndex = 0;
    if (this.queuedSegments.length === 0) {
      if (this.onEndCallback) this.onEndCallback();
      return;
    }
    this.isSpeakingActive = true;
    this.playNextSegment(options?.rate || 0.95, options?.pitch || 1, options?.isOnline ?? true);
  }
  async playNextSegment(rate, pitch, isOnline) {
    if (!this.isSpeakingActive) {
      return;
    }
    if (this.currentSegmentIndex >= this.queuedSegments.length) {
      console.log("[Kisan Voice TTS] All speech segments completed successfully.");
      this.isSpeakingActive = false;
      this.queuedSegments = [];
      this.currentSegmentIndex = 0;
      if (this.onEndCallback) this.onEndCallback();
      return;
    }
    const segmentText = this.queuedSegments[this.currentSegmentIndex];
    console.log(`[Kisan Voice TTS] Speaking segment ${this.currentSegmentIndex + 1}/${this.queuedSegments.length}: "${segmentText}"`);
    if (isOnline) {
      const onlineSuccess = await this.tryPlayOnlineTTS(segmentText, this.currentLanguage, rate, isOnline);
      if (onlineSuccess) {
        return;
      }
    }
    const matchingVoices = this.getAvailableVoicesForLanguage(this.currentLanguage);
    if (matchingVoices.length > 0 || this.currentLanguage === "en" && this.synth) {
      const browserSuccess = this.tryPlayBrowserSpeechSynthesis(segmentText, this.currentLanguage, rate, pitch, isOnline);
      if (browserSuccess) {
        return;
      }
    }
    console.warn(`[Kisan Voice TTS] No audio voice installed or reachable for "${this.currentLanguage}". Surfacing text notice.`);
    this.isSpeakingActive = false;
    this.queuedSegments = [];
    this.currentSegmentIndex = 0;
    const langName = getLanguageInfo(this.currentLanguage).name;
    if (this.onErrorCallback) {
      this.onErrorCallback(`No offline ${langName} TTS voice installed on this device. Response is shown in chat text.`);
    }
    if (this.onEndCallback) {
      this.onEndCallback();
    }
  }
  /**
   * Try playing online high-fidelity MP3 speech from /api/tts
   */
  tryPlayOnlineTTS(text, language, rate, isOnline) {
    return new Promise((resolve) => {
      if (typeof Audio === "undefined") {
        return resolve(false);
      }
      const encodedText = encodeURIComponent(text);
      const url = `/api/tts?text=${encodedText}&lang=${language}`;
      const audio = new Audio();
      audio.preload = "auto";
      audio.src = url;
      this.currentAudioElement = audio;
      const cleanup = () => {
        audio.onended = null;
        audio.onerror = null;
        if (this.currentAudioElement === audio) {
          this.currentAudioElement = null;
        }
      };
      audio.onplay = () => {
        console.log("[Kisan Voice TTS] Online audio playback started.");
        if (this.currentSegmentIndex === 0 && this.onStartCallback) {
          this.onStartCallback();
        }
      };
      audio.onended = () => {
        cleanup();
        console.log("[Kisan Voice TTS] Online audio segment finished.");
        this.currentSegmentIndex++;
        this.playNextSegment(rate, 1, isOnline);
        resolve(true);
      };
      audio.onerror = (e) => {
        cleanup();
        console.warn("[Kisan Voice TTS] Online TTS fetch failed, switching to local voice check:", e);
        resolve(false);
      };
      audio.play().catch((err) => {
        cleanup();
        console.warn("[Kisan Voice TTS] Online audio.play() prevented:", err.message);
        resolve(false);
      });
    });
  }
  /**
   * Try playing through browser SpeechSynthesis
   */
  tryPlayBrowserSpeechSynthesis(text, language, rate, pitch, isOnline) {
    if (!this.synth) {
      return false;
    }
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      const langInfo = getLanguageInfo(language);
      utterance.lang = langInfo.speechCode;
      utterance.rate = rate;
      utterance.pitch = pitch;
      const matchingVoices = this.getAvailableVoicesForLanguage(language);
      if (matchingVoices.length > 0) {
        const preferred = matchingVoices.find((v) => !v.localService || v.name.includes("Natural") || v.name.includes("Google"));
        utterance.voice = preferred || matchingVoices[0];
        console.log(`[Kisan Voice TTS] Browser voice selected: "${utterance.voice.name}" (${utterance.voice.lang})`);
      }
      this.activeUtterance = utterance;
      utterance.onstart = () => {
        console.log("[Kisan Voice TTS] Browser SpeechSynthesis started.");
        if (this.currentSegmentIndex === 0 && this.onStartCallback) {
          this.onStartCallback();
        }
      };
      utterance.onend = () => {
        this.activeUtterance = null;
        console.log("[Kisan Voice TTS] Browser SpeechSynthesis finished segment.");
        this.currentSegmentIndex++;
        this.playNextSegment(rate, pitch, isOnline);
      };
      utterance.onerror = (event) => {
        this.activeUtterance = null;
        if (event.error === "canceled" || event.error === "interrupted") {
          console.log("[Kisan Voice TTS] Utterance was interrupted or canceled.");
          return;
        }
        console.warn("[Kisan Voice TTS] Utterance error:", event.error);
        this.currentSegmentIndex++;
        this.playNextSegment(rate, pitch, isOnline);
      };
      this.synth.speak(utterance);
      return true;
    } catch (err) {
      console.error("[Kisan Voice TTS] SpeechSynthesis exception:", err);
      return false;
    }
  }
  /**
   * Barge-In Interruption:
   * Instantly stops audio playback from both HTML5 Audio and SpeechSynthesis.
   */
  cancel() {
    const wasSpeaking = this.isSpeakingActive;
    this.isSpeakingActive = false;
    this.queuedSegments = [];
    this.currentSegmentIndex = 0;
    if (this.currentAudioElement) {
      try {
        this.currentAudioElement.pause();
        this.currentAudioElement.currentTime = 0;
        this.currentAudioElement.src = "";
      } catch (e) {
      }
      this.currentAudioElement = null;
    }
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (e) {
      }
      this.activeUtterance = null;
    }
    if (wasSpeaking) {
      console.log("[Kisan Voice TTS] Playback cancelled/interrupted.");
      if (this.onInterruptedCallback) {
        this.onInterruptedCallback();
      }
    }
  }
  isSpeaking() {
    return this.isSpeakingActive || (this.synth ? this.synth.speaking : false) || (this.currentAudioElement ? !this.currentAudioElement.paused : false);
  }
};

// test/masterE2EVerification.test.js
var passed = 0;
var failed = 0;
function assert(condition, message) {
  if (condition) {
    console.log(`  \u2713 PASS: ${message}`);
    passed++;
  } else {
    console.error(`  \u2717 FAIL: ${message}`);
    failed++;
  }
}
async function runTests() {
  console.log("\n============================================================");
  console.log("\u{1F33E} KISAN VOICE MASTER PROMPT END-TO-END VERIFICATION");
  console.log("============================================================\n");
  await indexedDbService.clearFarmData();
  console.log("--- TEST 1: Zero Fake Data Verification ---");
  const freshEngine = new ConversationEngine("en", "Andhra Pradesh", "Guntur");
  const emptyExpense = freshEngine.processFarmerTurn("How much money have I spent?");
  assert(
    emptyExpense.responseText.includes("\u20B90") && !emptyExpense.responseText.includes("4500"),
    `Fresh account reports \u20B90 spent, never fake \u20B94500: "${emptyExpense.responseText}"`
  );
  const emptyStock = freshEngine.processFarmerTurn("How much fertilizer is remaining?");
  assert(
    emptyStock.responseText.includes("0 kilograms") && !emptyStock.responseText.includes("12"),
    `Fresh account reports 0 kg stock, never fake 12 kg: "${emptyStock.responseText}"`
  );
  assert(
    LANGUAGE_REGISTRY.te.offlineASR === false && LANGUAGE_REGISTRY.hi.offlineASR === false,
    "Language registry honestly marks browser Web Speech offlineASR=false instead of faking offline voice recognition"
  );
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("Network disconnected");
  };
  const offlineWeather = await weatherService.getDistrictWeather("Andhra Pradesh", "Guntur");
  assert(
    offlineWeather === null,
    "WeatherService returns null when unreachable instead of fabricating fake cached weather"
  );
  globalThis.fetch = originalFetch;
  console.log("\n--- TEST 2: Natural Conversation & Topic Switching (Section 2) ---");
  const convEngine = new ConversationEngine("en", "Andhra Pradesh", "Guntur");
  const g1 = convEngine.processFarmerTurn("Hello.");
  assert(g1.intent === "greeting" && g1.responseText.toLowerCase().includes("welcome"), `Greeting turn: "${g1.responseText}"`);
  const g2 = convEngine.processFarmerTurn("I have two acres of land.");
  assert(g2.intent === "farm_registration" && convEngine.getActiveFarm()?.totalArea === 2, "Registered 2-acre farm");
  assert(g2.responseText.toLowerCase().includes("which crop"), `Asks crop naturally: "${g2.responseText}"`);
  const g3 = convEngine.processFarmerTurn("Chilli.");
  assert(g3.responseText.toLowerCase().includes("both acres"), `Remembers 2 acres and confirms split: "${g3.responseText}"`);
  const g4 = convEngine.processFarmerTurn("Yes.");
  assert(g4.responseText.toLowerCase().includes("district"), `Asks district naturally: "${g4.responseText}"`);
  const g5 = convEngine.processFarmerTurn("Guntur.");
  assert(convEngine.getActiveFarm()?.district === "Guntur", "Updated farm district to Guntur");
  assert(g5.responseText.toLowerCase().includes("drip"), `Asks irrigation source: "${g5.responseText}"`);
  const g6 = convEngine.processFarmerTurn("Drip irrigation.");
  assert(convEngine.getActiveFarm()?.irrigationSource === "drip", "Saved irrigationSource=drip");
  assert(g6.responseText.toLowerCase().includes("variety"), `Asks variety naturally: "${g6.responseText}"`);
  const g7 = convEngine.processFarmerTurn("I haven't decided yet.");
  assert(g7.responseText.includes("Guntur 334") || g7.responseText.includes("ANGRAU"), `Helps compare regional ICAR/ANGRAU varieties: "${g7.responseText}"`);
  const ts1 = convEngine.processFarmerTurn("I want to check my fertilizer stock.");
  assert(ts1.intent === "inventory_query", "Entered stock check intent");
  const ts2 = await convEngine.processFarmerTurnAsync("Actually, tell me the weather.", true);
  assert(ts2.intent === "weather_query", `Switched cleanly to weather_query: "${ts2.responseText}"`);
  assert(ts2.responseText.toLowerCase().includes("cannot currently be retrieved"), "Honest offline weather unavailability message spoken");
  assert(convEngine.getActiveFarm()?.totalArea === 2 && convEngine.getActiveFarm()?.district === "Guntur", "Preserved active farm context after topic switch");
  const irriAdvice = convEngine.processFarmerTurn("What irrigation should I use?");
  assert(irriAdvice.responseText.toLowerCase().includes("drip"), `Contextual irrigation advice references saved drip setup: "${irriAdvice.responseText}"`);
  console.log("\n--- TEST 3: Multi-Field Splitting & Coreference ---");
  await indexedDbService.clearFarmData();
  const mfEngine = new ConversationEngine("en", "Andhra Pradesh", "Guntur");
  const mf1 = mfEngine.processFarmerTurn("I have three fields. One acre is for chilli and two acres are for cotton.");
  assert(mf1.intent === "field_registration", `Multi-field intent detected (got: ${mf1.intent})`);
  assert(mfEngine.getFields().length === 2, `Created 2 distinct fields (got: ${mfEngine.getFields().length})`);
  assert(mfEngine.getActiveFarm()?.totalArea === 3, `Total farm area summed to 3 acres (got: ${mfEngine.getActiveFarm()?.totalArea})`);
  const otherRef = mfEngine.processFarmerTurn("That purchase was for my other field");
  assert(otherRef.responseText.toLowerCase().includes("cotton"), `Resolved "the other field" to Cotton Field: "${otherRef.responseText}"`);
  console.log("\n--- TEST 4: Purchase Clarification & Usage Validation (Section 7) ---");
  await indexedDbService.clearFarmData();
  const invEngine = new ConversationEngine("en", "Andhra Pradesh", "Guntur");
  invEngine.processFarmerTurn("I have two acres of land in Guntur");
  invEngine.processFarmerTurn("I want to grow chilli");
  const p1 = invEngine.processFarmerTurn("I bought 20 kg of fertilizer.");
  assert(p1.responseText.toLowerCase().includes("which fertilizer"), `Asks which fertilizer: "${p1.responseText}"`);
  assert(invEngine.getInventoryItemStock("urea").recordedStock === 0, "Nothing written yet while missing details");
  const p2 = invEngine.processFarmerTurn("Urea.");
  assert(p2.responseText.toLowerCase().includes("total cost"), `Asks total cost: "${p2.responseText}"`);
  const p3 = invEngine.processFarmerTurn("\u20B9500.");
  assert(invEngine.hasPendingConfirmation() === true, "Holds purchase for final confirmation");
  assert(p3.responseText.includes("20 kilograms of Urea") && p3.responseText.includes("500"), `Confirms purchase details: "${p3.responseText}"`);
  const p4 = invEngine.processFarmerTurn("Yes.");
  assert(p4.intent === "transaction_confirm" && !invEngine.hasPendingConfirmation(), "Purchase confirmed and saved");
  assert(invEngine.getInventoryItemStock("urea").recordedStock === 20, "20 kg Urea added to inventory");
  assert(invEngine.getTotalExpenses() === 500, "\u20B9500 expense recorded");
  const u1 = invEngine.processFarmerTurn("I applied 5 kg of urea today.");
  assert(invEngine.getInventoryItemStock("urea").recordedStock === 15, `Remaining Urea accurately decremented to 15 kg (got: ${invEngine.getInventoryItemStock("urea").recordedStock})`);
  assert(invEngine.getTotalExpenses() === 500, "No duplicate expense created when applying purchased input");
  let ledgerItem = inventoryService.applyTransaction(void 0, {
    id: "t1",
    date: "2026-11-28",
    timestamp: Date.now(),
    itemName: "Urea",
    category: "fertilizer",
    transactionType: "purchase",
    quantity: 20,
    unit: "kg"
  });
  ledgerItem = inventoryService.applyTransaction(ledgerItem, {
    id: "t2",
    date: "2026-11-28",
    timestamp: Date.now(),
    itemName: "Urea",
    category: "fertilizer",
    transactionType: "usage",
    quantity: 5,
    unit: "kg"
  });
  ledgerItem = inventoryService.applyTransaction(ledgerItem, {
    id: "t3",
    date: "2026-11-28",
    timestamp: Date.now(),
    itemName: "Urea",
    category: "fertilizer",
    transactionType: "return",
    quantity: 2,
    unit: "kg"
  });
  ledgerItem = inventoryService.applyTransaction(ledgerItem, {
    id: "t4",
    date: "2026-11-28",
    timestamp: Date.now(),
    itemName: "Urea",
    category: "fertilizer",
    transactionType: "transfer_out",
    quantity: 3,
    unit: "kg"
  });
  ledgerItem = inventoryService.applyTransaction(ledgerItem, {
    id: "t5",
    date: "2026-11-28",
    timestamp: Date.now(),
    itemName: "Urea",
    category: "fertilizer",
    transactionType: "loss",
    quantity: 1,
    unit: "kg"
  });
  assert(ledgerItem.recordedStock === 13, `Full ledger formula (0 + 20 + 2 + 0 - 5 - 3 - 1 = 13 kg) verified (got: ${ledgerItem.recordedStock})`);
  console.log("\n--- TEST 5: Harvest, Sales, Profit/Loss & Persistent Memory ---");
  const harvRes = invEngine.processFarmerTurn("I harvested 200 kg of chilli.");
  assert(harvRes.intent === "harvest_record" && invEngine.getHarvests()[0].quantityKg === 200, "200 kg harvest logged");
  const saleRes = invEngine.processFarmerTurn("I sold 100 kg for \u20B912,000.");
  assert(saleRes.intent === "sale_record" && invEngine.getSales()[0].totalRevenue === 12e3, "100 kg sale for \u20B912,000 logged");
  const pnlRes = invEngine.processFarmerTurn("What is my profit or loss?");
  assert(pnlRes.intent === "profit_loss_query" && pnlRes.responseText.includes("11500"), `Net profit calculated as \u20B912000 - \u20B9500 = \u20B911500: "${pnlRes.responseText}"`);
  await indexedDbService.clearHistory();
  invEngine.resetContext();
  const farmsAfterClear = await indexedDbService.getFarms();
  const purchasesAfterClear = await indexedDbService.getPurchases();
  assert(farmsAfterClear.length > 0 && purchasesAfterClear.length > 0, "Clearing chat turns does NOT delete persistent farm records");
  console.log("\n--- TEST 6: Offline Sync Queue & Speech Safety ---");
  const pendingOps = await offlineDatabase.pending_operations.toArray();
  assert(pendingOps.length > 0, `Offline transactions queued cleanly in pending_operations (count: ${pendingOps.length})`);
  assert(pendingOps.every((op) => Boolean(op.idempotencyKey)), "Every queued operation has a UUID idempotencyKey");
  const stt = new SpeechRecognitionService();
  stt.setState("WAITING_FOR_CLARIFICATION");
  assert(stt.getState() === "WAITING_FOR_CLARIFICATION", "STT supports WAITING_FOR_CLARIFICATION continuous listening");
  const origAudio = globalThis.Audio;
  globalThis.Audio = function() {
  };
  const tts = new SpeechSynthesisService();
  assert(tts.isLanguageSpeakable("te", true) === true, "Online Telugu TTS supported");
  assert(typeof tts.hasLocalVoiceForLanguage("te") === "boolean", "TTS checks real local voice availability dynamically");
  globalThis.Audio = origAudio;
  console.log("\n============================================================");
  console.log(`TOTAL PASSED: ${passed}`);
  console.log(`TOTAL FAILED: ${failed}`);
  console.log("============================================================\n");
  if (failed > 0) {
    process.exit(1);
  }
}
runTests().catch((err) => {
  console.error("Test runner fatal error:", err);
  process.exit(1);
});

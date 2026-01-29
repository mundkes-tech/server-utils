"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AppError: () => AppError,
  appError: () => appError,
  fail: () => fail,
  getEnv: () => getEnv,
  ok: () => ok,
  safe: () => safe
});
module.exports = __toCommonJS(index_exports);

// src/response.ts
var ok = (data, message) => {
  return {
    success: true,
    message,
    data
  };
};
var fail = (message = "Error", code = "Error") => {
  return {
    success: false,
    code,
    message
  };
};

// src/error.ts
var AppError = class extends Error {
  constructor(code, message, status = 400) {
    super(message);
    this.code = code;
    this.status = status;
  }
};
var appError = (code, message, status) => {
  return new AppError(code, message, status);
};

// src/async.ts
var safe = (fn) => {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };
};

// src/env.ts
var getEnv = (key) => {
  const value = process.env[key];
  if (!value) throw new Error(`Missing env: ${key}`);
  return value;
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AppError,
  appError,
  fail,
  getEnv,
  ok,
  safe
});

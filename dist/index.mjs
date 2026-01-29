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
export {
  AppError,
  appError,
  fail,
  getEnv,
  ok,
  safe
};

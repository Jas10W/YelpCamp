class AppError extends Error {
  constructor(msg, status, options = {}) {
    super(msg, options);
    this.status = status;
  }
  get status() {
    return this._status;
  }
  set status(value) {
    if (!Number.isInteger(value) || value < 100 || value > 599) {
      throw new Error("Invalid Status Code");
    }
    this._status = value;
  }
}

module.exports = AppError;

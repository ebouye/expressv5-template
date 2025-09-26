import HttpStatusCodes from "./http-status-codes";

/**
 * Error with status code and messages.
 */
export class HttpError extends Error {
  public statusCode: HttpStatusCodes;

  constructor(statusCode: HttpStatusCodes, message: string) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}

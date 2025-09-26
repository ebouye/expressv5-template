import HttpStatusCodes from "./http-status-codes";

/**
 * Error with status code and messages.
 */
export class HttpError extends Error {
  public statusCode: HttpStatusCodes;
  public details?: any;

  constructor(statusCode: HttpStatusCodes, message: string, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;

    
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}

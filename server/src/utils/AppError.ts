/**
 * An expected, operational error carrying an HTTP status code.
 * Throw it from routes or services; the central error handler turns it
 * into a JSON response.
 */
export class AppError extends Error {
  readonly statusCode: number

  constructor(message: string, statusCode: number) {
    super(message)
    this.name = 'AppError'
    this.statusCode = statusCode
  }
}

class BaseError extends Error {
  public readonly context?: string;
  constructor(
    message: string,
    options: { cause?: Error; context?: string } = {},
  ) {
    const { cause, context } = options;

    super(message, { cause });

    this.name = this.constructor.name;
    this.context = context;
  }
}

export class GetLedConfigError extends BaseError {
  constructor(
    message: string,
    options: { cause?: Error; context?: string } = {},
  ) {
    super(message, options);
  }
}

export class GetSlowSampleDataError extends BaseError {
  constructor(
    message: string,
    options: { cause?: Error; context?: string } = {},
  ) {
    super(message, options);
  }
}

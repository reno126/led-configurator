class BaseError extends Error {
  public readonly context?: string;
  constructor(
    message: string,
    options: { cause?: unknown; context?: string } = {},
  ) {
    const { cause, context } = options;

    super(message, { cause });

    this.name = this.constructor.name;
    this.context = context;
  }
}

export class GetLedConfigError extends BaseError {}

export class GetSlowSampleDataError extends BaseError {}

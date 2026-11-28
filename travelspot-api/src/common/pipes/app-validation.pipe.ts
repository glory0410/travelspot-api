import {
  ArgumentMetadata,
  BadRequestException,
  ValidationError,
  ValidationPipe,
} from '@nestjs/common';

export class AppValidationPipe extends ValidationPipe {
  constructor() {
    super({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory: (errors: ValidationError[]) =>
        new BadRequestException({
          message: 'Invalid request data.',
          errors: AppValidationPipe.flatten(errors),
        }),
    });
  }

  async transform(value: any, metadata: ArgumentMetadata) {
    if (metadata.type === 'body' && (value === undefined || value === null)) {
      value = {};
    }
    try {
      return await super.transform(value, metadata);
    } catch (err) {
      if (err instanceof BadRequestException && metadata.type === 'query') {
        const body = err.getResponse() as any;
        throw new BadRequestException({
          message: 'Invalid query parameter.',
          errors: body.errors || [body.message],
        });
      }
      throw err;
    }
  }

  static flatten(errors: ValidationError[]): string[] {
    const out: string[] = [];
    for (const e of errors) {
      if (e.constraints) {
        const messages = Object.values(e.constraints);
        out.push(messages[messages.length - 1]);
      }
      if (e.children?.length) out.push(...AppValidationPipe.flatten(e.children));
    }
    return out;
  }
}

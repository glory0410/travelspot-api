import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseIdPipe implements PipeTransform<string, number> {
  transform(value: string): number {
    const id = Number(value);
    if (!/^\d+$/.test(String(value)) || !Number.isSafeInteger(id) || id < 1) {
      throw new BadRequestException({
        message: 'Invalid request data.',
        errors: ['id must be a positive number.'],
      });
    }
    return id;
  }
}

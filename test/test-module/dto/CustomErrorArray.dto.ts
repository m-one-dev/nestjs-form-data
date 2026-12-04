import { MemoryStoredFile } from '../../../src/classes/storage/index.js';
import { IsFile } from '../../../src/decorators/index.js';

export class CustomErrorArrayDto {
  @IsFile({ message: 'Custom message', each: true })
  files: MemoryStoredFile[];
}

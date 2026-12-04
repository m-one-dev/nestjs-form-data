import { MemoryStoredFile } from '../../../src/classes/storage/index.js';
import { IsFile } from '../../../src/decorators/index.js';

export class CustomErrorSingleDto {
  @IsFile({message: 'Custom message'})
  file: MemoryStoredFile;
}

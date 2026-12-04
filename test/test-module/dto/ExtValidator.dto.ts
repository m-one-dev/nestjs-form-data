import { MemoryStoredFile } from '../../../src/classes/storage/index.js';
import { IsFile } from '../../../src/decorators/index.js';
import { HasExtension } from '../../../src/index.js';
import { MetaSource } from '../../../src/interfaces/MetaFieldSource.js';
import { IsOptional } from 'class-validator';

export class ExtValidatorDto {

  @IsOptional()
  @IsFile()
  @HasExtension('webp')
  file: MemoryStoredFile;

  @IsOptional()
  @IsFile()
  @HasExtension('txt', MetaSource.bufferMagicNumber)
  strictMagicNumber: MemoryStoredFile;

  @IsOptional()
  @IsFile()
  @HasExtension('txt', MetaSource.contentType)
  strictContentType: MemoryStoredFile;

}

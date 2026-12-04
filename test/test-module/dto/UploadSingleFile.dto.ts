import { MemoryStoredFile } from '../../../src/classes/storage/index.js';
import { HasMimeType, IsFile, MaxFileSize, MinFileSize } from '../../../src/decorators/index.js';

export class UploadSingleFileDto {

  @IsFile()
  @HasMimeType(['text/plain'])
  @MaxFileSize(5)
  @MinFileSize(3)
  file: MemoryStoredFile;

}
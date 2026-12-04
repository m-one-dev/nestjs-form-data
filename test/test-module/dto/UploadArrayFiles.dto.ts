import { MemoryStoredFile } from '../../../src/classes/storage/index.js';
import { HasMimeType, IsFiles, MaxFileSize, MinFileSize } from '../../../src/decorators/index.js';

export class UploadArrayFilesDto {

  @HasMimeType(['text/plain'], { each: true })
  @MaxFileSize(5, { each: true })
  @MinFileSize(3, { each: true })
  @IsFiles()
  files: MemoryStoredFile[];

}
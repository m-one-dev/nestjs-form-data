import { FormDataInterceptorConfig } from '../interfaces/FormDataInterceptorConfig.js';
import { MemoryStoredFile } from '../classes/storage/MemoryStoredFile.js';

export const DEFAULT_CONFIG: FormDataInterceptorConfig = {
  storage: MemoryStoredFile,
  cleanupAfterSuccessHandle: true,
  cleanupAfterFailedHandle: true,
  awaitCleanup: true,
  fileSystemStoragePath: '/tmp/nestjs-tmp-storage',
};

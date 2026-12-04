import { FormDataInterceptorConfig } from './FormDataInterceptorConfig.js';

export interface NestjsFormDataConfigFactory {
  configAsync(): Promise<FormDataInterceptorConfig> | FormDataInterceptorConfig;
}
import { DynamicModule, Module } from '@nestjs/common';
import { TestController } from './controllers/test.controller.js';
import { NestjsFormDataModule } from '../../src/index.js';
import { TestSubmoduleModule } from './modules/test-submodule/test.module.js';
import { FormDataInterceptorConfig } from '../../src/interfaces/index.js';

@Module({
  controllers: [
    TestController,
  ],
})
export class TestModule {


  static config(config: FormDataInterceptorConfig | any = {}): DynamicModule {
    return {
      module: TestModule,
      imports: [
        NestjsFormDataModule.configAsync({
          isGlobal: config?.isGlobal,
          useFactory: () => config,
        }),
        ...((config?.withSubmodule) ? [TestSubmoduleModule] : []),
      ],
    };
  }

}

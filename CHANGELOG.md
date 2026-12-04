## v12.1.0
- **BREAKING for CommonJS consumers on older Node lines**: the package is native ESM only (`"type": "module"`), with an `exports` map serving `.` and `./package.json`. Import it with `import`. A CommonJS consumer can still `require()` it on Node 20.19 or later in the 20 line, or on 22.12 or later, which `engines` (`^20.19.0 || >=22.12.0`) now asks for: below 20.19, on 21.x and on 22.0–22.11 the `require()` throws `ERR_REQUIRE_ESM`. TypeScript 6.0 refuses the import in a CommonJS file compiled with `module` `node16` or `node18` (TS1479); `node20`, `nodenext` and `commonjs` accept it. A deep import into `dist/` no longer resolves
- The `rxjs` peer range drops `^6.6.3`, with which the package never loaded: the interceptor imports its operators from the `rxjs` root, which exports them from rxjs 7.2 on. `map` comes from the root too, no longer from `rxjs/operators`. The `@nestjs/common` and `@nestjs/core` peer ranges drop `^7.0.0`, since Nest 7's own rxjs peer is `^6.0.0`
- `prepublish` becomes `prepublishOnly`, so a publish by hand runs the e2e suite and builds `dist` first, and `npm ci` no longer runs them. `publish.yml` publishes with `--ignore-scripts`: its test job runs the suite without the trusted-publishing token, and its publish job builds before it publishes
- CI loads the build by its name with `require()` and `import()` (`npm run test:load`) on Node 20.19.0 and 22.12.0, the floors `engines` names, and on 24 and 26 before the e2e suite
- `tsconfig.json` builds with `module` and `moduleResolution` `nodenext` and `isolatedModules`; relative imports carry `.js`, and an interface named in a decorated signature is imported with `import type`
- Tests run on Vitest 5 with unplugin-swc instead of Jest and ts-jest; `test:e2e` keeps its name, type-checks the tests with `tsc -p test/tsconfig.json` as ts-jest did, then runs `test/vitest-e2e.config.ts`. `@types/node` rises to `^24.0.0`, the oldest Node the e2e suite runs on, since Vitest 5's peer range refuses `^20`
- Dev dependencies moved to TypeScript 6.0 (`~6.0.3`)

## v12.0.0
- Published as `@m-one-dev/nestjs-form-data`, M One's fork of upstream
- **FEATURE**: NestJS 12 support — the `@nestjs/common` and `@nestjs/core` peer ranges accept `^12.0.0`
- **BREAKING**: When one module imports `NestjsFormDataModule` more than once, plain and through `config()` or `configAsync()`, NestJS 12 uses the first import's configuration, where NestJS 11 used the last. An `@Module()`'s own imports come before those of the dynamic module its static method returns, so a plain import there beside a configured one in a `forRoot()`-style method now gives the default configuration: the configured storage, limits and cleanup settings are ignored without an error. Import the module once in each module, either plain or configured
- Dev dependencies moved to NestJS 12, `@fastify/multipart` 10, TypeScript 5.9, Jest 30 and `@types/node` 20. NestJS 12 ships only as ESM, which Jest can `require()` only on Node 24.9+ with `--experimental-vm-modules`, so `test:e2e` passes that flag, CI runs on Node 24 and 26, and `.nvmrc` pins Node 26
- The test module no longer imports `NestjsFormDataModule` both plain and configured. On NestJS 12 its plain import came first, so the test configuration was ignored
- `tsconfig.json` limits global types to `node` and `jest`, so `tsc` inside a monorepo skips the `@types` packages in parent `node_modules` folders
- Publishing runs on a `v*` tag, which must match `package.json`'s version and sit on `master`
- Merged PR [Bump class-validator to the latest version](https://github.com/nvxdm/nestjs-form-data/pull/72) — added `class-validator` `^0.15.1` to peer dependencies (`0.15.0` was never published to npm) and bumped the dev dependency

## v11.0.1
- **FIX**: Fixed race condition where file cleanup was not awaited before sending response — `deleteFiles()` is now properly awaited in both success and error paths (`src/interceptors/FormData.interceptor.ts`)
- **FEATURE**: Added `awaitCleanup` configuration option (default: `true`). When `true`, the response waits for file cleanup to complete. Set to `false` for fire-and-forget cleanup and faster response times.

## v11.0.0
- **SECURITY**: Fixed prototype pollution vulnerability via multipart field names (`__proto__[key]`). The form-data result object is now created with `Object.create(null)` (`src/classes/FormReader.ts`)
- **SECURITY**: Fixed `HasMimeType` `strictSource` parameter being silently ignored — the constraint was never passed through to the validator (`src/decorators/validation/has-mime-type.validator.ts`)
- **FIX**: Fixed unhandled stream errors in `MemoryStoredFile` that could cause requests to hang indefinitely on client disconnect (`src/classes/storage/MemoryStoredFile.ts`)
- **FIX**: Fixed unhandled input stream errors in `FileSystemStoredFile` that could leave partial files on disk (`src/classes/storage/FileSystemStoredFile.ts`)
- **FIX**: Fixed `TypeError` crash when busboy emits events before `handle()` is called — `handlePromiseResolve`/`handlePromiseReject` are now initialized with no-ops (`src/classes/FormReader.ts`)
- **FIX**: Fixed `TypeError` crash in busboy limit event handlers when `config.limits` is undefined — added optional chaining (`src/classes/FormReader.ts`)
- **FIX**: Fixed orphaned files left on disk when `fileSize` limit triggers truncation — truncated files are now deleted immediately (`src/classes/FormReader.ts`)
- Major version now aligns with the supported NestJS major version

## v1.9.93
- Merged PR [Add support for nestjs 11](https://github.com/dmitriy-nz/nestjs-form-data/pull/66)
- Added "engines" section and `.nvmrc` file

### v1.9.91
- Resolved [Issue 55](https://github.com/dmitriy-nz/nestjs-form-data/issues/55)
- Added test cases for `Exposed` decorated fields

### v1.9.9
- Resolved [Issue 60](https://github.com/dmitriy-nz/nestjs-form-data/issues/60)
- Added test cases for `enableImplicitConversion` field in the `class-validator` transform options
- Modified `IsFile` validator to handle `enableImplicitConversion` param
- Some other test cases were improved

### v1.9.8
- Updated `README.md`, clarified `class-validator` pipe configuration

### v1.9.7
- `autoDeleteFile` config field separated to two fields: `cleanupAfterSuccessHandle` and `cleanupAfterFailedHandle`
- Extended `HasMimeType` validator, added regex support and asterisk match
- Extended tests for cover a new functionality
- Resolved [Issue 56](https://github.com/dmitriy-nz/nestjs-form-data/issues/56)
- Resolved [Issue 57](https://github.com/dmitriy-nz/nestjs-form-data/issues/57)
- Updated README.md - described additional information about the usage of new config fields and validations

### v1.9.6
- Updated peer deps: `reflect-metadata^0.2.0`
- Resolved [Issue 58](https://github.com/dmitriy-nz/nestjs-form-data/issues/58)
### v1.9.5
- Added missed exports: `MetaFieldSource` and MetaSource
- Resolved [Issue 52](https://github.com/dmitriy-nz/nestjs-form-data/issues/52)
### v1.9.4
- Minor npm publish fix
### v1.9.3
- Added missed exports: `MetaFieldSource` and MetaSource
- Resolved [Issue 52](https://github.com/dmitriy-nz/nestjs-form-data/issues/52)
### v1.9.2
- Added fastify support, thanks to [0x67](https://github.com/dmitriy-nz/nestjs-form-data/pull/53)
- Resolved [Issue 18](https://github.com/dmitriy-nz/nestjs-form-data/issues/18)
### v1.9.1
- Resolved [Issue 47](https://github.com/dmitriy-nz/nestjs-form-data/issues/41)
- Fixed issue with mappings files to same field
- Removed `node-append-field` library from dependencies and placed in the project (for modification)
- Added tests for reproduce [Issue 49](https://github.com/dmitriy-nz/nestjs-form-data/issues/49)

### v1.9.0
- Added NestJs 10 support

### v1.8.7
- Resolved [Issue 45](https://github.com/dmitriy-nz/nestjs-form-data/issues/45)
- Added support class-validator "^0.13.2" in peer dependencies

### v1.8.6
- Resolved [Issue 41](https://github.com/dmitriy-nz/nestjs-form-data/issues/41)
- Added the `isGlobal` configuration parameter, which allows you to make the module global for all submodules.
- Added tests to test the `isGlobal` parameter for future support.
- Updated readme

### v1.8.5 - v1.8.5

- Updated `peerDependencies` to version `^0.14.0`

### v1.8.3

- [fix issue 35](https://github.com/dmitriy-nz/nestjs-form-data/issues/35), added missing field `buffer: Buffer` in
  class `MemoryStoredFile` in version 1.8.0
- Fix link to changelog in README.md

### v1.8.2

- [fix issue 29](https://github.com/dmitriy-nz/nestjs-form-data/issues/29)
- Cleared the default error handling, which duplicated the standard error handling. Custom error handlers work again
- Fixed errors when deleting files after processing requests if there is no delete method

### v1.8.1

- [fix issue 34](https://github.com/dmitriy-nz/nestjs-form-data/issues/34)
- removed 'node:stream' imports to ensure compatibility

### v1.8.0

- Changed incoming arguments for the factory method `StoredFile.create()`
  Your custom classes for saving files will be broken, they will need to be fixed, example
  in `src/classes/storage/MemoryStoredFile.ts`
- Added [file-type](https://www.npmjs.com/package/file-type) dependency as a reliable source for getting file mime-type
  and extension.
- Changed `HasMimeType` validator, added second argument to strictly check mime-type source
- Added `HasExtension` validator, to check file extension, uses file-type
- Added tests to test validators
- Modified README.md, added more information about validators and their usage
- Added CHANGELOG.md


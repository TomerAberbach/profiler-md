# Wall time and memory growth profile

Spent 2.16s and recorded memory growth of 12.8 MiB.

| Category         |     % |    Time | Memory growth |
| ---------------- | ----: | ------: | ------------: |
| Third-party      | 74.2% |   1.60s |      10.5 MiB |
| Ours             | 14.9% | 322.5ms |       310 KiB |
| Standard library | 10.9% | 234.6ms |      1.98 MiB |
| Native           | <0.1% |   4.8µs |         248 B |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-php-workload/composer/`.

`—` stands for an unrecorded number of calls or a recursive call's cost, which may be overcounted.

## Wall time

### Hottest functions

#### Self time

Functions with the most wall time spent within the function body, excluding callees.

|    % |    Time | Calls |   Mean | Function                                                      | Location                                                                 |
| ---: | ------: | ----: | -----: | ------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 8.6% | 185.8ms | 2,084 |  0.1ms | `Composer\Pcre\Preg::isMatchStrictGroups`                     | `./vendor/composer/pcre/src/Preg.php:304`                                |
| 8.3% | 179.6ms |   229 |  0.8ms | `(anonymous)`                                                 | `./vendor/composer/ClassLoader.php:575`                                  |
| 7.6% | 164.0ms | 2,322 |  0.1ms | `Composer\Pcre\Preg::match`                                   | `./vendor/composer/pcre/src/Preg.php:29`                                 |
| 5.8% | 126.0ms |    41 |  3.1ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`            | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`        |
| 5.5% | 118.6ms | 2,084 |  0.1ms | `Composer\Pcre\Preg::matchStrictGroups`                       | `./vendor/composer/pcre/src/Preg.php:52`                                 |
| 3.6% |  78.2ms |    41 |  1.9ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`       | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`         |
| 3.5% |  74.8ms |    69 |  1.1ms | `Symfony\Component\Console\Input\InputDefinition->addOptions` | `./vendor/symfony/console/Input/InputDefinition.php:219`                 |
| 3.2% |  69.6ms |    18 |  3.9ms | `stream_get_contents`                                         | `<unknown>`                                                              |
| 3.1% |  67.4ms |   263 |  0.3ms | `Symfony\Component\Console\Input\InputOption->__construct`    | `./vendor/symfony/console/Input/InputOption.php:62`                      |
| 2.1% |  45.9ms | 1,869 | 24.5µs | `Composer\ClassMapGenerator\PhpFileCleaner->match`            | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`       |
| 2.1% |  45.3ms |     1 | 45.3ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`     | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`    |
| 1.9% |  41.5ms |   167 |  0.2ms | `next`                                                        | `FilterIterator`                                                         |
| 1.9% |  40.8ms | 2,322 | 17.6µs | `Composer\Pcre\Preg::pregMatch`                               | `./vendor/composer/pcre/src/Preg.php:427`                                |
| 1.9% |  40.1ms |     5 |  8.0ms | `Composer\EventDispatcher\EventDispatcher->doDispatch`        | `./src/Composer/EventDispatcher/EventDispatcher.php:179`                 |
| 1.7% |  37.4ms |   213 |  0.2ms | `Composer\Console\Input\InputOption->__construct`             | `./src/Composer/Console/Input/InputOption.php:46`                        |
| 1.4% |  30.9ms |   230 |  0.1ms | `Composer\Autoload\ClassLoader->loadClass`                    | `./vendor/composer/ClassLoader.php:423`                                  |
| 1.4% |  30.1ms |   230 |  0.1ms | `Composer\Autoload\ClassLoader->findFile`                     | `./vendor/composer/ClassLoader.php:442`                                  |
| 1.3% |  28.1ms | 1,061 | 26.5µs | `JsonSchema\SchemaStorage->expandRefs`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83` |
| 1.3% |  27.4ms |   284 |  0.1ms | `Symfony\Component\Console\Input\InputDefinition->addOption`  | `./vendor/symfony/console/Input/InputDefinition.php:229`                 |
| 1.2% |  26.5ms |   230 |  0.1ms | `Composer\Autoload\ClassLoader->findFileWithExtension`        | `./vendor/composer/ClassLoader.php:492`                                  |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|    % |    Time | Calls |   Mean | Function                                                                | Location                                                                 |
| ---: | ------: | ----: | -----: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 8.6% | 185.8ms | 2,084 |  0.1ms | `Composer\Pcre\Preg::isMatchStrictGroups`                               | `./vendor/composer/pcre/src/Preg.php:304`                                |
| 8.3% | 179.6ms |   229 |  0.8ms | `(anonymous)`                                                           | `./vendor/composer/ClassLoader.php:575`                                  |
| 7.6% | 164.0ms | 2,322 |  0.1ms | `Composer\Pcre\Preg::match`                                             | `./vendor/composer/pcre/src/Preg.php:29`                                 |
| 5.8% | 126.0ms |    41 |  3.1ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                      | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`        |
| 5.5% | 118.6ms | 2,084 |  0.1ms | `Composer\Pcre\Preg::matchStrictGroups`                                 | `./vendor/composer/pcre/src/Preg.php:52`                                 |
| 3.6% |  78.2ms |    41 |  1.9ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`                 | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`         |
| 3.5% |  74.8ms |    69 |  1.1ms | `Symfony\Component\Console\Input\InputDefinition->addOptions`           | `./vendor/symfony/console/Input/InputDefinition.php:219`                 |
| 3.1% |  67.4ms |   263 |  0.3ms | `Symfony\Component\Console\Input\InputOption->__construct`              | `./vendor/symfony/console/Input/InputOption.php:62`                      |
| 2.1% |  45.9ms | 1,869 | 24.5µs | `Composer\ClassMapGenerator\PhpFileCleaner->match`                      | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`       |
| 2.1% |  45.3ms |     1 | 45.3ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`               | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`    |
| 1.9% |  40.8ms | 2,322 | 17.6µs | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                                |
| 1.4% |  30.9ms |   230 |  0.1ms | `Composer\Autoload\ClassLoader->loadClass`                              | `./vendor/composer/ClassLoader.php:423`                                  |
| 1.4% |  30.1ms |   230 |  0.1ms | `Composer\Autoload\ClassLoader->findFile`                               | `./vendor/composer/ClassLoader.php:442`                                  |
| 1.3% |  28.1ms | 1,061 | 26.5µs | `JsonSchema\SchemaStorage->expandRefs`                                  | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83` |
| 1.3% |  27.4ms |   284 |  0.1ms | `Symfony\Component\Console\Input\InputDefinition->addOption`            | `./vendor/symfony/console/Input/InputDefinition.php:229`                 |
| 1.2% |  26.5ms |   230 |  0.1ms | `Composer\Autoload\ClassLoader->findFileWithExtension`                  | `./vendor/composer/ClassLoader.php:492`                                  |
| 1.2% |  26.1ms |   263 |  0.1ms | `Symfony\Component\Console\Input\InputOption->setDefault`               | `./vendor/symfony/console/Input/InputOption.php:178`                     |
| 1.2% |  26.1ms |    34 |  0.8ms | `Symfony\Component\Console\Command\Command->__construct`                | `./vendor/symfony/console/Command/Command.php:99`                        |
| 1.0% |  22.0ms |    44 |  0.5ms | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`     |
| 0.7% |  14.6ms |   148 |  0.1ms | `Symfony\Component\Console\Application->init`                           | `./vendor/symfony/console/Application.php:1290`                          |

###### Ours

|    % |   Time | Calls |   Mean | Function                                                 | Location                                                 |
| ---: | -----: | ----: | -----: | -------------------------------------------------------- | -------------------------------------------------------- |
| 1.9% | 40.1ms |     5 |  8.0ms | `Composer\EventDispatcher\EventDispatcher->doDispatch`   | `./src/Composer/EventDispatcher/EventDispatcher.php:179` |
| 1.7% | 37.4ms |   213 |  0.2ms | `Composer\Console\Input\InputOption->__construct`        | `./src/Composer/Console/Input/InputOption.php:46`        |
| 1.1% | 23.0ms |    25 |  0.9ms | `Composer\Util\Platform::expandPath`                     | `./src/Composer/Util/Platform.php:97`                    |
| 1.0% | 21.9ms |     1 | 21.9ms | `Composer\Factory::create`                               | `./src/Composer/Factory.php:617`                         |
| 1.0% | 21.2ms |     5 |  4.2ms | `Composer\EventDispatcher\EventDispatcher->getListeners` | `./src/Composer/EventDispatcher/EventDispatcher.php:533` |
| 1.0% | 21.0ms |     1 | 21.0ms | `Composer\Command\BaseCommand->initialize`               | `./src/Composer/Command/BaseCommand.php:221`             |
| 0.8% | 18.3ms |    15 |  1.2ms | `Composer\Util\Silencer::call`                           | `./src/Composer/Util/Silencer.php:63`                    |
| 0.7% | 16.1ms |    56 |  0.3ms | `Composer\Util\Platform::getEnv`                         | `./src/Composer/Util/Platform.php:64`                    |
| 0.7% | 15.1ms |     1 | 15.1ms | `Composer\Factory::getCacheDir`                          | `./src/Composer/Factory.php:99`                          |
| 0.6% | 12.1ms |     2 |  6.0ms | `Composer\Factory::useXdg`                               | `./src/Composer/Factory.php:703`                         |
| 0.5% | 10.2ms |     1 | 10.2ms | `Composer\Config->__construct`                           | `./src/Composer/Config.php:122`                          |
| 0.3% |  5.8ms |   173 | 33.6µs | `Composer\Util\Filesystem->normalizePath`                | `./src/Composer/Util/Filesystem.php:599`                 |
| 0.2% |  5.3ms |    23 |  0.2ms | `Composer\Config->getComposerEnv`                        | `./src/Composer/Config.php:560`                          |
| 0.2% |  5.1ms |    39 |  0.1ms | `Composer\Util\Filesystem->findShortestPath`             | `./src/Composer/Util/Filesystem.php:466`                 |
| 0.2% |  5.0ms |    40 |  0.1ms | `Composer\Autoload\AutoloadGenerator->getPathCode`       | `./src/Composer/Autoload/AutoloadGenerator.php:735`      |
| 0.2% |  4.9ms |     1 |  4.9ms | `Composer\Factory::createConfig`                         | `./src/Composer/Factory.php:165`                         |
| 0.2% |  4.4ms |    50 |  0.1ms | `Composer\Config->get`                                   | `./src/Composer/Config.php:279`                          |
| 0.2% |  4.1ms |     1 |  4.1ms | `Composer\Command\InstallCommand->configure`             | `./src/Composer/Command/InstallCommand.php:38`           |
| 0.2% |  3.9ms |     1 |  3.9ms | `Composer\Factory->createDefaultInstallers`              | `./src/Composer/Factory.php:582`                         |
| 0.2% |  3.6ms |     1 |  3.6ms | `Composer\Autoload\AutoloadGenerator->dump`              | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |

###### Standard library

|     % |   Time | Calls |   Mean | Function                | Location         |
| ----: | -----: | ----: | -----: | ----------------------- | ---------------- |
|  3.2% | 69.6ms |    18 |  3.9ms | `stream_get_contents`   | `<unknown>`      |
|  1.9% | 41.5ms |   167 |  0.2ms | `next`                  | `FilterIterator` |
|  1.1% | 23.4ms |    41 |  0.6ms | `php_strip_whitespace`  | `<unknown>`      |
|  0.8% | 16.6ms |     9 |  1.8ms | `file_put_contents`     | `<unknown>`      |
|  0.7% | 15.9ms | 2,504 |  6.4µs | `preg_match`            | `<unknown>`      |
|  0.4% |  8.4ms |    92 |  0.1ms | `array_filter`          | `<unknown>`      |
|  0.4% |  8.3ms |    10 |  0.8ms | `proc_open`             | `<unknown>`      |
|  0.3% |  7.0ms |   243 | 28.8µs | `file_exists`           | `<unknown>`      |
|  0.3% |  6.5ms |     1 |  6.5ms | `openssl_x509_parse`    | `<unknown>`      |
|  0.3% |  5.9ms |     3 |  2.0ms | `usleep`                | `<unknown>`      |
|  0.3% |  5.4ms |    13 |  0.4ms | `file_get_contents`     | `<unknown>`      |
|  0.2% |  5.3ms |    28 |  0.2ms | `fwrite`                | `<unknown>`      |
|  0.2% |  3.4ms |   273 | 12.5µs | `preg_replace_callback` | `<unknown>`      |
|  0.1% |  1.9ms |   100 | 19.4µs | `preg_match_all`        | `<unknown>`      |
|  0.1% |  1.5ms |    31 | 47.5µs | `array_map`             | `<unknown>`      |
| <0.1% |  1.1ms |     7 |  0.2ms | `rewind`                | `FilterIterator` |
| <0.1% |  0.9ms |    44 | 19.5µs | `isDir`                 | `SplFileInfo`    |
| <0.1% |  0.8ms |    61 | 12.8µs | `realpath`              | `<unknown>`      |
| <0.1% |  0.8ms |    37 | 20.4µs | `stream_select`         | `<unknown>`      |
| <0.1% |  0.7ms |    48 | 13.6µs | `str_replace`           | `<unknown>`      |

#### Total time

Functions with the most wall time spent within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

|      % |    Time | Calls |    Mean | Function                                                  | Location                                                              |
| -----: | ------: | ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |   2.16s |     — |       — | `{main}`                                                  | `./bin/composer:1`                                                    |
|  98.5% |   2.13s |     1 |   2.13s | `Composer\Console\Application->run`                       | `./src/Composer/Console/Application.php:142`                          |
|  97.2% |   2.10s |     1 |   2.10s | `Symfony\Component\Console\Application->run`              | `./vendor/symfony/console/Application.php:137`                        |
|  93.5% |   2.02s |     1 |   2.02s | `Composer\Console\Application->doRun`                     | `./src/Composer/Console/Application.php:151`                          |
|  73.3% |   1.58s |     1 |   1.58s | `Symfony\Component\Console\Application->doRun`            | `./vendor/symfony/console/Application.php:220`                        |
|  71.5% |   1.55s |     1 |   1.55s | `Symfony\Component\Console\Application->doRunCommand`     | `./vendor/symfony/console/Application.php:990`                        |
|  71.5% |   1.55s |     1 |   1.55s | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`                    |
|  47.4% |   1.02s |     1 |   1.02s | `Composer\Command\DumpAutoloadCommand->execute`           | `./src/Composer/Command/DumpAutoloadCommand.php:57`                   |
|  47.1% |   1.02s |     1 |   1.02s | `Composer\Autoload\AutoloadGenerator->dump`               | `./src/Composer/Autoload/AutoloadGenerator.php:176`                   |
|  44.0% | 950.7ms |     1 | 950.7ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|  35.8% | 773.8ms |    41 |  18.9ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`   | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`      |
|  30.3% | 654.5ms |    41 |  16.0ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`        | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`     |
|  24.2% | 522.2ms | 1,869 |   0.3ms | `Composer\ClassMapGenerator\PhpFileCleaner->match`        | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`    |
|  23.5% | 507.3ms |     1 | 507.3ms | `Composer\Command\BaseCommand->initialize`                | `./src/Composer/Command/BaseCommand.php:221`                          |
|  22.6% | 487.7ms | 2,084 |   0.2ms | `Composer\Pcre\Preg::isMatchStrictGroups`                 | `./vendor/composer/pcre/src/Preg.php:304`                             |
|  19.9% | 428.9ms |     1 | 428.9ms | `Composer\Command\BaseCommand->tryComposer`               | `./src/Composer/Command/BaseCommand.php:122`                          |
|  19.9% | 428.9ms |     1 | 428.9ms | `Composer\Console\Application->getComposer`               | `./src/Composer/Console/Application.php:535`                          |
|  19.8% | 428.8ms |     1 | 428.8ms | `Composer\Factory::create`                                | `./src/Composer/Factory.php:617`                                      |
|  18.8% | 406.9ms |     2 | 203.5ms | `Composer\Factory->createComposer`                        | `./src/Composer/Factory.php:281`                                      |
|  18.4% | 398.5ms |     3 | 132.8ms | `Symfony\Component\Console\Application->find`             | `./vendor/symfony/console/Application.php:671`                        |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Calls |    Mean | Function                                                         | Location                                                              |
| ----: | ------: | ----: | ------: | ---------------------------------------------------------------- | --------------------------------------------------------------------- |
| 97.2% |   2.10s |     1 |   2.10s | `Symfony\Component\Console\Application->run`                     | `./vendor/symfony/console/Application.php:137`                        |
| 73.3% |   1.58s |     1 |   1.58s | `Symfony\Component\Console\Application->doRun`                   | `./vendor/symfony/console/Application.php:220`                        |
| 71.5% |   1.55s |     1 |   1.55s | `Symfony\Component\Console\Application->doRunCommand`            | `./vendor/symfony/console/Application.php:990`                        |
| 71.5% |   1.55s |     1 |   1.55s | `Symfony\Component\Console\Command\Command->run`                 | `./vendor/symfony/console/Command/Command.php:250`                    |
| 44.0% | 950.7ms |     1 | 950.7ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`        | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
| 35.8% | 773.8ms |    41 |  18.9ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`          | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`      |
| 30.3% | 654.5ms |    41 |  16.0ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`               | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`     |
| 24.2% | 522.2ms | 1,869 |   0.3ms | `Composer\ClassMapGenerator\PhpFileCleaner->match`               | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`    |
| 22.6% | 487.7ms | 2,084 |   0.2ms | `Composer\Pcre\Preg::isMatchStrictGroups`                        | `./vendor/composer/pcre/src/Preg.php:304`                             |
| 18.4% | 398.5ms |     3 | 132.8ms | `Symfony\Component\Console\Application->find`                    | `./vendor/symfony/console/Application.php:671`                        |
| 18.0% | 389.7ms |   148 |   2.6ms | `Symfony\Component\Console\Application->init`                    | `./vendor/symfony/console/Application.php:1290`                       |
| 14.1% | 303.8ms |    34 |   8.9ms | `Symfony\Component\Console\Command\Command->__construct`         | `./vendor/symfony/console/Command/Command.php:99`                     |
| 14.0% | 301.9ms | 2,084 |   0.1ms | `Composer\Pcre\Preg::matchStrictGroups`                          | `./vendor/composer/pcre/src/Preg.php:52`                              |
| 13.0% | 280.0ms |   230 |   1.2ms | `Composer\Autoload\ClassLoader->loadClass`                       | `./vendor/composer/ClassLoader.php:423`                               |
|  9.7% | 210.6ms | 2,322 |   0.1ms | `Composer\Pcre\Preg::match`                                      | `./vendor/composer/pcre/src/Preg.php:29`                              |
|  8.3% | 180.0ms |   229 |   0.8ms | `(anonymous)`                                                    | `./vendor/composer/ClassLoader.php:575`                               |
|  5.3% | 114.6ms |    67 |   1.7ms | `Symfony\Component\Console\Input\InputDefinition->setDefinition` | `./vendor/symfony/console/Input/InputDefinition.php:50`               |
|  5.1% | 110.0ms |   263 |   0.4ms | `Symfony\Component\Console\Input\InputOption->__construct`       | `./vendor/symfony/console/Input/InputOption.php:62`                   |
|  5.0% | 107.9ms |    68 |   1.6ms | `Symfony\Component\Console\Input\InputDefinition->setOptions`    | `./vendor/symfony/console/Input/InputDefinition.php:206`              |
|  4.7% | 102.0ms |    69 |   1.5ms | `Symfony\Component\Console\Input\InputDefinition->addOptions`    | `./vendor/symfony/console/Input/InputDefinition.php:219`              |

###### Ours

|      % |    Time | Calls |    Mean | Function                                               | Location                                                 |
| -----: | ------: | ----: | ------: | ------------------------------------------------------ | -------------------------------------------------------- |
| 100.0% |   2.16s |     — |       — | `{main}`                                               | `./bin/composer:1`                                       |
|  98.5% |   2.13s |     1 |   2.13s | `Composer\Console\Application->run`                    | `./src/Composer/Console/Application.php:142`             |
|  93.5% |   2.02s |     1 |   2.02s | `Composer\Console\Application->doRun`                  | `./src/Composer/Console/Application.php:151`             |
|  47.4% |   1.02s |     1 |   1.02s | `Composer\Command\DumpAutoloadCommand->execute`        | `./src/Composer/Command/DumpAutoloadCommand.php:57`      |
|  47.1% |   1.02s |     1 |   1.02s | `Composer\Autoload\AutoloadGenerator->dump`            | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
|  23.5% | 507.3ms |     1 | 507.3ms | `Composer\Command\BaseCommand->initialize`             | `./src/Composer/Command/BaseCommand.php:221`             |
|  19.9% | 428.9ms |     1 | 428.9ms | `Composer\Command\BaseCommand->tryComposer`            | `./src/Composer/Command/BaseCommand.php:122`             |
|  19.9% | 428.9ms |     1 | 428.9ms | `Composer\Console\Application->getComposer`            | `./src/Composer/Console/Application.php:535`             |
|  19.8% | 428.8ms |     1 | 428.8ms | `Composer\Factory::create`                             | `./src/Composer/Factory.php:617`                         |
|  18.8% | 406.9ms |     2 | 203.5ms | `Composer\Factory->createComposer`                     | `./src/Composer/Factory.php:281`                         |
|  16.5% | 357.0ms |     1 | 357.0ms | `Composer\Console\Application->getDefaultCommands`     | `./src/Composer/Console/Application.php:594`             |
|   5.9% | 127.1ms |     1 | 127.1ms | `Composer\Factory::createConfig`                       | `./src/Composer/Factory.php:165`                         |
|   5.2% | 113.2ms |   213 |   0.5ms | `Composer\Console\Input\InputOption->__construct`      | `./src/Composer/Console/Input/InputOption.php:46`        |
|   3.9% |  83.6ms |     1 |  83.6ms | `Composer\Json\JsonFile->validateSchema`               | `./src/Composer/Json/JsonFile.php:201`                   |
|   3.9% |  83.5ms |     1 |  83.5ms | `Composer\Json\JsonFile::validateJsonSchema`           | `./src/Composer/Json/JsonFile.php:227`                   |
|   3.1% |  67.0ms |     1 |  67.0ms | `Composer\Package\Loader\RootPackageLoader->load`      | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
|   2.9% |  62.9ms |    15 |   4.2ms | `Composer\Util\Silencer::call`                         | `./src/Composer/Util/Silencer.php:63`                    |
|   2.8% |  61.5ms |     5 |  12.3ms | `Composer\EventDispatcher\EventDispatcher->doDispatch` | `./src/Composer/EventDispatcher/EventDispatcher.php:179` |
|   2.8% |  61.2ms |     3 |  20.4ms | `Composer\EventDispatcher\EventDispatcher->dispatch`   | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |
|   2.5% |  54.3ms |    24 |   2.3ms | `Composer\IO\ConsoleIO->doWrite`                       | `./src/Composer/IO/ConsoleIO.php:153`                    |

###### Standard library

|     % |   Time | Calls |   Mean | Function                | Location         |
| ----: | -----: | ----: | -----: | ----------------------- | ---------------- |
|  3.8% | 82.6ms |   167 |  0.5ms | `next`                  | `FilterIterator` |
|  3.2% | 69.6ms |    18 |  3.9ms | `stream_get_contents`   | `<unknown>`      |
|  1.1% | 23.4ms |    41 |  0.6ms | `php_strip_whitespace`  | `<unknown>`      |
|  0.8% | 16.6ms |     9 |  1.8ms | `file_put_contents`     | `<unknown>`      |
|  0.7% | 15.9ms | 2,504 |  6.4µs | `preg_match`            | `<unknown>`      |
|  0.6% | 13.4ms |     7 |  1.9ms | `rewind`                | `FilterIterator` |
|  0.4% |  8.5ms |    92 |  0.1ms | `array_filter`          | `<unknown>`      |
|  0.4% |  8.3ms |    10 |  0.8ms | `proc_open`             | `<unknown>`      |
|  0.3% |  7.0ms |   243 | 28.8µs | `file_exists`           | `<unknown>`      |
|  0.3% |  6.5ms |     1 |  6.5ms | `openssl_x509_parse`    | `<unknown>`      |
|  0.3% |  5.9ms |     3 |  2.0ms | `usleep`                | `<unknown>`      |
|  0.3% |  5.4ms |    13 |  0.4ms | `file_get_contents`     | `<unknown>`      |
|  0.2% |  5.3ms |    28 |  0.2ms | `fwrite`                | `<unknown>`      |
|  0.2% |  4.3ms |    31 |  0.1ms | `array_map`             | `<unknown>`      |
|  0.2% |  3.4ms |   273 | 12.5µs | `preg_replace_callback` | `<unknown>`      |
|  0.1% |  1.9ms |   100 | 19.4µs | `preg_match_all`        | `<unknown>`      |
| <0.1% |  0.9ms |    44 | 19.5µs | `isDir`                 | `SplFileInfo`    |
| <0.1% |  0.8ms |    61 | 12.8µs | `realpath`              | `<unknown>`      |
| <0.1% |  0.8ms |    37 | 20.4µs | `stream_select`         | `<unknown>`      |
| <0.1% |  0.7ms |    48 | 13.6µs | `str_replace`           | `<unknown>`      |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

|      % |  Time | Calls | Caller   | Location           |
| -----: | ----: | ----: | -------- | ------------------ |
| 100.0% | 2.13s |     1 | `{main}` | `./bin/composer:1` |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

|      % |  Time | Calls | Caller                              | Location                                     |
| -----: | ----: | ----: | ----------------------------------- | -------------------------------------------- |
| 100.0% | 2.10s |     1 | `Composer\Console\Application->run` | `./src/Composer/Console/Application.php:142` |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

|      % |  Time | Calls | Caller                                       | Location                                       |
| -----: | ----: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 100.0% | 2.02s |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

|      % |  Time | Calls | Caller                                | Location                                     |
| -----: | ----: | ----: | ------------------------------------- | -------------------------------------------- |
| 100.0% | 1.58s |     1 | `Composer\Console\Application->doRun` | `./src/Composer/Console/Application.php:151` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

|      % |  Time | Calls | Caller                                         | Location                                       |
| -----: | ----: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 100.0% | 1.55s |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

|      % |  Time | Calls | Caller                                                | Location                                       |
| -----: | ----: | ----: | ----------------------------------------------------- | ---------------------------------------------- |
| 100.0% | 1.55s |     1 | `Symfony\Component\Console\Application->doRunCommand` | `./vendor/symfony/console/Application.php:990` |

###### `Composer\Command\DumpAutoloadCommand->execute` (`./src/Composer/Command/DumpAutoloadCommand.php:57`)

|      % |  Time | Calls | Caller                                           | Location                                           |
| -----: | ----: | ----: | ------------------------------------------------ | -------------------------------------------------- |
| 100.0% | 1.02s |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

|      % |  Time | Calls | Caller                                          | Location                                            |
| -----: | ----: | ----: | ----------------------------------------------- | --------------------------------------------------- |
| 100.0% | 1.02s |     1 | `Composer\Command\DumpAutoloadCommand->execute` | `./src/Composer/Command/DumpAutoloadCommand.php:57` |

###### `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`)

|      % |    Time | Calls | Caller                                      | Location                                            |
| -----: | ------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| 100.0% | 950.7ms |     1 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |

###### `Composer\ClassMapGenerator\PhpFileParser::findClasses` (`./vendor/composer/class-map-generator/src/PhpFileParser.php:29`)

|      % |    Time | Calls | Caller                                                    | Location                                                              |
| -----: | ------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% | 773.8ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `Composer\ClassMapGenerator\PhpFileCleaner->clean` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`)

|      % |    Time | Calls | Caller                                                  | Location                                                         |
| -----: | ------: | ----: | ------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% | 654.5ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29` |

###### `Composer\ClassMapGenerator\PhpFileCleaner->match` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`)

|      % |    Time | Calls | Caller                                             | Location                                                          |
| -----: | ------: | ----: | -------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% | 522.2ms | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->clean` | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

|      % |    Time | Calls | Caller                                           | Location                                           |
| -----: | ------: | ----: | ------------------------------------------------ | -------------------------------------------------- |
| 100.0% | 507.3ms |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Composer\Pcre\Preg::isMatchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:304`)

|     % |    Time | Calls | Caller                                                        | Location                                                              |
| ----: | ------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| 97.7% | 476.3ms | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->match`            | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`    |
|  1.2% |   5.8ms |   173 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:599`                              |
|  1.1% |   5.6ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |
| <0.1% |   0.1ms |     1 | `Composer\Json\JsonFile::detectIndenting`                     | `./src/Composer/Json/JsonFile.php:380`                                |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

|      % |    Time | Calls | Caller                                     | Location                                     |
| -----: | ------: | ----: | ------------------------------------------ | -------------------------------------------- |
| 100.0% | 428.9ms |     1 | `Composer\Command\BaseCommand->initialize` | `./src/Composer/Command/BaseCommand.php:221` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:535`)

|      % |    Time | Calls | Caller                                      | Location                                     |
| -----: | ------: | ----: | ------------------------------------------- | -------------------------------------------- |
| 100.0% | 428.9ms |     1 | `Composer\Command\BaseCommand->tryComposer` | `./src/Composer/Command/BaseCommand.php:122` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

|      % |    Time | Calls | Caller                                      | Location                                     |
| -----: | ------: | ----: | ------------------------------------------- | -------------------------------------------- |
| 100.0% | 428.8ms |     1 | `Composer\Console\Application->getComposer` | `./src/Composer/Console/Application.php:535` |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:281`)

|      % |    Time | Calls | Caller                                   | Location                         |
| -----: | ------: | ----: | ---------------------------------------- | -------------------------------- |
| 100.0% | 406.9ms |     1 | `Composer\Factory::create`               | `./src/Composer/Factory.php:617` |
|      — |       — |     1 | `Composer\Factory->createGlobalComposer` | `./src/Composer/Factory.php:487` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

|     % |    Time | Calls | Caller                                         | Location                                       |
| ----: | ------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 99.8% | 397.6ms |     2 | `Composer\Console\Application->doRun`          | `./src/Composer/Console/Application.php:151`   |
|  0.2% |   0.9ms |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

|      % |    Time | Calls | Caller                                        | Location                                       |
| -----: | ------: | ----: | --------------------------------------------- | ---------------------------------------------- |
| 100.0% | 389.7ms |     3 | `Symfony\Component\Console\Application->find` | `./vendor/symfony/console/Application.php:671` |
|  <0.1% |  24.6µs |   108 | `Symfony\Component\Console\Application->has`  | `./vendor/symfony/console/Application.php:592` |
|  <0.1% |   0.6µs |     3 | `Symfony\Component\Console\Application->get`  | `./vendor/symfony/console/Application.php:560` |
|      — |       — |    34 | `Symfony\Component\Console\Application->add`  | `./vendor/symfony/console/Application.php:523` |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:594`)

|      % |    Time | Calls | Caller                                        | Location                                        |
| -----: | ------: | ----: | --------------------------------------------- | ----------------------------------------------- |
| 100.0% | 357.0ms |     1 | `Symfony\Component\Console\Application->init` | `./vendor/symfony/console/Application.php:1290` |

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

|     % |    Time | Calls | Caller                                                           | Location                                                  |
| ----: | ------: | ----: | ---------------------------------------------------------------- | --------------------------------------------------------- |
| 94.2% | 286.3ms |    30 | `Composer\Console\Application->getDefaultCommands`               | `./src/Composer/Console/Application.php:594`              |
|  5.0% |  15.1ms |     3 | `Symfony\Component\Console\Application->getDefaultCommands`      | `./vendor/symfony/console/Application.php:1115`           |
|  0.8% |   2.5ms |     1 | `Symfony\Component\Console\Command\CompleteCommand->__construct` | `./vendor/symfony/console/Command/CompleteCommand.php:41` |

###### `Composer\Pcre\Preg::matchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:52`)

|      % |    Time | Calls | Caller                                    | Location                                  |
| -----: | ------: | ----: | ----------------------------------------- | ----------------------------------------- |
| 100.0% | 301.9ms | 2,084 | `Composer\Pcre\Preg::isMatchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:304` |

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

|     % |   Time | Calls | Caller                                                    | Location                                                              |
| ----: | -----: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 13.5% | 37.8ms |    31 | `Composer\Console\Application->getDefaultCommands`        | `./src/Composer/Console/Application.php:594`                          |
|  8.8% | 24.7ms |     2 | `Composer\Factory::createOutput`                          | `./src/Composer/Factory.php:259`                                      |
|  8.3% | 23.3ms |     5 | `Composer\Console\Application->doRun`                     | `./src/Composer/Console/Application.php:151`                          |
|  5.1% | 14.2ms |     2 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|  4.9% | 13.7ms |     1 | `Composer\Package\Locker->__construct`                    | `./src/Composer/Package/Locker.php:65`                                |

###### `Composer\Pcre\Preg::match` (`./vendor/composer/pcre/src/Preg.php:29`)

|     % |    Time | Calls | Caller                                  | Location                                  |
| ----: | ------: | ----: | --------------------------------------- | ----------------------------------------- |
| 86.7% | 182.5ms | 2,084 | `Composer\Pcre\Preg::matchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:52`  |
| 13.3% |  28.0ms |   238 | `Composer\Pcre\Preg::isMatch`           | `./vendor/composer/pcre/src/Preg.php:289` |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|  % | Time | Calls | Caller                                     | Location                                |
| -: | ---: | ----: | ------------------------------------------ | --------------------------------------- |
|  — |    — |   229 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Factory::createConfig` (`./src/Composer/Factory.php:165`)

|      % |    Time | Calls | Caller                             | Location                         |
| -----: | ------: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% | 127.1ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:281` |

###### `Symfony\Component\Console\Input\InputDefinition->setDefinition` (`./vendor/symfony/console/Input/InputDefinition.php:50`)

|     % |   Time | Calls | Caller                                                         | Location                                                |
| ----: | -----: | ----: | -------------------------------------------------------------- | ------------------------------------------------------- |
| 78.5% | 90.0ms |    30 | `Symfony\Component\Console\Command\Command->setDefinition`     | `./vendor/symfony/console/Command/Command.php:384`      |
| 21.5% | 24.6ms |    37 | `Symfony\Component\Console\Input\InputDefinition->__construct` | `./vendor/symfony/console/Input/InputDefinition.php:42` |

###### `Composer\Console\Input\InputOption->__construct` (`./src/Composer/Console/Input/InputOption.php:46`)

|     % |   Time | Calls | Caller                                         | Location                                         |
| ----: | -----: | ----: | ---------------------------------------------- | ------------------------------------------------ |
| 30.4% | 34.4ms |    20 | `Composer\Command\InstallCommand->configure`   | `./src/Composer/Command/InstallCommand.php:38`   |
| 12.5% | 14.1ms |    22 | `Composer\Command\ShowCommand->configure`      | `./src/Composer/Command/ShowCommand.php:79`      |
| 12.3% | 13.9ms |    11 | `Composer\Command\ReinstallCommand->configure` | `./src/Composer/Command/ReinstallCommand.php:37` |
| 11.9% | 13.5ms |    28 | `Composer\Command\UpdateCommand->configure`    | `./src/Composer/Command/UpdateCommand.php:45`    |
|  7.1% |  8.0ms |    11 | `Composer\Command\InitCommand->configure`      | `./src/Composer/Command/InitCommand.php:51`      |

###### `Symfony\Component\Console\Input\InputOption->__construct` (`./vendor/symfony/console/Input/InputOption.php:62`)

|     % |   Time | Calls | Caller                                                             | Location                                           |
| ----: | -----: | ----: | ------------------------------------------------------------------ | -------------------------------------------------- |
| 68.2% | 75.1ms |   213 | `Composer\Console\Input\InputOption->__construct`                  | `./src/Composer/Console/Input/InputOption.php:46`  |
| 19.6% | 21.5ms |    11 | `Composer\Command\ConfigCommand->configure`                        | `./src/Composer/Command/ConfigCommand.php:84`      |
|  6.1% |  6.7ms |     6 | `Symfony\Component\Console\Application->getDefaultInputDefinition` | `./vendor/symfony/console/Application.php:1097`    |
|  4.1% |  4.5ms |     1 | `Composer\Command\ClearCacheCommand->configure`                    | `./src/Composer/Command/ClearCacheCommand.php:26`  |
|  1.5% |  1.6ms |     5 | `Symfony\Component\Console\Command\Command->addOption`             | `./vendor/symfony/console/Command/Command.php:457` |

###### `Symfony\Component\Console\Input\InputDefinition->setOptions` (`./vendor/symfony/console/Input/InputDefinition.php:206`)

|     % |    Time | Calls | Caller                                                                  | Location                                                |
| ----: | ------: | ----: | ----------------------------------------------------------------------- | ------------------------------------------------------- |
| 98.7% | 106.5ms |    67 | `Symfony\Component\Console\Input\InputDefinition->setDefinition`        | `./vendor/symfony/console/Input/InputDefinition.php:50` |
|  1.3% |   1.4ms |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359`      |

###### `Symfony\Component\Console\Input\InputDefinition->addOptions` (`./vendor/symfony/console/Input/InputDefinition.php:219`)

|     % |   Time | Calls | Caller                                                                  | Location                                                 |
| ----: | -----: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------------- |
| 97.4% | 99.3ms |    68 | `Symfony\Component\Console\Input\InputDefinition->setOptions`           | `./vendor/symfony/console/Input/InputDefinition.php:206` |
|  2.6% |  2.7ms |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359`       |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

|      % |   Time | Calls | Caller                             | Location                         |
| -----: | -----: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% | 83.6ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:281` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

|      % |   Time | Calls | Caller                                   | Location                               |
| -----: | -----: | ----: | ---------------------------------------- | -------------------------------------- |
| 100.0% | 83.5ms |     1 | `Composer\Json\JsonFile->validateSchema` | `./src/Composer/Json/JsonFile.php:201` |

###### `next` (`FilterIterator`)

|      % |   Time | Calls | Caller                                                    | Location                                                              |
| -----: | -----: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% | 82.6ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `stream_get_contents` (`<unknown>`)

|      % |   Time | Calls | Caller                                                | Location                                    |
| -----: | -----: | ----: | ----------------------------------------------------- | ------------------------------------------- |
| 100.0% | 69.6ms |     2 | `Symfony\Component\Console\Terminal::readFromProcess` | `./vendor/symfony/console/Terminal.php:148` |
|  <0.1% | 17.0µs |     8 | `Symfony\Component\Process\Process->getOutput`        | `./vendor/symfony/process/Process.php:580`  |
|  <0.1% |  6.6µs |     8 | `Symfony\Component\Process\Process->getErrorOutput`   | `./vendor/symfony/process/Process.php:696`  |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

|      % |   Time | Calls | Caller                             | Location                         |
| -----: | -----: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% | 67.0ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:281` |

###### `Composer\Util\Silencer::call` (`./src/Composer/Util/Silencer.php:63`)

|     % |   Time | Calls | Caller                                                | Location                                     |
| ----: | -----: | ----: | ----------------------------------------------------- | -------------------------------------------- |
| 47.8% | 30.1ms |     2 | `Composer\Factory::useXdg`                            | `./src/Composer/Factory.php:703`             |
| 20.0% | 12.6ms |     4 | `Composer\Factory::createConfig`                      | `./src/Composer/Factory.php:165`             |
| 17.2% | 10.8ms |     1 | `Composer\Factory::getHomeDir`                        | `./src/Composer/Factory.php:58`              |
|  8.7% |  5.5ms |     1 | `Composer\Console\Application->doRun`                 | `./src/Composer/Console/Application.php:151` |
|  6.2% |  3.9ms |     6 | `Composer\Util\Filesystem->filePutContentsIfModified` | `./src/Composer/Util/Filesystem.php:915`     |

###### `Composer\EventDispatcher\EventDispatcher->doDispatch` (`./src/Composer/EventDispatcher/EventDispatcher.php:179`)

|     % |   Time | Calls | Caller                                                     | Location                                                 |
| ----: | -----: | ----: | ---------------------------------------------------------- | -------------------------------------------------------- |
| 99.4% | 61.1ms |     3 | `Composer\EventDispatcher\EventDispatcher->dispatch`       | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |
|  0.6% |  0.4ms |     2 | `Composer\EventDispatcher\EventDispatcher->dispatchScript` | `./src/Composer/EventDispatcher/EventDispatcher.php:127` |

###### `Composer\EventDispatcher\EventDispatcher->dispatch` (`./src/Composer/EventDispatcher/EventDispatcher.php:106`)

|     % |   Time | Calls | Caller                                          | Location                                            |
| ----: | -----: | ----: | ----------------------------------------------- | --------------------------------------------------- |
| 93.3% | 57.1ms |     1 | `Composer\Command\BaseCommand->initialize`      | `./src/Composer/Command/BaseCommand.php:221`        |
|  6.2% |  3.8ms |     1 | `Composer\Factory->createComposer`              | `./src/Composer/Factory.php:281`                    |
|  0.5% |  0.3ms |     1 | `Composer\Command\DumpAutoloadCommand->execute` | `./src/Composer/Command/DumpAutoloadCommand.php:57` |

###### `Composer\IO\ConsoleIO->doWrite` (`./src/Composer/IO/ConsoleIO.php:153`)

|     % |   Time | Calls | Caller                              | Location                              |
| ----: | -----: | ----: | ----------------------------------- | ------------------------------------- |
| 88.9% | 48.3ms |    22 | `Composer\IO\ConsoleIO->writeError` | `./src/Composer/IO/ConsoleIO.php:129` |
| 11.1% |  6.0ms |     2 | `Composer\IO\ConsoleIO->write`      | `./src/Composer/IO/ConsoleIO.php:121` |

###### `php_strip_whitespace` (`<unknown>`)

|      % |   Time | Calls | Caller                                                  | Location                                                         |
| -----: | -----: | ----: | ------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% | 23.4ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29` |

###### `file_put_contents` (`<unknown>`)

|     % |   Time | Calls | Caller                                                | Location                                     |
| ----: | -----: | ----: | ----------------------------------------------------- | -------------------------------------------- |
| 97.2% | 16.1ms |     6 | `Composer\Util\Filesystem->filePutContentsIfModified` | `./src/Composer/Util/Filesystem.php:915`     |
|  1.8% |  0.3ms |     2 | `Composer\Util\Silencer::call`                        | `./src/Composer/Util/Silencer.php:63`        |
|  1.0% |  0.2ms |     1 | `Composer\Console\Application::{closure}`             | `./src/Composer/Console/Application.php:349` |

###### `preg_match` (`<unknown>`)

|     % |   Time | Calls | Caller                                                                     | Location                                                                                |
| ----: | -----: | ----: | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 74.7% | 11.9ms |    82 | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator->isAccepted` | `./vendor/symfony/finder/Iterator/MultiplePcreFilterIterator.php:56`                    |
| 18.3% |  2.9ms | 2,322 | `Composer\Pcre\Preg::pregMatch`                                            | `./vendor/composer/pcre/src/Preg.php:427`                                               |
|  3.3% |  0.5ms |    40 | `JsonSchema\Uri\UriResolver->parse`                                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriResolver.php:29`              |
|  1.6% |  0.3ms |    48 | `Symfony\Component\Console\Command\Command->validateName`                  | `./vendor/symfony/console/Command/Command.php:704`                                      |
|  0.7% |  0.1ms |     1 | `JsonSchema\Constraints\StringConstraint->check`                           | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/StringConstraint.php:25` |

###### `rewind` (`FilterIterator`)

|     % |   Time | Calls | Caller                                                    | Location                                                              |
| ----: | -----: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 98.8% | 13.3ms |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|  1.2% |  0.2ms |     3 | `next`                                                    | `FilterIterator`                                                      |

###### `array_filter` (`<unknown>`)

|     % |   Time | Calls | Caller                                                     | Location                                                          |
| ----: | -----: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| 99.7% |  8.4ms |    89 | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62`               |
|  0.2% | 15.7µs |     1 | `Composer\ClassMapGenerator\PhpFileParser::getExtraTypes`  | `./vendor/composer/class-map-generator/src/PhpFileParser.php:111` |
|  0.1% |  8.8µs |     1 | `Symfony\Component\Console\Input\Input->validate`          | `./vendor/symfony/console/Input/Input.php:66`                     |
| <0.1% |  0.3µs |     1 | `Composer\Autoload\AutoloadGenerator->filterPackageMap`    | `./src/Composer/Autoload/AutoloadGenerator.php:1325`              |

###### `proc_open` (`<unknown>`)

|     % |  Time | Calls | Caller                                                | Location                                    |
| ----: | ----: | ----: | ----------------------------------------------------- | ------------------------------------------- |
| 66.5% | 5.5ms |     8 | `Symfony\Component\Process\Process->start`            | `./vendor/symfony/process/Process.php:298`  |
| 33.5% | 2.8ms |     2 | `Symfony\Component\Console\Terminal::readFromProcess` | `./vendor/symfony/console/Terminal.php:148` |

###### `file_exists` (`<unknown>`)

|     % |   Time | Calls | Caller                                                 | Location                                            |
| ----: | -----: | ----: | ------------------------------------------------------ | --------------------------------------------------- |
| 95.2% |  6.7ms |   229 | `Composer\Autoload\ClassLoader->findFileWithExtension` | `./vendor/composer/ClassLoader.php:492`             |
|  3.3% |  0.2ms |     3 | `Composer\Autoload\AutoloadGenerator->dump`            | `./src/Composer/Autoload/AutoloadGenerator.php:176` |
|  0.5% | 35.1µs |     2 | `Composer\Util\Filesystem->safeCopy`                   | `./src/Composer/Util/Filesystem.php:928`            |
|  0.5% | 33.7µs |     3 | `Composer\Factory::createConfig`                       | `./src/Composer/Factory.php:165`                    |
|  0.2% | 12.2µs |     1 | `includeIfExists`                                      | `./src/bootstrap.php:15`                            |

###### `openssl_x509_parse` (`<unknown>`)

|      % |  Time | Calls | Caller                                       | Location                                           |
| -----: | ----: | ----: | -------------------------------------------- | -------------------------------------------------- |
| 100.0% | 6.5ms |     1 | `Composer\CaBundle\CaBundle::validateCaFile` | `./vendor/composer/ca-bundle/src/CaBundle.php:161` |

###### `usleep` (`<unknown>`)

|      % |  Time | Calls | Caller                                    | Location                                   |
| -----: | ----: | ----: | ----------------------------------------- | ------------------------------------------ |
| 100.0% | 5.9ms |     3 | `Symfony\Component\Process\Process->wait` | `./vendor/symfony/process/Process.php:416` |

###### `file_get_contents` (`<unknown>`)

|     % |   Time | Calls | Caller                                                | Location                                                                                  |
| ----: | -----: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 93.1% |  5.1ms |     1 | `Composer\CaBundle\CaBundle::validateCaFile`          | `./vendor/composer/ca-bundle/src/CaBundle.php:161`                                        |
|  3.8% |  0.2ms |     6 | `Composer\Util\Silencer::call`                        | `./src/Composer/Util/Silencer.php:63`                                                     |
|  1.4% |  0.1ms |     1 | `JsonSchema\Uri\Retrievers\FileGetContents->retrieve` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php:28` |
|  0.6% | 31.8µs |     1 | `Composer\Console\Application->doRun`                 | `./src/Composer/Console/Application.php:151`                                              |
|  0.5% | 26.3µs |     1 | `Composer\Json\JsonFile->read`                        | `./src/Composer/Json/JsonFile.php:95`                                                     |

###### `fwrite` (`<unknown>`)

|     % |  Time | Calls | Caller                                                   | Location                                              |
| ----: | ----: | ----: | -------------------------------------------------------- | ----------------------------------------------------- |
| 99.9% | 5.3ms |    18 | `Symfony\Component\Console\Output\StreamOutput->doWrite` | `./vendor/symfony/console/Output/StreamOutput.php:67` |
|  0.1% | 7.8µs |    10 | `Symfony\Component\Process\Process->addErrorOutput`      | `./vendor/symfony/process/Process.php:966`            |

###### `array_map` (`<unknown>`)

|     % |   Time | Calls | Caller                                                     | Location                                                                      |
| ----: | -----: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 93.9% |  4.1ms |     9 | `Seld\Signal\SignalHandler::create`                        | `./vendor/seld/signal-handler/src/SignalHandler.php:361`                      |
|  5.3% |  0.2ms |    19 | `JsonSchema\Entity\JsonPointer->encodePropertyPaths`       | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:71` |
|  0.7% | 30.2µs |     1 | `Symfony\Component\Process\Process->start`                 | `./vendor/symfony/process/Process.php:298`                                    |
|  0.1% |  3.7µs |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`  | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`         |
| <0.1% |  1.1µs |     1 | `Composer\Autoload\AutoloadGenerator->getIncludeFilesFile` | `./src/Composer/Autoload/AutoloadGenerator.php:690`                           |

###### `preg_replace_callback` (`<unknown>`)

|    % |  Time | Calls | Caller                                                   | Location                                    |
| ---: | ----: | ----: | -------------------------------------------------------- | ------------------------------------------- |
| 1.9% | 0.1ms |     7 | `Symfony\Component\Process\Process->replacePlaceholders` | `./vendor/symfony/process/Process.php:1648` |
|    — |     — |   266 | `Composer\Pcre\Preg::replaceCallback`                    | `./vendor/composer/pcre/src/Preg.php:177`   |

###### `preg_match_all` (`<unknown>`)

|     % |  Time | Calls | Caller                                                               | Location                                                     |
| ----: | ----: | ----: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| 93.3% | 1.8ms |    82 | `Composer\Pcre\Preg::matchAll`                                       | `./vendor/composer/pcre/src/Preg.php:88`                     |
|  6.7% | 0.1ms |    18 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |

###### `isDir` (`SplFileInfo`)

|      % |  Time | Calls | Caller                                                             | Location                                                         |
| -----: | ----: | ----: | ------------------------------------------------------------------ | ---------------------------------------------------------------- |
| 100.0% | 0.9ms |    44 | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator->accept` | `./vendor/symfony/finder/Iterator/FileTypeFilterIterator.php:45` |

###### `realpath` (`<unknown>`)

|     % |   Time | Calls | Caller                                                               | Location                                                                     |
| ----: | -----: | ----: | -------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 92.2% |  0.7ms |    42 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`            | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`        |
|  2.3% | 17.8µs |     6 | `Composer\Autoload\AutoloadGenerator->dump`                          | `./src/Composer/Autoload/AutoloadGenerator.php:176`                          |
|  2.2% | 17.5µs |     1 | `JsonSchema\Uri\UriRetriever->translate`                             | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php:338` |
|  1.3% | 10.2µs |     5 | `Composer\Factory->createComposer`                                   | `./src/Composer/Factory.php:281`                                             |
|  0.6% |  5.0µs |     1 | `Symfony\Component\Console\Command\DumpCompletionCommand->configure` | `./vendor/symfony/console/Command/DumpCompletionCommand.php:40`              |

###### `stream_select` (`<unknown>`)

|     % |   Time | Calls | Caller                                                    | Location                                              |
| ----: | -----: | ----: | --------------------------------------------------------- | ----------------------------------------------------- |
| 95.2% |  0.7ms |    29 | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102`    |
|  4.8% | 36.3µs |     8 | `Symfony\Component\Process\Pipes\AbstractPipes->write`    | `./vendor/symfony/process/Pipes/AbstractPipes.php:93` |

###### `str_replace` (`<unknown>`)

|     % |  Time | Calls | Caller                                                  | Location                                                                                |
| ----: | ----: | ----: | ------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.0% | 0.6ms |    40 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`                        |
|  0.5% | 3.3µs |     6 | `Symfony\Component\Process\Process->escapeArgument`     | `./vendor/symfony/process/Process.php:1629`                                             |
|  0.3% | 1.8µs |     1 | `JsonSchema\Constraints\StringConstraint->check`        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/StringConstraint.php:25` |
|  0.2% | 1.2µs |     1 | `Composer\Autoload\AutoloadGenerator->dump`             | `./src/Composer/Autoload/AutoloadGenerator.php:176`                                     |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `{main}` (`./bin/composer:1`)

|     % |   Time | Calls | Callee                                              | Location                                                    |
| ----: | -----: | ----: | --------------------------------------------------- | ----------------------------------------------------------- |
| 98.5% |  2.13s |     1 | `Composer\Console\Application->run`                 | `./src/Composer/Console/Application.php:142`                |
|  0.6% | 12.8ms |     4 | `Composer\Autoload\ClassLoader->loadClass`          | `./vendor/composer/ClassLoader.php:423`                     |
|  0.5% | 11.9ms |     1 | `Composer\Console\Application->__construct`         | `./src/Composer/Console/Application.php:91`                 |
|  0.3% |  6.4ms |     1 | `require`                                           | `./src/bootstrap.php:1`                                     |
| <0.1% |  0.4ms |     1 | `Composer\XdebugHandler\XdebugHandler->__construct` | `./vendor/composer/xdebug-handler/src/XdebugHandler.php:84` |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

|     % |   Time | Calls | Callee                                       | Location                                       |
| ----: | -----: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 98.7% |  2.10s |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |
|  1.3% | 27.4ms |     1 | `Composer\Factory::createOutput`             | `./src/Composer/Factory.php:259`               |
| <0.1% |  0.6ms |     1 | `Composer\Autoload\ClassLoader->loadClass`   | `./vendor/composer/ClassLoader.php:423`        |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

|     % |   Time | Calls | Callee                                                   | Location                                          |
| ----: | -----: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
| 96.2% |  2.02s |     1 | `Composer\Console\Application->doRun`                    | `./src/Composer/Console/Application.php:151`      |
|  2.9% | 61.7ms |     1 | `Symfony\Component\Console\Terminal->getHeight`          | `./vendor/symfony/console/Terminal.php:44`        |
|  0.5% | 10.9ms |     1 | `Symfony\Component\Console\Terminal->getWidth`           | `./vendor/symfony/console/Terminal.php:25`        |
|  0.2% |  4.7ms |     1 | `Symfony\Component\Console\Input\ArgvInput->__construct` | `./vendor/symfony/console/Input/ArgvInput.php:46` |
|  0.1% |  2.1ms |     1 | `Composer\Autoload\ClassLoader->loadClass`               | `./vendor/composer/ClassLoader.php:423`           |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

|     % |    Time | Calls | Callee                                         | Location                                       |
| ----: | ------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 78.4% |   1.58s |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |
| 19.7% | 397.6ms |     2 | `Symfony\Component\Console\Application->find`  | `./vendor/symfony/console/Application.php:671` |
|  1.2% |  23.3ms |     5 | `Composer\Autoload\ClassLoader->loadClass`     | `./vendor/composer/ClassLoader.php:423`        |
|  0.3% |   5.6ms |     2 | `Composer\IO\ConsoleIO->writeError`            | `./src/Composer/IO/ConsoleIO.php:129`          |
|  0.3% |   5.5ms |     1 | `Composer\Util\Silencer::call`                 | `./src/Composer/Util/Silencer.php:63`          |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

|     % |   Time | Calls | Callee                                                          | Location                                           |
| ----: | -----: | ----: | --------------------------------------------------------------- | -------------------------------------------------- |
| 97.6% |  1.55s |     1 | `Symfony\Component\Console\Application->doRunCommand`           | `./vendor/symfony/console/Application.php:990`     |
|  2.1% | 33.8ms |     1 | `Symfony\Component\Console\Application->getDefinition`          | `./vendor/symfony/console/Application.php:343`     |
|  0.1% |  2.3ms |     1 | `Symfony\Component\Console\Input\Input->bind`                   | `./vendor/symfony/console/Input/Input.php:49`      |
|  0.1% |  0.9ms |     1 | `Symfony\Component\Console\Application->find`                   | `./vendor/symfony/console/Application.php:671`     |
| <0.1% | 16.4µs |     2 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

|      % |   Time | Calls | Callee                                                    | Location                                            |
| -----: | -----: | ----: | --------------------------------------------------------- | --------------------------------------------------- |
| 100.0% |  1.55s |     1 | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`  |
|  <0.1% | 13.2µs |     1 | `Symfony\Component\Console\Helper\HelperSet->getIterator` | `./vendor/symfony/console/Helper/HelperSet.php:104` |
|  <0.1% |  1.3µs |     1 | `Symfony\Component\Console\Command\Command->getHelperSet` | `./vendor/symfony/console/Command/Command.php:157`  |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

|     % |    Time | Calls | Callee                                                                  | Location                                            |
| ----: | ------: | ----: | ----------------------------------------------------------------------- | --------------------------------------------------- |
| 66.3% |   1.02s |     1 | `Composer\Command\DumpAutoloadCommand->execute`                         | `./src/Composer/Command/DumpAutoloadCommand.php:57` |
| 32.8% | 507.3ms |     1 | `Composer\Command\BaseCommand->initialize`                              | `./src/Composer/Command/BaseCommand.php:221`        |
|  0.3% |   4.4ms |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359`  |
|  0.2% |   2.8ms |     1 | `Symfony\Component\Console\Input\Input->hasArgument`                    | `./vendor/symfony/console/Input/Input.php:131`      |
| <0.1% |   0.6ms |     1 | `Symfony\Component\Console\Input\Input->bind`                           | `./vendor/symfony/console/Input/Input.php:49`       |

###### `Composer\Command\DumpAutoloadCommand->execute` (`./src/Composer/Command/DumpAutoloadCommand.php:57`)

|     % |  Time | Calls | Callee                                                       | Location                                                 |
| ----: | ----: | ----: | ------------------------------------------------------------ | -------------------------------------------------------- |
| 99.3% | 1.02s |     1 | `Composer\Autoload\AutoloadGenerator->dump`                  | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
|  0.6% | 6.0ms |     2 | `Composer\IO\ConsoleIO->write`                               | `./src/Composer/IO/ConsoleIO.php:121`                    |
| <0.1% | 0.3ms |     1 | `Composer\EventDispatcher\EventDispatcher->dispatch`         | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |
| <0.1% | 0.2ms |     1 | `Composer\Command\BaseCommand->getPlatformRequirementFilter` | `./src/Composer/Command/BaseCommand.php:373`             |
| <0.1% | 0.2ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                   | `./vendor/composer/ClassLoader.php:423`                  |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

|     % |    Time | Calls | Callee                                                    | Location                                                              |
| ----: | ------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 93.5% | 950.7ms |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|  2.5% |  25.4ms |    40 | `Composer\Autoload\AutoloadGenerator->getPathCode`        | `./src/Composer/Autoload/AutoloadGenerator.php:735`                   |
|  2.0% |  20.2ms |     6 | `Composer\Util\Filesystem->filePutContentsIfModified`     | `./src/Composer/Util/Filesystem.php:915`                              |
|  0.5% |   5.0ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                | `./vendor/composer/ClassLoader.php:423`                               |
|  0.4% |   4.1ms |     8 | `Composer\Config->get`                                    | `./src/Composer/Config.php:279`                                       |

###### `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`)

|     % |    Time | Calls | Callee                                                        | Location                                                              |
| ----: | ------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| 81.4% | 773.8ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses`       | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`      |
|  8.7% |  82.6ms |    41 | `next`                                                        | `FilterIterator`                                                      |
|  1.5% |  14.2ms |     2 | `Composer\Autoload\ClassLoader->loadClass`                    | `./vendor/composer/ClassLoader.php:423`                               |
|  1.4% |  13.3ms |     1 | `rewind`                                                      | `FilterIterator`                                                      |
|  1.1% |  10.4ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |

###### `Composer\ClassMapGenerator\PhpFileParser::findClasses` (`./vendor/composer/class-map-generator/src/PhpFileParser.php:29`)

|     % |    Time | Calls | Callee                                             | Location                                                          |
| ----: | ------: | ----: | -------------------------------------------------- | ----------------------------------------------------------------- |
| 84.6% | 654.5ms |    41 | `Composer\ClassMapGenerator\PhpFileCleaner->clean` | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |
|  3.0% |  23.4ms |    41 | `php_strip_whitespace`                             | `<unknown>`                                                       |
|  1.2% |   9.5ms |    41 | `Composer\Pcre\Preg::matchAll`                     | `./vendor/composer/pcre/src/Preg.php:88`                          |
|  0.9% |   6.8ms |    41 | `Composer\Pcre\Preg::matchAllStrictGroups`         | `./vendor/composer/pcre/src/Preg.php:112`                         |
|  0.1% |   0.6ms |    40 | `str_replace`                                      | `<unknown>`                                                       |

###### `Composer\ClassMapGenerator\PhpFileCleaner->clean` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`)

|     % |    Time | Calls | Callee                                                  | Location                                                           |
| ----: | ------: | ----: | ------------------------------------------------------- | ------------------------------------------------------------------ |
| 79.8% | 522.2ms | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->match`      | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244` |
|  0.9% |   5.7ms |    39 | `Composer\Pcre\Preg::isMatch`                           | `./vendor/composer/pcre/src/Preg.php:289`                          |
| <0.1% |   0.3ms | 1,640 | `substr`                                                | `<unknown>`                                                        |
| <0.1% |   0.2ms |    41 | `Composer\ClassMapGenerator\PhpFileCleaner->skipToPhp`  | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:144` |
| <0.1% |   6.3µs |     2 | `Composer\ClassMapGenerator\PhpFileCleaner->skipString` | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:156` |

###### `Composer\ClassMapGenerator\PhpFileCleaner->match` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`)

|     % |    Time | Calls | Callee                                    | Location                                  |
| ----: | ------: | ----: | ----------------------------------------- | ----------------------------------------- |
| 91.2% | 476.3ms | 1,869 | `Composer\Pcre\Preg::isMatchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:304` |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

|     % |    Time | Calls | Callee                                                          | Location                                                 |
| ----: | ------: | ----: | --------------------------------------------------------------- | -------------------------------------------------------- |
| 84.5% | 428.9ms |     1 | `Composer\Command\BaseCommand->tryComposer`                     | `./src/Composer/Command/BaseCommand.php:122`             |
| 11.3% |  57.1ms |     1 | `Composer\EventDispatcher\EventDispatcher->dispatch`            | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |
| <0.1% |   0.2ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                      | `./vendor/composer/ClassLoader.php:423`                  |
| <0.1% |  39.0µs |     4 | `Symfony\Component\Console\Input\Input->getOption`              | `./vendor/symfony/console/Input/Input.php:147`           |
| <0.1% |  31.1µs |     3 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304`       |

###### `Composer\Pcre\Preg::isMatchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:304`)

|     % |    Time | Calls | Callee                                  | Location                                 |
| ----: | ------: | ----: | --------------------------------------- | ---------------------------------------- |
| 61.9% | 301.9ms | 2,084 | `Composer\Pcre\Preg::matchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:52` |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

|      % |    Time | Calls | Callee                                                      | Location                                           |
| -----: | ------: | ----: | ----------------------------------------------------------- | -------------------------------------------------- |
| 100.0% | 428.9ms |     1 | `Composer\Console\Application->getComposer`                 | `./src/Composer/Console/Application.php:535`       |
|  <0.1% |   0.1µs |     1 | `Symfony\Component\Console\Command\Command->getApplication` | `./vendor/symfony/console/Command/Command.php:167` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:535`)

|      % |    Time | Calls | Callee                                             | Location                               |
| -----: | ------: | ----: | -------------------------------------------------- | -------------------------------------- |
| 100.0% | 428.8ms |     1 | `Composer\Factory::create`                         | `./src/Composer/Factory.php:617`       |
|  <0.1% |   1.8µs |     1 | `Composer\Util\Platform::isInputCompletionProcess` | `./src/Composer/Util/Platform.php:266` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

|     % |    Time | Calls | Callee                             | Location                         |
| ----: | ------: | ----: | ---------------------------------- | -------------------------------- |
| 94.9% | 406.9ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:281` |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:281`)

|     % |    Time | Calls | Callee                                            | Location                                                 |
| ----: | ------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| 31.2% | 127.1ms |     1 | `Composer\Factory::createConfig`                  | `./src/Composer/Factory.php:165`                         |
| 20.5% |  83.6ms |     1 | `Composer\Json\JsonFile->validateSchema`          | `./src/Composer/Json/JsonFile.php:201`                   |
| 16.5% |  67.0ms |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
|  8.4% |  34.2ms |     1 | `Composer\Factory->createDefaultInstallers`       | `./src/Composer/Factory.php:582`                         |
|  5.6% |  23.0ms |     1 | `Composer\Factory::createHttpDownloader`          | `./src/Composer/Factory.php:639`                         |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

|     % |    Time | Calls | Callee                                                  | Location                                           |
| ----: | ------: | ----: | ------------------------------------------------------- | -------------------------------------------------- |
| 97.8% | 389.7ms |     3 | `Symfony\Component\Console\Application->init`           | `./vendor/symfony/console/Application.php:1290`    |
|  0.2% |   0.7ms |   105 | `Symfony\Component\Console\Application->has`            | `./vendor/symfony/console/Application.php:592`     |
| <0.1% |   0.1ms |   144 | `Symfony\Component\Console\Command\Command->getAliases` | `./vendor/symfony/console/Command/Command.php:631` |
| <0.1% |  23.3µs |     3 | `Symfony\Component\Console\Application->get`            | `./vendor/symfony/console/Application.php:560`     |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

|     % |    Time | Calls | Callee                                             | Location                                       |
| ----: | ------: | ----: | -------------------------------------------------- | ---------------------------------------------- |
| 91.6% | 357.0ms |     1 | `Composer\Console\Application->getDefaultCommands` | `./src/Composer/Console/Application.php:594`   |
|     — |       — |    34 | `Symfony\Component\Console\Application->add`       | `./vendor/symfony/console/Application.php:523` |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:594`)

|     % |    Time | Calls | Callee                                                      | Location                                          |
| ----: | ------: | ----: | ----------------------------------------------------------- | ------------------------------------------------- |
| 80.2% | 286.3ms |    30 | `Symfony\Component\Console\Command\Command->__construct`    | `./vendor/symfony/console/Command/Command.php:99` |
| 10.6% |  37.8ms |    31 | `Composer\Autoload\ClassLoader->loadClass`                  | `./vendor/composer/ClassLoader.php:423`           |
|  8.5% |  30.2ms |     1 | `Symfony\Component\Console\Application->getDefaultCommands` | `./vendor/symfony/console/Application.php:1115`   |
| <0.1% |  14.5µs |     1 | `Composer\Util\Platform::getEnv`                            | `./src/Composer/Util/Platform.php:64`             |
| <0.1% |   3.3µs |     1 | `array_merge`                                               | `<unknown>`                                       |

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

|     % |   Time | Calls | Callee                                       | Location                                       |
| ----: | -----: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 15.0% | 45.6ms |     1 | `Composer\Command\InstallCommand->configure` | `./src/Composer/Command/InstallCommand.php:38` |
|  9.8% | 29.8ms |     1 | `Composer\Command\BumpCommand->configure`    | `./src/Composer/Command/BumpCommand.php:41`    |
|  9.3% | 28.2ms |     1 | `Composer\Command\InitCommand->configure`    | `./src/Composer/Command/InitCommand.php:51`    |
|  7.7% | 23.5ms |     1 | `Composer\Command\ConfigCommand->configure`  | `./src/Composer/Command/ConfigCommand.php:84`  |
|  7.3% | 22.3ms |     1 | `Composer\Command\UpdateCommand->configure`  | `./src/Composer/Command/UpdateCommand.php:45`  |

###### `Composer\Pcre\Preg::matchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:52`)

|     % |    Time | Calls | Callee                                      | Location                                  |
| ----: | ------: | ----: | ------------------------------------------- | ----------------------------------------- |
| 60.5% | 182.5ms | 2,084 | `Composer\Pcre\Preg::match`                 | `./vendor/composer/pcre/src/Preg.php:29`  |
|  0.3% |   0.8ms | 2,084 | `Composer\Pcre\Preg::enforceNonNullMatches` | `./vendor/composer/pcre/src/Preg.php:388` |

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

|     % |   Time | Calls | Callee                                    | Location                                |
| ----: | -----: | ----: | ----------------------------------------- | --------------------------------------- |
| 22.8% | 63.7ms |   230 | `Composer\Autoload\ClassLoader->findFile` | `./vendor/composer/ClassLoader.php:442` |
|     — |      — |   229 | `(anonymous)`                             | `./vendor/composer/ClassLoader.php:575` |

###### `Composer\Pcre\Preg::match` (`./vendor/composer/pcre/src/Preg.php:29`)

|     % |   Time | Calls | Callee                                   | Location                                  |
| ----: | -----: | ----: | ---------------------------------------- | ----------------------------------------- |
| 20.7% | 43.7ms | 2,322 | `Composer\Pcre\Preg::pregMatch`          | `./vendor/composer/pcre/src/Preg.php:427` |
|  1.4% |  2.9ms | 2,322 | `Composer\Pcre\Preg::checkOffsetCapture` | `./vendor/composer/pcre/src/Preg.php:369` |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|     % |   Time | Calls | Callee    | Location                                                       |
| ----: | -----: | ----: | --------- | -------------------------------------------------------------- |
| <0.1% | 20.1µs |     1 | `include` | `./src/Composer/Command/UpdateCommand.php:1`                   |
| <0.1% | 17.8µs |     1 | `include` | `./vendor/symfony/console/Output/ConsoleOutputInterface.php:1` |
| <0.1% | 15.0µs |     1 | `include` | `./src/Composer/Command/CreateProjectCommand.php:1`            |
| <0.1% | 14.8µs |     1 | `include` | `./src/Composer/Command/InstallCommand.php:1`                  |
| <0.1% | 13.3µs |     1 | `include` | `./src/Composer/Command/SuggestsCommand.php:1`                 |

###### `Composer\Factory::createConfig` (`./src/Composer/Factory.php:165`)

|     % |   Time | Calls | Callee                                | Location                              |
| ----: | -----: | ----: | ------------------------------------- | ------------------------------------- |
| 32.7% | 41.6ms |     1 | `Composer\Factory::getHomeDir`        | `./src/Composer/Factory.php:58`       |
| 20.9% | 26.6ms |     1 | `Composer\Factory::getCacheDir`       | `./src/Composer/Factory.php:99`       |
| 12.4% | 15.7ms |     2 | `Composer\Json\JsonFile->__construct` | `./src/Composer/Json/JsonFile.php:64` |
| 11.5% | 14.6ms |     6 | `Composer\Config->get`                | `./src/Composer/Config.php:279`       |
|  9.9% | 12.6ms |     4 | `Composer\Util\Silencer::call`        | `./src/Composer/Util/Silencer.php:63` |

###### `Symfony\Component\Console\Input\InputDefinition->setDefinition` (`./vendor/symfony/console/Input/InputDefinition.php:50`)

|     % |    Time | Calls | Callee                                                          | Location                                                 |
| ----: | ------: | ----: | --------------------------------------------------------------- | -------------------------------------------------------- |
| 92.9% | 106.5ms |    67 | `Symfony\Component\Console\Input\InputDefinition->setOptions`   | `./vendor/symfony/console/Input/InputDefinition.php:206` |
|  6.7% |   7.7ms |    67 | `Symfony\Component\Console\Input\InputDefinition->setArguments` | `./vendor/symfony/console/Input/InputDefinition.php:71`  |

###### `Composer\Console\Input\InputOption->__construct` (`./src/Composer/Console/Input/InputOption.php:46`)

|     % |   Time | Calls | Callee                                                     | Location                                             |
| ----: | -----: | ----: | ---------------------------------------------------------- | ---------------------------------------------------- |
| 66.3% | 75.1ms |   213 | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62`  |
|  0.7% |  0.8ms |    22 | `Symfony\Component\Console\Input\InputOption->acceptValue` | `./vendor/symfony/console/Input/InputOption.php:135` |

###### `Symfony\Component\Console\Input\InputOption->__construct` (`./vendor/symfony/console/Input/InputOption.php:62`)

|     % |   Time | Calls | Callee                                                     | Location                                             |
| ----: | -----: | ----: | ---------------------------------------------------------- | ---------------------------------------------------- |
| 30.5% | 33.6ms |   263 | `Symfony\Component\Console\Input\InputOption->setDefault`  | `./vendor/symfony/console/Input/InputOption.php:178` |
|  7.7% |  8.4ms |    89 | `array_filter`                                             | `<unknown>`                                          |
|  0.2% |  0.2ms |    89 | `preg_split`                                               | `<unknown>`                                          |
|  0.1% |  0.1ms |   263 | `Symfony\Component\Console\Input\InputOption->isArray`     | `./vendor/symfony/console/Input/InputOption.php:165` |
|  0.1% |  0.1ms |   263 | `Symfony\Component\Console\Input\InputOption->isNegatable` | `./vendor/symfony/console/Input/InputOption.php:170` |

###### `Symfony\Component\Console\Input\InputDefinition->setOptions` (`./vendor/symfony/console/Input/InputDefinition.php:206`)

|     % |   Time | Calls | Callee                                                        | Location                                                 |
| ----: | -----: | ----: | ------------------------------------------------------------- | -------------------------------------------------------- |
| 92.1% | 99.3ms |    68 | `Symfony\Component\Console\Input\InputDefinition->addOptions` | `./vendor/symfony/console/Input/InputDefinition.php:219` |

###### `Symfony\Component\Console\Input\InputDefinition->addOptions` (`./vendor/symfony/console/Input/InputDefinition.php:219`)

|     % |   Time | Calls | Callee                                                       | Location                                                 |
| ----: | -----: | ----: | ------------------------------------------------------------ | -------------------------------------------------------- |
| 26.7% | 27.2ms |   274 | `Symfony\Component\Console\Input\InputDefinition->addOption` | `./vendor/symfony/console/Input/InputDefinition.php:229` |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

|      % |   Time | Calls | Callee                                       | Location                                 |
| -----: | -----: | ----: | -------------------------------------------- | ---------------------------------------- |
| 100.0% | 83.5ms |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227`   |
|  <0.1% | 15.0µs |     1 | `file_get_contents`                          | `<unknown>`                              |
|  <0.1% |  5.3µs |     1 | `json_decode`                                | `<unknown>`                              |
|  <0.1% |  2.8µs |     1 | `Composer\Util\Filesystem::isReadable`       | `./src/Composer/Util/Filesystem.php:694` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

|     % |   Time | Calls | Callee                                               | Location                                                                               |
| ----: | -----: | ----: | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 91.7% | 76.6ms |     1 | `JsonSchema\Validator->check`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                   |
|  7.8% |  6.5ms |     1 | `JsonSchema\Constraints\BaseConstraint->__construct` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:41`  |
|  0.4% |  0.4ms |     1 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`                                                |
| <0.1% |  2.6µs |     1 | `JsonSchema\Constraints\BaseConstraint->isValid`     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:103` |
| <0.1% |  0.7µs |     1 | `strpos`                                             | `<unknown>`                                                                            |

###### `next` (`FilterIterator`)

|     % |   Time | Calls | Callee                                                                          | Location                                                                 |
| ----: | -----: | ----: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 26.8% | 22.1ms |    40 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current`         | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`     |
| 16.4% | 13.5ms |    40 | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`              | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`         |
|  2.5% |  2.0ms |    43 | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator->hasChildren` | `./vendor/symfony/finder/Iterator/ExcludeDirectoryFilterIterator.php:80` |
|  1.2% |  1.0ms |    43 | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator->accept`              | `./vendor/symfony/finder/Iterator/FileTypeFilterIterator.php:45`         |
|  0.9% |  0.7ms |     3 | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator->getChildren` | `./vendor/symfony/finder/Iterator/ExcludeDirectoryFilterIterator.php:89` |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

|     % |   Time | Calls | Callee                                                                 | Location                                                      |
| ----: | -----: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| 71.3% | 47.8ms |     1 | `Composer\Package\Version\VersionGuesser->guessVersion`                | `./src/Composer/Package/Version/VersionGuesser.php:66`        |
| 19.3% | 12.9ms |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./src/Composer/Repository/RepositoryFactory.php:80`          |
|  4.2% |  2.8ms |     1 | `Composer\Package\Loader\ArrayLoader->load`                            | `./src/Composer/Package/Loader/ArrayLoader.php:49`            |
|  2.0% |  1.3ms |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./src/Composer/Package/Loader/ValidatingArrayLoader.php:459` |
|  1.7% |  1.1ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                             | `./vendor/composer/ClassLoader.php:423`                       |

###### `Composer\Util\Silencer::call` (`./src/Composer/Util/Silencer.php:63`)

|     % |   Time | Calls | Callee                                    | Location                                     |
| ----: | -----: | ----: | ----------------------------------------- | -------------------------------------------- |
| 68.6% | 43.2ms |    15 | `Composer\Util\Silencer::suppress`        | `./src/Composer/Util/Silencer.php:33`        |
|  0.8% |  0.5ms |     2 | `mkdir`                                   | `<unknown>`                                  |
|  0.5% |  0.3ms |     2 | `file_put_contents`                       | `<unknown>`                                  |
|  0.4% |  0.3ms |     1 | `Composer\Console\Application::{closure}` | `./src/Composer/Console/Application.php:349` |
|  0.3% |  0.2ms |     6 | `file_get_contents`                       | `<unknown>`                                  |

###### `Composer\EventDispatcher\EventDispatcher->doDispatch` (`./src/Composer/EventDispatcher/EventDispatcher.php:179`)

|     % |   Time | Calls | Callee                                                            | Location                                                 |
| ----: | -----: | ----: | ----------------------------------------------------------------- | -------------------------------------------------------- |
| 34.5% | 21.2ms |     5 | `Composer\EventDispatcher\EventDispatcher->getListeners`          | `./src/Composer/EventDispatcher/EventDispatcher.php:533` |
|  0.2% |  0.1ms |    15 | `Composer\EventDispatcher\EventDispatcher->getCallbackIdentifier` | `./src/Composer/EventDispatcher/EventDispatcher.php:665` |
| <0.1% | 28.8µs |     5 | `Composer\Util\Platform::getEnv`                                  | `./src/Composer/Util/Platform.php:64`                    |
| <0.1% | 24.4µs |     5 | `Composer\EventDispatcher\EventDispatcher->pushEvent`             | `./src/Composer/EventDispatcher/EventDispatcher.php:622` |
| <0.1% |  6.1µs |    10 | `spl_autoload_functions`                                          | `<unknown>`                                              |

###### `Composer\EventDispatcher\EventDispatcher->dispatch` (`./src/Composer/EventDispatcher/EventDispatcher.php:106`)

|     % |   Time | Calls | Callee                                                 | Location                                                 |
| ----: | -----: | ----: | ------------------------------------------------------ | -------------------------------------------------------- |
| 99.9% | 61.1ms |     3 | `Composer\EventDispatcher\EventDispatcher->doDispatch` | `./src/Composer/EventDispatcher/EventDispatcher.php:179` |

###### `Composer\IO\ConsoleIO->doWrite` (`./src/Composer/IO/ConsoleIO.php:153`)

|     % |   Time | Calls | Callee                                                           | Location                                               |
| ----: | -----: | ----: | ---------------------------------------------------------------- | ------------------------------------------------------ |
| 99.1% | 53.8ms |    18 | `Symfony\Component\Console\Output\Output->write`                 | `./vendor/symfony/console/Output/Output.php:138`       |
| <0.1% | 14.1µs |    24 | `Symfony\Component\Console\Output\Output->getVerbosity`          | `./vendor/symfony/console/Output/Output.php:90`        |
| <0.1% |  5.8µs |    18 | `implode`                                                        | `<unknown>`                                            |
| <0.1% |  3.6µs |    16 | `Symfony\Component\Console\Output\ConsoleOutput->getErrorOutput` | `./vendor/symfony/console/Output/ConsoleOutput.php:97` |

###### `rewind` (`FilterIterator`)

|     % |   Time | Calls | Callee                                                                  | Location                                                             |
| ----: | -----: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 87.5% | 11.8ms |     1 | `Symfony\Component\Finder\Iterator\PathFilterIterator->accept`          | `./vendor/symfony/finder/Iterator/PathFilterIterator.php:30`         |
|  2.0% |  0.3ms |     3 | `current`                                                               | `IteratorIterator`                                                   |
|  1.6% |  0.2ms |     4 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62` |
|  0.4% |  0.1ms |     1 | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator->accept`      | `./vendor/symfony/finder/Iterator/FileTypeFilterIterator.php:45`     |
|  0.3% | 44.7µs |     1 | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`      | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`     |

###### `array_filter` (`<unknown>`)

|     % |   Time | Calls | Callee                                                | Location                                                          |
| ----: | -----: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------- |
|  0.3% | 21.2µs |    97 | `strlen`                                              | `<unknown>`                                                       |
| <0.1% |  1.3µs |     2 | `Composer\ClassMapGenerator\PhpFileParser::{closure}` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:121` |
| <0.1% |  1.1µs |     1 | `Symfony\Component\Console\Input\Input->{closure}`    | `./vendor/symfony/console/Input/Input.php:71`                     |

###### `file_get_contents` (`<unknown>`)

|    % |   Time | Calls | Callee                               | Location                                  |
| ---: | -----: | ----: | ------------------------------------ | ----------------------------------------- |
| 0.2% | 12.9µs |     6 | `Composer\Util\ErrorHandler::handle` | `./src/Composer/Util/ErrorHandler.php:38` |

###### `array_map` (`<unknown>`)

|     % |   Time | Calls | Callee                                              | Location                                                                      |
| ----: | -----: | ----: | --------------------------------------------------- | ----------------------------------------------------------------------------- |
| 64.8% |  2.8ms |    27 | `Seld\Signal\SignalHandler::{closure}`              | `./vendor/seld/signal-handler/src/SignalHandler.php:366`                      |
|  0.9% | 37.9µs |    36 | `JsonSchema\Entity\JsonPointer->encodePath`         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:94` |
|  0.4% | 15.2µs |     6 | `Symfony\Component\Process\Process->escapeArgument` | `./vendor/symfony/process/Process.php:1629`                                   |
| <0.1% |  0.4µs |     3 | `preg_quote`                                        | `<unknown>`                                                                   |

###### `preg_replace_callback` (`<unknown>`)

|  % | Time | Calls | Callee                       | Location                        |
| -: | ---: | ----: | ---------------------------- | ------------------------------- |
|  — |    — |     3 | `Composer\Config->{closure}` | `./src/Composer/Config.php:531` |

## Memory growth

### Hottest functions

#### Self memory growth

Functions with the most memory growth within the function body, excluding callees.

|     % | Memory growth | Calls |     Mean | Function                                                                | Location                                                                 |
| ----: | ------------: | ----: | -------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 67.9% |      8.66 MiB |   229 | 38.7 KiB | `(anonymous)`                                                           | `./vendor/composer/ClassLoader.php:575`                                  |
|  3.1% |       406 KiB | 2,504 |    166 B | `preg_match`                                                            | `<unknown>`                                                              |
|  2.8% |       360 KiB |    44 | 8.19 KiB | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`     |
|  2.1% |       277 KiB |    13 | 21.3 KiB | `file_get_contents`                                                     | `<unknown>`                                                              |
|  1.8% |       241 KiB |     5 | 48.2 KiB | `json_decode`                                                           | `<unknown>`                                                              |
|  1.4% |       181 KiB | 2,322 |     80 B | `Composer\Pcre\Preg::match`                                             | `./vendor/composer/pcre/src/Preg.php:29`                                 |
|  1.3% |       171 KiB |   284 |    617 B | `Symfony\Component\Console\Input\InputDefinition->addOption`            | `./vendor/symfony/console/Input/InputDefinition.php:229`                 |
|  1.1% |       149 KiB |   469 |    326 B | `explode`                                                               | `<unknown>`                                                              |
|  1.0% |       134 KiB |    41 | 3.26 KiB | `php_strip_whitespace`                                                  | `<unknown>`                                                              |
|  1.0% |       129 KiB |    28 | 4.61 KiB | `fread`                                                                 | `<unknown>`                                                              |
|  1.0% |       129 KiB |   100 | 1.29 KiB | `preg_match_all`                                                        | `<unknown>`                                                              |
|  1.0% |       127 KiB | 2,765 |   47.1 B | `substr`                                                                | `<unknown>`                                                              |
|  0.7% |      90.7 KiB | 2,322 |     40 B | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                                |
|  0.6% |      84.4 KiB | 1,061 |   81.4 B | `JsonSchema\SchemaStorage->expandRefs`                                  | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83` |
|  0.6% |      82.3 KiB |   230 |    367 B | `Composer\Autoload\ClassLoader->findFileWithExtension`                  | `./vendor/composer/ClassLoader.php:492`                                  |
|  0.5% |      64.2 KiB |     1 | 64.2 KiB | `include`                                                               | `./vendor/symfony/console/Exception/ExceptionInterface.php:1`            |
|  0.5% |        63 KiB |    34 | 1.85 KiB | `Symfony\Component\Console\Command\Command->__construct`                | `./vendor/symfony/console/Command/Command.php:99`                        |
|  0.4% |      47.5 KiB |   304 |    160 B | `Symfony\Component\Console\Input\InputOption->acceptValue`              | `./vendor/symfony/console/Input/InputOption.php:135`                     |
|  0.3% |      44.3 KiB |     1 | 44.3 KiB | `ComposerAutoloaderInitComposerPhar1724333316::loadClassLoader`         | `./vendor/composer/autoload_real.php:9`                                  |
|  0.3% |      33.4 KiB |     1 | 33.4 KiB | `require`                                                               | `./vendor/react/promise/src/functions_include.php:1`                     |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Third-party

|     % | Memory growth | Calls |     Mean | Function                                                                | Location                                                                          |
| ----: | ------------: | ----: | -------: | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 67.9% |      8.66 MiB |   229 | 38.7 KiB | `(anonymous)`                                                           | `./vendor/composer/ClassLoader.php:575`                                           |
|  2.8% |       360 KiB |    44 | 8.19 KiB | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`              |
|  1.4% |       181 KiB | 2,322 |     80 B | `Composer\Pcre\Preg::match`                                             | `./vendor/composer/pcre/src/Preg.php:29`                                          |
|  1.3% |       171 KiB |   284 |    617 B | `Symfony\Component\Console\Input\InputDefinition->addOption`            | `./vendor/symfony/console/Input/InputDefinition.php:229`                          |
|  0.7% |      90.7 KiB | 2,322 |     40 B | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                                         |
|  0.6% |      84.4 KiB | 1,061 |   81.4 B | `JsonSchema\SchemaStorage->expandRefs`                                  | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`          |
|  0.6% |      82.3 KiB |   230 |    367 B | `Composer\Autoload\ClassLoader->findFileWithExtension`                  | `./vendor/composer/ClassLoader.php:492`                                           |
|  0.5% |      64.2 KiB |     1 | 64.2 KiB | `include`                                                               | `./vendor/symfony/console/Exception/ExceptionInterface.php:1`                     |
|  0.5% |        63 KiB |    34 | 1.85 KiB | `Symfony\Component\Console\Command\Command->__construct`                | `./vendor/symfony/console/Command/Command.php:99`                                 |
|  0.4% |      47.5 KiB |   304 |    160 B | `Symfony\Component\Console\Input\InputOption->acceptValue`              | `./vendor/symfony/console/Input/InputOption.php:135`                              |
|  0.3% |      44.3 KiB |     1 | 44.3 KiB | `ComposerAutoloaderInitComposerPhar1724333316::loadClassLoader`         | `./vendor/composer/autoload_real.php:9`                                           |
|  0.3% |      33.4 KiB |     1 | 33.4 KiB | `require`                                                               | `./vendor/react/promise/src/functions_include.php:1`                              |
|  0.2% |      32.1 KiB |    47 |    700 B | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite`               | `./vendor/symfony/process/Pipes/UnixPipes.php:102`                                |
|  0.2% |      30.8 KiB |   266 |    119 B | `Composer\Pcre\Preg::replaceCallback`                                   | `./vendor/composer/pcre/src/Preg.php:177`                                         |
|  0.2% |      26.6 KiB |    41 |    664 B | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                      | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`                 |
|  0.2% |        24 KiB |     1 |   24 KiB | `ComposerAutoloaderInitComposerPhar1724333316::getLoader`               | `./vendor/composer/autoload_real.php:19`                                          |
|  0.2% |      23.5 KiB |    34 |    708 B | `Symfony\Component\Console\Input\InputDefinition->addArgument`          | `./vendor/symfony/console/Input/InputDefinition.php:97`                           |
|  0.2% |      21.3 KiB |    40 |    544 B | `JsonSchema\Uri\UriResolver->parse`                                     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriResolver.php:29`        |
|  0.2% |      20.5 KiB |   263 |     80 B | `Symfony\Component\Console\Input\InputOption->setDefault`               | `./vendor/symfony/console/Input/InputOption.php:178`                              |
|  0.1% |      16.8 KiB |    45 |    383 B | `JsonSchema\Constraints\Constraint->incrementPath`                      | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:42` |

###### Standard library

|    % | Memory growth | Calls |     Mean | Function               | Location                     |
| ---: | ------------: | ----: | -------: | ---------------------- | ---------------------------- |
| 3.1% |       406 KiB | 2,504 |    166 B | `preg_match`           | `<unknown>`                  |
| 2.1% |       277 KiB |    13 | 21.3 KiB | `file_get_contents`    | `<unknown>`                  |
| 1.8% |       241 KiB |     5 | 48.2 KiB | `json_decode`          | `<unknown>`                  |
| 1.1% |       149 KiB |   469 |    326 B | `explode`              | `<unknown>`                  |
| 1.0% |       134 KiB |    41 | 3.26 KiB | `php_strip_whitespace` | `<unknown>`                  |
| 1.0% |       129 KiB |    28 | 4.61 KiB | `fread`                | `<unknown>`                  |
| 1.0% |       129 KiB |   100 | 1.29 KiB | `preg_match_all`       | `<unknown>`                  |
| 1.0% |       127 KiB | 2,765 |   47.1 B | `substr`               | `<unknown>`                  |
| 0.3% |      33.2 KiB |    34 |  1,000 B | `proc_get_status`      | `<unknown>`                  |
| 0.2% |      32.4 KiB |    79 |    420 B | `sprintf`              | `<unknown>`                  |
| 0.2% |      27.1 KiB |    10 | 2.71 KiB | `proc_open`            | `<unknown>`                  |
| 0.2% |      24.2 KiB |     3 | 8.08 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
| 0.2% |      23.7 KiB |    78 |    311 B | `getenv`               | `<unknown>`                  |
| 0.2% |      23.6 KiB |   423 |   57.2 B | `implode`              | `<unknown>`                  |
| 0.2% |      22.6 KiB |    92 |    252 B | `array_filter`         | `<unknown>`                  |
| 0.2% |      19.7 KiB |   753 |   26.8 B | `strtr`                | `<unknown>`                  |
| 0.1% |      19.2 KiB |   241 |   81.5 B | `dirname`              | `<unknown>`                  |
| 0.1% |      19.1 KiB |    89 |    220 B | `preg_split`           | `<unknown>`                  |
| 0.1% |      16.5 KiB |    18 |    936 B | `stream_get_contents`  | `<unknown>`                  |
| 0.1% |      16.3 KiB |     1 | 16.3 KiB | `ob_start`             | `<unknown>`                  |

###### Ours

|     % | Memory growth | Calls |     Mean | Function                                                          | Location                                                 |
| ----: | ------------: | ----: | -------: | ----------------------------------------------------------------- | -------------------------------------------------------- |
|  0.2% |      26.4 KiB |   173 |    156 B | `Composer\Util\Filesystem->normalizePath`                         | `./src/Composer/Util/Filesystem.php:599`                 |
|  0.1% |        10 KiB |     1 |   10 KiB | `include`                                                         | `./src/Composer/Package/RootPackage.php:1`               |
|  0.1% |      9.53 KiB |     1 | 9.53 KiB | `include`                                                         | `./src/Composer/Command/ProhibitsCommand.php:1`          |
|  0.1% |      9.16 KiB |     1 | 9.16 KiB | `include`                                                         | `./src/Composer/Package/CompletePackage.php:1`           |
|  0.1% |      9.05 KiB |     1 | 9.05 KiB | `include`                                                         | `./src/Composer/Command/RequireCommand.php:1`            |
|  0.1% |      9.03 KiB |     1 | 9.03 KiB | `include`                                                         | `./src/Composer/Command/DependsCommand.php:1`            |
|  0.1% |      8.77 KiB |     1 | 8.77 KiB | `include`                                                         | `./src/Composer/Command/InitCommand.php:1`               |
|  0.1% |      8.41 KiB |     2 |  4.2 KiB | `Composer\Factory->createComposer`                                | `./src/Composer/Factory.php:281`                         |
|  0.1% |      8.24 KiB |     1 | 8.24 KiB | `include`                                                         | `./src/Composer/Command/ShowCommand.php:1`               |
|  0.1% |      7.78 KiB |   171 |   46.6 B | `Composer\Util\Filesystem->isAbsolutePath`                        | `./src/Composer/Util/Filesystem.php:567`                 |
|  0.1% |      7.73 KiB |     1 | 7.73 KiB | `include`                                                         | `./src/Composer/Console/Application.php:1`               |
|  0.1% |      6.94 KiB |     1 | 6.94 KiB | `include`                                                         | `./src/Composer/Package/CompletePackageInterface.php:1`  |
|  0.1% |      6.91 KiB |     1 | 6.91 KiB | `include`                                                         | `./src/Composer/Package/RootPackageInterface.php:1`      |
| <0.1% |      6.53 KiB |    56 |    119 B | `Composer\Util\Platform::getEnv`                                  | `./src/Composer/Util/Platform.php:64`                    |
| <0.1% |      6.34 KiB |     5 | 1.27 KiB | `Composer\EventDispatcher\EventDispatcher->getListeners`          | `./src/Composer/EventDispatcher/EventDispatcher.php:533` |
| <0.1% |      5.72 KiB |    64 |   91.5 B | `Composer\Config->setSourceOfConfigValue`                         | `./src/Composer/Config.php:487`                          |
| <0.1% |      4.66 KiB |     8 |    597 B | `Composer\Util\ProcessExecutor->runProcess`                       | `./src/Composer/Util/ProcessExecutor.php:110`            |
| <0.1% |      4.22 KiB |    15 |    288 B | `Composer\EventDispatcher\EventDispatcher->getCallbackIdentifier` | `./src/Composer/EventDispatcher/EventDispatcher.php:665` |
| <0.1% |      3.98 KiB |     1 | 3.98 KiB | `include`                                                         | `./src/Composer/Command/HomeCommand.php:1`               |
| <0.1% |      3.98 KiB |     1 | 3.98 KiB | `include`                                                         | `./src/Composer/Command/InstallCommand.php:1`            |

#### Total memory growth

Functions with the most memory growth within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

|     % | Memory growth | Calls |     Mean | Function                                                  | Location                                                              |
| ----: | ------------: | ----: | -------: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 74.8% |      9.55 MiB |     — |        — | `{main}`                                                  | `./bin/composer:1`                                                    |
| 69.8% |      8.91 MiB |   230 | 39.7 KiB | `Composer\Autoload\ClassLoader->loadClass`                | `./vendor/composer/ClassLoader.php:423`                               |
| 69.0% |      8.81 MiB |   229 | 39.4 KiB | `(anonymous)`                                             | `./vendor/composer/ClassLoader.php:575`                               |
| 66.9% |      8.53 MiB |     1 | 8.53 MiB | `Composer\Console\Application->run`                       | `./src/Composer/Console/Application.php:142`                          |
| 64.8% |      8.26 MiB |     1 | 8.26 MiB | `Symfony\Component\Console\Application->run`              | `./vendor/symfony/console/Application.php:137`                        |
| 63.5% |       8.1 MiB |     1 |  8.1 MiB | `Composer\Console\Application->doRun`                     | `./src/Composer/Console/Application.php:151`                          |
| 41.5% |      5.29 MiB |     1 | 5.29 MiB | `Symfony\Component\Console\Application->doRun`            | `./vendor/symfony/console/Application.php:220`                        |
| 40.9% |      5.22 MiB |     1 | 5.22 MiB | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`                    |
| 40.8% |      5.21 MiB |     1 | 5.21 MiB | `Symfony\Component\Console\Application->doRunCommand`     | `./vendor/symfony/console/Application.php:990`                        |
| 38.5% |      4.92 MiB |     2 | 2.46 MiB | `Composer\Factory->createComposer`                        | `./src/Composer/Factory.php:281`                                      |
| 38.4% |       4.9 MiB |     1 |  4.9 MiB | `Composer\Command\BaseCommand->initialize`                | `./src/Composer/Command/BaseCommand.php:221`                          |
| 38.4% |      4.89 MiB |     1 | 4.89 MiB | `Composer\Factory::create`                                | `./src/Composer/Factory.php:617`                                      |
| 38.3% |      4.89 MiB |     1 | 4.89 MiB | `Composer\Command\BaseCommand->tryComposer`               | `./src/Composer/Command/BaseCommand.php:122`                          |
| 38.3% |      4.89 MiB |     1 | 4.89 MiB | `Composer\Console\Application->getComposer`               | `./src/Composer/Console/Application.php:535`                          |
| 19.8% |      2.52 MiB |     3 |  862 KiB | `Symfony\Component\Console\Application->find`             | `./vendor/symfony/console/Application.php:671`                        |
| 19.7% |      2.51 MiB |   148 | 17.4 KiB | `Symfony\Component\Console\Application->init`             | `./vendor/symfony/console/Application.php:1290`                       |
| 19.4% |      2.47 MiB |     1 | 2.47 MiB | `Composer\Console\Application->getDefaultCommands`        | `./src/Composer/Console/Application.php:594`                          |
| 10.0% |      1.27 MiB |     1 | 1.27 MiB | `Composer\Package\Loader\RootPackageLoader->load`         | `./src/Composer/Package/Loader/RootPackageLoader.php:74`              |
|  6.1% |       799 KiB |     1 |  799 KiB | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|  6.1% |       798 KiB |     1 |  798 KiB | `Composer\Factory::createHttpDownloader`                  | `./src/Composer/Factory.php:639`                                      |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Third-party

|     % | Memory growth | Calls |     Mean | Function                                                                | Location                                                                                |
| ----: | ------------: | ----: | -------: | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 69.8% |      8.91 MiB |   230 | 39.7 KiB | `Composer\Autoload\ClassLoader->loadClass`                              | `./vendor/composer/ClassLoader.php:423`                                                 |
| 69.0% |      8.81 MiB |   229 | 39.4 KiB | `(anonymous)`                                                           | `./vendor/composer/ClassLoader.php:575`                                                 |
| 64.8% |      8.26 MiB |     1 | 8.26 MiB | `Symfony\Component\Console\Application->run`                            | `./vendor/symfony/console/Application.php:137`                                          |
| 41.5% |      5.29 MiB |     1 | 5.29 MiB | `Symfony\Component\Console\Application->doRun`                          | `./vendor/symfony/console/Application.php:220`                                          |
| 40.9% |      5.22 MiB |     1 | 5.22 MiB | `Symfony\Component\Console\Command\Command->run`                        | `./vendor/symfony/console/Command/Command.php:250`                                      |
| 40.8% |      5.21 MiB |     1 | 5.21 MiB | `Symfony\Component\Console\Application->doRunCommand`                   | `./vendor/symfony/console/Application.php:990`                                          |
| 19.8% |      2.52 MiB |     3 |  862 KiB | `Symfony\Component\Console\Application->find`                           | `./vendor/symfony/console/Application.php:671`                                          |
| 19.7% |      2.51 MiB |   148 | 17.4 KiB | `Symfony\Component\Console\Application->init`                           | `./vendor/symfony/console/Application.php:1290`                                         |
|  6.1% |       799 KiB |     1 |  799 KiB | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`               | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`                   |
|  5.0% |       654 KiB | 2,322 |    288 B | `Composer\Pcre\Preg::match`                                             | `./vendor/composer/pcre/src/Preg.php:29`                                                |
|  4.9% |       639 KiB |     1 |  639 KiB | `JsonSchema\Validator->check`                                           | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                    |
|  4.9% |       639 KiB |     1 |  639 KiB | `JsonSchema\Validator->validate`                                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`                    |
|  4.8% |       625 KiB | 2,084 |    307 B | `Composer\Pcre\Preg::matchStrictGroups`                                 | `./vendor/composer/pcre/src/Preg.php:52`                                                |
|  4.7% |       612 KiB |    45 | 13.6 KiB | `JsonSchema\Constraints\Constraint->checkUndefined`                     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`      |
|  4.7% |       612 KiB |     1 |  612 KiB | `JsonSchema\Constraints\SchemaConstraint->check`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
|  3.7% |       486 KiB |    41 | 11.9 KiB | `Composer\ClassMapGenerator\PhpFileParser::findClasses`                 | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`                        |
|  3.6% |       473 KiB | 2,322 |    208 B | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                                               |
|  3.3% |       426 KiB |    34 | 12.5 KiB | `Symfony\Component\Console\Command\Command->__construct`                | `./vendor/symfony/console/Command/Command.php:99`                                       |
|  2.9% |       375 KiB | 2,084 |    184 B | `Composer\Pcre\Preg::isMatchStrictGroups`                               | `./vendor/composer/pcre/src/Preg.php:304`                                               |
|  2.9% |       375 KiB |    44 | 8.52 KiB | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`                    |

###### Standard library

|    % | Memory growth | Calls |     Mean | Function               | Location                     |
| ---: | ------------: | ----: | -------: | ---------------------- | ---------------------------- |
| 3.2% |       424 KiB |   167 | 2.54 KiB | `next`                 | `FilterIterator`             |
| 3.1% |       406 KiB | 2,504 |    166 B | `preg_match`           | `<unknown>`                  |
| 2.1% |       277 KiB |    13 | 21.3 KiB | `file_get_contents`    | `<unknown>`                  |
| 1.8% |       241 KiB |     5 | 48.2 KiB | `json_decode`          | `<unknown>`                  |
| 1.1% |       149 KiB |   469 |    326 B | `explode`              | `<unknown>`                  |
| 1.0% |       134 KiB |    41 | 3.26 KiB | `php_strip_whitespace` | `<unknown>`                  |
| 1.0% |       129 KiB |    28 | 4.61 KiB | `fread`                | `<unknown>`                  |
| 1.0% |       129 KiB |   100 | 1.29 KiB | `preg_match_all`       | `<unknown>`                  |
| 1.0% |       127 KiB | 2,765 |   47.1 B | `substr`               | `<unknown>`                  |
| 0.3% |      43.3 KiB |     7 | 6.18 KiB | `rewind`               | `FilterIterator`             |
| 0.3% |      33.2 KiB |    34 |  1,000 B | `proc_get_status`      | `<unknown>`                  |
| 0.2% |      32.4 KiB |    79 |    420 B | `sprintf`              | `<unknown>`                  |
| 0.2% |      27.1 KiB |    10 | 2.71 KiB | `proc_open`            | `<unknown>`                  |
| 0.2% |      25.2 KiB |     3 | 8.39 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
| 0.2% |      23.7 KiB |    78 |    311 B | `getenv`               | `<unknown>`                  |
| 0.2% |      23.6 KiB |   423 |   57.2 B | `implode`              | `<unknown>`                  |
| 0.2% |      22.6 KiB |    92 |    252 B | `array_filter`         | `<unknown>`                  |
| 0.2% |      19.7 KiB |   753 |   26.8 B | `strtr`                | `<unknown>`                  |
| 0.1% |      19.2 KiB |   241 |   81.5 B | `dirname`              | `<unknown>`                  |
| 0.1% |      19.1 KiB |    89 |    220 B | `preg_split`           | `<unknown>`                  |

###### Ours

|     % | Memory growth | Calls |     Mean | Function                                                  | Location                                                 |
| ----: | ------------: | ----: | -------: | --------------------------------------------------------- | -------------------------------------------------------- |
| 74.8% |      9.55 MiB |     — |        — | `{main}`                                                  | `./bin/composer:1`                                       |
| 66.9% |      8.53 MiB |     1 | 8.53 MiB | `Composer\Console\Application->run`                       | `./src/Composer/Console/Application.php:142`             |
| 63.5% |       8.1 MiB |     1 |  8.1 MiB | `Composer\Console\Application->doRun`                     | `./src/Composer/Console/Application.php:151`             |
| 38.5% |      4.92 MiB |     2 | 2.46 MiB | `Composer\Factory->createComposer`                        | `./src/Composer/Factory.php:281`                         |
| 38.4% |       4.9 MiB |     1 |  4.9 MiB | `Composer\Command\BaseCommand->initialize`                | `./src/Composer/Command/BaseCommand.php:221`             |
| 38.4% |      4.89 MiB |     1 | 4.89 MiB | `Composer\Factory::create`                                | `./src/Composer/Factory.php:617`                         |
| 38.3% |      4.89 MiB |     1 | 4.89 MiB | `Composer\Command\BaseCommand->tryComposer`               | `./src/Composer/Command/BaseCommand.php:122`             |
| 38.3% |      4.89 MiB |     1 | 4.89 MiB | `Composer\Console\Application->getComposer`               | `./src/Composer/Console/Application.php:535`             |
| 19.4% |      2.47 MiB |     1 | 2.47 MiB | `Composer\Console\Application->getDefaultCommands`        | `./src/Composer/Console/Application.php:594`             |
| 10.0% |      1.27 MiB |     1 | 1.27 MiB | `Composer\Package\Loader\RootPackageLoader->load`         | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
|  6.1% |       798 KiB |     1 |  798 KiB | `Composer\Factory::createHttpDownloader`                  | `./src/Composer/Factory.php:639`                         |
|  6.0% |       778 KiB |     1 |  778 KiB | `Composer\Json\JsonFile->validateSchema`                  | `./src/Composer/Json/JsonFile.php:201`                   |
|  5.9% |       776 KiB |     1 |  776 KiB | `Composer\Json\JsonFile::validateJsonSchema`              | `./src/Composer/Json/JsonFile.php:227`                   |
|  5.1% |       663 KiB |     1 |  663 KiB | `Composer\Util\HttpDownloader->__construct`               | `./src/Composer/Util/HttpDownloader.php:69`              |
|  4.9% |       634 KiB |     1 |  634 KiB | `Composer\Factory->createDownloadManager`                 | `./src/Composer/Factory.php:506`                         |
|  3.5% |       458 KiB |     1 |  458 KiB | `Composer\Autoload\AutoloadGenerator->dump`               | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
|  3.2% |       422 KiB |     1 |  422 KiB | `Composer\Repository\RepositoryManager->createRepository` | `./src/Composer/Repository/RepositoryManager.php:124`    |
|  3.2% |       421 KiB |     1 |  421 KiB | `Composer\Repository\RepositoryFactory::createRepos`      | `./src/Composer/Repository/RepositoryFactory.php:152`    |
|  3.2% |       421 KiB |     1 |  421 KiB | `Composer\Repository\RepositoryFactory::defaultRepos`     | `./src/Composer/Repository/RepositoryFactory.php:80`     |
|  2.7% |       357 KiB |     1 |  357 KiB | `Composer\Command\DumpAutoloadCommand->execute`           | `./src/Composer/Command/DumpAutoloadCommand.php:57`      |

##### Callers

Callers with the largest contribution to each function's total memory growth. Inlining can make caller attribution imprecise.

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

|     % | Memory growth | Calls | Caller                                             | Location                                     |
| ----: | ------------: | ----: | -------------------------------------------------- | -------------------------------------------- |
| 21.3% |       1.9 MiB |    31 | `Composer\Console\Application->getDefaultCommands` | `./src/Composer/Console/Application.php:594` |
|  7.7% |       704 KiB |    11 | `Composer\Factory->createComposer`                 | `./src/Composer/Factory.php:281`             |
|  6.9% |       631 KiB |    13 | `Composer\Factory->createDownloadManager`          | `./src/Composer/Factory.php:506`             |
|  6.4% |       580 KiB |     3 | `Composer\Util\HttpDownloader->__construct`        | `./src/Composer/Util/HttpDownloader.php:69`  |
|  5.6% |       510 KiB |     4 | `{main}`                                           | `./bin/composer:1`                           |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|  % | Memory growth | Calls | Caller                                     | Location                                |
| -: | ------------: | ----: | ------------------------------------------ | --------------------------------------- |
|  — |             — |   229 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

|      % | Memory growth | Calls | Caller   | Location           |
| -----: | ------------: | ----: | -------- | ------------------ |
| 100.0% |      8.53 MiB |     1 | `{main}` | `./bin/composer:1` |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

|     % | Memory growth | Calls | Caller                              | Location                                     |
| ----: | ------------: | ----: | ----------------------------------- | -------------------------------------------- |
| 99.9% |      8.26 MiB |     1 | `Composer\Console\Application->run` | `./src/Composer/Console/Application.php:142` |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

|     % | Memory growth | Calls | Caller                                       | Location                                       |
| ----: | ------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 99.7% |      8.08 MiB |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

|     % | Memory growth | Calls | Caller                                | Location                                     |
| ----: | ------------: | ----: | ------------------------------------- | -------------------------------------------- |
| 99.9% |      5.28 MiB |     1 | `Composer\Console\Application->doRun` | `./src/Composer/Console/Application.php:151` |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

|     % | Memory growth | Calls | Caller                                                | Location                                       |
| ----: | ------------: | ----: | ----------------------------------------------------- | ---------------------------------------------- |
| 99.7% |      5.21 MiB |     1 | `Symfony\Component\Console\Application->doRunCommand` | `./vendor/symfony/console/Application.php:990` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

|      % | Memory growth | Calls | Caller                                         | Location                                       |
| -----: | ------------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 100.0% |      5.21 MiB |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:281`)

|     % | Memory growth | Calls | Caller                                   | Location                         |
| ----: | ------------: | ----: | ---------------------------------------- | -------------------------------- |
| 99.5% |      4.89 MiB |     1 | `Composer\Factory::create`               | `./src/Composer/Factory.php:617` |
|     — |             — |     1 | `Composer\Factory->createGlobalComposer` | `./src/Composer/Factory.php:487` |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

|      % | Memory growth | Calls | Caller                                           | Location                                           |
| -----: | ------------: | ----: | ------------------------------------------------ | -------------------------------------------------- |
| 100.0% |      4.89 MiB |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

|     % | Memory growth | Calls | Caller                                      | Location                                     |
| ----: | ------------: | ----: | ------------------------------------------- | -------------------------------------------- |
| 99.9% |      4.89 MiB |     1 | `Composer\Console\Application->getComposer` | `./src/Composer/Console/Application.php:535` |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

|      % | Memory growth | Calls | Caller                                     | Location                                     |
| -----: | ------------: | ----: | ------------------------------------------ | -------------------------------------------- |
| 100.0% |      4.89 MiB |     1 | `Composer\Command\BaseCommand->initialize` | `./src/Composer/Command/BaseCommand.php:221` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:535`)

|      % | Memory growth | Calls | Caller                                      | Location                                     |
| -----: | ------------: | ----: | ------------------------------------------- | -------------------------------------------- |
| 100.0% |      4.89 MiB |     1 | `Composer\Command\BaseCommand->tryComposer` | `./src/Composer/Command/BaseCommand.php:122` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

|     % | Memory growth | Calls | Caller                                         | Location                                       |
| ----: | ------------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 99.7% |      2.52 MiB |     2 | `Composer\Console\Application->doRun`          | `./src/Composer/Console/Application.php:151`   |
|  0.3% |      6.64 KiB |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

|      % | Memory growth | Calls | Caller                                        | Location                                       |
| -----: | ------------: | ----: | --------------------------------------------- | ---------------------------------------------- |
| 100.0% |      2.51 MiB |     3 | `Symfony\Component\Console\Application->find` | `./vendor/symfony/console/Application.php:671` |
|      — |             — |    34 | `Symfony\Component\Console\Application->add`  | `./vendor/symfony/console/Application.php:523` |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:594`)

|     % | Memory growth | Calls | Caller                                        | Location                                        |
| ----: | ------------: | ----: | --------------------------------------------- | ----------------------------------------------- |
| 99.6% |      2.46 MiB |     1 | `Symfony\Component\Console\Application->init` | `./vendor/symfony/console/Application.php:1290` |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

|     % | Memory growth | Calls | Caller                             | Location                         |
| ----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 99.9% |      1.27 MiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:281` |

###### `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`)

|     % | Memory growth | Calls | Caller                                      | Location                                            |
| ----: | ------------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| 36.6% |       292 KiB |     1 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |

###### `Composer\Factory::createHttpDownloader` (`./src/Composer/Factory.php:639`)

|     % | Memory growth | Calls | Caller                             | Location                         |
| ----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 99.9% |       797 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:281` |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

|      % | Memory growth | Calls | Caller                             | Location                         |
| -----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% |       778 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:281` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

|      % | Memory growth | Calls | Caller                                   | Location                               |
| -----: | ------------: | ----: | ---------------------------------------- | -------------------------------------- |
| 100.0% |       776 KiB |     1 | `Composer\Json\JsonFile->validateSchema` | `./src/Composer/Json/JsonFile.php:201` |

###### `Composer\Util\HttpDownloader->__construct` (`./src/Composer/Util/HttpDownloader.php:69`)

|     % | Memory growth | Calls | Caller                                   | Location                         |
| ----: | ------------: | ----: | ---------------------------------------- | -------------------------------- |
| 99.9% |       662 KiB |     1 | `Composer\Factory::createHttpDownloader` | `./src/Composer/Factory.php:639` |

###### `Composer\Pcre\Preg::match` (`./vendor/composer/pcre/src/Preg.php:29`)

|     % | Memory growth | Calls | Caller                                  | Location                                  |
| ----: | ------------: | ----: | --------------------------------------- | ----------------------------------------- |
| 93.7% |       613 KiB | 2,084 | `Composer\Pcre\Preg::matchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:52`  |
|  6.3% |        41 KiB |   238 | `Composer\Pcre\Preg::isMatch`           | `./vendor/composer/pcre/src/Preg.php:289` |

###### `JsonSchema\Validator->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`)

|     % | Memory growth | Calls | Caller                                       | Location                               |
| ----: | ------------: | ----: | -------------------------------------------- | -------------------------------------- |
| 99.8% |       638 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227` |

###### `JsonSchema\Validator->validate` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`)

|      % | Memory growth | Calls | Caller                        | Location                                                             |
| -----: | ------------: | ----: | ----------------------------- | -------------------------------------------------------------------- |
| 100.0% |       639 KiB |     1 | `JsonSchema\Validator->check` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76` |

###### `Composer\Factory->createDownloadManager` (`./src/Composer/Factory.php:506`)

|      % | Memory growth | Calls | Caller                             | Location                         |
| -----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% |       634 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:281` |

###### `Composer\Pcre\Preg::matchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:52`)

|     % | Memory growth | Calls | Caller                                    | Location                                  |
| ----: | ------------: | ----: | ----------------------------------------- | ----------------------------------------- |
| 60.1% |       375 KiB | 2,084 | `Composer\Pcre\Preg::isMatchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:304` |

###### `JsonSchema\Constraints\Constraint->checkUndefined` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`)

|      % | Memory growth | Calls | Caller                                                        | Location                                                                                 |
| -----: | ------------: | ----: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       612 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint->check`              | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`  |
|      — |             — |    44 | `JsonSchema\Constraints\ObjectConstraint->validateProperties` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php:135` |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

|     % | Memory growth | Calls | Caller                           | Location                                                             |
| ----: | ------------: | ----: | -------------------------------- | -------------------------------------------------------------------- |
| 99.9% |       612 KiB |     1 | `JsonSchema\Validator->validate` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39` |

###### `Composer\ClassMapGenerator\PhpFileParser::findClasses` (`./vendor/composer/class-map-generator/src/PhpFileParser.php:29`)

|     % | Memory growth | Calls | Caller                                                    | Location                                                              |
| ----: | ------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 33.2% |       161 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `Composer\Pcre\Preg::pregMatch` (`./vendor/composer/pcre/src/Preg.php:427`)

|      % | Memory growth | Calls | Caller                      | Location                                 |
| -----: | ------------: | ----: | --------------------------- | ---------------------------------------- |
| 100.0% |       473 KiB | 2,322 | `Composer\Pcre\Preg::match` | `./vendor/composer/pcre/src/Preg.php:29` |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

|     % | Memory growth | Calls | Caller                                          | Location                                            |
| ----: | ------------: | ----: | ----------------------------------------------- | --------------------------------------------------- |
| 76.2% |       349 KiB |     1 | `Composer\Command\DumpAutoloadCommand->execute` | `./src/Composer/Command/DumpAutoloadCommand.php:57` |

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

|     % | Memory growth | Calls | Caller                                                           | Location                                                  |
| ----: | ------------: | ----: | ---------------------------------------------------------------- | --------------------------------------------------------- |
| 81.6% |       348 KiB |    30 | `Composer\Console\Application->getDefaultCommands`               | `./src/Composer/Console/Application.php:594`              |
|  8.9% |        38 KiB |     3 | `Symfony\Component\Console\Application->getDefaultCommands`      | `./vendor/symfony/console/Application.php:1115`           |
|  0.6% |      2.64 KiB |     1 | `Symfony\Component\Console\Command\CompleteCommand->__construct` | `./vendor/symfony/console/Command/CompleteCommand.php:41` |

###### `next` (`FilterIterator`)

|     % | Memory growth | Calls | Caller                                                    | Location                                                              |
| ----: | ------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 83.9% |       355 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `Composer\Repository\RepositoryManager->createRepository` (`./src/Composer/Repository/RepositoryManager.php:124`)

|     % | Memory growth | Calls | Caller                                               | Location                                              |
| ----: | ------------: | ----: | ---------------------------------------------------- | ----------------------------------------------------- |
| 99.7% |       421 KiB |     1 | `Composer\Repository\RepositoryFactory::createRepos` | `./src/Composer/Repository/RepositoryFactory.php:152` |

###### `Composer\Repository\RepositoryFactory::createRepos` (`./src/Composer/Repository/RepositoryFactory.php:152`)

|      % | Memory growth | Calls | Caller                                                | Location                                             |
| -----: | ------------: | ----: | ----------------------------------------------------- | ---------------------------------------------------- |
| 100.0% |       421 KiB |     1 | `Composer\Repository\RepositoryFactory::defaultRepos` | `./src/Composer/Repository/RepositoryFactory.php:80` |

###### `Composer\Repository\RepositoryFactory::defaultRepos` (`./src/Composer/Repository/RepositoryFactory.php:80`)

|      % | Memory growth | Calls | Caller                                            | Location                                                 |
| -----: | ------------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| 100.0% |       421 KiB |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |

###### `preg_match` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                                  | Location                                                                   |
| ----: | ------------: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 93.9% |       382 KiB | 2,322 | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                                  |
|  5.7% |      23.2 KiB |    40 | `JsonSchema\Uri\UriResolver->parse`                                     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriResolver.php:29` |
|  0.2% |         640 B |     4 | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator->isRegex` | `./vendor/symfony/finder/Iterator/MultiplePcreFilterIterator.php:85`       |
|  0.1% |         432 B |     2 | `Composer\Semver\VersionParser::parseStability`                         | `./vendor/composer/semver/src/VersionParser.php:52`                        |
|  0.1% |         392 B |     4 | `Composer\Semver\VersionParser->normalize`                              | `./vendor/composer/semver/src/VersionParser.php:108`                       |

###### `Composer\Pcre\Preg::isMatchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:304`)

|     % | Memory growth | Calls | Caller                                                        | Location                                                              |
| ----: | ------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| 50.0% |       188 KiB | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->match`            | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`    |
|  5.4% |      20.3 KiB |   173 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:599`                              |
|  1.3% |       4.8 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |
|  0.1% |         360 B |     1 | `Composer\Json\JsonFile::detectIndenting`                     | `./src/Composer/Json/JsonFile.php:380`                                |

###### `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` (`./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`)

|     % | Memory growth | Calls | Caller   | Location         |
| ----: | ------------: | ----: | -------- | ---------------- |
| 88.9% |       333 KiB |    40 | `next`   | `FilterIterator` |
| 11.1% |      41.7 KiB |     4 | `rewind` | `FilterIterator` |

###### `Composer\Command\DumpAutoloadCommand->execute` (`./src/Composer/Command/DumpAutoloadCommand.php:57`)

|     % | Memory growth | Calls | Caller                                           | Location                                           |
| ----: | ------------: | ----: | ------------------------------------------------ | -------------------------------------------------- |
| 93.3% |       333 KiB |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `file_get_contents` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                | Location                                                                                  |
| ----: | ------------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 79.3% |       220 KiB |     1 | `Composer\CaBundle\CaBundle::validateCaFile`          | `./vendor/composer/ca-bundle/src/CaBundle.php:161`                                        |
| 20.2% |        56 KiB |     1 | `JsonSchema\Uri\Retrievers\FileGetContents->retrieve` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php:28` |
|  0.1% |         384 B |     6 | `Composer\Util\Silencer::call`                        | `./src/Composer/Util/Silencer.php:63`                                                     |
|  0.1% |         256 B |     1 | `Composer\Console\Application->doRun`                 | `./src/Composer/Console/Application.php:151`                                              |
|  0.1% |         256 B |     1 | `Composer\Factory->createComposer`                    | `./src/Composer/Factory.php:281`                                                          |

###### `json_decode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                    | Location                                                                     |
| ----: | ------------: | ----: | ----------------------------------------- | ---------------------------------------------------------------------------- |
| 97.8% |       236 KiB |     1 | `JsonSchema\Uri\UriRetriever->loadSchema` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php:201` |
|  1.1% |      2.63 KiB |     2 | `Composer\Json\JsonFile::parseJson`       | `./src/Composer/Json/JsonFile.php:334`                                       |
|  0.6% |      1.39 KiB |     1 | `Composer\Json\JsonFile->validateSchema`  | `./src/Composer/Json/JsonFile.php:201`                                       |
|  0.5% |      1.31 KiB |     1 | `Composer\Console\Application->doRun`     | `./src/Composer/Console/Application.php:151`                                 |

###### `explode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                        | Location                                                                      |
| ----: | ------------: | ----: | ------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 45.6% |      68.1 KiB |   173 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:599`                                      |
| 27.9% |      41.7 KiB |   194 | `Symfony\Component\Console\Input\InputDefinition->addOption`  | `./vendor/symfony/console/Input/InputDefinition.php:229`                      |
| 12.6% |      18.8 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286`         |
|  6.8% |      10.1 KiB |    25 | `JsonSchema\Entity\JsonPointer->__construct`                  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:37` |
|  4.6% |      6.84 KiB |    23 | `JsonSchema\Entity\JsonPointer->decodePropertyPaths`          | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:55` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                  | Location                                                         |
| -----: | ------------: | ----: | ------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |       134 KiB |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29` |

###### `fread` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                    | Location                                           |
| -----: | ------------: | ----: | --------------------------------------------------------- | -------------------------------------------------- |
| 100.0% |       129 KiB |    28 | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102` |

###### `preg_match_all` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                               | Location                                                     |
| ----: | ------------: | ----: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| 64.0% |      82.4 KiB |    82 | `Composer\Pcre\Preg::matchAll`                                       | `./vendor/composer/pcre/src/Preg.php:88`                     |
| 36.0% |      46.4 KiB |    18 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |

###### `substr` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                        | Location                                                              |
| ----: | ------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| 51.2% |      65.1 KiB | 1,640 | `Composer\ClassMapGenerator\PhpFileCleaner->clean`            | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`     |
| 29.0% |      36.9 KiB |   678 | `Composer\Autoload\ClassLoader->findFileWithExtension`        | `./vendor/composer/ClassLoader.php:492`                               |
|  9.1% |      11.6 KiB |   134 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:599`                              |
|  3.7% |      4.65 KiB |    78 | `Composer\Util\Filesystem->findShortestPath`                  | `./src/Composer/Util/Filesystem.php:466`                              |
|  3.2% |      4.11 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Caller                                                    | Location                                                              |
| ----: | ------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 59.9% |      25.9 KiB |     3 | `next`                                                    | `FilterIterator`                                                      |
| 38.2% |      16.5 KiB |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `proc_get_status` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                            | Location                                    |
| -----: | ------------: | ----: | ------------------------------------------------- | ------------------------------------------- |
| 100.0% |      33.2 KiB |    34 | `Symfony\Component\Process\Process->updateStatus` | `./vendor/symfony/process/Process.php:1340` |

###### `sprintf` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                               | Location                                             |
| ----: | ------------: | ----: | ---------------------------------------------------- | ---------------------------------------------------- |
| 34.7% |      11.3 KiB |    36 | `Symfony\Component\Console\Color->set`               | `./vendor/symfony/console/Color.php:75`              |
| 34.7% |      11.3 KiB |    36 | `Symfony\Component\Console\Color->unset`             | `./vendor/symfony/console/Color.php:94`              |
| 24.7% |         8 KiB |     1 | `Composer\Autoload\AutoloadGenerator->getStaticFile` | `./src/Composer/Autoload/AutoloadGenerator.php:1120` |
|  1.0% |         320 B |     1 | `Composer\CaBundle\CaBundle::isDir`                  | `./vendor/composer/ca-bundle/src/CaBundle.php:276`   |
|  1.0% |         320 B |     1 | `Composer\CaBundle\CaBundle::isFile`                 | `./vendor/composer/ca-bundle/src/CaBundle.php:261`   |

###### `proc_open` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                | Location                                    |
| ----: | ------------: | ----: | ----------------------------------------------------- | ------------------------------------------- |
| 91.3% |      24.8 KiB |     8 | `Symfony\Component\Process\Process->start`            | `./vendor/symfony/process/Process.php:298`  |
|  8.7% |      2.36 KiB |     2 | `Symfony\Component\Console\Terminal::readFromProcess` | `./vendor/symfony/console/Terminal.php:148` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Memory growth | Calls | Caller                                                                      | Location                                                              |
| -----: | ------------: | ----: | --------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |      25.2 KiB |     3 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->getChildren` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:111` |

###### `getenv` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                             | Location                                                     |
| ----: | ------------: | ----: | -------------------------------------------------- | ------------------------------------------------------------ |
| 99.9% |      23.7 KiB |     8 | `Symfony\Component\Process\Process->getDefaultEnv` | `./vendor/symfony/process/Process.php:1659`                  |
|  0.1% |          32 B |     1 | `Composer\XdebugHandler\XdebugHandler->check`      | `./vendor/composer/xdebug-handler/src/XdebugHandler.php:138` |

###### `implode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                        | Location                                                              |
| ----: | ------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| 59.3% |        14 KiB |   173 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:599`                              |
| 16.9% |      3.98 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |
|  6.4% |       1.5 KiB |     2 | `Composer\Util\StreamContextFactory::getTlsDefaults`          | `./src/Composer/Util/StreamContextFactory.php:138`                    |
|  5.8% |      1.38 KiB |    36 | `Symfony\Component\Console\Color->unset`                      | `./vendor/symfony/console/Color.php:94`                               |
|  5.3% |      1.25 KiB |    36 | `Symfony\Component\Console\Color->set`                        | `./vendor/symfony/console/Color.php:75`                               |

###### `array_filter` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                     | Location                                                          |
| ----: | ------------: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| 96.5% |      21.8 KiB |    89 | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62`               |
|  2.6% |         600 B |     1 | `Composer\ClassMapGenerator\PhpFileParser::getExtraTypes`  | `./vendor/composer/class-map-generator/src/PhpFileParser.php:111` |
|  0.9% |         216 B |     1 | `Symfony\Component\Console\Input\Input->validate`          | `./vendor/symfony/console/Input/Input.php:66`                     |

###### `strtr` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                 | Location                                             |
| ----: | ------------: | ----: | ------------------------------------------------------ | ---------------------------------------------------- |
| 75.8% |        15 KiB |   231 | `Composer\Autoload\ClassLoader->findFileWithExtension` | `./vendor/composer/ClassLoader.php:492`              |
| 20.3% |         4 KiB |     1 | `Composer\Autoload\AutoloadGenerator->getStaticFile`   | `./src/Composer/Autoload/AutoloadGenerator.php:1120` |
|  4.0% |         800 B |    22 | `Composer\Config->get`                                 | `./src/Composer/Config.php:279`                      |

###### `dirname` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                  | Location                                          |
| ----: | ------------: | ----: | ------------------------------------------------------- | ------------------------------------------------- |
| 92.1% |      17.7 KiB |   218 | `Composer\Util\Filesystem->findShortestPath`            | `./src/Composer/Util/Filesystem.php:466`          |
|  4.4% |         872 B |    14 | `Composer\CaBundle\CaBundle::getSystemCaRootBundlePath` | `./vendor/composer/ca-bundle/src/CaBundle.php:65` |
|  0.7% |         144 B |     2 | `require`                                               | `../vendor/composer/autoload_classmap.php:1`      |
|  0.7% |         144 B |     2 | `require`                                               | `../vendor/composer/autoload_namespaces.php:1`    |
|  0.7% |         144 B |     2 | `require`                                               | `../vendor/composer/autoload_psr4.php:1`          |

###### `preg_split` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                     | Location                                            |
| -----: | ------------: | ----: | ---------------------------------------------------------- | --------------------------------------------------- |
| 100.0% |      19.1 KiB |    89 | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62` |

##### Callees

Callees with the largest contribution to each function's total memory growth. Inlining can make callee attribution imprecise.

###### `{main}` (`./bin/composer:1`)

|     % | Memory growth | Calls | Callee                                              | Location                                                    |
| ----: | ------------: | ----: | --------------------------------------------------- | ----------------------------------------------------------- |
| 89.3% |      8.53 MiB |     1 | `Composer\Console\Application->run`                 | `./src/Composer/Console/Application.php:142`                |
|  5.2% |       510 KiB |     4 | `Composer\Autoload\ClassLoader->loadClass`          | `./vendor/composer/ClassLoader.php:423`                     |
|  3.0% |       296 KiB |     1 | `Composer\Console\Application->__construct`         | `./src/Composer/Console/Application.php:91`                 |
|  1.4% |       133 KiB |     1 | `require`                                           | `./src/bootstrap.php:1`                                     |
|  1.1% |       103 KiB |     1 | `Composer\XdebugHandler\XdebugHandler->__construct` | `./vendor/composer/xdebug-handler/src/XdebugHandler.php:84` |

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

|    % | Memory growth | Calls | Callee                                    | Location                                |
| ---: | ------------: | ----: | ----------------------------------------- | --------------------------------------- |
| 0.5% |        50 KiB |   230 | `Composer\Autoload\ClassLoader->findFile` | `./vendor/composer/ClassLoader.php:442` |
|    — |             — |   229 | `(anonymous)`                             | `./vendor/composer/ClassLoader.php:575` |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|    % | Memory growth | Calls | Callee    | Location                                                      |
| ---: | ------------: | ----: | --------- | ------------------------------------------------------------- |
| 0.7% |      64.2 KiB |     1 | `include` | `./vendor/symfony/console/Exception/ExceptionInterface.php:1` |
| 0.1% |      9.53 KiB |     1 | `include` | `./src/Composer/Command/ProhibitsCommand.php:1`               |
| 0.1% |      9.05 KiB |     1 | `include` | `./src/Composer/Command/RequireCommand.php:1`                 |
| 0.1% |      8.24 KiB |     1 | `include` | `./src/Composer/Command/ShowCommand.php:1`                    |
| 0.1% |      6.94 KiB |     1 | `include` | `./src/Composer/Package/CompletePackageInterface.php:1`       |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

|     % | Memory growth | Calls | Callee                                       | Location                                       |
| ----: | ------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 96.8% |      8.26 MiB |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |
|  1.7% |       145 KiB |     1 | `Composer\Factory::createOutput`             | `./src/Composer/Factory.php:259`               |
|  1.5% |       132 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`   | `./vendor/composer/ClassLoader.php:423`        |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

|     % | Memory growth | Calls | Callee                                                   | Location                                          |
| ----: | ------------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
| 97.8% |      8.08 MiB |     1 | `Composer\Console\Application->doRun`                    | `./src/Composer/Console/Application.php:151`      |
|  1.7% |       144 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`               | `./vendor/composer/ClassLoader.php:423`           |
|  0.5% |      40.8 KiB |     1 | `Symfony\Component\Console\Input\ArgvInput->__construct` | `./vendor/symfony/console/Input/ArgvInput.php:46` |
| <0.1% |      1.48 KiB |     1 | `Symfony\Component\Console\Application->configureIO`     | `./vendor/symfony/console/Application.php:925`    |
| <0.1% |         256 B |     2 | `set_exception_handler`                                  | `<unknown>`                                       |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

|     % | Memory growth | Calls | Callee                                                          | Location                                           |
| ----: | ------------: | ----: | --------------------------------------------------------------- | -------------------------------------------------- |
| 65.2% |      5.28 MiB |     1 | `Symfony\Component\Console\Application->doRun`                  | `./vendor/symfony/console/Application.php:220`     |
| 31.1% |      2.52 MiB |     2 | `Symfony\Component\Console\Application->find`                   | `./vendor/symfony/console/Application.php:671`     |
|  3.6% |       302 KiB |     5 | `Composer\Autoload\ClassLoader->loadClass`                      | `./vendor/composer/ClassLoader.php:423`            |
| <0.1% |      2.25 KiB |     6 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304` |
| <0.1% |      1.31 KiB |     1 | `json_decode`                                                   | `<unknown>`                                        |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

|     % | Memory growth | Calls | Callee                                                          | Location                                           |
| ----: | ------------: | ----: | --------------------------------------------------------------- | -------------------------------------------------- |
| 98.4% |      5.21 MiB |     1 | `Symfony\Component\Console\Application->doRunCommand`           | `./vendor/symfony/console/Application.php:990`     |
|  1.3% |      72.3 KiB |     1 | `Symfony\Component\Console\Input\Input->bind`                   | `./vendor/symfony/console/Input/Input.php:49`      |
|  0.1% |      6.64 KiB |     1 | `Symfony\Component\Console\Application->find`                   | `./vendor/symfony/console/Application.php:671`     |
|  0.1% |      4.42 KiB |     1 | `Symfony\Component\Console\Application->getDefinition`          | `./vendor/symfony/console/Application.php:343`     |
| <0.1% |         640 B |     2 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304` |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

|     % | Memory growth | Calls | Callee                                                                  | Location                                            |
| ----: | ------------: | ----: | ----------------------------------------------------------------------- | --------------------------------------------------- |
| 93.7% |      4.89 MiB |     1 | `Composer\Command\BaseCommand->initialize`                              | `./src/Composer/Command/BaseCommand.php:221`        |
|  6.2% |       333 KiB |     1 | `Composer\Command\DumpAutoloadCommand->execute`                         | `./src/Composer/Command/DumpAutoloadCommand.php:57` |
|  0.1% |      3.98 KiB |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359`  |
| <0.1% |         496 B |     1 | `Symfony\Component\Console\Input\Input->bind`                           | `./vendor/symfony/console/Input/Input.php:49`       |
| <0.1% |         232 B |     1 | `Symfony\Component\Console\Input\Input->validate`                       | `./vendor/symfony/console/Input/Input.php:66`       |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

|      % | Memory growth | Calls | Callee                                                    | Location                                            |
| -----: | ------------: | ----: | --------------------------------------------------------- | --------------------------------------------------- |
| 100.0% |      5.21 MiB |     1 | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`  |
|  <0.1% |         592 B |     1 | `Symfony\Component\Console\Helper\HelperSet->getIterator` | `./vendor/symfony/console/Helper/HelperSet.php:104` |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:281`)

|     % | Memory growth | Calls | Callee                                            | Location                                                 |
| ----: | ------------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| 25.8% |      1.27 MiB |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
| 15.8% |       797 KiB |     1 | `Composer\Factory::createHttpDownloader`          | `./src/Composer/Factory.php:639`                         |
| 15.4% |       778 KiB |     1 | `Composer\Json\JsonFile->validateSchema`          | `./src/Composer/Json/JsonFile.php:201`                   |
| 14.0% |       704 KiB |    11 | `Composer\Autoload\ClassLoader->loadClass`        | `./vendor/composer/ClassLoader.php:423`                  |
| 12.6% |       634 KiB |     1 | `Composer\Factory->createDownloadManager`         | `./src/Composer/Factory.php:506`                         |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

|     % | Memory growth | Calls | Callee                                                          | Location                                           |
| ----: | ------------: | ----: | --------------------------------------------------------------- | -------------------------------------------------- |
| 99.8% |      4.89 MiB |     1 | `Composer\Command\BaseCommand->tryComposer`                     | `./src/Composer/Command/BaseCommand.php:122`       |
|  0.1% |      3.11 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`                      | `./vendor/composer/ClassLoader.php:423`            |
| <0.1% |      1.44 KiB |     4 | `Symfony\Component\Console\Input\Input->getOption`              | `./vendor/symfony/console/Input/Input.php:147`     |
| <0.1% |      1.31 KiB |     9 | `Symfony\Component\Console\Input\Input->hasOption`              | `./vendor/symfony/console/Input/Input.php:183`     |
| <0.1% |      1.01 KiB |     3 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

|      % | Memory growth | Calls | Callee                             | Location                         |
| -----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% |      4.89 MiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:281` |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

|      % | Memory growth | Calls | Callee                                      | Location                                     |
| -----: | ------------: | ----: | ------------------------------------------- | -------------------------------------------- |
| 100.0% |      4.89 MiB |     1 | `Composer\Console\Application->getComposer` | `./src/Composer/Console/Application.php:535` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:535`)

|      % | Memory growth | Calls | Callee                     | Location                         |
| -----: | ------------: | ----: | -------------------------- | -------------------------------- |
| 100.0% |      4.89 MiB |     1 | `Composer\Factory::create` | `./src/Composer/Factory.php:617` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

|     % | Memory growth | Calls | Callee                                        | Location                                        |
| ----: | ------------: | ----: | --------------------------------------------- | ----------------------------------------------- |
| 99.3% |      2.51 MiB |     3 | `Symfony\Component\Console\Application->init` | `./vendor/symfony/console/Application.php:1290` |
|  0.3% |       8.2 KiB |   105 | `Symfony\Component\Console\Application->has`  | `./vendor/symfony/console/Application.php:592`  |
| <0.1% |         480 B |     3 | `Symfony\Component\Console\Application->get`  | `./vendor/symfony/console/Application.php:560`  |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

|     % | Memory growth | Calls | Callee                                             | Location                                       |
| ----: | ------------: | ----: | -------------------------------------------------- | ---------------------------------------------- |
| 98.2% |      2.46 MiB |     1 | `Composer\Console\Application->getDefaultCommands` | `./src/Composer/Console/Application.php:594`   |
|     — |             — |    34 | `Symfony\Component\Console\Application->add`       | `./vendor/symfony/console/Application.php:523` |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:594`)

|     % | Memory growth | Calls | Callee                                                      | Location                                          |
| ----: | ------------: | ----: | ----------------------------------------------------------- | ------------------------------------------------- |
| 76.7% |       1.9 MiB |    31 | `Composer\Autoload\ClassLoader->loadClass`                  | `./vendor/composer/ClassLoader.php:423`           |
| 13.7% |       348 KiB |    30 | `Symfony\Component\Console\Command\Command->__construct`    | `./vendor/symfony/console/Command/Command.php:99` |
|  9.5% |       240 KiB |     1 | `Symfony\Component\Console\Application->getDefaultCommands` | `./vendor/symfony/console/Application.php:1115`   |
| <0.1% |      1.09 KiB |     1 | `array_merge`                                               | `<unknown>`                                       |
| <0.1% |         128 B |     1 | `Composer\Util\Platform::getEnv`                            | `./src/Composer/Util/Platform.php:64`             |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

|     % | Memory growth | Calls | Callee                                                                 | Location                                                      |
| ----: | ------------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| 32.4% |       421 KiB |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./src/Composer/Repository/RepositoryFactory.php:80`          |
| 25.8% |       336 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessVersion`                | `./src/Composer/Package/Version/VersionGuesser.php:66`        |
| 18.2% |       236 KiB |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./src/Composer/Package/Loader/ValidatingArrayLoader.php:459` |
| 15.2% |       198 KiB |     1 | `Composer\Package\Loader\ArrayLoader->load`                            | `./src/Composer/Package/Loader/ArrayLoader.php:49`            |
|  8.4% |       109 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`                             | `./vendor/composer/ClassLoader.php:423`                       |

###### `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`)

|     % | Memory growth | Calls | Callee                                                        | Location                                                              |
| ----: | ------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| 44.5% |       355 KiB |    41 | `next`                                                        | `FilterIterator`                                                      |
| 20.2% |       161 KiB |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses`       | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`      |
| 18.6% |       149 KiB |     2 | `Composer\Autoload\ClassLoader->loadClass`                    | `./vendor/composer/ClassLoader.php:423`                               |
|  6.6% |      52.8 KiB |     1 | `Symfony\Component\Finder\Finder->getIterator`                | `./vendor/symfony/finder/Finder.php:611`                              |
|  5.4% |      43.1 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |

###### `Composer\Factory::createHttpDownloader` (`./src/Composer/Factory.php:639`)

|     % | Memory growth | Calls | Callee                                      | Location                                    |
| ----: | ------------: | ----: | ------------------------------------------- | ------------------------------------------- |
| 83.0% |       662 KiB |     1 | `Composer\Util\HttpDownloader->__construct` | `./src/Composer/Util/HttpDownloader.php:69` |
| 16.9% |       135 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`  | `./vendor/composer/ClassLoader.php:423`     |
|  0.1% |         704 B |     3 | `Composer\Config->get`                      | `./src/Composer/Config.php:279`             |
| <0.1% |          56 B |     1 | `array_replace_recursive`                   | `<unknown>`                                 |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

|     % | Memory growth | Calls | Callee                                       | Location                                 |
| ----: | ------------: | ----: | -------------------------------------------- | ---------------------------------------- |
| 99.8% |       776 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227`   |
|  0.2% |      1.39 KiB |     1 | `json_decode`                                | `<unknown>`                              |
| <0.1% |         256 B |     1 | `file_get_contents`                          | `<unknown>`                              |
| <0.1% |          40 B |     1 | `Composer\Util\Filesystem::isReadable`       | `./src/Composer/Util/Filesystem.php:694` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

|     % | Memory growth | Calls | Callee                                               | Location                                                                               |
| ----: | ------------: | ----: | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 82.2% |       638 KiB |     1 | `JsonSchema\Validator->check`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                   |
| 14.5% |       113 KiB |     1 | `JsonSchema\Constraints\BaseConstraint->__construct` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:41`  |
|  3.3% |      25.7 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`                                                |
| <0.1% |          80 B |     1 | `JsonSchema\Constraints\BaseConstraint->isValid`     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:103` |

###### `Composer\Util\HttpDownloader->__construct` (`./src/Composer/Util/HttpDownloader.php:69`)

|     % | Memory growth | Calls | Callee                                               | Location                                           |
| ----: | ------------: | ----: | ---------------------------------------------------- | -------------------------------------------------- |
| 87.4% |       580 KiB |     3 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`            |
|  7.6% |      50.5 KiB |     1 | `Composer\Util\Http\CurlDownloader->__construct`     | `./src/Composer/Util/Http/CurlDownloader.php:95`   |
|  4.6% |      30.3 KiB |     1 | `Composer\Util\StreamContextFactory::getTlsDefaults` | `./src/Composer/Util/StreamContextFactory.php:138` |
|  0.3% |      1.78 KiB |     1 | `Composer\Util\RemoteFilesystem->__construct`        | `./src/Composer/Util/RemoteFilesystem.php:76`      |
|  0.1% |         376 B |     1 | `array_replace_recursive`                            | `<unknown>`                                        |

###### `Composer\Pcre\Preg::match` (`./vendor/composer/pcre/src/Preg.php:29`)

|     % | Memory growth | Calls | Callee                          | Location                                  |
| ----: | ------------: | ----: | ------------------------------- | ----------------------------------------- |
| 72.3% |       473 KiB | 2,322 | `Composer\Pcre\Preg::pregMatch` | `./vendor/composer/pcre/src/Preg.php:427` |

###### `JsonSchema\Validator->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`)

|      % | Memory growth | Calls | Callee                           | Location                                                             |
| -----: | ------------: | ----: | -------------------------------- | -------------------------------------------------------------------- |
| 100.0% |       639 KiB |     1 | `JsonSchema\Validator->validate` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39` |

###### `JsonSchema\Validator->validate` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`)

|     % | Memory growth | Calls | Callee                                              | Location                                                                                |
| ----: | ------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 95.7% |       612 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint->check`    | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
|  2.2% |      14.1 KiB |     1 | `JsonSchema\SchemaStorage->addSchema`               | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`                |
|  2.0% |      12.9 KiB |     1 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188`         |
| <0.1% |          48 B |     1 | `JsonSchema\SchemaStorage->getSchema`               | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112`               |

###### `Composer\Factory->createDownloadManager` (`./src/Composer/Factory.php:506`)

|     % | Memory growth | Calls | Callee                                               | Location                                            |
| ----: | ------------: | ----: | ---------------------------------------------------- | --------------------------------------------------- |
| 99.5% |       631 KiB |    13 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`             |
|  0.2% |      1.19 KiB |    13 | `Composer\Downloader\DownloadManager->setDownloader` | `./src/Composer/Downloader/DownloadManager.php:103` |
|  0.1% |         776 B |     4 | `Composer\Config->get`                               | `./src/Composer/Config.php:279`                     |
|  0.1% |         464 B |     8 | `Composer\Downloader\FileDownloader->__construct`    | `./src/Composer/Downloader/FileDownloader.php:95`   |
| <0.1% |         264 B |     1 | `Composer\Cache->__construct`                        | `./src/Composer/Cache.php:50`                       |

###### `Composer\Pcre\Preg::matchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:52`)

|     % | Memory growth | Calls | Callee                      | Location                                 |
| ----: | ------------: | ----: | --------------------------- | ---------------------------------------- |
| 98.1% |       613 KiB | 2,084 | `Composer\Pcre\Preg::match` | `./vendor/composer/pcre/src/Preg.php:29` |

###### `JsonSchema\Constraints\Constraint->checkUndefined` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`)

|     % | Memory growth | Calls | Callee                                              | Location                                                                                   |
| ----: | ------------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 56.5% |       346 KiB |    45 | `JsonSchema\SchemaStorage->resolveRefSchema`        | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`                  |
| 20.5% |       125 KiB |    45 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188`            |
|     — |             — |    45 | `JsonSchema\Constraints\UndefinedConstraint->check` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php:34` |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

|      % | Memory growth | Calls | Callee                                              | Location                                                                           |
| -----: | ------------: | ----: | --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       612 KiB |     1 | `JsonSchema\Constraints\Constraint->checkUndefined` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119` |

###### `Composer\ClassMapGenerator\PhpFileParser::findClasses` (`./vendor/composer/class-map-generator/src/PhpFileParser.php:29`)

|     % | Memory growth | Calls | Callee                                                    | Location                                                          |
| ----: | ------------: | ----: | --------------------------------------------------------- | ----------------------------------------------------------------- |
| 46.2% |       225 KiB |    41 | `Composer\ClassMapGenerator\PhpFileCleaner->clean`        | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |
| 27.4% |       134 KiB |    41 | `php_strip_whitespace`                                    | `<unknown>`                                                       |
| 14.8% |      71.9 KiB |    41 | `Composer\Pcre\Preg::matchAll`                            | `./vendor/composer/pcre/src/Preg.php:88`                          |
|  6.0% |      29.1 KiB |    41 | `Composer\ClassMapGenerator\PhpFileParser::getExtraTypes` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:111` |
|  5.2% |      25.3 KiB |    41 | `Composer\Pcre\Preg::matchAllStrictGroups`                | `./vendor/composer/pcre/src/Preg.php:112`                         |

###### `Composer\Pcre\Preg::pregMatch` (`./vendor/composer/pcre/src/Preg.php:427`)

|     % | Memory growth | Calls | Callee       | Location    |
| ----: | ------------: | ----: | ------------ | ----------- |
| 80.8% |       382 KiB | 2,322 | `preg_match` | `<unknown>` |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

|     % | Memory growth | Calls | Callee                                                      | Location                                                              |
| ----: | ------------: | ----: | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| 63.8% |       292 KiB |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`   | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
| 11.1% |      50.9 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`                  | `./vendor/composer/ClassLoader.php:423`                               |
|  8.8% |      40.1 KiB |     1 | `Composer\Autoload\AutoloadGenerator->getStaticFile`        | `./src/Composer/Autoload/AutoloadGenerator.php:1120`                  |
|  5.2% |        24 KiB |    40 | `Composer\Autoload\AutoloadGenerator->getPathCode`          | `./src/Composer/Autoload/AutoloadGenerator.php:735`                   |
|  2.6% |      12.1 KiB |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->__construct` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:51`  |

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

|     % | Memory growth | Calls | Callee                                                     | Location                                              |
| ----: | ------------: | ----: | ---------------------------------------------------------- | ----------------------------------------------------- |
| 26.7% |       114 KiB |     1 | `Composer\Command\InitCommand->configure`                  | `./src/Composer/Command/InitCommand.php:51`           |
| 14.8% |      63.2 KiB |     1 | `Composer\Command\InstallCommand->configure`               | `./src/Composer/Command/InstallCommand.php:38`        |
|  7.8% |      33.3 KiB |     1 | `Symfony\Component\Console\Command\HelpCommand->configure` | `./vendor/symfony/console/Command/HelpCommand.php:35` |
|  2.6% |      11.1 KiB |     1 | `Composer\Command\UpdateCommand->configure`                | `./src/Composer/Command/UpdateCommand.php:45`         |
|  2.4% |      10.1 KiB |     1 | `Composer\Command\ShowCommand->configure`                  | `./src/Composer/Command/ShowCommand.php:79`           |

###### `next` (`FilterIterator`)

|     % | Memory growth | Calls | Callee                                                                          | Location                                                                 |
| ----: | ------------: | ----: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 78.7% |       333 KiB |    40 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current`         | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`     |
|  6.3% |      26.6 KiB |     3 | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator->getChildren` | `./vendor/symfony/finder/Iterator/ExcludeDirectoryFilterIterator.php:89` |
|  6.1% |      25.9 KiB |     3 | `rewind`                                                                        | `FilterIterator`                                                         |
|  2.4% |      10.3 KiB |    40 | `Symfony\Component\Finder\Iterator\PathFilterIterator->accept`                  | `./vendor/symfony/finder/Iterator/PathFilterIterator.php:30`             |
|  2.1% |      8.75 KiB |    40 | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`              | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`         |

###### `Composer\Repository\RepositoryManager->createRepository` (`./src/Composer/Repository/RepositoryManager.php:124`)

|     % | Memory growth | Calls | Callee                                                | Location                                               |
| ----: | ------------: | ----: | ----------------------------------------------------- | ------------------------------------------------------ |
| 83.3% |       351 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`            | `./vendor/composer/ClassLoader.php:423`                |
| 16.7% |      70.7 KiB |     1 | `Composer\Repository\ComposerRepository->__construct` | `./src/Composer/Repository/ComposerRepository.php:138` |

###### `Composer\Repository\RepositoryFactory::createRepos` (`./src/Composer/Repository/RepositoryFactory.php:152`)

|     % | Memory growth | Calls | Callee                                                          | Location                                              |
| ----: | ------------: | ----: | --------------------------------------------------------------- | ----------------------------------------------------- |
| 99.9% |       421 KiB |     1 | `Composer\Repository\RepositoryManager->createRepository`       | `./src/Composer/Repository/RepositoryManager.php:124` |
| <0.1% |          32 B |     1 | `Composer\Repository\RepositoryFactory::generateRepositoryName` | `./src/Composer/Repository/RepositoryFactory.php:183` |

###### `Composer\Repository\RepositoryFactory::defaultRepos` (`./src/Composer/Repository/RepositoryFactory.php:80`)

|      % | Memory growth | Calls | Callee                                               | Location                                              |
| -----: | ------------: | ----: | ---------------------------------------------------- | ----------------------------------------------------- |
| 100.0% |       421 KiB |     1 | `Composer\Repository\RepositoryFactory::createRepos` | `./src/Composer/Repository/RepositoryFactory.php:152` |

###### `Composer\Pcre\Preg::isMatchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:304`)

|      % | Memory growth | Calls | Callee                                  | Location                                 |
| -----: | ------------: | ----: | --------------------------------------- | ---------------------------------------- |
| 100.0% |       375 KiB | 2,084 | `Composer\Pcre\Preg::matchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:52` |

###### `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` (`./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`)

|    % | Memory growth | Calls | Callee                                              | Location                                     |
| ---: | ------------: | ----: | --------------------------------------------------- | -------------------------------------------- |
| 2.2% |      8.37 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`          | `./vendor/composer/ClassLoader.php:423`      |
| 1.1% |       4.3 KiB |    44 | `Symfony\Component\Finder\SplFileInfo->__construct` | `./vendor/symfony/finder/SplFileInfo.php:29` |
| 0.5% |      1.98 KiB |    44 | `getFilename`                                       | `DirectoryIterator`                          |

###### `Composer\Command\DumpAutoloadCommand->execute` (`./src/Composer/Command/DumpAutoloadCommand.php:57`)

|     % | Memory growth | Calls | Callee                                                       | Location                                                 |
| ----: | ------------: | ----: | ------------------------------------------------------------ | -------------------------------------------------------- |
| 97.7% |       349 KiB |     1 | `Composer\Autoload\AutoloadGenerator->dump`                  | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
|  1.1% |      3.89 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`                   | `./vendor/composer/ClassLoader.php:423`                  |
|  0.9% |      3.06 KiB |     9 | `Symfony\Component\Console\Input\Input->getOption`           | `./vendor/symfony/console/Input/Input.php:147`           |
|  0.1% |         520 B |     1 | `Composer\Command\BaseCommand->getPlatformRequirementFilter` | `./src/Composer/Command/BaseCommand.php:373`             |
|  0.1% |         328 B |     1 | `Composer\EventDispatcher\EventDispatcher->dispatch`         | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |

###### `file_get_contents` (`<unknown>`)

|    % | Memory growth | Calls | Callee                               | Location                                  |
| ---: | ------------: | ----: | ------------------------------------ | ----------------------------------------- |
| 0.1% |         240 B |     6 | `Composer\Util\ErrorHandler::handle` | `./src/Composer/Util/ErrorHandler.php:38` |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Callee                                                                     | Location                                                                 |
| ----: | ------------: | ----: | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 96.5% |      41.7 KiB |     4 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current`    | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`     |
|  0.6% |         264 B |     1 | `Symfony\Component\Finder\Iterator\PathFilterIterator->accept`             | `./vendor/symfony/finder/Iterator/PathFilterIterator.php:30`             |
|  0.6% |         264 B |     4 | `key`                                                                      | `FilesystemIterator`                                                     |
|  0.5% |         224 B |     4 | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator->accept` | `./vendor/symfony/finder/Iterator/ExcludeDirectoryFilterIterator.php:60` |
|  0.5% |         224 B |     1 | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`         | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`         |

###### `getChildren` (`RecursiveDirectoryIterator`)

|    % | Memory growth | Calls | Callee                                                                      | Location                                                             |
| ---: | ------------: | ----: | --------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 3.7% |         960 B |     3 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->__construct` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:42` |

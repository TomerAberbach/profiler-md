# Wall time and memory growth profile

Spent 3.56s and recorded memory growth of 13 MiB.

| Category         |     % |    Time | Memory growth |
| ---------------- | ----: | ------: | ------------: |
| Third-party      | 62.8% |   2.24s |      10.5 MiB |
| Ours             | 23.1% | 822.7ms |       325 KiB |
| Standard library | 14.2% | 504.7ms |      2.11 MiB |
| Native           | <0.1% |  10.8µs |         248 B |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-php-workload/composer/`.

`—` stands for an unrecorded number of calls or a recursive call's cost, which may be overcounted.

## Wall time

### Hottest functions

#### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |    Time | Calls |    Mean | Function                                                   | Location                                                                           |
| ----: | ------: | ----: | ------: | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 11.3% | 404.1ms |   229 |   1.8ms | `(anonymous)`                                              | `./vendor/composer/ClassLoader.php:575`                                            |
|  5.5% | 197.4ms | 1,056 |   0.2ms | `JsonSchema\SchemaStorage->expandRefs`                     | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`           |
|  5.2% | 185.6ms | 2,322 |   0.1ms | `Composer\Pcre\Preg::match`                                | `./vendor/composer/pcre/src/Preg.php:29`                                           |
|  4.3% | 152.1ms |    39 |   3.9ms | `Composer\Util\Filesystem->findShortestPath`               | `./src/Composer/Util/Filesystem.php:442`                                           |
|  3.8% | 135.5ms | 2,084 |   0.1ms | `Composer\Pcre\Preg::matchStrictGroups`                    | `./vendor/composer/pcre/src/Preg.php:52`                                           |
|  3.6% | 129.3ms |     1 | 129.3ms | `Composer\Command\ConfigCommand->configure`                | `./src/Composer/Command/ConfigCommand.php:84`                                      |
|  3.1% | 111.3ms |    10 |  11.1ms | `proc_open`                                                | `<unknown>`                                                                        |
|  3.1% | 110.5ms | 2,084 |   0.1ms | `Composer\Pcre\Preg::isMatchStrictGroups`                  | `./vendor/composer/pcre/src/Preg.php:304`                                          |
|  3.0% | 106.3ms |    18 |   5.9ms | `stream_get_contents`                                      | `<unknown>`                                                                        |
|  2.8% | 100.6ms |    41 |   2.5ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`         | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`                  |
|  2.6% |  91.6ms |    41 |   2.2ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`    | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`                   |
|  2.3% |  81.2ms |   230 |   0.4ms | `Composer\Autoload\ClassLoader->findFile`                  | `./vendor/composer/ClassLoader.php:442`                                            |
|  1.9% |  68.6ms | 1,869 |  36.7µs | `Composer\ClassMapGenerator\PhpFileCleaner->match`         | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`                 |
|  1.8% |  62.8ms |   263 |   0.2ms | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62`                                |
|  1.7% |  60.6ms |    40 |   1.5ms | `Composer\Autoload\AutoloadGenerator->getPathCode`         | `./src/Composer/Autoload/AutoloadGenerator.php:735`                                |
|  1.3% |  47.8ms |   167 |   0.3ms | `next`                                                     | `FilterIterator`                                                                   |
|  1.3% |  47.5ms |    34 |   1.4ms | `Symfony\Component\Console\Command\Command->__construct`   | `./vendor/symfony/console/Command/Command.php:99`                                  |
|  1.2% |  44.4ms |    45 |   1.0ms | `JsonSchema\Constraints\Constraint->checkUndefined`        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119` |
|  1.2% |  43.5ms |   243 |   0.2ms | `file_exists`                                              | `<unknown>`                                                                        |
|  1.2% |  43.4ms |     1 |  43.4ms | `Composer\Command\DumpAutoloadCommand->execute`            | `./src/Composer/Command/DumpAutoloadCommand.php:57`                                |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Calls |   Mean | Function                                                             | Location                                                                                 |
| ----: | ------: | ----: | -----: | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 11.3% | 404.1ms |   229 |  1.8ms | `(anonymous)`                                                        | `./vendor/composer/ClassLoader.php:575`                                                  |
|  5.5% | 197.4ms | 1,056 |  0.2ms | `JsonSchema\SchemaStorage->expandRefs`                               | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`                 |
|  5.2% | 185.6ms | 2,322 |  0.1ms | `Composer\Pcre\Preg::match`                                          | `./vendor/composer/pcre/src/Preg.php:29`                                                 |
|  3.8% | 135.5ms | 2,084 |  0.1ms | `Composer\Pcre\Preg::matchStrictGroups`                              | `./vendor/composer/pcre/src/Preg.php:52`                                                 |
|  3.1% | 110.5ms | 2,084 |  0.1ms | `Composer\Pcre\Preg::isMatchStrictGroups`                            | `./vendor/composer/pcre/src/Preg.php:304`                                                |
|  2.8% | 100.6ms |    41 |  2.5ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                   | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`                        |
|  2.6% |  91.6ms |    41 |  2.2ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`              | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`                         |
|  2.3% |  81.2ms |   230 |  0.4ms | `Composer\Autoload\ClassLoader->findFile`                            | `./vendor/composer/ClassLoader.php:442`                                                  |
|  1.9% |  68.6ms | 1,869 | 36.7µs | `Composer\ClassMapGenerator\PhpFileCleaner->match`                   | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`                       |
|  1.8% |  62.8ms |   263 |  0.2ms | `Symfony\Component\Console\Input\InputOption->__construct`           | `./vendor/symfony/console/Input/InputOption.php:62`                                      |
|  1.3% |  47.5ms |    34 |  1.4ms | `Symfony\Component\Console\Command\Command->__construct`             | `./vendor/symfony/console/Command/Command.php:99`                                        |
|  1.2% |  44.4ms |    45 |  1.0ms | `JsonSchema\Constraints\Constraint->checkUndefined`                  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`       |
|  1.1% |  37.5ms |    69 |  0.5ms | `Symfony\Component\Console\Input\InputDefinition->addOptions`        | `./vendor/symfony/console/Input/InputDefinition.php:219`                                 |
|  1.0% |  36.4ms |   238 |  0.2ms | `Composer\Pcre\Preg::isMatch`                                        | `./vendor/composer/pcre/src/Preg.php:289`                                                |
|  1.0% |  35.7ms |   230 |  0.2ms | `Composer\Autoload\ClassLoader->loadClass`                           | `./vendor/composer/ClassLoader.php:423`                                                  |
|  0.9% |  33.2ms |   230 |  0.1ms | `Composer\Autoload\ClassLoader->findFileWithExtension`               | `./vendor/composer/ClassLoader.php:492`                                                  |
|  0.8% |  28.0ms |    50 |  0.6ms | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`                             |
|  0.8% |  27.0ms |   263 |  0.1ms | `Symfony\Component\Console\Input\InputOption->setDefault`            | `./vendor/symfony/console/Input/InputOption.php:178`                                     |
|  0.7% |  24.7ms |     1 | 24.7ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`            | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`                    |
|  0.6% |  21.7ms |   100 |  0.2ms | `JsonSchema\Constraints\ObjectConstraint->getProperty`               | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php:159` |

###### Ours

|    % |    Time | Calls |    Mean | Function                                                   | Location                                                 |
| ---: | ------: | ----: | ------: | ---------------------------------------------------------- | -------------------------------------------------------- |
| 4.3% | 152.1ms |    39 |   3.9ms | `Composer\Util\Filesystem->findShortestPath`               | `./src/Composer/Util/Filesystem.php:442`                 |
| 3.6% | 129.3ms |     1 | 129.3ms | `Composer\Command\ConfigCommand->configure`                | `./src/Composer/Command/ConfigCommand.php:84`            |
| 1.7% |  60.6ms |    40 |   1.5ms | `Composer\Autoload\AutoloadGenerator->getPathCode`         | `./src/Composer/Autoload/AutoloadGenerator.php:735`      |
| 1.2% |  43.4ms |     1 |  43.4ms | `Composer\Command\DumpAutoloadCommand->execute`            | `./src/Composer/Command/DumpAutoloadCommand.php:57`      |
| 1.1% |  38.3ms |   173 |   0.2ms | `Composer\Util\Filesystem->normalizePath`                  | `./src/Composer/Util/Filesystem.php:574`                 |
| 1.0% |  35.4ms |     1 |  35.4ms | `Composer\Autoload\AutoloadGenerator->dump`                | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
| 0.6% |  20.9ms |    50 |   0.4ms | `Composer\Config->get`                                     | `./src/Composer/Config.php:279`                          |
| 0.6% |  20.0ms |     7 |   2.9ms | `Composer\Util\Filesystem->findShortestPathCode`           | `./src/Composer/Util/Filesystem.php:493`                 |
| 0.5% |  18.1ms |    64 |   0.3ms | `Composer\Config->setSourceOfConfigValue`                  | `./src/Composer/Config.php:487`                          |
| 0.5% |  17.8ms |     2 |   8.9ms | `Composer\Util\Filesystem->safeCopy`                       | `./src/Composer/Util/Filesystem.php:904`                 |
| 0.5% |  16.2ms |     5 |   3.2ms | `Composer\EventDispatcher\EventDispatcher->pushEvent`      | `./src/Composer/EventDispatcher/EventDispatcher.php:624` |
| 0.4% |  15.5ms |     2 |   7.8ms | `Composer\EventDispatcher\EventDispatcher->dispatchScript` | `./src/Composer/EventDispatcher/EventDispatcher.php:127` |
| 0.4% |  14.6ms |   213 |   0.1ms | `Composer\Console\Input\InputOption->__construct`          | `./src/Composer/Console/Input/InputOption.php:46`        |
| 0.4% |  14.5ms |     1 |  14.5ms | `include`                                                  | `./src/Composer/Package/CompletePackage.php:1`           |
| 0.4% |  13.5ms |     2 |   6.8ms | `Composer\Factory->createComposer`                         | `./src/Composer/Factory.php:284`                         |
| 0.4% |  13.2ms |     1 |  13.2ms | `Composer\Factory::create`                                 | `./src/Composer/Factory.php:617`                         |
| 0.3% |  12.3ms |     8 |   1.5ms | `Composer\Util\ProcessExecutor->doExecute`                 | `./src/Composer/Util/ProcessExecutor.php:167`            |
| 0.3% |  11.7ms |     1 |  11.7ms | `Composer\Console\Application->__construct`                | `./src/Composer/Console/Application.php:91`              |
| 0.3% |  11.4ms |     1 |  11.4ms | `Composer\Package\Locker->__construct`                     | `./src/Composer/Package/Locker.php:65`                   |
| 0.3% |  10.5ms |    54 |   0.2ms | `Composer\IO\ConsoleIO->writeError`                        | `./src/Composer/IO/ConsoleIO.php:129`                    |

###### Standard library

|    % |    Time | Calls |   Mean | Function               | Location         |
| ---: | ------: | ----: | -----: | ---------------------- | ---------------- |
| 3.1% | 111.3ms |    10 | 11.1ms | `proc_open`            | `<unknown>`      |
| 3.0% | 106.3ms |    18 |  5.9ms | `stream_get_contents`  | `<unknown>`      |
| 1.3% |  47.8ms |   167 |  0.3ms | `next`                 | `FilterIterator` |
| 1.2% |  43.5ms |   243 |  0.2ms | `file_exists`          | `<unknown>`      |
| 0.8% |  29.4ms | 2,504 | 11.7µs | `preg_match`           | `<unknown>`      |
| 0.7% |  26.6ms |    31 |  0.9ms | `array_map`            | `<unknown>`      |
| 0.7% |  25.3ms |     1 | 25.3ms | `openssl_x509_parse`   | `<unknown>`      |
| 0.5% |  16.2ms |   132 |  0.1ms | `preg_match_all`       | `<unknown>`      |
| 0.4% |  13.4ms |    92 |  0.1ms | `array_filter`         | `<unknown>`      |
| 0.4% |  13.3ms |    41 |  0.3ms | `php_strip_whitespace` | `<unknown>`      |
| 0.3% |  10.4ms |     9 |  1.2ms | `file_put_contents`    | `<unknown>`      |
| 0.3% |   9.9ms |    35 |  0.3ms | `stream_select`        | `<unknown>`      |
| 0.3% |   9.4ms |    61 |  0.2ms | `fwrite`               | `<unknown>`      |
| 0.1% |   3.8ms |    20 |  0.2ms | `fopen`                | `<unknown>`      |
| 0.1% |   3.3ms |    22 |  0.1ms | `is_dir`               | `<unknown>`      |
| 0.1% |   3.0ms |    89 | 33.9µs | `preg_split`           | `<unknown>`      |
| 0.1% |   2.9ms |     1 |  2.9ms | `exit`                 | `<unknown>`      |
| 0.1% |   2.4ms |   785 |  3.0µs | `strtr`                | `<unknown>`      |
| 0.1% |   2.2ms |    15 |  0.1ms | `is_file`              | `<unknown>`      |
| 0.1% |   2.2ms | 2,861 |  0.8µs | `substr`               | `<unknown>`      |

#### Total time

Functions with the most wall time spent within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

|      % |    Time | Calls |    Mean | Function                                                  | Location                                                              |
| -----: | ------: | ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |   3.56s |     — |       — | `{main}`                                                  | `./bin/composer:1`                                                    |
|  96.8% |   3.45s |     1 |   3.45s | `Composer\Console\Application->run`                       | `./src/Composer/Console/Application.php:142`                          |
|  95.5% |   3.41s |     1 |   3.41s | `Symfony\Component\Console\Application->run`              | `./vendor/symfony/console/Application.php:137`                        |
|  91.2% |   3.25s |     1 |   3.25s | `Composer\Console\Application->doRun`                     | `./src/Composer/Console/Application.php:151`                          |
|  75.1% |   2.68s |     1 |   2.68s | `Symfony\Component\Console\Application->doRun`            | `./vendor/symfony/console/Application.php:220`                        |
|  74.0% |   2.64s |     1 |   2.64s | `Symfony\Component\Console\Application->doRunCommand`     | `./vendor/symfony/console/Application.php:990`                        |
|  73.6% |   2.62s |     1 |   2.62s | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`                    |
|  39.4% |   1.41s |     1 |   1.41s | `Composer\Command\DumpAutoloadCommand->execute`           | `./src/Composer/Command/DumpAutoloadCommand.php:57`                   |
|  37.8% |   1.35s |     1 |   1.35s | `Composer\Autoload\AutoloadGenerator->dump`               | `./src/Composer/Autoload/AutoloadGenerator.php:176`                   |
|  33.4% |   1.19s |     1 |   1.19s | `Composer\Command\BaseCommand->initialize`                | `./src/Composer/Command/BaseCommand.php:221`                          |
|  33.1% |   1.18s |     1 |   1.18s | `Composer\Command\BaseCommand->tryComposer`               | `./src/Composer/Command/BaseCommand.php:122`                          |
|  33.1% |   1.18s |     1 |   1.18s | `Composer\Console\Application->getComposer`               | `./src/Composer/Console/Application.php:539`                          |
|  33.1% |   1.18s |     1 |   1.18s | `Composer\Factory::create`                                | `./src/Composer/Factory.php:617`                                      |
|  32.7% |   1.17s |     2 | 583.1ms | `Composer\Factory->createComposer`                        | `./src/Composer/Factory.php:284`                                      |
|  23.0% | 818.2ms |     1 | 818.2ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|  19.4% | 691.0ms |   230 |   3.0ms | `Composer\Autoload\ClassLoader->loadClass`                | `./vendor/composer/ClassLoader.php:423`                               |
|  19.1% | 681.4ms |    41 |  16.6ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`   | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`      |
|  15.8% | 561.9ms |    41 |  13.7ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`        | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`     |
|  13.8% | 491.3ms |     3 | 163.8ms | `Symfony\Component\Console\Application->find`             | `./vendor/symfony/console/Application.php:671`                        |
|  13.3% | 473.2ms |   148 |   3.2ms | `Symfony\Component\Console\Application->init`             | `./vendor/symfony/console/Application.php:1290`                       |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Calls |    Mean | Function                                                  | Location                                                                                |
| ----: | ------: | ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 95.5% |   3.41s |     1 |   3.41s | `Symfony\Component\Console\Application->run`              | `./vendor/symfony/console/Application.php:137`                                          |
| 75.1% |   2.68s |     1 |   2.68s | `Symfony\Component\Console\Application->doRun`            | `./vendor/symfony/console/Application.php:220`                                          |
| 74.0% |   2.64s |     1 |   2.64s | `Symfony\Component\Console\Application->doRunCommand`     | `./vendor/symfony/console/Application.php:990`                                          |
| 73.6% |   2.62s |     1 |   2.62s | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`                                      |
| 23.0% | 818.2ms |     1 | 818.2ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`                   |
| 19.4% | 691.0ms |   230 |   3.0ms | `Composer\Autoload\ClassLoader->loadClass`                | `./vendor/composer/ClassLoader.php:423`                                                 |
| 19.1% | 681.4ms |    41 |  16.6ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`   | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`                        |
| 15.8% | 561.9ms |    41 |  13.7ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`        | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`                       |
| 13.8% | 491.3ms |     3 | 163.8ms | `Symfony\Component\Console\Application->find`             | `./vendor/symfony/console/Application.php:671`                                          |
| 13.3% | 473.2ms |   148 |   3.2ms | `Symfony\Component\Console\Application->init`             | `./vendor/symfony/console/Application.php:1290`                                         |
| 13.2% | 471.9ms |   229 |   2.1ms | `(anonymous)`                                             | `./vendor/composer/ClassLoader.php:575`                                                 |
| 12.9% | 458.6ms | 1,869 |   0.2ms | `Composer\ClassMapGenerator\PhpFileCleaner->match`        | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`                      |
| 12.8% | 455.8ms | 2,084 |   0.2ms | `Composer\Pcre\Preg::isMatchStrictGroups`                 | `./vendor/composer/pcre/src/Preg.php:304`                                               |
| 11.8% | 419.0ms |     1 | 419.0ms | `JsonSchema\Validator->check`                             | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                    |
| 11.7% | 417.9ms |     1 | 417.9ms | `JsonSchema\Validator->validate`                          | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`                    |
| 11.7% | 415.4ms |     1 | 415.4ms | `JsonSchema\Constraints\SchemaConstraint->check`          | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
| 11.6% | 413.4ms |    45 |   9.2ms | `JsonSchema\Constraints\Constraint->checkUndefined`       | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`      |
| 11.1% | 394.7ms |    34 |  11.6ms | `Symfony\Component\Console\Command\Command->__construct`  | `./vendor/symfony/console/Command/Command.php:99`                                       |
|  9.7% | 345.4ms | 2,084 |   0.2ms | `Composer\Pcre\Preg::matchStrictGroups`                   | `./vendor/composer/pcre/src/Preg.php:52`                                                |
|  6.8% | 240.7ms |    53 |   4.5ms | `JsonSchema\SchemaStorage->resolveRefSchema`              | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`               |

###### Ours

|      % |    Time | Calls |    Mean | Function                                                | Location                                                 |
| -----: | ------: | ----: | ------: | ------------------------------------------------------- | -------------------------------------------------------- |
| 100.0% |   3.56s |     — |       — | `{main}`                                                | `./bin/composer:1`                                       |
|  96.8% |   3.45s |     1 |   3.45s | `Composer\Console\Application->run`                     | `./src/Composer/Console/Application.php:142`             |
|  91.2% |   3.25s |     1 |   3.25s | `Composer\Console\Application->doRun`                   | `./src/Composer/Console/Application.php:151`             |
|  39.4% |   1.41s |     1 |   1.41s | `Composer\Command\DumpAutoloadCommand->execute`         | `./src/Composer/Command/DumpAutoloadCommand.php:57`      |
|  37.8% |   1.35s |     1 |   1.35s | `Composer\Autoload\AutoloadGenerator->dump`             | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
|  33.4% |   1.19s |     1 |   1.19s | `Composer\Command\BaseCommand->initialize`              | `./src/Composer/Command/BaseCommand.php:221`             |
|  33.1% |   1.18s |     1 |   1.18s | `Composer\Command\BaseCommand->tryComposer`             | `./src/Composer/Command/BaseCommand.php:122`             |
|  33.1% |   1.18s |     1 |   1.18s | `Composer\Console\Application->getComposer`             | `./src/Composer/Console/Application.php:539`             |
|  33.1% |   1.18s |     1 |   1.18s | `Composer\Factory::create`                              | `./src/Composer/Factory.php:617`                         |
|  32.7% |   1.17s |     2 | 583.1ms | `Composer\Factory->createComposer`                      | `./src/Composer/Factory.php:284`                         |
|  13.1% | 466.5ms |     1 | 466.5ms | `Composer\Console\Application->getDefaultCommands`      | `./src/Composer/Console/Application.php:598`             |
|  13.1% | 465.9ms |     1 | 465.9ms | `Composer\Json\JsonFile->validateSchema`                | `./src/Composer/Json/JsonFile.php:201`                   |
|  13.0% | 462.1ms |     1 | 462.1ms | `Composer\Json\JsonFile::validateJsonSchema`            | `./src/Composer/Json/JsonFile.php:227`                   |
|  10.3% | 367.9ms |    40 |   9.2ms | `Composer\Autoload\AutoloadGenerator->getPathCode`      | `./src/Composer/Autoload/AutoloadGenerator.php:735`      |
|   7.6% | 272.1ms |     1 | 272.1ms | `Composer\Package\Loader\RootPackageLoader->load`       | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
|   6.3% | 223.9ms |    39 |   5.7ms | `Composer\Util\Filesystem->findShortestPath`            | `./src/Composer/Util/Filesystem.php:442`                 |
|   6.0% | 215.7ms |     1 | 215.7ms | `Composer\Package\Version\VersionGuesser->guessVersion` | `./src/Composer/Package/Version/VersionGuesser.php:66`   |
|   5.7% | 203.7ms |     8 |  25.5ms | `Composer\Util\ProcessExecutor->execute`                | `./src/Composer/Util/ProcessExecutor.php:80`             |
|   5.7% | 203.4ms |     8 |  25.4ms | `Composer\Util\ProcessExecutor->doExecute`              | `./src/Composer/Util/ProcessExecutor.php:167`            |
|   5.3% | 190.0ms |     8 |  23.7ms | `Composer\Util\ProcessExecutor->runProcess`             | `./src/Composer/Util/ProcessExecutor.php:110`            |

###### Standard library

|    % |    Time | Calls |   Mean | Function               | Location         |
| ---: | ------: | ----: | -----: | ---------------------- | ---------------- |
| 3.1% | 111.3ms |    10 | 11.1ms | `proc_open`            | `<unknown>`      |
| 3.0% | 106.3ms |    18 |  5.9ms | `stream_get_contents`  | `<unknown>`      |
| 1.8% |  64.7ms |   167 |  0.4ms | `next`                 | `FilterIterator` |
| 1.2% |  43.5ms |   243 |  0.2ms | `file_exists`          | `<unknown>`      |
| 1.0% |  36.4ms |    31 |  1.2ms | `array_map`            | `<unknown>`      |
| 0.8% |  29.4ms | 2,504 | 11.7µs | `preg_match`           | `<unknown>`      |
| 0.7% |  25.3ms |     1 | 25.3ms | `openssl_x509_parse`   | `<unknown>`      |
| 0.5% |  16.2ms |   132 |  0.1ms | `preg_match_all`       | `<unknown>`      |
| 0.4% |  13.4ms |    92 |  0.1ms | `array_filter`         | `<unknown>`      |
| 0.4% |  13.3ms |    41 |  0.3ms | `php_strip_whitespace` | `<unknown>`      |
| 0.3% |  10.4ms |     9 |  1.2ms | `file_put_contents`    | `<unknown>`      |
| 0.3% |   9.9ms |    35 |  0.3ms | `stream_select`        | `<unknown>`      |
| 0.3% |   9.4ms |    61 |  0.2ms | `fwrite`               | `<unknown>`      |
| 0.1% |   3.8ms |    20 |  0.2ms | `fopen`                | `<unknown>`      |
| 0.1% |   3.3ms |    22 |  0.1ms | `is_dir`               | `<unknown>`      |
| 0.1% |   3.0ms |    89 | 33.9µs | `preg_split`           | `<unknown>`      |
| 0.1% |   2.9ms |     1 |  2.9ms | `exit`                 | `<unknown>`      |
| 0.1% |   2.4ms |   785 |  3.0µs | `strtr`                | `<unknown>`      |
| 0.1% |   2.2ms |    15 |  0.1ms | `is_file`              | `<unknown>`      |
| 0.1% |   2.2ms | 2,861 |  0.8µs | `substr`               | `<unknown>`      |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

|      % |  Time | Calls | Caller   | Location           |
| -----: | ----: | ----: | -------- | ------------------ |
| 100.0% | 3.45s |     1 | `{main}` | `./bin/composer:1` |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

|      % |  Time | Calls | Caller                              | Location                                     |
| -----: | ----: | ----: | ----------------------------------- | -------------------------------------------- |
| 100.0% | 3.41s |     1 | `Composer\Console\Application->run` | `./src/Composer/Console/Application.php:142` |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

|      % |  Time | Calls | Caller                                       | Location                                       |
| -----: | ----: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 100.0% | 3.25s |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

|      % |  Time | Calls | Caller                                | Location                                     |
| -----: | ----: | ----: | ------------------------------------- | -------------------------------------------- |
| 100.0% | 2.68s |     1 | `Composer\Console\Application->doRun` | `./src/Composer/Console/Application.php:151` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

|      % |  Time | Calls | Caller                                         | Location                                       |
| -----: | ----: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 100.0% | 2.64s |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

|      % |  Time | Calls | Caller                                                | Location                                       |
| -----: | ----: | ----: | ----------------------------------------------------- | ---------------------------------------------- |
| 100.0% | 2.62s |     1 | `Symfony\Component\Console\Application->doRunCommand` | `./vendor/symfony/console/Application.php:990` |

###### `Composer\Command\DumpAutoloadCommand->execute` (`./src/Composer/Command/DumpAutoloadCommand.php:57`)

|      % |  Time | Calls | Caller                                           | Location                                           |
| -----: | ----: | ----: | ------------------------------------------------ | -------------------------------------------------- |
| 100.0% | 1.41s |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

|      % |  Time | Calls | Caller                                          | Location                                            |
| -----: | ----: | ----: | ----------------------------------------------- | --------------------------------------------------- |
| 100.0% | 1.35s |     1 | `Composer\Command\DumpAutoloadCommand->execute` | `./src/Composer/Command/DumpAutoloadCommand.php:57` |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

|      % |  Time | Calls | Caller                                           | Location                                           |
| -----: | ----: | ----: | ------------------------------------------------ | -------------------------------------------------- |
| 100.0% | 1.19s |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

|      % |  Time | Calls | Caller                                     | Location                                     |
| -----: | ----: | ----: | ------------------------------------------ | -------------------------------------------- |
| 100.0% | 1.18s |     1 | `Composer\Command\BaseCommand->initialize` | `./src/Composer/Command/BaseCommand.php:221` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:539`)

|      % |  Time | Calls | Caller                                      | Location                                     |
| -----: | ----: | ----: | ------------------------------------------- | -------------------------------------------- |
| 100.0% | 1.18s |     1 | `Composer\Command\BaseCommand->tryComposer` | `./src/Composer/Command/BaseCommand.php:122` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

|      % |  Time | Calls | Caller                                      | Location                                     |
| -----: | ----: | ----: | ------------------------------------------- | -------------------------------------------- |
| 100.0% | 1.18s |     1 | `Composer\Console\Application->getComposer` | `./src/Composer/Console/Application.php:539` |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:284`)

|      % |  Time | Calls | Caller                                   | Location                         |
| -----: | ----: | ----: | ---------------------------------------- | -------------------------------- |
| 100.0% | 1.17s |     1 | `Composer\Factory::create`               | `./src/Composer/Factory.php:617` |
|      — |     — |     1 | `Composer\Factory->createGlobalComposer` | `./src/Composer/Factory.php:487` |

###### `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`)

|      % |    Time | Calls | Caller                                      | Location                                            |
| -----: | ------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| 100.0% | 818.2ms |     1 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

|     % |    Time | Calls | Caller                                              | Location                                                                        |
| ----: | ------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------- |
| 20.8% | 143.8ms |    13 | `Composer\Factory->createDownloadManager`           | `./src/Composer/Factory.php:506`                                                |
|  8.8% |  60.6ms |    31 | `Composer\Console\Application->getDefaultCommands`  | `./src/Composer/Console/Application.php:598`                                    |
|  7.9% |  54.8ms |     4 | `Composer\Console\Application->__construct`         | `./src/Composer/Console/Application.php:91`                                     |
|  7.6% |  52.7ms |     5 | `Composer\Console\Application->doRun`               | `./src/Composer/Console/Application.php:151`                                    |
|  6.7% |  46.1ms |     8 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188` |

###### `Composer\ClassMapGenerator\PhpFileParser::findClasses` (`./vendor/composer/class-map-generator/src/PhpFileParser.php:29`)

|      % |    Time | Calls | Caller                                                    | Location                                                              |
| -----: | ------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% | 681.4ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `Composer\ClassMapGenerator\PhpFileCleaner->clean` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`)

|      % |    Time | Calls | Caller                                                  | Location                                                         |
| -----: | ------: | ----: | ------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% | 561.9ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

|     % |    Time | Calls | Caller                                         | Location                                       |
| ----: | ------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 98.6% | 484.6ms |     2 | `Composer\Console\Application->doRun`          | `./src/Composer/Console/Application.php:151`   |
|  1.4% |   6.7ms |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

|      % |    Time | Calls | Caller                                        | Location                                       |
| -----: | ------: | ----: | --------------------------------------------- | ---------------------------------------------- |
| 100.0% | 473.2ms |     3 | `Symfony\Component\Console\Application->find` | `./vendor/symfony/console/Application.php:671` |
|  <0.1% |  18.0µs |   108 | `Symfony\Component\Console\Application->has`  | `./vendor/symfony/console/Application.php:592` |
|  <0.1% |   0.6µs |     3 | `Symfony\Component\Console\Application->get`  | `./vendor/symfony/console/Application.php:560` |
|      — |       — |    34 | `Symfony\Component\Console\Application->add`  | `./vendor/symfony/console/Application.php:523` |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|  % | Time | Calls | Caller                                     | Location                                |
| -: | ---: | ----: | ------------------------------------------ | --------------------------------------- |
|  — |    — |   229 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:598`)

|      % |    Time | Calls | Caller                                        | Location                                        |
| -----: | ------: | ----: | --------------------------------------------- | ----------------------------------------------- |
| 100.0% | 466.5ms |     1 | `Symfony\Component\Console\Application->init` | `./vendor/symfony/console/Application.php:1290` |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

|      % |    Time | Calls | Caller                             | Location                         |
| -----: | ------: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% | 465.9ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

|      % |    Time | Calls | Caller                                   | Location                               |
| -----: | ------: | ----: | ---------------------------------------- | -------------------------------------- |
| 100.0% | 462.1ms |     1 | `Composer\Json\JsonFile->validateSchema` | `./src/Composer/Json/JsonFile.php:201` |

###### `Composer\ClassMapGenerator\PhpFileCleaner->match` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`)

|      % |    Time | Calls | Caller                                             | Location                                                          |
| -----: | ------: | ----: | -------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% | 458.6ms | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->clean` | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |

###### `Composer\Pcre\Preg::isMatchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:304`)

|     % |    Time | Calls | Caller                                                        | Location                                                              |
| ----: | ------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| 85.6% | 390.0ms | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->match`            | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`    |
| 13.1% |  59.6ms |   173 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:574`                              |
|  1.1% |   4.9ms |     1 | `Composer\Json\JsonFile::detectIndenting`                     | `./src/Composer/Json/JsonFile.php:380`                                |
|  0.3% |   1.3ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |

###### `JsonSchema\Validator->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`)

|      % |    Time | Calls | Caller                                       | Location                               |
| -----: | ------: | ----: | -------------------------------------------- | -------------------------------------- |
| 100.0% | 419.0ms |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227` |

###### `JsonSchema\Validator->validate` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`)

|      % |    Time | Calls | Caller                        | Location                                                             |
| -----: | ------: | ----: | ----------------------------- | -------------------------------------------------------------------- |
| 100.0% | 417.9ms |     1 | `JsonSchema\Validator->check` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76` |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

|      % |    Time | Calls | Caller                           | Location                                                             |
| -----: | ------: | ----: | -------------------------------- | -------------------------------------------------------------------- |
| 100.0% | 415.4ms |     1 | `JsonSchema\Validator->validate` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39` |

###### `JsonSchema\Constraints\Constraint->checkUndefined` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`)

|      % |    Time | Calls | Caller                                                        | Location                                                                                 |
| -----: | ------: | ----: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 413.4ms |     1 | `JsonSchema\Constraints\SchemaConstraint->check`              | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`  |
|      — |       — |    44 | `JsonSchema\Constraints\ObjectConstraint->validateProperties` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php:135` |

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

|     % |    Time | Calls | Caller                                                           | Location                                                  |
| ----: | ------: | ----: | ---------------------------------------------------------------- | --------------------------------------------------------- |
| 96.1% | 379.4ms |    30 | `Composer\Console\Application->getDefaultCommands`               | `./src/Composer/Console/Application.php:598`              |
|  2.3% |   8.9ms |     1 | `Symfony\Component\Console\Command\CompleteCommand->__construct` | `./vendor/symfony/console/Command/CompleteCommand.php:41` |
|  1.6% |   6.4ms |     3 | `Symfony\Component\Console\Application->getDefaultCommands`      | `./vendor/symfony/console/Application.php:1115`           |

###### `Composer\Autoload\AutoloadGenerator->getPathCode` (`./src/Composer/Autoload/AutoloadGenerator.php:735`)

|      % |    Time | Calls | Caller                                      | Location                                            |
| -----: | ------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| 100.0% | 367.9ms |    40 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |

###### `Composer\Pcre\Preg::matchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:52`)

|      % |    Time | Calls | Caller                                    | Location                                  |
| -----: | ------: | ----: | ----------------------------------------- | ----------------------------------------- |
| 100.0% | 345.4ms | 2,084 | `Composer\Pcre\Preg::isMatchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:304` |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

|      % |    Time | Calls | Caller                             | Location                         |
| -----: | ------: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% | 272.1ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284` |

###### `JsonSchema\SchemaStorage->resolveRefSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`)

|      % |    Time | Calls | Caller                                              | Location                                                                           |
| -----: | ------: | ----: | --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 240.7ms |    45 | `JsonSchema\Constraints\Constraint->checkUndefined` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119` |
|      — |       — |     8 | `JsonSchema\SchemaStorage->resolveRef`              | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:124`          |

###### `Composer\Util\Filesystem->findShortestPath` (`./src/Composer/Util/Filesystem.php:442`)

|      % |    Time | Calls | Caller                                             | Location                                            |
| -----: | ------: | ----: | -------------------------------------------------- | --------------------------------------------------- |
| 100.0% | 223.9ms |    39 | `Composer\Autoload\AutoloadGenerator->getPathCode` | `./src/Composer/Autoload/AutoloadGenerator.php:735` |

###### `Composer\Package\Version\VersionGuesser->guessVersion` (`./src/Composer/Package/Version/VersionGuesser.php:66`)

|      % |    Time | Calls | Caller                                            | Location                                                 |
| -----: | ------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| 100.0% | 215.7ms |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |

###### `Composer\Util\ProcessExecutor->execute` (`./src/Composer/Util/ProcessExecutor.php:80`)

|     % |   Time | Calls | Caller                                                        | Location                                                |
| ----: | -----: | ----: | ------------------------------------------------------------- | ------------------------------------------------------- |
| 42.6% | 86.7ms |     2 | `Composer\Package\Version\VersionGuesser->guessFossilVersion` | `./src/Composer/Package/Version/VersionGuesser.php:359` |
| 20.6% | 42.0ms |     2 | `Composer\Package\Version\VersionGuesser->guessGitVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:128` |
| 12.5% | 25.4ms |     1 | `Composer\Util\Git::getVersion`                               | `./src/Composer/Util/Git.php:481`                       |
| 11.8% | 24.0ms |     1 | `Composer\Package\Version\VersionGuesser->guessSvnVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:388` |
| 10.5% | 21.4ms |     1 | `Composer\Package\Version\VersionGuesser->versionFromGitTags` | `./src/Composer/Package/Version/VersionGuesser.php:209` |

###### `Composer\Util\ProcessExecutor->doExecute` (`./src/Composer/Util/ProcessExecutor.php:167`)

|      % |    Time | Calls | Caller                                   | Location                                     |
| -----: | ------: | ----: | ---------------------------------------- | -------------------------------------------- |
| 100.0% | 203.4ms |     8 | `Composer\Util\ProcessExecutor->execute` | `./src/Composer/Util/ProcessExecutor.php:80` |

###### `Composer\Util\ProcessExecutor->runProcess` (`./src/Composer/Util/ProcessExecutor.php:110`)

|      % |    Time | Calls | Caller                                     | Location                                      |
| -----: | ------: | ----: | ------------------------------------------ | --------------------------------------------- |
| 100.0% | 190.0ms |     8 | `Composer\Util\ProcessExecutor->doExecute` | `./src/Composer/Util/ProcessExecutor.php:167` |

###### `proc_open` (`<unknown>`)

|     % |   Time | Calls | Caller                                                | Location                                    |
| ----: | -----: | ----: | ----------------------------------------------------- | ------------------------------------------- |
| 71.9% | 80.0ms |     8 | `Symfony\Component\Process\Process->start`            | `./vendor/symfony/process/Process.php:298`  |
| 28.1% | 31.3ms |     2 | `Symfony\Component\Console\Terminal::readFromProcess` | `./vendor/symfony/console/Terminal.php:148` |

###### `stream_get_contents` (`<unknown>`)

|      % |    Time | Calls | Caller                                                | Location                                    |
| -----: | ------: | ----: | ----------------------------------------------------- | ------------------------------------------- |
| 100.0% | 106.2ms |     2 | `Symfony\Component\Console\Terminal::readFromProcess` | `./vendor/symfony/console/Terminal.php:148` |
|  <0.1% |  16.4µs |     8 | `Symfony\Component\Process\Process->getOutput`        | `./vendor/symfony/process/Process.php:580`  |
|  <0.1% |   5.1µs |     8 | `Symfony\Component\Process\Process->getErrorOutput`   | `./vendor/symfony/process/Process.php:696`  |

###### `next` (`FilterIterator`)

|      % |   Time | Calls | Caller                                                    | Location                                                              |
| -----: | -----: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% | 64.7ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `file_exists` (`<unknown>`)

|     % |   Time | Calls | Caller                                                 | Location                                            |
| ----: | -----: | ----: | ------------------------------------------------------ | --------------------------------------------------- |
| 99.4% | 43.3ms |   229 | `Composer\Autoload\ClassLoader->findFileWithExtension` | `./vendor/composer/ClassLoader.php:492`             |
|  0.2% |  0.1ms |     3 | `Composer\Autoload\AutoloadGenerator->dump`            | `./src/Composer/Autoload/AutoloadGenerator.php:176` |
|  0.2% |  0.1ms |     1 | `Composer\Console\Application::{closure}`              | `./src/Composer/Console/Application.php:353`        |
|  0.1% | 44.5µs |     3 | `Composer\Factory::createConfig`                       | `./src/Composer/Factory.php:165`                    |
|  0.1% | 23.3µs |     1 | `Composer\Factory->createComposer`                     | `./src/Composer/Factory.php:284`                    |

###### `array_map` (`<unknown>`)

|     % |   Time | Calls | Caller                                                     | Location                                                                      |
| ----: | -----: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 72.7% | 26.5ms |    19 | `JsonSchema\Entity\JsonPointer->encodePropertyPaths`       | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:71` |
| 27.3% |  9.9ms |     9 | `Seld\Signal\SignalHandler::create`                        | `./vendor/seld/signal-handler/src/SignalHandler.php:361`                      |
| <0.1% | 13.7µs |     1 | `Symfony\Component\Process\Process->start`                 | `./vendor/symfony/process/Process.php:298`                                    |
| <0.1% |  6.6µs |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`  | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`         |
| <0.1% |  0.6µs |     1 | `Composer\Autoload\AutoloadGenerator->getIncludeFilesFile` | `./src/Composer/Autoload/AutoloadGenerator.php:690`                           |

###### `preg_match` (`<unknown>`)

|     % |   Time | Calls | Caller                                                    | Location                                                                   |
| ----: | -----: | ----: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| 84.8% | 24.9ms | 2,322 | `Composer\Pcre\Preg::pregMatch`                           | `./vendor/composer/pcre/src/Preg.php:427`                                  |
| 10.7% |  3.1ms |    48 | `Symfony\Component\Console\Command\Command->validateName` | `./vendor/symfony/console/Command/Command.php:704`                         |
|  1.8% |  0.5ms |     1 | `Symfony\Component\Finder\Finder->normalizeDir`           | `./vendor/symfony/finder/Finder.php:792`                                   |
|  0.9% |  0.3ms |     4 | `Composer\Semver\VersionParser->normalize`                | `./vendor/composer/semver/src/VersionParser.php:103`                       |
|  0.6% |  0.2ms |    40 | `JsonSchema\Uri\UriResolver->parse`                       | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriResolver.php:29` |

###### `openssl_x509_parse` (`<unknown>`)

|      % |   Time | Calls | Caller                                       | Location                                           |
| -----: | -----: | ----: | -------------------------------------------- | -------------------------------------------------- |
| 100.0% | 25.3ms |     1 | `Composer\CaBundle\CaBundle::validateCaFile` | `./vendor/composer/ca-bundle/src/CaBundle.php:161` |

###### `preg_match_all` (`<unknown>`)

|     % |   Time | Calls | Caller                                                               | Location                                                     |
| ----: | -----: | ----: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| 93.0% | 15.0ms |    50 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |
|  7.0% |  1.1ms |    82 | `Composer\Pcre\Preg::matchAll`                                       | `./vendor/composer/pcre/src/Preg.php:88`                     |

###### `array_filter` (`<unknown>`)

|     % |   Time | Calls | Caller                                                     | Location                                                          |
| ----: | -----: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| 99.8% | 13.4ms |    89 | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62`               |
|  0.1% | 13.8µs |     1 | `Symfony\Component\Console\Input\Input->validate`          | `./vendor/symfony/console/Input/Input.php:66`                     |
| <0.1% |  5.4µs |     1 | `Composer\ClassMapGenerator\PhpFileParser::getExtraTypes`  | `./vendor/composer/class-map-generator/src/PhpFileParser.php:111` |
| <0.1% |  1.2µs |     1 | `Composer\Autoload\AutoloadGenerator->filterPackageMap`    | `./src/Composer/Autoload/AutoloadGenerator.php:1322`              |

###### `php_strip_whitespace` (`<unknown>`)

|      % |   Time | Calls | Caller                                                  | Location                                                         |
| -----: | -----: | ----: | ------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% | 13.3ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29` |

###### `file_put_contents` (`<unknown>`)

|     % |  Time | Calls | Caller                                                | Location                                     |
| ----: | ----: | ----: | ----------------------------------------------------- | -------------------------------------------- |
| 75.0% | 7.8ms |     6 | `Composer\Util\Filesystem->filePutContentsIfModified` | `./src/Composer/Util/Filesystem.php:891`     |
| 17.0% | 1.8ms |     2 | `Composer\Util\Silencer::call`                        | `./src/Composer/Util/Silencer.php:63`        |
|  8.0% | 0.8ms |     1 | `Composer\Console\Application::{closure}`             | `./src/Composer/Console/Application.php:353` |

###### `stream_select` (`<unknown>`)

|     % |  Time | Calls | Caller                                                    | Location                                              |
| ----: | ----: | ----: | --------------------------------------------------------- | ----------------------------------------------------- |
| 99.4% | 9.9ms |    27 | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102`    |
|  0.6% | 0.1ms |     8 | `Symfony\Component\Process\Pipes\AbstractPipes->write`    | `./vendor/symfony/process/Pipes/AbstractPipes.php:93` |

###### `fwrite` (`<unknown>`)

|     % |  Time | Calls | Caller                                                   | Location                                              |
| ----: | ----: | ----: | -------------------------------------------------------- | ----------------------------------------------------- |
| 99.9% | 9.3ms |    50 | `Symfony\Component\Console\Output\StreamOutput->doWrite` | `./vendor/symfony/console/Output/StreamOutput.php:67` |
|  0.1% | 8.0µs |    11 | `Symfony\Component\Process\Process->addErrorOutput`      | `./vendor/symfony/process/Process.php:966`            |

###### `fopen` (`<unknown>`)

|     % |  Time | Calls | Caller                                                | Location                                    |
| ----: | ----: | ----: | ----------------------------------------------------- | ------------------------------------------- |
| 91.9% | 3.5ms |    16 | `Symfony\Component\Process\Process->resetProcessData` | `./vendor/symfony/process/Process.php:1486` |
|  8.1% | 0.3ms |     4 | `Composer\Util\Filesystem->safeCopy`                  | `./src/Composer/Util/Filesystem.php:904`    |

###### `is_dir` (`<unknown>`)

|     % |   Time | Calls | Caller                                               | Location                                           |
| ----: | -----: | ----: | ---------------------------------------------------- | -------------------------------------------------- |
| 83.4% |  2.7ms |     8 | `Symfony\Component\Process\Process->start`           | `./vendor/symfony/process/Process.php:298`         |
|  9.8% |  0.3ms |     3 | `Composer\Util\Silencer::call`                       | `./src/Composer/Util/Silencer.php:63`              |
|  2.8% |  0.1ms |     1 | `Composer\CaBundle\CaBundle::isDir`                  | `./vendor/composer/ca-bundle/src/CaBundle.php:276` |
|  2.0% |  0.1ms |     2 | `Composer\Util\StreamContextFactory::getTlsDefaults` | `./src/Composer/Util/StreamContextFactory.php:138` |
|  1.4% | 45.5µs |     2 | `Composer\Util\Filesystem->ensureDirectoryExists`    | `./src/Composer/Util/Filesystem.php:246`           |

###### `preg_split` (`<unknown>`)

|      % |  Time | Calls | Caller                                                     | Location                                            |
| -----: | ----: | ----: | ---------------------------------------------------------- | --------------------------------------------------- |
| 100.0% | 3.0ms |    89 | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62` |

###### `exit` (`<unknown>`)

|      % |  Time | Calls | Caller                                       | Location                                       |
| -----: | ----: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 100.0% | 2.9ms |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `strtr` (`<unknown>`)

|     % |   Time | Calls | Caller                                                               | Location                                                                      |
| ----: | -----: | ----: | -------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 80.9% |  1.9ms |    50 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`                  |
|  9.6% |  0.2ms |   231 | `Composer\Autoload\ClassLoader->findFileWithExtension`               | `./vendor/composer/ClassLoader.php:492`                                       |
|  2.5% |  0.1ms |   173 | `Composer\Util\Filesystem->normalizePath`                            | `./src/Composer/Util/Filesystem.php:574`                                      |
|  1.9% | 44.3µs |   140 | `Composer\Util\Filesystem->findShortestPath`                         | `./src/Composer/Util/Filesystem.php:442`                                      |
|  1.4% | 32.7µs |    45 | `JsonSchema\Entity\JsonPointer->decodePath`                          | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:84` |

###### `is_file` (`<unknown>`)

|     % |   Time | Calls | Caller                                                    | Location                                                              |
| ----: | -----: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 73.8% |  1.6ms |     1 | `Composer\Util\Filesystem::isReadable`                    | `./src/Composer/Util/Filesystem.php:670`                              |
| 11.9% |  0.3ms |     2 | `Composer\CaBundle\CaBundle::isFile`                      | `./vendor/composer/ca-bundle/src/CaBundle.php:261`                    |
| 10.6% |  0.2ms |     9 | `Composer\Json\JsonFile->exists`                          | `./src/Composer/Json/JsonFile.php:83`                                 |
|  1.9% | 41.6µs |     1 | `Composer\Factory->createComposer`                        | `./src/Composer/Factory.php:284`                                      |
|  1.1% | 23.9µs |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `substr` (`<unknown>`)

|     % |   Time | Calls | Caller                                                               | Location                                                          |
| ----: | -----: | ----: | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 85.8% |  1.9ms | 1,640 | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                   | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |
|  5.8% |  0.1ms |   678 | `Composer\Autoload\ClassLoader->findFileWithExtension`               | `./vendor/composer/ClassLoader.php:492`                           |
|  3.2% |  0.1ms |   150 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`      |
|  1.5% | 33.4µs |   134 | `Composer\Util\Filesystem->normalizePath`                            | `./src/Composer/Util/Filesystem.php:574`                          |
|  1.0% | 22.6µs |    78 | `Composer\Util\Filesystem->findShortestPath`                         | `./src/Composer/Util/Filesystem.php:442`                          |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `{main}` (`./bin/composer:1`)

|     % |   Time | Calls | Callee                                        | Location                                                     |
| ----: | -----: | ----: | --------------------------------------------- | ------------------------------------------------------------ |
| 96.8% |  3.45s |     1 | `Composer\Console\Application->run`           | `./src/Composer/Console/Application.php:142`                 |
|  1.9% | 67.0ms |     1 | `Composer\Console\Application->__construct`   | `./src/Composer/Console/Application.php:91`                  |
|  0.7% | 25.2ms |     4 | `Composer\Autoload\ClassLoader->loadClass`    | `./vendor/composer/ClassLoader.php:423`                      |
|  0.4% | 12.7ms |     1 | `require`                                     | `./src/bootstrap.php:1`                                      |
|  0.2% |  5.8ms |     1 | `Composer\XdebugHandler\XdebugHandler->check` | `./vendor/composer/xdebug-handler/src/XdebugHandler.php:138` |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

|     % |   Time | Calls | Callee                                       | Location                                       |
| ----: | -----: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 98.7% |  3.41s |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |
|  1.2% | 40.4ms |     1 | `Composer\Factory::createOutput`             | `./src/Composer/Factory.php:262`               |
| <0.1% |  1.1ms |     1 | `Composer\Autoload\ClassLoader->loadClass`   | `./vendor/composer/ClassLoader.php:423`        |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

|     % |    Time | Calls | Callee                                                   | Location                                          |
| ----: | ------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
| 95.4% |   3.25s |     1 | `Composer\Console\Application->doRun`                    | `./src/Composer/Console/Application.php:151`      |
|  3.3% | 113.0ms |     1 | `Symfony\Component\Console\Terminal->getWidth`           | `./vendor/symfony/console/Terminal.php:25`        |
|  0.7% |  25.0ms |     1 | `Symfony\Component\Console\Terminal->getHeight`          | `./vendor/symfony/console/Terminal.php:44`        |
|  0.3% |  11.2ms |     1 | `Composer\Autoload\ClassLoader->loadClass`               | `./vendor/composer/ClassLoader.php:423`           |
|  0.1% |   3.6ms |     1 | `Symfony\Component\Console\Input\ArgvInput->__construct` | `./vendor/symfony/console/Input/ArgvInput.php:46` |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

|     % |    Time | Calls | Callee                                         | Location                                       |
| ----: | ------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 82.4% |   2.68s |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |
| 14.9% | 484.6ms |     2 | `Symfony\Component\Console\Application->find`  | `./vendor/symfony/console/Application.php:671` |
|  1.6% |  52.7ms |     5 | `Composer\Autoload\ClassLoader->loadClass`     | `./vendor/composer/ClassLoader.php:423`        |
|  0.8% |  24.6ms |     2 | `Composer\IO\ConsoleIO->writeError`            | `./src/Composer/IO/ConsoleIO.php:129`          |
|  0.1% |   1.9ms |     1 | `Composer\Util\Silencer::call`                 | `./src/Composer/Util/Silencer.php:63`          |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

|     % |   Time | Calls | Callee                                                          | Location                                           |
| ----: | -----: | ----: | --------------------------------------------------------------- | -------------------------------------------------- |
| 98.5% |  2.64s |     1 | `Symfony\Component\Console\Application->doRunCommand`           | `./vendor/symfony/console/Application.php:990`     |
|  0.6% | 15.3ms |     1 | `Symfony\Component\Console\Application->getDefinition`          | `./vendor/symfony/console/Application.php:343`     |
|  0.4% | 10.5ms |     1 | `Symfony\Component\Console\Input\Input->bind`                   | `./vendor/symfony/console/Input/Input.php:49`      |
|  0.3% |  6.7ms |     1 | `Symfony\Component\Console\Application->find`                   | `./vendor/symfony/console/Application.php:671`     |
| <0.1% | 22.8µs |     2 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

|     % |   Time | Calls | Callee                                                    | Location                                            |
| ----: | -----: | ----: | --------------------------------------------------------- | --------------------------------------------------- |
| 99.4% |  2.62s |     1 | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`  |
| <0.1% | 22.0µs |     1 | `Symfony\Component\Console\Helper\HelperSet->getIterator` | `./vendor/symfony/console/Helper/HelperSet.php:104` |
| <0.1% |  2.7µs |     1 | `Symfony\Component\Console\Command\Command->getHelperSet` | `./vendor/symfony/console/Command/Command.php:157`  |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

|     % |   Time | Calls | Callee                                                                  | Location                                            |
| ----: | -----: | ----: | ----------------------------------------------------------------------- | --------------------------------------------------- |
| 53.6% |  1.41s |     1 | `Composer\Command\DumpAutoloadCommand->execute`                         | `./src/Composer/Command/DumpAutoloadCommand.php:57` |
| 45.4% |  1.19s |     1 | `Composer\Command\BaseCommand->initialize`                              | `./src/Composer/Command/BaseCommand.php:221`        |
|  0.6% | 14.9ms |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359`  |
| <0.1% |  0.1ms |     1 | `Symfony\Component\Console\Input\Input->bind`                           | `./vendor/symfony/console/Input/Input.php:49`       |
| <0.1% | 31.7µs |     1 | `Symfony\Component\Console\Input\Input->validate`                       | `./vendor/symfony/console/Input/Input.php:66`       |

###### `Composer\Command\DumpAutoloadCommand->execute` (`./src/Composer/Command/DumpAutoloadCommand.php:57`)

|     % |  Time | Calls | Callee                                                       | Location                                                 |
| ----: | ----: | ----: | ------------------------------------------------------------ | -------------------------------------------------------- |
| 96.0% | 1.35s |     1 | `Composer\Autoload\AutoloadGenerator->dump`                  | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
|  0.7% | 9.4ms |     2 | `Composer\IO\ConsoleIO->write`                               | `./src/Composer/IO/ConsoleIO.php:121`                    |
|  0.2% | 2.7ms |     1 | `Composer\EventDispatcher\EventDispatcher->dispatch`         | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |
| <0.1% | 0.3ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                   | `./vendor/composer/ClassLoader.php:423`                  |
| <0.1% | 0.1ms |     1 | `Composer\Command\BaseCommand->getPlatformRequirementFilter` | `./src/Composer/Command/BaseCommand.php:373`             |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

|     % |    Time | Calls | Callee                                                    | Location                                                              |
| ----: | ------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 60.6% | 818.2ms |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
| 27.3% | 367.9ms |    40 | `Composer\Autoload\AutoloadGenerator->getPathCode`        | `./src/Composer/Autoload/AutoloadGenerator.php:735`                   |
|  2.4% |  32.7ms |     3 | `Composer\Util\Filesystem->findShortestPathCode`          | `./src/Composer/Util/Filesystem.php:493`                              |
|  2.3% |  31.7ms |     6 | `Composer\Util\Filesystem->filePutContentsIfModified`     | `./src/Composer/Util/Filesystem.php:891`                              |
|  1.4% |  18.4ms |     8 | `Composer\Config->get`                                    | `./src/Composer/Config.php:279`                                       |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

|     % |   Time | Calls | Callee                                               | Location                                                 |
| ----: | -----: | ----: | ---------------------------------------------------- | -------------------------------------------------------- |
| 99.1% |  1.18s |     1 | `Composer\Command\BaseCommand->tryComposer`          | `./src/Composer/Command/BaseCommand.php:122`             |
|  0.3% |  3.9ms |     4 | `Symfony\Component\Console\Input\Input->getOption`   | `./vendor/symfony/console/Input/Input.php:147`           |
| <0.1% |  0.5ms |     1 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`                  |
| <0.1% |  0.2ms |     1 | `Composer\EventDispatcher\EventDispatcher->dispatch` | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |
| <0.1% | 25.9µs |     9 | `Symfony\Component\Console\Input\Input->hasOption`   | `./vendor/symfony/console/Input/Input.php:183`           |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

|      % |  Time | Calls | Callee                                                      | Location                                           |
| -----: | ----: | ----: | ----------------------------------------------------------- | -------------------------------------------------- |
| 100.0% | 1.18s |     1 | `Composer\Console\Application->getComposer`                 | `./src/Composer/Console/Application.php:539`       |
|  <0.1% | 0.3µs |     1 | `Symfony\Component\Console\Command\Command->getApplication` | `./vendor/symfony/console/Command/Command.php:167` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:539`)

|      % |  Time | Calls | Callee                                             | Location                               |
| -----: | ----: | ----: | -------------------------------------------------- | -------------------------------------- |
| 100.0% | 1.18s |     1 | `Composer\Factory::create`                         | `./src/Composer/Factory.php:617`       |
|  <0.1% | 1.9µs |     1 | `Composer\Util\Platform::isInputCompletionProcess` | `./src/Composer/Util/Platform.php:228` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

|     % |  Time | Calls | Callee                             | Location                         |
| ----: | ----: | ----: | ---------------------------------- | -------------------------------- |
| 98.9% | 1.17s |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284` |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:284`)

|     % |    Time | Calls | Callee                                            | Location                                                 |
| ----: | ------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| 39.9% | 465.9ms |     1 | `Composer\Json\JsonFile->validateSchema`          | `./src/Composer/Json/JsonFile.php:201`                   |
| 23.3% | 272.1ms |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
| 13.3% | 155.6ms |     1 | `Composer\Factory->createDownloadManager`         | `./src/Composer/Factory.php:506`                         |
|  5.4% |  62.6ms |     1 | `Composer\Factory::createHttpDownloader`          | `./src/Composer/Factory.php:639`                         |
|  4.6% |  53.6ms |     1 | `Composer\Factory::createConfig`                  | `./src/Composer/Factory.php:165`                         |

###### `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`)

|     % |    Time | Calls | Callee                                                         | Location                                                              |
| ----: | ------: | ----: | -------------------------------------------------------------- | --------------------------------------------------------------------- |
| 83.3% | 681.4ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses`        | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`      |
|  7.9% |  64.7ms |    41 | `next`                                                         | `FilterIterator`                                                      |
|  2.5% |  20.3ms |     1 | `Symfony\Component\Finder\Finder->getIterator`                 | `./vendor/symfony/finder/Finder.php:611`                              |
|  1.2% |  10.2ms |     2 | `Composer\Autoload\ClassLoader->loadClass`                     | `./vendor/composer/ClassLoader.php:423`                               |
|  1.2% |   9.6ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::isAbsolutePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:272` |

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

|     % |    Time | Calls | Callee                                    | Location                                |
| ----: | ------: | ----: | ----------------------------------------- | --------------------------------------- |
| 22.9% | 158.2ms |   230 | `Composer\Autoload\ClassLoader->findFile` | `./vendor/composer/ClassLoader.php:442` |
|     — |       — |   229 | `(anonymous)`                             | `./vendor/composer/ClassLoader.php:575` |

###### `Composer\ClassMapGenerator\PhpFileParser::findClasses` (`./vendor/composer/class-map-generator/src/PhpFileParser.php:29`)

|     % |    Time | Calls | Callee                                                    | Location                                                          |
| ----: | ------: | ----: | --------------------------------------------------------- | ----------------------------------------------------------------- |
| 82.5% | 561.9ms |    41 | `Composer\ClassMapGenerator\PhpFileCleaner->clean`        | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |
|  2.0% |  13.3ms |    41 | `php_strip_whitespace`                                    | `<unknown>`                                                       |
|  1.7% |  11.4ms |    41 | `Composer\Pcre\Preg::matchAll`                            | `./vendor/composer/pcre/src/Preg.php:88`                          |
|  0.4% |   2.6ms |    41 | `Composer\Pcre\Preg::matchAllStrictGroups`                | `./vendor/composer/pcre/src/Preg.php:112`                         |
| <0.1% |   0.2ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::getExtraTypes` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:111` |

###### `Composer\ClassMapGenerator\PhpFileCleaner->clean` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`)

|     % |    Time | Calls | Callee                                                  | Location                                                           |
| ----: | ------: | ----: | ------------------------------------------------------- | ------------------------------------------------------------------ |
| 81.6% | 458.6ms | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->match`      | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244` |
|  0.3% |   1.9ms | 1,640 | `substr`                                                | `<unknown>`                                                        |
|  0.1% |   0.6ms |    39 | `Composer\Pcre\Preg::isMatch`                           | `./vendor/composer/pcre/src/Preg.php:289`                          |
| <0.1% |   0.2ms |    41 | `Composer\ClassMapGenerator\PhpFileCleaner->skipToPhp`  | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:144` |
| <0.1% |   0.1ms |     2 | `Composer\ClassMapGenerator\PhpFileCleaner->skipString` | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:156` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

|     % |    Time | Calls | Callee                                                  | Location                                           |
| ----: | ------: | ----: | ------------------------------------------------------- | -------------------------------------------------- |
| 96.3% | 473.2ms |     3 | `Symfony\Component\Console\Application->init`           | `./vendor/symfony/console/Application.php:1290`    |
|  2.1% |  10.5ms |   144 | `Symfony\Component\Console\Command\Command->getAliases` | `./vendor/symfony/console/Command/Command.php:631` |
|  1.4% |   6.7ms |   105 | `Symfony\Component\Console\Application->has`            | `./vendor/symfony/console/Application.php:592`     |
| <0.1% |  19.3µs |     3 | `Symfony\Component\Console\Application->get`            | `./vendor/symfony/console/Application.php:560`     |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

|     % |    Time | Calls | Callee                                             | Location                                       |
| ----: | ------: | ----: | -------------------------------------------------- | ---------------------------------------------- |
| 98.6% | 466.5ms |     1 | `Composer\Console\Application->getDefaultCommands` | `./src/Composer/Console/Application.php:598`   |
|     — |       — |    34 | `Symfony\Component\Console\Application->add`       | `./vendor/symfony/console/Application.php:523` |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|     % |   Time | Calls | Callee                               | Location                                                                                  |
| ----: | -----: | ----: | ------------------------------------ | ----------------------------------------------------------------------------------------- |
| 14.2% | 67.1ms |    32 | `Composer\Util\ErrorHandler::handle` | `./src/Composer/Util/ErrorHandler.php:38`                                                 |
| <0.1% |  0.1ms |     1 | `include`                            | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php:1` |
| <0.1% | 39.5µs |     1 | `include`                            | `./src/Composer/Command/ShowCommand.php:1`                                                |
| <0.1% | 25.8µs |     1 | `include`                            | `./src/Composer/Downloader/DownloadManager.php:1`                                         |
| <0.1% | 23.0µs |     1 | `include`                            | `./src/Composer/Command/SuggestsCommand.php:1`                                            |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:598`)

|     % |    Time | Calls | Callee                                                      | Location                                          |
| ----: | ------: | ----: | ----------------------------------------------------------- | ------------------------------------------------- |
| 81.3% | 379.4ms |    30 | `Symfony\Component\Console\Command\Command->__construct`    | `./vendor/symfony/console/Command/Command.php:99` |
| 13.0% |  60.6ms |    31 | `Composer\Autoload\ClassLoader->loadClass`                  | `./vendor/composer/ClassLoader.php:423`           |
|  4.3% |  19.9ms |     1 | `Symfony\Component\Console\Application->getDefaultCommands` | `./vendor/symfony/console/Application.php:1115`   |
| <0.1% |   6.4µs |     1 | `Composer\Util\Platform::getEnv`                            | `./src/Composer/Util/Platform.php:62`             |
| <0.1% |   1.6µs |     1 | `array_merge`                                               | `<unknown>`                                       |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

|     % |    Time | Calls | Callee                                       | Location                                 |
| ----: | ------: | ----: | -------------------------------------------- | ---------------------------------------- |
| 99.2% | 462.1ms |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227`   |
| <0.1% |  12.0µs |     1 | `file_get_contents`                          | `<unknown>`                              |
| <0.1% |   9.0µs |     1 | `json_decode`                                | `<unknown>`                              |
| <0.1% |   3.0µs |     1 | `Composer\Util\Filesystem::isReadable`       | `./src/Composer/Util/Filesystem.php:670` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

|     % |    Time | Calls | Callee                                               | Location                                                                               |
| ----: | ------: | ----: | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 90.7% | 419.0ms |     1 | `JsonSchema\Validator->check`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                   |
|  7.2% |  33.2ms |     1 | `JsonSchema\Constraints\BaseConstraint->__construct` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:41`  |
|  1.9% |   8.9ms |     1 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`                                                |
| <0.1% |   9.5µs |     1 | `JsonSchema\Constraints\BaseConstraint->isValid`     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:103` |
| <0.1% |   1.8µs |     1 | `strpos`                                             | `<unknown>`                                                                            |

###### `Composer\ClassMapGenerator\PhpFileCleaner->match` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`)

|     % |    Time | Calls | Callee                                    | Location                                  |
| ----: | ------: | ----: | ----------------------------------------- | ----------------------------------------- |
| 85.0% | 390.0ms | 1,869 | `Composer\Pcre\Preg::isMatchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:304` |

###### `Composer\Pcre\Preg::isMatchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:304`)

|     % |    Time | Calls | Callee                                  | Location                                 |
| ----: | ------: | ----: | --------------------------------------- | ---------------------------------------- |
| 75.8% | 345.4ms | 2,084 | `Composer\Pcre\Preg::matchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:52` |

###### `JsonSchema\Validator->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`)

|     % |    Time | Calls | Callee                           | Location                                                             |
| ----: | ------: | ----: | -------------------------------- | -------------------------------------------------------------------- |
| 99.7% | 417.9ms |     1 | `JsonSchema\Validator->validate` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39` |

###### `JsonSchema\Validator->validate` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`)

|     % |    Time | Calls | Callee                                              | Location                                                                                |
| ----: | ------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.4% | 415.4ms |     1 | `JsonSchema\Constraints\SchemaConstraint->check`    | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
|  0.3% |   1.3ms |     1 | `JsonSchema\SchemaStorage->addSchema`               | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`                |
|  0.3% |   1.1ms |     1 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188`         |
| <0.1% |   5.6µs |     1 | `JsonSchema\Constraints\Factory->setConfig`         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:93`          |
| <0.1% |   3.3µs |     1 | `JsonSchema\Constraints\BaseConstraint->getErrors`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:81`   |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

|     % |    Time | Calls | Callee                                              | Location                                                                           |
| ----: | ------: | ----: | --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 99.5% | 413.4ms |     1 | `JsonSchema\Constraints\Constraint->checkUndefined` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119` |
| <0.1% |   0.3µs |     1 | `JsonSchema\Constraints\Factory->getConfig`         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:125`    |
| <0.1% |   0.3µs |     1 | `is_array`                                          | `<unknown>`                                                                        |

###### `JsonSchema\Constraints\Constraint->checkUndefined` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`)

|     % |    Time | Calls | Callee                                              | Location                                                                              |
| ----: | ------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 58.2% | 240.7ms |    45 | `JsonSchema\SchemaStorage->resolveRefSchema`        | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`             |
|  0.5% |   2.1ms |    45 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188`       |
| <0.1% |  40.4µs |    45 | `JsonSchema\Constraints\BaseConstraint->getErrors`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:81` |
| <0.1% |  15.6µs |    45 | `JsonSchema\Constraints\BaseConstraint->addErrors`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:68` |
| <0.1% |   8.7µs |    45 | `JsonSchema\Constraints\Factory->getSchemaStorage`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:142`       |

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

|     % |    Time | Calls | Callee                                       | Location                                       |
| ----: | ------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 44.1% | 174.0ms |     1 | `Composer\Command\ConfigCommand->configure`  | `./src/Composer/Command/ConfigCommand.php:84`  |
|  8.5% |  33.6ms |     1 | `Composer\Command\InitCommand->configure`    | `./src/Composer/Command/InitCommand.php:51`    |
|  6.2% |  24.5ms |     1 | `Composer\Command\InstallCommand->configure` | `./src/Composer/Command/InstallCommand.php:38` |
|  5.3% |  21.0ms |     1 | `Composer\Command\DependsCommand->configure` | `./src/Composer/Command/DependsCommand.php:30` |
|  4.3% |  17.0ms |     1 | `Composer\Command\UpdateCommand->configure`  | `./src/Composer/Command/UpdateCommand.php:45`  |

###### `Composer\Autoload\AutoloadGenerator->getPathCode` (`./src/Composer/Autoload/AutoloadGenerator.php:735`)

|     % |    Time | Calls | Callee                                       | Location                                 |
| ----: | ------: | ----: | -------------------------------------------- | ---------------------------------------- |
| 60.9% | 223.9ms |    39 | `Composer\Util\Filesystem->findShortestPath` | `./src/Composer/Util/Filesystem.php:442` |
| 21.3% |  78.5ms |    79 | `Composer\Util\Filesystem->normalizePath`    | `./src/Composer/Util/Filesystem.php:574` |
|  1.3% |   4.8ms |    79 | `Composer\Util\Filesystem->isAbsolutePath`   | `./src/Composer/Util/Filesystem.php:542` |
| <0.1% |   0.1ms |    40 | `var_export`                                 | `<unknown>`                              |
| <0.1% |  26.6µs |    80 | `strpos`                                     | `<unknown>`                              |

###### `Composer\Pcre\Preg::matchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:52`)

|     % |    Time | Calls | Callee                                      | Location                                  |
| ----: | ------: | ----: | ------------------------------------------- | ----------------------------------------- |
| 60.4% | 208.7ms | 2,084 | `Composer\Pcre\Preg::match`                 | `./vendor/composer/pcre/src/Preg.php:29`  |
|  0.3% |   1.1ms | 2,084 | `Composer\Pcre\Preg::enforceNonNullMatches` | `./vendor/composer/pcre/src/Preg.php:388` |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

|     % |    Time | Calls | Callee                                                                 | Location                                                      |
| ----: | ------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| 79.3% | 215.7ms |     1 | `Composer\Package\Version\VersionGuesser->guessVersion`                | `./src/Composer/Package/Version/VersionGuesser.php:66`        |
|  7.9% |  21.5ms |     1 | `Composer\Package\Loader\ArrayLoader->load`                            | `./src/Composer/Package/Loader/ArrayLoader.php:49`            |
|  6.9% |  18.6ms |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./src/Composer/Package/Loader/ValidatingArrayLoader.php:459` |
|  2.4% |   6.7ms |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./src/Composer/Repository/RepositoryFactory.php:80`          |
|  1.8% |   5.0ms |     1 | `Composer\IO\BaseIO->warning`                                          | `./src/Composer/IO/BaseIO.php:199`                            |

###### `JsonSchema\SchemaStorage->resolveRefSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`)

|     % |   Time | Calls | Callee                                 | Location                                                                  |
| ----: | -----: | ----: | -------------------------------------- | ------------------------------------------------------------------------- |
| <0.1% | 20.4µs |    53 | `property_exists`                      | `<unknown>`                                                               |
| <0.1% |  5.6µs |    10 | `get_object_vars`                      | `<unknown>`                                                               |
| <0.1% |  5.2µs |    53 | `is_object`                            | `<unknown>`                                                               |
| <0.1% |  0.5µs |     5 | `is_string`                            | `<unknown>`                                                               |
|     — |      — |     5 | `JsonSchema\SchemaStorage->resolveRef` | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:124` |

###### `Composer\Util\Filesystem->findShortestPath` (`./src/Composer/Util/Filesystem.php:442`)

|     % |   Time | Calls | Callee                                     | Location                                  |
| ----: | -----: | ----: | ------------------------------------------ | ----------------------------------------- |
| 18.6% | 41.7ms |   140 | `Composer\Pcre\Preg::isMatch`              | `./vendor/composer/pcre/src/Preg.php:289` |
| 11.9% | 26.7ms |    78 | `Composer\Util\Filesystem->normalizePath`  | `./src/Composer/Util/Filesystem.php:574`  |
|  1.4% |  3.1ms |    78 | `Composer\Util\Filesystem->isAbsolutePath` | `./src/Composer/Util/Filesystem.php:542`  |
|  0.1% |  0.1ms |   218 | `dirname`                                  | `<unknown>`                               |
| <0.1% |  0.1ms |   218 | `strpos`                                   | `<unknown>`                               |

###### `Composer\Package\Version\VersionGuesser->guessVersion` (`./src/Composer/Package/Version/VersionGuesser.php:66`)

|     % |   Time | Calls | Callee                                                        | Location                                                |
| ----: | -----: | ----: | ------------------------------------------------------------- | ------------------------------------------------------- |
| 46.0% | 99.2ms |     1 | `Composer\Package\Version\VersionGuesser->guessGitVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:128` |
| 40.2% | 86.8ms |     1 | `Composer\Package\Version\VersionGuesser->guessFossilVersion` | `./src/Composer/Package/Version/VersionGuesser.php:359` |
| 11.8% | 25.5ms |     1 | `Composer\Package\Version\VersionGuesser->guessSvnVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:388` |
|  1.9% |  4.1ms |     1 | `Composer\Package\Version\VersionGuesser->guessHgVersion`     | `./src/Composer/Package/Version/VersionGuesser.php:229` |
| <0.1% |  1.6µs |     1 | `Composer\Util\Platform::isInputCompletionProcess`            | `./src/Composer/Util/Platform.php:228`                  |

###### `Composer\Util\ProcessExecutor->execute` (`./src/Composer/Util/ProcessExecutor.php:80`)

|     % |    Time | Calls | Callee                                     | Location                                      |
| ----: | ------: | ----: | ------------------------------------------ | --------------------------------------------- |
| 99.8% | 203.4ms |     8 | `Composer\Util\ProcessExecutor->doExecute` | `./src/Composer/Util/ProcessExecutor.php:167` |
| <0.1% |   1.3µs |     8 | `func_num_args`                            | `<unknown>`                                   |

###### `Composer\Util\ProcessExecutor->doExecute` (`./src/Composer/Util/ProcessExecutor.php:167`)

|     % |    Time | Calls | Callee                                             | Location                                                 |
| ----: | ------: | ----: | -------------------------------------------------- | -------------------------------------------------------- |
| 93.4% | 190.0ms |     8 | `Composer\Util\ProcessExecutor->runProcess`        | `./src/Composer/Util/ProcessExecutor.php:110`            |
|  0.4% |   0.9ms |     8 | `Symfony\Component\Process\Process->__destruct`    | `./vendor/symfony/process/Process.php:214`               |
|  0.1% |   0.1ms |     8 | `Composer\Util\ProcessExecutor->requiresGitDirEnv` | `./src/Composer/Util/ProcessExecutor.php:540`            |
| <0.1% |   0.1ms |     8 | `Composer\Util\ProcessExecutor->outputCommandRun`  | `./src/Composer/Util/ProcessExecutor.php:450`            |
| <0.1% |  44.1µs |     8 | `Seld\Signal\SignalHandler->__destruct`            | `./vendor/seld/signal-handler/src/SignalHandler.php:348` |

###### `Composer\Util\ProcessExecutor->runProcess` (`./src/Composer/Util/ProcessExecutor.php:110`)

|     % |    Time | Calls | Callee                                                    | Location                                                 |
| ----: | ------: | ----: | --------------------------------------------------------- | -------------------------------------------------------- |
| 73.3% | 139.2ms |     8 | `Symfony\Component\Process\Process->run`                  | `./vendor/symfony/process/Process.php:251`               |
|  8.6% |  16.4ms |     8 | `Symfony\Component\Process\Process->getOutput`            | `./vendor/symfony/process/Process.php:580`               |
|  5.6% |  10.7ms |     8 | `Seld\Signal\SignalHandler::create`                       | `./vendor/seld/signal-handler/src/SignalHandler.php:361` |
|  5.5% |  10.4ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                | `./vendor/composer/ClassLoader.php:423`                  |
|  1.3% |   2.5ms |     7 | `Symfony\Component\Process\Process::fromShellCommandline` | `./vendor/symfony/process/Process.php:193`               |

###### `next` (`FilterIterator`)

|     % |  Time | Calls | Callee                                                                          | Location                                                                 |
| ----: | ----: | ----: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 11.4% | 7.4ms |    40 | `Symfony\Component\Finder\Iterator\PathFilterIterator->accept`                  | `./vendor/symfony/finder/Iterator/PathFilterIterator.php:30`             |
|  9.1% | 5.9ms |    43 | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator->hasChildren` | `./vendor/symfony/finder/Iterator/ExcludeDirectoryFilterIterator.php:80` |
|  2.2% | 1.4ms |    43 | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator->accept`              | `./vendor/symfony/finder/Iterator/FileTypeFilterIterator.php:45`         |
|  1.1% | 0.7ms |    40 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current`         | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`     |
|  0.8% | 0.5ms |    40 | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`              | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`         |

###### `array_map` (`<unknown>`)

|     % |  Time | Calls | Callee                                              | Location                                                                      |
| ----: | ----: | ----: | --------------------------------------------------- | ----------------------------------------------------------------------------- |
| 26.6% | 9.7ms |    27 | `Seld\Signal\SignalHandler::{closure}`              | `./vendor/seld/signal-handler/src/SignalHandler.php:366`                      |
|  0.2% | 0.1ms |    36 | `JsonSchema\Entity\JsonPointer->encodePath`         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:94` |
| <0.1% | 7.7µs |     6 | `Symfony\Component\Process\Process->escapeArgument` | `./vendor/symfony/process/Process.php:1629`                                   |
| <0.1% | 0.6µs |     3 | `preg_quote`                                        | `<unknown>`                                                                   |

###### `array_filter` (`<unknown>`)

|     % |   Time | Calls | Callee                                                | Location                                                          |
| ----: | -----: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------- |
|  0.2% | 21.4µs |    97 | `strlen`                                              | `<unknown>`                                                       |
| <0.1% |  3.0µs |     1 | `Symfony\Component\Console\Input\Input->{closure}`    | `./vendor/symfony/console/Input/Input.php:71`                     |
| <0.1% |  0.5µs |     2 | `Composer\ClassMapGenerator\PhpFileParser::{closure}` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:121` |

## Memory growth

### Hottest functions

#### Self memory growth

Functions with the most memory growth within the function body, excluding callees.

|     % | Memory growth | Calls |     Mean | Function                                                                | Location                                                                 |
| ----: | ------------: | ----: | -------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 67.2% |       8.7 MiB |   229 | 38.9 KiB | `(anonymous)`                                                           | `./vendor/composer/ClassLoader.php:575`                                  |
|  3.1% |       406 KiB | 2,504 |    166 B | `preg_match`                                                            | `<unknown>`                                                              |
|  2.7% |       360 KiB |    44 | 8.19 KiB | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`     |
|  2.1% |       277 KiB |    13 | 21.3 KiB | `file_get_contents`                                                     | `<unknown>`                                                              |
|  1.8% |       240 KiB |     5 |   48 KiB | `json_decode`                                                           | `<unknown>`                                                              |
|  1.6% |       211 KiB |   132 |  1.6 KiB | `preg_match_all`                                                        | `<unknown>`                                                              |
|  1.4% |       181 KiB | 2,322 |     80 B | `Composer\Pcre\Preg::match`                                             | `./vendor/composer/pcre/src/Preg.php:29`                                 |
|  1.3% |       171 KiB |   284 |    617 B | `Symfony\Component\Console\Input\InputDefinition->addOption`            | `./vendor/symfony/console/Input/InputDefinition.php:229`                 |
|  1.1% |       149 KiB |   469 |    326 B | `explode`                                                               | `<unknown>`                                                              |
|  1.0% |       139 KiB | 2,861 |   49.8 B | `substr`                                                                | `<unknown>`                                                              |
|  1.0% |       134 KiB |    41 | 3.26 KiB | `php_strip_whitespace`                                                  | `<unknown>`                                                              |
|  1.0% |       129 KiB |    30 | 4.31 KiB | `fread`                                                                 | `<unknown>`                                                              |
|  0.7% |      90.7 KiB | 2,322 |     40 B | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                                |
|  0.6% |      83.9 KiB | 1,056 |   81.3 B | `JsonSchema\SchemaStorage->expandRefs`                                  | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83` |
|  0.6% |      82.3 KiB |   230 |    367 B | `Composer\Autoload\ClassLoader->findFileWithExtension`                  | `./vendor/composer/ClassLoader.php:492`                                  |
|  0.5% |      72.4 KiB |   207 |    358 B | `sprintf`                                                               | `<unknown>`                                                              |
|  0.5% |      63.8 KiB |     4 | 15.9 KiB | `Symfony\Component\Console\Input\ArgvInput->parseToken`                 | `./vendor/symfony/console/Input/ArgvInput.php:75`                        |
|  0.4% |      47.5 KiB |   304 |    160 B | `Symfony\Component\Console\Input\InputOption->acceptValue`              | `./vendor/symfony/console/Input/InputOption.php:135`                     |
|  0.3% |      44.3 KiB |     1 | 44.3 KiB | `ComposerAutoloaderInitComposerPhar1718050272::loadClassLoader`         | `./vendor/composer/autoload_real.php:9`                                  |
|  0.3% |      33.4 KiB |     1 | 33.4 KiB | `require`                                                               | `./vendor/react/promise/src/functions_include.php:1`                     |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Third-party

|     % | Memory growth | Calls |     Mean | Function                                                                | Location                                                                   |
| ----: | ------------: | ----: | -------: | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 67.2% |       8.7 MiB |   229 | 38.9 KiB | `(anonymous)`                                                           | `./vendor/composer/ClassLoader.php:575`                                    |
|  2.7% |       360 KiB |    44 | 8.19 KiB | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`       |
|  1.4% |       181 KiB | 2,322 |     80 B | `Composer\Pcre\Preg::match`                                             | `./vendor/composer/pcre/src/Preg.php:29`                                   |
|  1.3% |       171 KiB |   284 |    617 B | `Symfony\Component\Console\Input\InputDefinition->addOption`            | `./vendor/symfony/console/Input/InputDefinition.php:229`                   |
|  0.7% |      90.7 KiB | 2,322 |     40 B | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                                  |
|  0.6% |      83.9 KiB | 1,056 |   81.3 B | `JsonSchema\SchemaStorage->expandRefs`                                  | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`   |
|  0.6% |      82.3 KiB |   230 |    367 B | `Composer\Autoload\ClassLoader->findFileWithExtension`                  | `./vendor/composer/ClassLoader.php:492`                                    |
|  0.5% |      63.8 KiB |     4 | 15.9 KiB | `Symfony\Component\Console\Input\ArgvInput->parseToken`                 | `./vendor/symfony/console/Input/ArgvInput.php:75`                          |
|  0.4% |      47.5 KiB |   304 |    160 B | `Symfony\Component\Console\Input\InputOption->acceptValue`              | `./vendor/symfony/console/Input/InputOption.php:135`                       |
|  0.3% |      44.3 KiB |     1 | 44.3 KiB | `ComposerAutoloaderInitComposerPhar1718050272::loadClassLoader`         | `./vendor/composer/autoload_real.php:9`                                    |
|  0.3% |      33.4 KiB |     1 | 33.4 KiB | `require`                                                               | `./vendor/react/promise/src/functions_include.php:1`                       |
|  0.2% |      30.8 KiB |   266 |    119 B | `Composer\Pcre\Preg::replaceCallback`                                   | `./vendor/composer/pcre/src/Preg.php:177`                                  |
|  0.2% |      28.3 KiB |    40 |    724 B | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite`               | `./vendor/symfony/process/Pipes/UnixPipes.php:102`                         |
|  0.2% |      27.7 KiB |    50 |    568 B | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap`    | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`               |
|  0.2% |      26.6 KiB |    41 |    664 B | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                      | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`          |
|  0.2% |        24 KiB |     1 |   24 KiB | `ComposerAutoloaderInitComposerPhar1718050272::getLoader`               | `./vendor/composer/autoload_real.php:19`                                   |
|  0.2% |      23.6 KiB |   100 |    242 B | `Symfony\Component\Console\Color->set`                                  | `./vendor/symfony/console/Color.php:75`                                    |
|  0.2% |      23.5 KiB |    34 |    708 B | `Symfony\Component\Console\Input\InputDefinition->addArgument`          | `./vendor/symfony/console/Input/InputDefinition.php:97`                    |
|  0.2% |      23.5 KiB |   100 |    240 B | `Symfony\Component\Console\Color->unset`                                | `./vendor/symfony/console/Color.php:94`                                    |
|  0.2% |      21.3 KiB |    40 |    544 B | `JsonSchema\Uri\UriResolver->parse`                                     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriResolver.php:29` |

###### Standard library

|    % | Memory growth | Calls |     Mean | Function               | Location                     |
| ---: | ------------: | ----: | -------: | ---------------------- | ---------------------------- |
| 3.1% |       406 KiB | 2,504 |    166 B | `preg_match`           | `<unknown>`                  |
| 2.1% |       277 KiB |    13 | 21.3 KiB | `file_get_contents`    | `<unknown>`                  |
| 1.8% |       240 KiB |     5 |   48 KiB | `json_decode`          | `<unknown>`                  |
| 1.6% |       211 KiB |   132 |  1.6 KiB | `preg_match_all`       | `<unknown>`                  |
| 1.1% |       149 KiB |   469 |    326 B | `explode`              | `<unknown>`                  |
| 1.0% |       139 KiB | 2,861 |   49.8 B | `substr`               | `<unknown>`                  |
| 1.0% |       134 KiB |    41 | 3.26 KiB | `php_strip_whitespace` | `<unknown>`                  |
| 1.0% |       129 KiB |    30 | 4.31 KiB | `fread`                | `<unknown>`                  |
| 0.5% |      72.4 KiB |   207 |    358 B | `sprintf`              | `<unknown>`                  |
| 0.2% |      28.6 KiB |   583 |   50.3 B | `implode`              | `<unknown>`                  |
| 0.2% |      27.1 KiB |    10 | 2.71 KiB | `proc_open`            | `<unknown>`                  |
| 0.2% |      25.4 KiB |    26 |  1,000 B | `proc_get_status`      | `<unknown>`                  |
| 0.2% |      24.2 KiB |     3 | 8.08 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
| 0.2% |      23.7 KiB |    77 |    315 B | `getenv`               | `<unknown>`                  |
| 0.2% |      22.6 KiB |    92 |    252 B | `array_filter`         | `<unknown>`                  |
| 0.1% |      19.7 KiB |   785 |   25.8 B | `strtr`                | `<unknown>`                  |
| 0.1% |      19.2 KiB |   241 |   81.5 B | `dirname`              | `<unknown>`                  |
| 0.1% |      19.1 KiB |    89 |    220 B | `preg_split`           | `<unknown>`                  |
| 0.1% |      16.5 KiB |    18 |    936 B | `stream_get_contents`  | `<unknown>`                  |
| 0.1% |      16.3 KiB |     1 | 16.3 KiB | `ob_start`             | `<unknown>`                  |

###### Ours

|     % | Memory growth | Calls |     Mean | Function                                                          | Location                                                 |
| ----: | ------------: | ----: | -------: | ----------------------------------------------------------------- | -------------------------------------------------------- |
|  0.2% |      26.4 KiB |   173 |    156 B | `Composer\Util\Filesystem->normalizePath`                         | `./src/Composer/Util/Filesystem.php:574`                 |
|  0.1% |        18 KiB |    55 |    334 B | `Composer\Util\ErrorHandler::handle`                              | `./src/Composer/Util/ErrorHandler.php:38`                |
|  0.1% |        10 KiB |     1 |   10 KiB | `include`                                                         | `./src/Composer/Package/RootPackage.php:1`               |
|  0.1% |      9.53 KiB |     1 | 9.53 KiB | `include`                                                         | `./src/Composer/Command/ProhibitsCommand.php:1`          |
|  0.1% |      9.05 KiB |     1 | 9.05 KiB | `include`                                                         | `./src/Composer/Command/RequireCommand.php:1`            |
|  0.1% |      9.03 KiB |     1 | 9.03 KiB | `include`                                                         | `./src/Composer/Command/DependsCommand.php:1`            |
|  0.1% |      8.84 KiB |     1 | 8.84 KiB | `include`                                                         | `./src/Composer/Package/CompletePackage.php:1`           |
|  0.1% |      8.77 KiB |     1 | 8.77 KiB | `include`                                                         | `./src/Composer/Command/InitCommand.php:1`               |
|  0.1% |      8.41 KiB |     2 |  4.2 KiB | `Composer\Factory->createComposer`                                | `./src/Composer/Factory.php:284`                         |
|  0.1% |      8.24 KiB |     1 | 8.24 KiB | `include`                                                         | `./src/Composer/Command/ShowCommand.php:1`               |
|  0.1% |      7.78 KiB |   171 |   46.6 B | `Composer\Util\Filesystem->isAbsolutePath`                        | `./src/Composer/Util/Filesystem.php:542`                 |
|  0.1% |      7.73 KiB |     1 | 7.73 KiB | `include`                                                         | `./src/Composer/Console/Application.php:1`               |
|  0.1% |      6.94 KiB |     1 | 6.94 KiB | `include`                                                         | `./src/Composer/Package/CompletePackageInterface.php:1`  |
|  0.1% |      6.91 KiB |     1 | 6.91 KiB | `include`                                                         | `./src/Composer/Package/RootPackageInterface.php:1`      |
| <0.1% |      6.41 KiB |    55 |    119 B | `Composer\Util\Platform::getEnv`                                  | `./src/Composer/Util/Platform.php:62`                    |
| <0.1% |      6.34 KiB |     5 | 1.27 KiB | `Composer\EventDispatcher\EventDispatcher->getListeners`          | `./src/Composer/EventDispatcher/EventDispatcher.php:535` |
| <0.1% |      5.72 KiB |    64 |   91.5 B | `Composer\Config->setSourceOfConfigValue`                         | `./src/Composer/Config.php:487`                          |
| <0.1% |      4.66 KiB |     8 |    597 B | `Composer\Util\ProcessExecutor->runProcess`                       | `./src/Composer/Util/ProcessExecutor.php:110`            |
| <0.1% |      4.22 KiB |    15 |    288 B | `Composer\EventDispatcher\EventDispatcher->getCallbackIdentifier` | `./src/Composer/EventDispatcher/EventDispatcher.php:667` |
| <0.1% |      3.98 KiB |     1 | 3.98 KiB | `include`                                                         | `./src/Composer/Command/HomeCommand.php:1`               |

#### Total memory growth

Functions with the most memory growth within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

|     % | Memory growth | Calls |     Mean | Function                                                  | Location                                                              |
| ----: | ------------: | ----: | -------: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 73.6% |      9.53 MiB |     — |        — | `{main}`                                                  | `./bin/composer:1`                                                    |
| 68.6% |      8.89 MiB |   230 | 39.6 KiB | `Composer\Autoload\ClassLoader->loadClass`                | `./vendor/composer/ClassLoader.php:423`                               |
| 67.9% |      8.79 MiB |   229 | 39.3 KiB | `(anonymous)`                                             | `./vendor/composer/ClassLoader.php:575`                               |
| 65.7% |      8.52 MiB |     1 | 8.52 MiB | `Composer\Console\Application->run`                       | `./src/Composer/Console/Application.php:142`                          |
| 63.7% |      8.25 MiB |     1 | 8.25 MiB | `Symfony\Component\Console\Application->run`              | `./vendor/symfony/console/Application.php:137`                        |
| 62.5% |      8.09 MiB |     1 | 8.09 MiB | `Composer\Console\Application->doRun`                     | `./src/Composer/Console/Application.php:151`                          |
| 40.7% |      5.27 MiB |     1 | 5.27 MiB | `Symfony\Component\Console\Application->doRun`            | `./vendor/symfony/console/Application.php:220`                        |
| 40.2% |      5.21 MiB |     1 | 5.21 MiB | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`                    |
| 40.1% |      5.19 MiB |     1 | 5.19 MiB | `Symfony\Component\Console\Application->doRunCommand`     | `./vendor/symfony/console/Application.php:990`                        |
| 37.8% |       4.9 MiB |     2 | 2.45 MiB | `Composer\Factory->createComposer`                        | `./src/Composer/Factory.php:284`                                      |
| 37.7% |      4.88 MiB |     1 | 4.88 MiB | `Composer\Command\BaseCommand->initialize`                | `./src/Composer/Command/BaseCommand.php:221`                          |
| 37.7% |      4.88 MiB |     1 | 4.88 MiB | `Composer\Factory::create`                                | `./src/Composer/Factory.php:617`                                      |
| 37.6% |      4.87 MiB |     1 | 4.87 MiB | `Composer\Command\BaseCommand->tryComposer`               | `./src/Composer/Command/BaseCommand.php:122`                          |
| 37.6% |      4.87 MiB |     1 | 4.87 MiB | `Composer\Console\Application->getComposer`               | `./src/Composer/Console/Application.php:539`                          |
| 19.6% |      2.53 MiB |     3 |  865 KiB | `Symfony\Component\Console\Application->find`             | `./vendor/symfony/console/Application.php:671`                        |
| 19.4% |      2.52 MiB |   148 | 17.4 KiB | `Symfony\Component\Console\Application->init`             | `./vendor/symfony/console/Application.php:1290`                       |
| 19.2% |      2.48 MiB |     1 | 2.48 MiB | `Composer\Console\Application->getDefaultCommands`        | `./src/Composer/Console/Application.php:598`                          |
|  9.7% |      1.26 MiB |     1 | 1.26 MiB | `Composer\Package\Loader\RootPackageLoader->load`         | `./src/Composer/Package/Loader/RootPackageLoader.php:74`              |
|  6.0% |       799 KiB |     1 |  799 KiB | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|  6.0% |       797 KiB |     1 |  797 KiB | `Composer\Factory::createHttpDownloader`                  | `./src/Composer/Factory.php:639`                                      |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Third-party

|     % | Memory growth | Calls |     Mean | Function                                                                | Location                                                                                |
| ----: | ------------: | ----: | -------: | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 68.6% |      8.89 MiB |   230 | 39.6 KiB | `Composer\Autoload\ClassLoader->loadClass`                              | `./vendor/composer/ClassLoader.php:423`                                                 |
| 67.9% |      8.79 MiB |   229 | 39.3 KiB | `(anonymous)`                                                           | `./vendor/composer/ClassLoader.php:575`                                                 |
| 63.7% |      8.25 MiB |     1 | 8.25 MiB | `Symfony\Component\Console\Application->run`                            | `./vendor/symfony/console/Application.php:137`                                          |
| 40.7% |      5.27 MiB |     1 | 5.27 MiB | `Symfony\Component\Console\Application->doRun`                          | `./vendor/symfony/console/Application.php:220`                                          |
| 40.2% |      5.21 MiB |     1 | 5.21 MiB | `Symfony\Component\Console\Command\Command->run`                        | `./vendor/symfony/console/Command/Command.php:250`                                      |
| 40.1% |      5.19 MiB |     1 | 5.19 MiB | `Symfony\Component\Console\Application->doRunCommand`                   | `./vendor/symfony/console/Application.php:990`                                          |
| 19.6% |      2.53 MiB |     3 |  865 KiB | `Symfony\Component\Console\Application->find`                           | `./vendor/symfony/console/Application.php:671`                                          |
| 19.4% |      2.52 MiB |   148 | 17.4 KiB | `Symfony\Component\Console\Application->init`                           | `./vendor/symfony/console/Application.php:1290`                                         |
|  6.0% |       799 KiB |     1 |  799 KiB | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`               | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`                   |
|  4.9% |       654 KiB | 2,322 |    288 B | `Composer\Pcre\Preg::match`                                             | `./vendor/composer/pcre/src/Preg.php:29`                                                |
|  4.8% |       638 KiB |     1 |  638 KiB | `JsonSchema\Validator->check`                                           | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                    |
|  4.8% |       638 KiB |     1 |  638 KiB | `JsonSchema\Validator->validate`                                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`                    |
|  4.7% |       625 KiB | 2,084 |    307 B | `Composer\Pcre\Preg::matchStrictGroups`                                 | `./vendor/composer/pcre/src/Preg.php:52`                                                |
|  4.1% |       547 KiB |    45 | 12.2 KiB | `JsonSchema\Constraints\Constraint->checkUndefined`                     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`      |
|  4.1% |       547 KiB |     1 |  547 KiB | `JsonSchema\Constraints\SchemaConstraint->check`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
|  3.7% |       486 KiB |    41 | 11.9 KiB | `Composer\ClassMapGenerator\PhpFileParser::findClasses`                 | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`                        |
|  3.6% |       473 KiB | 2,322 |    208 B | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                                               |
|  2.8% |       375 KiB | 2,084 |    184 B | `Composer\Pcre\Preg::isMatchStrictGroups`                               | `./vendor/composer/pcre/src/Preg.php:304`                                               |
|  2.8% |       375 KiB |    44 | 8.52 KiB | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`                    |
|  2.8% |       374 KiB |    34 |   11 KiB | `Symfony\Component\Console\Command\Command->__construct`                | `./vendor/symfony/console/Command/Command.php:99`                                       |

###### Standard library

|    % | Memory growth | Calls |     Mean | Function               | Location                     |
| ---: | ------------: | ----: | -------: | ---------------------- | ---------------------------- |
| 3.2% |       424 KiB |   167 | 2.54 KiB | `next`                 | `FilterIterator`             |
| 3.1% |       406 KiB | 2,504 |    166 B | `preg_match`           | `<unknown>`                  |
| 2.1% |       277 KiB |    13 | 21.3 KiB | `file_get_contents`    | `<unknown>`                  |
| 1.8% |       240 KiB |     5 |   48 KiB | `json_decode`          | `<unknown>`                  |
| 1.6% |       211 KiB |   132 |  1.6 KiB | `preg_match_all`       | `<unknown>`                  |
| 1.1% |       149 KiB |   469 |    326 B | `explode`              | `<unknown>`                  |
| 1.0% |       139 KiB | 2,861 |   49.8 B | `substr`               | `<unknown>`                  |
| 1.0% |       134 KiB |    41 | 3.26 KiB | `php_strip_whitespace` | `<unknown>`                  |
| 1.0% |       129 KiB |    30 | 4.31 KiB | `fread`                | `<unknown>`                  |
| 0.5% |      72.4 KiB |   207 |    358 B | `sprintf`              | `<unknown>`                  |
| 0.3% |      43.3 KiB |     7 | 6.18 KiB | `rewind`               | `FilterIterator`             |
| 0.2% |      28.6 KiB |   583 |   50.3 B | `implode`              | `<unknown>`                  |
| 0.2% |      27.1 KiB |    10 | 2.71 KiB | `proc_open`            | `<unknown>`                  |
| 0.2% |      25.4 KiB |    26 |  1,000 B | `proc_get_status`      | `<unknown>`                  |
| 0.2% |      25.2 KiB |     3 | 8.39 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
| 0.2% |      23.7 KiB |    77 |    315 B | `getenv`               | `<unknown>`                  |
| 0.2% |      22.6 KiB |    92 |    252 B | `array_filter`         | `<unknown>`                  |
| 0.1% |      19.7 KiB |   785 |   25.8 B | `strtr`                | `<unknown>`                  |
| 0.1% |      19.2 KiB |   241 |   81.5 B | `dirname`              | `<unknown>`                  |
| 0.1% |      19.1 KiB |    89 |    220 B | `preg_split`           | `<unknown>`                  |

###### Ours

|     % | Memory growth | Calls |     Mean | Function                                                  | Location                                                 |
| ----: | ------------: | ----: | -------: | --------------------------------------------------------- | -------------------------------------------------------- |
| 73.6% |      9.53 MiB |     — |        — | `{main}`                                                  | `./bin/composer:1`                                       |
| 65.7% |      8.52 MiB |     1 | 8.52 MiB | `Composer\Console\Application->run`                       | `./src/Composer/Console/Application.php:142`             |
| 62.5% |      8.09 MiB |     1 | 8.09 MiB | `Composer\Console\Application->doRun`                     | `./src/Composer/Console/Application.php:151`             |
| 37.8% |       4.9 MiB |     2 | 2.45 MiB | `Composer\Factory->createComposer`                        | `./src/Composer/Factory.php:284`                         |
| 37.7% |      4.88 MiB |     1 | 4.88 MiB | `Composer\Command\BaseCommand->initialize`                | `./src/Composer/Command/BaseCommand.php:221`             |
| 37.7% |      4.88 MiB |     1 | 4.88 MiB | `Composer\Factory::create`                                | `./src/Composer/Factory.php:617`                         |
| 37.6% |      4.87 MiB |     1 | 4.87 MiB | `Composer\Command\BaseCommand->tryComposer`               | `./src/Composer/Command/BaseCommand.php:122`             |
| 37.6% |      4.87 MiB |     1 | 4.87 MiB | `Composer\Console\Application->getComposer`               | `./src/Composer/Console/Application.php:539`             |
| 19.2% |      2.48 MiB |     1 | 2.48 MiB | `Composer\Console\Application->getDefaultCommands`        | `./src/Composer/Console/Application.php:598`             |
|  9.7% |      1.26 MiB |     1 | 1.26 MiB | `Composer\Package\Loader\RootPackageLoader->load`         | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
|  6.0% |       797 KiB |     1 |  797 KiB | `Composer\Factory::createHttpDownloader`                  | `./src/Composer/Factory.php:639`                         |
|  5.9% |       777 KiB |     1 |  777 KiB | `Composer\Json\JsonFile->validateSchema`                  | `./src/Composer/Json/JsonFile.php:201`                   |
|  5.8% |       776 KiB |     1 |  776 KiB | `Composer\Json\JsonFile::validateJsonSchema`              | `./src/Composer/Json/JsonFile.php:227`                   |
|  5.0% |       662 KiB |     1 |  662 KiB | `Composer\Util\HttpDownloader->__construct`               | `./src/Composer/Util/HttpDownloader.php:69`              |
|  4.8% |       633 KiB |     1 |  633 KiB | `Composer\Factory->createDownloadManager`                 | `./src/Composer/Factory.php:506`                         |
|  3.5% |       458 KiB |     1 |  458 KiB | `Composer\Autoload\AutoloadGenerator->dump`               | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
|  3.2% |       422 KiB |     1 |  422 KiB | `Composer\Repository\RepositoryManager->createRepository` | `./src/Composer/Repository/RepositoryManager.php:124`    |
|  3.2% |       421 KiB |     1 |  421 KiB | `Composer\Repository\RepositoryFactory::createRepos`      | `./src/Composer/Repository/RepositoryFactory.php:152`    |
|  3.2% |       421 KiB |     1 |  421 KiB | `Composer\Repository\RepositoryFactory::defaultRepos`     | `./src/Composer/Repository/RepositoryFactory.php:80`     |
|  3.0% |       401 KiB |     1 |  401 KiB | `Composer\Package\Version\VersionGuesser->guessVersion`   | `./src/Composer/Package/Version/VersionGuesser.php:66`   |

##### Callers

Callers with the largest contribution to each function's total memory growth. Inlining can make caller attribution imprecise.

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

|     % | Memory growth | Calls | Caller                                             | Location                                     |
| ----: | ------------: | ----: | -------------------------------------------------- | -------------------------------------------- |
| 22.1% |      1.96 MiB |    31 | `Composer\Console\Application->getDefaultCommands` | `./src/Composer/Console/Application.php:598` |
|  7.8% |       707 KiB |    11 | `Composer\Factory->createComposer`                 | `./src/Composer/Factory.php:284`             |
|  6.9% |       630 KiB |    13 | `Composer\Factory->createDownloadManager`          | `./src/Composer/Factory.php:506`             |
|  6.4% |       578 KiB |     3 | `Composer\Util\HttpDownloader->__construct`        | `./src/Composer/Util/HttpDownloader.php:69`  |
|  5.6% |       506 KiB |     4 | `{main}`                                           | `./bin/composer:1`                           |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|  % | Memory growth | Calls | Caller                                     | Location                                |
| -: | ------------: | ----: | ------------------------------------------ | --------------------------------------- |
|  — |             — |   229 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

|      % | Memory growth | Calls | Caller   | Location           |
| -----: | ------------: | ----: | -------- | ------------------ |
| 100.0% |      8.52 MiB |     1 | `{main}` | `./bin/composer:1` |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

|     % | Memory growth | Calls | Caller                              | Location                                     |
| ----: | ------------: | ----: | ----------------------------------- | -------------------------------------------- |
| 99.9% |      8.25 MiB |     1 | `Composer\Console\Application->run` | `./src/Composer/Console/Application.php:142` |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

|     % | Memory growth | Calls | Caller                                       | Location                                       |
| ----: | ------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 99.7% |      8.07 MiB |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

|     % | Memory growth | Calls | Caller                                | Location                                     |
| ----: | ------------: | ----: | ------------------------------------- | -------------------------------------------- |
| 99.9% |      5.27 MiB |     1 | `Composer\Console\Application->doRun` | `./src/Composer/Console/Application.php:151` |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

|     % | Memory growth | Calls | Caller                                                | Location                                       |
| ----: | ------------: | ----: | ----------------------------------------------------- | ---------------------------------------------- |
| 99.7% |      5.19 MiB |     1 | `Symfony\Component\Console\Application->doRunCommand` | `./vendor/symfony/console/Application.php:990` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

|      % | Memory growth | Calls | Caller                                         | Location                                       |
| -----: | ------------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 100.0% |      5.19 MiB |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:284`)

|     % | Memory growth | Calls | Caller                                   | Location                         |
| ----: | ------------: | ----: | ---------------------------------------- | -------------------------------- |
| 99.5% |      4.88 MiB |     1 | `Composer\Factory::create`               | `./src/Composer/Factory.php:617` |
|     — |             — |     1 | `Composer\Factory->createGlobalComposer` | `./src/Composer/Factory.php:487` |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

|      % | Memory growth | Calls | Caller                                           | Location                                           |
| -----: | ------------: | ----: | ------------------------------------------------ | -------------------------------------------------- |
| 100.0% |      4.88 MiB |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

|     % | Memory growth | Calls | Caller                                      | Location                                     |
| ----: | ------------: | ----: | ------------------------------------------- | -------------------------------------------- |
| 99.9% |      4.87 MiB |     1 | `Composer\Console\Application->getComposer` | `./src/Composer/Console/Application.php:539` |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

|      % | Memory growth | Calls | Caller                                     | Location                                     |
| -----: | ------------: | ----: | ------------------------------------------ | -------------------------------------------- |
| 100.0% |      4.87 MiB |     1 | `Composer\Command\BaseCommand->initialize` | `./src/Composer/Command/BaseCommand.php:221` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:539`)

|      % | Memory growth | Calls | Caller                                      | Location                                     |
| -----: | ------------: | ----: | ------------------------------------------- | -------------------------------------------- |
| 100.0% |      4.87 MiB |     1 | `Composer\Command\BaseCommand->tryComposer` | `./src/Composer/Command/BaseCommand.php:122` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

|     % | Memory growth | Calls | Caller                                         | Location                                       |
| ----: | ------------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| 99.7% |      2.53 MiB |     2 | `Composer\Console\Application->doRun`          | `./src/Composer/Console/Application.php:151`   |
|  0.3% |      6.64 KiB |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

|      % | Memory growth | Calls | Caller                                        | Location                                       |
| -----: | ------------: | ----: | --------------------------------------------- | ---------------------------------------------- |
| 100.0% |      2.52 MiB |     3 | `Symfony\Component\Console\Application->find` | `./vendor/symfony/console/Application.php:671` |
|      — |             — |    34 | `Symfony\Component\Console\Application->add`  | `./vendor/symfony/console/Application.php:523` |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:598`)

|     % | Memory growth | Calls | Caller                                        | Location                                        |
| ----: | ------------: | ----: | --------------------------------------------- | ----------------------------------------------- |
| 99.6% |      2.47 MiB |     1 | `Symfony\Component\Console\Application->init` | `./vendor/symfony/console/Application.php:1290` |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

|     % | Memory growth | Calls | Caller                             | Location                         |
| ----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 99.9% |      1.25 MiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284` |

###### `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`)

|     % | Memory growth | Calls | Caller                                      | Location                                            |
| ----: | ------------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| 36.6% |       292 KiB |     1 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |

###### `Composer\Factory::createHttpDownloader` (`./src/Composer/Factory.php:639`)

|     % | Memory growth | Calls | Caller                             | Location                         |
| ----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 99.9% |       796 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284` |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

|      % | Memory growth | Calls | Caller                             | Location                         |
| -----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% |       777 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

|      % | Memory growth | Calls | Caller                                   | Location                               |
| -----: | ------------: | ----: | ---------------------------------------- | -------------------------------------- |
| 100.0% |       776 KiB |     1 | `Composer\Json\JsonFile->validateSchema` | `./src/Composer/Json/JsonFile.php:201` |

###### `Composer\Util\HttpDownloader->__construct` (`./src/Composer/Util/HttpDownloader.php:69`)

|     % | Memory growth | Calls | Caller                                   | Location                         |
| ----: | ------------: | ----: | ---------------------------------------- | -------------------------------- |
| 99.9% |       661 KiB |     1 | `Composer\Factory::createHttpDownloader` | `./src/Composer/Factory.php:639` |

###### `Composer\Pcre\Preg::match` (`./vendor/composer/pcre/src/Preg.php:29`)

|     % | Memory growth | Calls | Caller                                  | Location                                  |
| ----: | ------------: | ----: | --------------------------------------- | ----------------------------------------- |
| 93.7% |       613 KiB | 2,084 | `Composer\Pcre\Preg::matchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:52`  |
|  6.3% |        41 KiB |   238 | `Composer\Pcre\Preg::isMatch`           | `./vendor/composer/pcre/src/Preg.php:289` |

###### `JsonSchema\Validator->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`)

|     % | Memory growth | Calls | Caller                                       | Location                               |
| ----: | ------------: | ----: | -------------------------------------------- | -------------------------------------- |
| 99.8% |       637 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227` |

###### `JsonSchema\Validator->validate` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`)

|      % | Memory growth | Calls | Caller                        | Location                                                             |
| -----: | ------------: | ----: | ----------------------------- | -------------------------------------------------------------------- |
| 100.0% |       638 KiB |     1 | `JsonSchema\Validator->check` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76` |

###### `Composer\Factory->createDownloadManager` (`./src/Composer/Factory.php:506`)

|      % | Memory growth | Calls | Caller                             | Location                         |
| -----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% |       633 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284` |

###### `Composer\Pcre\Preg::matchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:52`)

|     % | Memory growth | Calls | Caller                                    | Location                                  |
| ----: | ------------: | ----: | ----------------------------------------- | ----------------------------------------- |
| 60.1% |       375 KiB | 2,084 | `Composer\Pcre\Preg::isMatchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:304` |

###### `JsonSchema\Constraints\Constraint->checkUndefined` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`)

|      % | Memory growth | Calls | Caller                                                        | Location                                                                                 |
| -----: | ------------: | ----: | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 100.0% |       547 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint->check`              | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`  |
|      — |             — |    44 | `JsonSchema\Constraints\ObjectConstraint->validateProperties` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php:135` |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

|     % | Memory growth | Calls | Caller                           | Location                                                             |
| ----: | ------------: | ----: | -------------------------------- | -------------------------------------------------------------------- |
| 99.9% |       547 KiB |     1 | `JsonSchema\Validator->validate` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39` |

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
|  0.1% |         392 B |     4 | `Composer\Semver\VersionParser->normalize`                              | `./vendor/composer/semver/src/VersionParser.php:103`                       |

###### `Composer\Package\Version\VersionGuesser->guessVersion` (`./src/Composer/Package/Version/VersionGuesser.php:66`)

|     % | Memory growth | Calls | Caller                                            | Location                                                 |
| ----: | ------------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| 99.7% |       400 KiB |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |

###### `Composer\Pcre\Preg::isMatchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:304`)

|     % | Memory growth | Calls | Caller                                                        | Location                                                              |
| ----: | ------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| 50.0% |       188 KiB | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->match`            | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`    |
|  5.4% |      20.3 KiB |   173 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:574`                              |
|  1.3% |       4.8 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |
|  0.1% |         360 B |     1 | `Composer\Json\JsonFile::detectIndenting`                     | `./src/Composer/Json/JsonFile.php:380`                                |

###### `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` (`./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`)

|     % | Memory growth | Calls | Caller   | Location         |
| ----: | ------------: | ----: | -------- | ---------------- |
| 88.9% |       333 KiB |    40 | `next`   | `FilterIterator` |
| 11.1% |      41.7 KiB |     4 | `rewind` | `FilterIterator` |

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

|     % | Memory growth | Calls | Caller                                                           | Location                                                  |
| ----: | ------------: | ----: | ---------------------------------------------------------------- | --------------------------------------------------------- |
| 78.7% |       294 KiB |    30 | `Composer\Console\Application->getDefaultCommands`               | `./src/Composer/Console/Application.php:598`              |
| 10.2% |        38 KiB |     3 | `Symfony\Component\Console\Application->getDefaultCommands`      | `./vendor/symfony/console/Application.php:1115`           |
|  0.7% |      2.64 KiB |     1 | `Symfony\Component\Console\Command\CompleteCommand->__construct` | `./vendor/symfony/console/Command/CompleteCommand.php:41` |

###### `file_get_contents` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                | Location                                                                                  |
| ----: | ------------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 79.3% |       220 KiB |     1 | `Composer\CaBundle\CaBundle::validateCaFile`          | `./vendor/composer/ca-bundle/src/CaBundle.php:161`                                        |
| 20.2% |        56 KiB |     1 | `JsonSchema\Uri\Retrievers\FileGetContents->retrieve` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php:28` |
|  0.1% |         384 B |     6 | `Composer\Util\Silencer::call`                        | `./src/Composer/Util/Silencer.php:63`                                                     |
|  0.1% |         256 B |     1 | `Composer\Console\Application->doRun`                 | `./src/Composer/Console/Application.php:151`                                              |
|  0.1% |         256 B |     1 | `Composer\Factory->createComposer`                    | `./src/Composer/Factory.php:284`                                                          |

###### `json_decode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                    | Location                                                                     |
| ----: | ------------: | ----: | ----------------------------------------- | ---------------------------------------------------------------------------- |
| 97.8% |       235 KiB |     1 | `JsonSchema\Uri\UriRetriever->loadSchema` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php:201` |
|  1.1% |      2.63 KiB |     2 | `Composer\Json\JsonFile::parseJson`       | `./src/Composer/Json/JsonFile.php:334`                                       |
|  0.6% |      1.39 KiB |     1 | `Composer\Json\JsonFile->validateSchema`  | `./src/Composer/Json/JsonFile.php:201`                                       |
|  0.5% |      1.31 KiB |     1 | `Composer\Console\Application->doRun`     | `./src/Composer/Console/Application.php:151`                                 |

###### `preg_match_all` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                               | Location                                                     |
| ----: | ------------: | ----: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| 61.0% |       129 KiB |    50 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |
| 39.0% |      82.4 KiB |    82 | `Composer\Pcre\Preg::matchAll`                                       | `./vendor/composer/pcre/src/Preg.php:88`                     |

###### `explode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                        | Location                                                                      |
| ----: | ------------: | ----: | ------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 45.6% |      68.1 KiB |   173 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:574`                                      |
| 27.9% |      41.7 KiB |   194 | `Symfony\Component\Console\Input\InputDefinition->addOption`  | `./vendor/symfony/console/Input/InputDefinition.php:229`                      |
| 12.6% |      18.8 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286`         |
|  6.8% |      10.1 KiB |    25 | `JsonSchema\Entity\JsonPointer->__construct`                  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:37` |
|  4.6% |      6.84 KiB |    23 | `JsonSchema\Entity\JsonPointer->decodePropertyPaths`          | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:55` |

###### `substr` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                               | Location                                                          |
| ----: | ------------: | ----: | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 46.8% |      65.1 KiB | 1,640 | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                   | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |
| 26.5% |      36.9 KiB |   678 | `Composer\Autoload\ClassLoader->findFileWithExtension`               | `./vendor/composer/ClassLoader.php:492`                           |
| 10.5% |      14.6 KiB |   150 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`      |
|  8.3% |      11.6 KiB |   134 | `Composer\Util\Filesystem->normalizePath`                            | `./src/Composer/Util/Filesystem.php:574`                          |
|  3.3% |      4.65 KiB |    78 | `Composer\Util\Filesystem->findShortestPath`                         | `./src/Composer/Util/Filesystem.php:442`                          |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                  | Location                                                         |
| -----: | ------------: | ----: | ------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |       134 KiB |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29` |

###### `fread` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                    | Location                                           |
| -----: | ------------: | ----: | --------------------------------------------------------- | -------------------------------------------------- |
| 100.0% |       129 KiB |    30 | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102` |

###### `sprintf` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                               | Location                                             |
| ----: | ------------: | ----: | ---------------------------------------------------- | ---------------------------------------------------- |
| 43.2% |      31.3 KiB |   100 | `Symfony\Component\Console\Color->set`               | `./vendor/symfony/console/Color.php:75`              |
| 43.2% |      31.3 KiB |   100 | `Symfony\Component\Console\Color->unset`             | `./vendor/symfony/console/Color.php:94`              |
| 11.1% |         8 KiB |     1 | `Composer\Autoload\AutoloadGenerator->getStaticFile` | `./src/Composer/Autoload/AutoloadGenerator.php:1120` |
|  0.4% |         320 B |     1 | `Composer\CaBundle\CaBundle::isDir`                  | `./vendor/composer/ca-bundle/src/CaBundle.php:276`   |
|  0.4% |         320 B |     1 | `Composer\CaBundle\CaBundle::isFile`                 | `./vendor/composer/ca-bundle/src/CaBundle.php:261`   |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Caller                                                    | Location                                                              |
| ----: | ------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| 59.9% |      25.9 KiB |     3 | `next`                                                    | `FilterIterator`                                                      |
| 38.2% |      16.5 KiB |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `implode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                        | Location                                                              |
| ----: | ------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| 49.0% |        14 KiB |   173 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:574`                              |
| 13.9% |      3.98 KiB |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |
| 13.5% |      3.88 KiB |   100 | `Symfony\Component\Console\Color->unset`                      | `./vendor/symfony/console/Color.php:94`                               |
| 13.1% |      3.75 KiB |   100 | `Symfony\Component\Console\Color->set`                        | `./vendor/symfony/console/Color.php:75`                               |
|  5.2% |       1.5 KiB |     2 | `Composer\Util\StreamContextFactory::getTlsDefaults`          | `./src/Composer/Util/StreamContextFactory.php:138`                    |

###### `proc_open` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                                | Location                                    |
| ----: | ------------: | ----: | ----------------------------------------------------- | ------------------------------------------- |
| 91.3% |      24.8 KiB |     8 | `Symfony\Component\Process\Process->start`            | `./vendor/symfony/process/Process.php:298`  |
|  8.7% |      2.36 KiB |     2 | `Symfony\Component\Console\Terminal::readFromProcess` | `./vendor/symfony/console/Terminal.php:148` |

###### `proc_get_status` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                            | Location                                    |
| -----: | ------------: | ----: | ------------------------------------------------- | ------------------------------------------- |
| 100.0% |      25.4 KiB |    26 | `Symfony\Component\Process\Process->updateStatus` | `./vendor/symfony/process/Process.php:1340` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Memory growth | Calls | Caller                                                                      | Location                                                              |
| -----: | ------------: | ----: | --------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 100.0% |      25.2 KiB |     3 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->getChildren` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:111` |

###### `getenv` (`<unknown>`)

|     % | Memory growth | Calls | Caller                                             | Location                                                     |
| ----: | ------------: | ----: | -------------------------------------------------- | ------------------------------------------------------------ |
| 99.9% |      23.7 KiB |     8 | `Symfony\Component\Process\Process->getDefaultEnv` | `./vendor/symfony/process/Process.php:1659`                  |
|  0.1% |          32 B |     1 | `Composer\XdebugHandler\XdebugHandler->check`      | `./vendor/composer/xdebug-handler/src/XdebugHandler.php:138` |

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
| 92.1% |      17.7 KiB |   218 | `Composer\Util\Filesystem->findShortestPath`            | `./src/Composer/Util/Filesystem.php:442`          |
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
| 89.3% |      8.52 MiB |     1 | `Composer\Console\Application->run`                 | `./src/Composer/Console/Application.php:142`                |
|  5.2% |       506 KiB |     4 | `Composer\Autoload\ClassLoader->loadClass`          | `./vendor/composer/ClassLoader.php:423`                     |
|  3.0% |       296 KiB |     1 | `Composer\Console\Application->__construct`         | `./src/Composer/Console/Application.php:91`                 |
|  1.4% |       133 KiB |     1 | `require`                                           | `./src/bootstrap.php:1`                                     |
|  1.1% |       103 KiB |     1 | `Composer\XdebugHandler\XdebugHandler->__construct` | `./vendor/composer/xdebug-handler/src/XdebugHandler.php:84` |

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

|    % | Memory growth | Calls | Callee                                    | Location                                |
| ---: | ------------: | ----: | ----------------------------------------- | --------------------------------------- |
| 0.5% |        50 KiB |   230 | `Composer\Autoload\ClassLoader->findFile` | `./vendor/composer/ClassLoader.php:442` |
|    — |             — |   229 | `(anonymous)`                             | `./vendor/composer/ClassLoader.php:575` |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|    % | Memory growth | Calls | Callee    | Location                                                |
| ---: | ------------: | ----: | --------- | ------------------------------------------------------- |
| 0.1% |      9.53 KiB |     1 | `include` | `./src/Composer/Command/ProhibitsCommand.php:1`         |
| 0.1% |      9.05 KiB |     1 | `include` | `./src/Composer/Command/RequireCommand.php:1`           |
| 0.1% |      8.24 KiB |     1 | `include` | `./src/Composer/Command/ShowCommand.php:1`              |
| 0.1% |      6.94 KiB |     1 | `include` | `./src/Composer/Package/CompletePackageInterface.php:1` |
| 0.1% |      6.91 KiB |     1 | `include` | `./src/Composer/Package/RootPackageInterface.php:1`     |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

|     % | Memory growth | Calls | Callee                                       | Location                                       |
| ----: | ------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| 96.9% |      8.25 MiB |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |
|  1.7% |       145 KiB |     1 | `Composer\Factory::createOutput`             | `./src/Composer/Factory.php:262`               |
|  1.5% |       129 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`   | `./vendor/composer/ClassLoader.php:423`        |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

|     % | Memory growth | Calls | Callee                                                   | Location                                          |
| ----: | ------------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
| 97.8% |      8.07 MiB |     1 | `Composer\Console\Application->doRun`                    | `./src/Composer/Console/Application.php:151`      |
|  1.7% |       144 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`               | `./vendor/composer/ClassLoader.php:423`           |
|  0.5% |      40.8 KiB |     1 | `Symfony\Component\Console\Input\ArgvInput->__construct` | `./vendor/symfony/console/Input/ArgvInput.php:46` |
| <0.1% |      1.48 KiB |     1 | `Symfony\Component\Console\Application->configureIO`     | `./vendor/symfony/console/Application.php:925`    |
| <0.1% |         256 B |     2 | `set_exception_handler`                                  | `<unknown>`                                       |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

|     % | Memory growth | Calls | Callee                                                          | Location                                           |
| ----: | ------------: | ----: | --------------------------------------------------------------- | -------------------------------------------------- |
| 65.1% |      5.27 MiB |     1 | `Symfony\Component\Console\Application->doRun`                  | `./vendor/symfony/console/Application.php:220`     |
| 31.2% |      2.53 MiB |     2 | `Symfony\Component\Console\Application->find`                   | `./vendor/symfony/console/Application.php:671`     |
|  3.6% |       297 KiB |     5 | `Composer\Autoload\ClassLoader->loadClass`                      | `./vendor/composer/ClassLoader.php:423`            |
| <0.1% |      2.25 KiB |     6 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304` |
| <0.1% |      1.31 KiB |     1 | `json_decode`                                                   | `<unknown>`                                        |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

|     % | Memory growth | Calls | Callee                                                          | Location                                           |
| ----: | ------------: | ----: | --------------------------------------------------------------- | -------------------------------------------------- |
| 98.4% |      5.19 MiB |     1 | `Symfony\Component\Console\Application->doRunCommand`           | `./vendor/symfony/console/Application.php:990`     |
|  1.3% |      72.3 KiB |     1 | `Symfony\Component\Console\Input\Input->bind`                   | `./vendor/symfony/console/Input/Input.php:49`      |
|  0.1% |      6.64 KiB |     1 | `Symfony\Component\Console\Application->find`                   | `./vendor/symfony/console/Application.php:671`     |
|  0.1% |      4.42 KiB |     1 | `Symfony\Component\Console\Application->getDefinition`          | `./vendor/symfony/console/Application.php:343`     |
| <0.1% |         640 B |     2 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304` |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

|     % | Memory growth | Calls | Callee                                                                  | Location                                            |
| ----: | ------------: | ----: | ----------------------------------------------------------------------- | --------------------------------------------------- |
| 93.7% |      4.88 MiB |     1 | `Composer\Command\BaseCommand->initialize`                              | `./src/Composer/Command/BaseCommand.php:221`        |
|  6.2% |       333 KiB |     1 | `Composer\Command\DumpAutoloadCommand->execute`                         | `./src/Composer/Command/DumpAutoloadCommand.php:57` |
|  0.1% |      3.98 KiB |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359`  |
| <0.1% |         496 B |     1 | `Symfony\Component\Console\Input\Input->bind`                           | `./vendor/symfony/console/Input/Input.php:49`       |
| <0.1% |         232 B |     1 | `Symfony\Component\Console\Input\Input->validate`                       | `./vendor/symfony/console/Input/Input.php:66`       |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

|      % | Memory growth | Calls | Callee                                                    | Location                                            |
| -----: | ------------: | ----: | --------------------------------------------------------- | --------------------------------------------------- |
| 100.0% |      5.19 MiB |     1 | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`  |
|  <0.1% |         592 B |     1 | `Symfony\Component\Console\Helper\HelperSet->getIterator` | `./vendor/symfony/console/Helper/HelperSet.php:104` |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:284`)

|     % | Memory growth | Calls | Callee                                            | Location                                                 |
| ----: | ------------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| 25.6% |      1.25 MiB |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
| 15.9% |       796 KiB |     1 | `Composer\Factory::createHttpDownloader`          | `./src/Composer/Factory.php:639`                         |
| 15.5% |       777 KiB |     1 | `Composer\Json\JsonFile->validateSchema`          | `./src/Composer/Json/JsonFile.php:201`                   |
| 14.1% |       707 KiB |    11 | `Composer\Autoload\ClassLoader->loadClass`        | `./vendor/composer/ClassLoader.php:423`                  |
| 12.6% |       633 KiB |     1 | `Composer\Factory->createDownloadManager`         | `./src/Composer/Factory.php:506`                         |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

|     % | Memory growth | Calls | Callee                                                          | Location                                           |
| ----: | ------------: | ----: | --------------------------------------------------------------- | -------------------------------------------------- |
| 99.8% |      4.87 MiB |     1 | `Composer\Command\BaseCommand->tryComposer`                     | `./src/Composer/Command/BaseCommand.php:122`       |
|  0.1% |      3.11 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`                      | `./vendor/composer/ClassLoader.php:423`            |
| <0.1% |      1.44 KiB |     4 | `Symfony\Component\Console\Input\Input->getOption`              | `./vendor/symfony/console/Input/Input.php:147`     |
| <0.1% |      1.31 KiB |     9 | `Symfony\Component\Console\Input\Input->hasOption`              | `./vendor/symfony/console/Input/Input.php:183`     |
| <0.1% |      1.01 KiB |     3 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

|      % | Memory growth | Calls | Callee                             | Location                         |
| -----: | ------------: | ----: | ---------------------------------- | -------------------------------- |
| 100.0% |      4.88 MiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284` |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

|      % | Memory growth | Calls | Callee                                      | Location                                     |
| -----: | ------------: | ----: | ------------------------------------------- | -------------------------------------------- |
| 100.0% |      4.87 MiB |     1 | `Composer\Console\Application->getComposer` | `./src/Composer/Console/Application.php:539` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:539`)

|      % | Memory growth | Calls | Callee                     | Location                         |
| -----: | ------------: | ----: | -------------------------- | -------------------------------- |
| 100.0% |      4.87 MiB |     1 | `Composer\Factory::create` | `./src/Composer/Factory.php:617` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

|     % | Memory growth | Calls | Callee                                        | Location                                        |
| ----: | ------------: | ----: | --------------------------------------------- | ----------------------------------------------- |
| 99.3% |      2.52 MiB |     3 | `Symfony\Component\Console\Application->init` | `./vendor/symfony/console/Application.php:1290` |
|  0.3% |       8.2 KiB |   105 | `Symfony\Component\Console\Application->has`  | `./vendor/symfony/console/Application.php:592`  |
| <0.1% |         480 B |     3 | `Symfony\Component\Console\Application->get`  | `./vendor/symfony/console/Application.php:560`  |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

|     % | Memory growth | Calls | Callee                                             | Location                                       |
| ----: | ------------: | ----: | -------------------------------------------------- | ---------------------------------------------- |
| 98.2% |      2.47 MiB |     1 | `Composer\Console\Application->getDefaultCommands` | `./src/Composer/Console/Application.php:598`   |
|     — |             — |    34 | `Symfony\Component\Console\Application->add`       | `./vendor/symfony/console/Application.php:523` |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:598`)

|     % | Memory growth | Calls | Callee                                                      | Location                                          |
| ----: | ------------: | ----: | ----------------------------------------------------------- | ------------------------------------------------- |
| 78.9% |      1.96 MiB |    31 | `Composer\Autoload\ClassLoader->loadClass`                  | `./vendor/composer/ClassLoader.php:423`           |
| 11.6% |       294 KiB |    30 | `Symfony\Component\Console\Command\Command->__construct`    | `./vendor/symfony/console/Command/Command.php:99` |
|  9.4% |       240 KiB |     1 | `Symfony\Component\Console\Application->getDefaultCommands` | `./vendor/symfony/console/Application.php:1115`   |
| <0.1% |      1.09 KiB |     1 | `array_merge`                                               | `<unknown>`                                       |
| <0.1% |         128 B |     1 | `Composer\Util\Platform::getEnv`                            | `./src/Composer/Util/Platform.php:62`             |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

|     % | Memory growth | Calls | Callee                                                                 | Location                                                      |
| ----: | ------------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| 32.7% |       421 KiB |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./src/Composer/Repository/RepositoryFactory.php:80`          |
| 31.1% |       400 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessVersion`                | `./src/Composer/Package/Version/VersionGuesser.php:66`        |
| 18.1% |       232 KiB |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./src/Composer/Package/Loader/ValidatingArrayLoader.php:459` |
|  9.6% |       123 KiB |     1 | `Composer\Package\Loader\ArrayLoader->load`                            | `./src/Composer/Package/Loader/ArrayLoader.php:49`            |
|  8.5% |       109 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`                             | `./vendor/composer/ClassLoader.php:423`                       |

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
| 82.9% |       661 KiB |     1 | `Composer\Util\HttpDownloader->__construct` | `./src/Composer/Util/HttpDownloader.php:69` |
| 17.0% |       135 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`  | `./vendor/composer/ClassLoader.php:423`     |
|  0.1% |         704 B |     3 | `Composer\Config->get`                      | `./src/Composer/Config.php:279`             |
| <0.1% |          56 B |     1 | `array_replace_recursive`                   | `<unknown>`                                 |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

|     % | Memory growth | Calls | Callee                                       | Location                                 |
| ----: | ------------: | ----: | -------------------------------------------- | ---------------------------------------- |
| 99.8% |       776 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227`   |
|  0.2% |      1.39 KiB |     1 | `json_decode`                                | `<unknown>`                              |
| <0.1% |         256 B |     1 | `file_get_contents`                          | `<unknown>`                              |
| <0.1% |          40 B |     1 | `Composer\Util\Filesystem::isReadable`       | `./src/Composer/Util/Filesystem.php:670` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

|     % | Memory growth | Calls | Callee                                               | Location                                                                               |
| ----: | ------------: | ----: | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 82.1% |       637 KiB |     1 | `JsonSchema\Validator->check`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                   |
| 14.5% |       113 KiB |     1 | `JsonSchema\Constraints\BaseConstraint->__construct` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:41`  |
|  3.3% |      25.8 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`                                                |
| <0.1% |          80 B |     1 | `JsonSchema\Constraints\BaseConstraint->isValid`     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:103` |

###### `Composer\Util\HttpDownloader->__construct` (`./src/Composer/Util/HttpDownloader.php:69`)

|     % | Memory growth | Calls | Callee                                               | Location                                           |
| ----: | ------------: | ----: | ---------------------------------------------------- | -------------------------------------------------- |
| 87.4% |       578 KiB |     3 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`            |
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
| 100.0% |       638 KiB |     1 | `JsonSchema\Validator->validate` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39` |

###### `JsonSchema\Validator->validate` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`)

|     % | Memory growth | Calls | Callee                                              | Location                                                                                |
| ----: | ------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 85.7% |       547 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint->check`    | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
| 12.0% |      76.9 KiB |     1 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188`         |
|  2.2% |      14.1 KiB |     1 | `JsonSchema\SchemaStorage->addSchema`               | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`                |
| <0.1% |          48 B |     1 | `JsonSchema\SchemaStorage->getSchema`               | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112`               |

###### `Composer\Factory->createDownloadManager` (`./src/Composer/Factory.php:506`)

|     % | Memory growth | Calls | Callee                                               | Location                                            |
| ----: | ------------: | ----: | ---------------------------------------------------- | --------------------------------------------------- |
| 99.5% |       630 KiB |    13 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`             |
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
| 63.0% |       345 KiB |    45 | `JsonSchema\SchemaStorage->resolveRefSchema`        | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`                  |
| 11.2% |      61.2 KiB |    45 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188`            |
|     — |             — |    45 | `JsonSchema\Constraints\UndefinedConstraint->check` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php:34` |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

|      % | Memory growth | Calls | Callee                                              | Location                                                                           |
| -----: | ------------: | ----: | --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       547 KiB |     1 | `JsonSchema\Constraints\Constraint->checkUndefined` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119` |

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
| 16.7% |      70.3 KiB |     1 | `Composer\Repository\ComposerRepository->__construct` | `./src/Composer/Repository/ComposerRepository.php:138` |

###### `Composer\Repository\RepositoryFactory::createRepos` (`./src/Composer/Repository/RepositoryFactory.php:152`)

|     % | Memory growth | Calls | Callee                                                          | Location                                              |
| ----: | ------------: | ----: | --------------------------------------------------------------- | ----------------------------------------------------- |
| 99.9% |       421 KiB |     1 | `Composer\Repository\RepositoryManager->createRepository`       | `./src/Composer/Repository/RepositoryManager.php:124` |
| <0.1% |          32 B |     1 | `Composer\Repository\RepositoryFactory::generateRepositoryName` | `./src/Composer/Repository/RepositoryFactory.php:183` |

###### `Composer\Repository\RepositoryFactory::defaultRepos` (`./src/Composer/Repository/RepositoryFactory.php:80`)

|      % | Memory growth | Calls | Callee                                               | Location                                              |
| -----: | ------------: | ----: | ---------------------------------------------------- | ----------------------------------------------------- |
| 100.0% |       421 KiB |     1 | `Composer\Repository\RepositoryFactory::createRepos` | `./src/Composer/Repository/RepositoryFactory.php:152` |

###### `Composer\Package\Version\VersionGuesser->guessVersion` (`./src/Composer/Package/Version/VersionGuesser.php:66`)

|     % | Memory growth | Calls | Callee                                                        | Location                                                |
| ----: | ------------: | ----: | ------------------------------------------------------------- | ------------------------------------------------------- |
| 75.6% |       303 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessGitVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:128` |
| 24.2% |      97.2 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessSvnVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:388` |
|  0.1% |         544 B |     1 | `Composer\Package\Version\VersionGuesser->guessFossilVersion` | `./src/Composer/Package/Version/VersionGuesser.php:359` |
| <0.1% |          96 B |     1 | `Composer\Package\Version\VersionGuesser->guessHgVersion`     | `./src/Composer/Package/Version/VersionGuesser.php:229` |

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

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

|     % | Memory growth | Calls | Callee                                                     | Location                                              |
| ----: | ------------: | ----: | ---------------------------------------------------------- | ----------------------------------------------------- |
| 33.3% |       124 KiB |     1 | `Composer\Command\InitCommand->configure`                  | `./src/Composer/Command/InitCommand.php:51`           |
| 16.9% |      63.2 KiB |     1 | `Composer\Command\InstallCommand->configure`               | `./src/Composer/Command/InstallCommand.php:38`        |
|  8.9% |      33.3 KiB |     1 | `Symfony\Component\Console\Command\HelpCommand->configure` | `./vendor/symfony/console/Command/HelpCommand.php:35` |
|  3.0% |      11.1 KiB |     1 | `Composer\Command\UpdateCommand->configure`                | `./src/Composer/Command/UpdateCommand.php:45`         |
|  2.7% |      10.1 KiB |     1 | `Composer\Command\ShowCommand->configure`                  | `./src/Composer/Command/ShowCommand.php:78`           |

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

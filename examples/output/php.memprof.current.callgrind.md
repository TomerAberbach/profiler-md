# Retained heap and retained block profile

Retained 7.82 MiB and recorded 35,420 retained blocks.

| Category         |     % |     Size | Retained blocks |
| ---------------- | ----: | -------: | --------------: |
| Third-party      | 90.7% | 7.09 MiB |          30,877 |
| Ours             |  5.5% |  440 KiB |           1,598 |
| Standard library |  3.7% |  295 KiB |           2,833 |
| Native           |  0.2% | 13.3 KiB |             112 |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-php-workload/`.

`—` stands for an unrecorded number of calls or a recursive call's cost, which may be overcounted.

## Retained heap

### Hottest functions

#### Self size

Functions with the most bytes retained within the function body, excluding callees.

|     % |     Size | Calls |     Mean | Function                                                              | Location                                                                                |
| ----: | -------: | ----: | -------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 87.0% |  6.8 MiB |   225 |   31 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                        |
|  2.9% |  232 KiB |     5 | 46.4 KiB | `json_decode`                                                         | `<unknown>`                                                                             |
|  0.8% |   68 KiB |     1 |   68 KiB | `include`                                                             | `./composer/src/Composer/Command/BumpCommand.php`                                       |
|  0.8% | 67.1 KiB |     1 | 67.1 KiB | `Composer\Autoload\AutoloadGenerator::getStaticFile`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                                |
|  0.8% |   64 KiB |     3 | 21.3 KiB | `Composer\EventDispatcher\EventDispatcher::dispatch`                  | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`                           |
|  0.8% |   64 KiB |     2 |   32 KiB | `JsonSchema\Constraints\Constraint::checkString`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|  0.7% | 52.8 KiB |    13 | 4.06 KiB | `file_get_contents`                                                   | `<unknown>`                                                                             |
|  0.4% | 33.1 KiB | 1,061 |     32 B | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |
|  0.4% | 33.1 KiB |     1 | 33.1 KiB | `ComposerAutoloaderInitComposerPhar1724333316::loadClassLoader`       | `./composer/vendor/composer/autoload_real.php`                                          |
|  0.4% | 32.9 KiB |   284 |    119 B | `Symfony\Component\Console\Input\InputDefinition::addOption`          | `./composer/vendor/symfony/console/Input/InputDefinition.php`                           |
|  0.3% | 27.1 KiB |     1 | 27.1 KiB | `require`                                                             | `./composer/vendor/react/promise/src/functions_include.php`                             |
|  0.3% | 23.6 KiB |     1 | 23.6 KiB | `ComposerAutoloaderInitComposerPhar1724333316::getLoader`             | `./composer/vendor/composer/autoload_real.php`                                          |
|  0.2% | 13.3 KiB |     — |        — | `root`                                                                | `<unknown>`                                                                             |
|  0.1% | 10.6 KiB |    10 | 1.06 KiB | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `./composer/vendor/composer/autoload_real.php:35`                                       |
|  0.1% | 9.48 KiB |     1 | 9.48 KiB | `Composer\Console\Application::getDefaultCommands`                    | `./composer/src/Composer/Console/Application.php`                                       |
|  0.1% | 9.18 KiB |    34 |    276 B | `Symfony\Component\Console\Input\InputDefinition::addArgument`        | `./composer/vendor/symfony/console/Input/InputDefinition.php`                           |
|  0.1% | 9.05 KiB |     1 | 9.05 KiB | `include`                                                             | `./composer/src/Composer/Package/RootPackage.php`                                       |
|  0.1% | 8.95 KiB |     1 | 8.95 KiB | `include`                                                             | `./composer/src/Composer/Package/CompletePackage.php`                                   |
|  0.1% | 7.13 KiB |     1 | 7.13 KiB | `include`                                                             | `./composer/src/Composer/Command/RequireCommand.php`                                    |
|  0.1% | 7.11 KiB |     1 | 7.11 KiB | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-grapheme/bootstrap.php`                        |

##### Categories

Categories accounting for at least 1.0% of self size.

###### Third-party

|     % |     Size | Calls |     Mean | Function                                                              | Location                                                                                |
| ----: | -------: | ----: | -------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 87.0% |  6.8 MiB |   225 |   31 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                        |
|  0.8% |   64 KiB |     2 |   32 KiB | `JsonSchema\Constraints\Constraint::checkString`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|  0.4% | 33.1 KiB | 1,061 |     32 B | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |
|  0.4% | 33.1 KiB |     1 | 33.1 KiB | `ComposerAutoloaderInitComposerPhar1724333316::loadClassLoader`       | `./composer/vendor/composer/autoload_real.php`                                          |
|  0.4% | 32.9 KiB |   284 |    119 B | `Symfony\Component\Console\Input\InputDefinition::addOption`          | `./composer/vendor/symfony/console/Input/InputDefinition.php`                           |
|  0.3% | 27.1 KiB |     1 | 27.1 KiB | `require`                                                             | `./composer/vendor/react/promise/src/functions_include.php`                             |
|  0.3% | 23.6 KiB |     1 | 23.6 KiB | `ComposerAutoloaderInitComposerPhar1724333316::getLoader`             | `./composer/vendor/composer/autoload_real.php`                                          |
|  0.1% | 10.6 KiB |    10 | 1.06 KiB | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `./composer/vendor/composer/autoload_real.php:35`                                       |
|  0.1% | 9.18 KiB |    34 |    276 B | `Symfony\Component\Console\Input\InputDefinition::addArgument`        | `./composer/vendor/symfony/console/Input/InputDefinition.php`                           |
|  0.1% | 7.11 KiB |     1 | 7.11 KiB | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-grapheme/bootstrap.php`                        |
|  0.1% | 5.37 KiB |     1 | 5.37 KiB | `include`                                                             | `./composer/vendor/autoload.php`                                                        |
|  0.1% | 5.05 KiB |    34 |    152 B | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                                 |
|  0.1% | 4.33 KiB |     1 | 4.33 KiB | `include`                                                             | `./composer/vendor/symfony/console/Command/HelpCommand.php`                             |
| <0.1% |    3 KiB |    20 |    153 B | `Symfony\Component\Console\Output\BufferedOutput::doWrite`            | `./composer/vendor/symfony/console/Output/BufferedOutput.php`                           |
| <0.1% | 2.76 KiB |    19 |    149 B | `JsonSchema\Entity\JsonPointer::__toString`                           | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php`     |
| <0.1% | 2.55 KiB |    34 |   76.9 B | `Symfony\Component\Console\Application::add`                          | `./composer/vendor/symfony/console/Application.php`                                     |
| <0.1% | 2.33 KiB |     1 | 2.33 KiB | `Composer\ClassMapGenerator\PhpFileCleaner::setTypeConfig`            | `./composer/vendor/composer/class-map-generator/src/PhpFileCleaner.php`                 |
| <0.1% | 1.77 KiB |     1 | 1.77 KiB | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-normalizer/bootstrap.php`                      |
| <0.1% |  1.7 KiB |     1 |  1.7 KiB | `include`                                                             | `./composer/vendor/symfony/process/Pipes/UnixPipes.php`                                 |
| <0.1% | 1.37 KiB |     1 | 1.37 KiB | `include`                                                             | `./composer/vendor/symfony/console/Input/ArrayInput.php`                                |

###### Ours

|    % |     Size | Calls |     Mean | Function                                             | Location                                                       |
| ---: | -------: | ----: | -------: | ---------------------------------------------------- | -------------------------------------------------------------- |
| 0.8% |   68 KiB |     1 |   68 KiB | `include`                                            | `./composer/src/Composer/Command/BumpCommand.php`              |
| 0.8% | 67.1 KiB |     1 | 67.1 KiB | `Composer\Autoload\AutoloadGenerator::getStaticFile` | `./composer/src/Composer/Autoload/AutoloadGenerator.php`       |
| 0.8% |   64 KiB |     3 | 21.3 KiB | `Composer\EventDispatcher\EventDispatcher::dispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`  |
| 0.1% | 9.48 KiB |     1 | 9.48 KiB | `Composer\Console\Application::getDefaultCommands`   | `./composer/src/Composer/Console/Application.php`              |
| 0.1% | 9.05 KiB |     1 | 9.05 KiB | `include`                                            | `./composer/src/Composer/Package/RootPackage.php`              |
| 0.1% | 8.95 KiB |     1 | 8.95 KiB | `include`                                            | `./composer/src/Composer/Package/CompletePackage.php`          |
| 0.1% | 7.13 KiB |     1 | 7.13 KiB | `include`                                            | `./composer/src/Composer/Command/RequireCommand.php`           |
| 0.1% | 7.02 KiB |     1 | 7.02 KiB | `include`                                            | `./composer/src/Composer/Command/InitCommand.php`              |
| 0.1% | 6.89 KiB |     1 | 6.89 KiB | `include`                                            | `./composer/src/Composer/Command/ShowCommand.php`              |
| 0.1% | 6.86 KiB |     1 | 6.86 KiB | `include`                                            | `./composer/src/Composer/Command/DependsCommand.php`           |
| 0.1% | 6.86 KiB |     1 | 6.86 KiB | `include`                                            | `./composer/src/Composer/Command/ProhibitsCommand.php`         |
| 0.1% | 6.63 KiB |     1 | 6.63 KiB | `include`                                            | `./composer/src/Composer/Console/Application.php`              |
| 0.1% | 5.34 KiB |     1 | 5.34 KiB | `include`                                            | `./composer/src/Composer/Package/RootPackageInterface.php`     |
| 0.1% | 5.33 KiB |     1 | 5.33 KiB | `include`                                            | `./composer/src/Composer/Package/CompletePackageInterface.php` |
| 0.1% | 4.36 KiB |     1 | 4.36 KiB | `include`                                            | `./composer/src/Composer/Command/CreateProjectCommand.php`     |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                            | `./composer/src/Composer/Command/AboutCommand.php`             |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                            | `./composer/src/Composer/Command/HomeCommand.php`              |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                            | `./composer/src/Composer/Command/InstallCommand.php`           |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                            | `./composer/src/Composer/Command/OutdatedCommand.php`          |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                            | `./composer/src/Composer/Command/ReinstallCommand.php`         |

###### Standard library

|     % |     Size |  Calls |     Mean | Function                     | Location        |
| ----: | -------: | -----: | -------: | ---------------------------- | --------------- |
|  2.9% |  232 KiB |      5 | 46.4 KiB | `json_decode`                | `<unknown>`     |
|  0.7% | 52.8 KiB |     13 | 4.06 KiB | `file_get_contents`          | `<unknown>`     |
| <0.1% | 1.59 KiB |  3,317 |   0.49 B | `implode`                    | `<unknown>`     |
| <0.1% |    983 B |  3,422 |  0.287 B | `explode`                    | `<unknown>`     |
| <0.1% |    768 B |      8 |     96 B | `putenv`                     | `<unknown>`     |
| <0.1% |    752 B |      3 |    251 B | `array_replace_recursive`    | `<unknown>`     |
| <0.1% |    718 B |      1 |    718 B | `date_default_timezone_get`  | `<unknown>`     |
| <0.1% |    479 B | 31,904 |  0.015 B | `substr`                     | `<unknown>`     |
| <0.1% |    471 B |     21 |   22.4 B | `fopen`                      | `<unknown>`     |
| <0.1% |    432 B |     13 |   33.2 B | `array_unshift`              | `<unknown>`     |
| <0.1% |    408 B |      2 |    204 B | `spl_autoload_register`      | `<unknown>`     |
| <0.1% |    384 B |      3 |    128 B | `bind`                       | `Closure`       |
| <0.1% |    384 B |  1,376 |  0.279 B | `preg_match_all`             | `<unknown>`     |
| <0.1% |    368 B |      9 |   40.9 B | `create`                     | `WeakReference` |
| <0.1% |    344 B |  3,228 |  0.107 B | `preg_replace_callback`      | `<unknown>`     |
| <0.1% |    328 B |      1 |    328 B | `register_shutdown_function` | `<unknown>`     |
| <0.1% |    320 B |     31 |   10.3 B | `set_error_handler`          | `<unknown>`     |
| <0.1% |    256 B |      2 |    128 B | `set_exception_handler`      | `<unknown>`     |
| <0.1% |    216 B |     33 |   6.55 B | `array_map`                  | `<unknown>`     |
| <0.1% |    216 B |      5 |   43.2 B | `array_push`                 | `<unknown>`     |

#### Total size

Functions with the most bytes retained within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

|      % |     Size | Calls |     Mean | Function                                                              | Location                                                       |
| -----: | -------: | ----: | -------: | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| 100.0% | 7.82 MiB |     — |        — | `root`                                                                | `<unknown>`                                                    |
|  99.8% | 7.81 MiB |     1 | 7.81 MiB | `main`                                                                | `./profile-memory.php`                                         |
|  90.1% | 7.05 MiB |     1 | 7.05 MiB | `Composer\Console\Application::run`                                   | `./composer/src/Composer/Console/Application.php`              |
|  90.1% | 7.05 MiB |     1 | 7.05 MiB | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`            |
|  90.1% | 7.05 MiB |     1 | 7.05 MiB | `Composer\Console\Application::doRun`                                 | `./composer/src/Composer/Console/Application.php`              |
|  89.8% | 7.03 MiB |   226 | 31.8 KiB | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`                   |
|  88.8% | 6.95 MiB |   225 | 31.6 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`               |
|  59.8% | 4.68 MiB |     1 | 4.68 MiB | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`            |
|  59.7% | 4.67 MiB |     1 | 4.67 MiB | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`            |
|  59.7% | 4.67 MiB |     1 | 4.67 MiB | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php`        |
|  55.6% | 4.35 MiB |     1 | 4.35 MiB | `Composer\Command\BaseCommand::initialize`                            | `./composer/src/Composer/Command/BaseCommand.php`              |
|  55.6% | 4.35 MiB |     1 | 4.35 MiB | `Composer\Command\BaseCommand::tryComposer`                           | `./composer/src/Composer/Command/BaseCommand.php`              |
|  55.6% | 4.35 MiB |     1 | 4.35 MiB | `Composer\Console\Application::getComposer`                           | `./composer/src/Composer/Console/Application.php`              |
|  55.6% | 4.35 MiB |     1 | 4.35 MiB | `Composer\Factory::create`                                            | `./composer/src/Composer/Factory.php`                          |
|  55.6% | 4.35 MiB |     2 | 2.17 MiB | `Composer\Factory::createComposer`                                    | `./composer/src/Composer/Factory.php`                          |
|  24.2% |  1.9 MiB |     3 |  647 KiB | `Symfony\Component\Console\Application::find`                         | `./composer/vendor/symfony/console/Application.php`            |
|  24.2% |  1.9 MiB |   148 | 13.1 KiB | `Symfony\Component\Console\Application::init`                         | `./composer/vendor/symfony/console/Application.php`            |
|  23.8% | 1.86 MiB |     1 | 1.86 MiB | `Composer\Console\Application::getDefaultCommands`                    | `./composer/src/Composer/Console/Application.php`              |
|  12.0% |  961 KiB |     1 |  961 KiB | `Composer\Package\Loader\RootPackageLoader::load`                     | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
|  12.0% |  960 KiB |     1 |  960 KiB | `Composer\Factory::createHttpDownloader`                              | `./composer/src/Composer/Factory.php`                          |

##### Categories

Categories accounting for at least 1.0% of self size.

###### Third-party

|     % |     Size | Calls |     Mean | Function                                                              | Location                                                                                      |
| ----: | -------: | ----: | -------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 90.1% | 7.05 MiB |     1 | 7.05 MiB | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`                                           |
| 89.8% | 7.03 MiB |   226 | 31.8 KiB | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`                                                  |
| 88.8% | 6.95 MiB |   225 | 31.6 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                              |
| 59.8% | 4.68 MiB |     1 | 4.68 MiB | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`                                           |
| 59.7% | 4.67 MiB |     1 | 4.67 MiB | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`                                           |
| 59.7% | 4.67 MiB |     1 | 4.67 MiB | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php`                                       |
| 24.2% |  1.9 MiB |     3 |  647 KiB | `Symfony\Component\Console\Application::find`                         | `./composer/vendor/symfony/console/Application.php`                                           |
| 24.2% |  1.9 MiB |   148 | 13.1 KiB | `Symfony\Component\Console\Application::init`                         | `./composer/vendor/symfony/console/Application.php`                                           |
|  7.3% |  581 KiB |     1 |  581 KiB | `JsonSchema\Validator::check`                                         | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                    |
|  7.3% |  581 KiB |     1 |  581 KiB | `JsonSchema\Validator::validate`                                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                    |
|  7.0% |  560 KiB |    45 | 12.4 KiB | `JsonSchema\Constraints\Constraint::checkUndefined`                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`       |
|  7.0% |  560 KiB |     1 |  560 KiB | `JsonSchema\Constraints\SchemaConstraint::check`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|  4.4% |  350 KiB |     2 |  175 KiB | `JsonSchema\SchemaStorage::addSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  4.2% |  339 KiB |     5 | 67.9 KiB | `JsonSchema\SchemaStorage::resolveRef`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  4.2% |  339 KiB |    53 |  6.4 KiB | `JsonSchema\SchemaStorage::resolveRefSchema`                          | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  4.2% |  339 KiB |     6 | 56.5 KiB | `JsonSchema\SchemaStorage::getSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  3.8% |  304 KiB |     1 |  304 KiB | `JsonSchema\Uri\UriRetriever::loadSchema`                             | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`             |
|  3.8% |  304 KiB |     1 |  304 KiB | `JsonSchema\Uri\UriRetriever::retrieve`                               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`             |
|  2.5% |  202 KiB |    34 | 5.95 KiB | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                                       |
|  2.4% |  194 KiB |     3 | 64.6 KiB | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths`             | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php`                    |

###### Ours

|     % |     Size | Calls |     Mean | Function                                                   | Location                                                       |
| ----: | -------: | ----: | -------: | ---------------------------------------------------------- | -------------------------------------------------------------- |
| 99.8% | 7.81 MiB |     1 | 7.81 MiB | `main`                                                     | `./profile-memory.php`                                         |
| 90.1% | 7.05 MiB |     1 | 7.05 MiB | `Composer\Console\Application::run`                        | `./composer/src/Composer/Console/Application.php`              |
| 90.1% | 7.05 MiB |     1 | 7.05 MiB | `Composer\Console\Application::doRun`                      | `./composer/src/Composer/Console/Application.php`              |
| 55.6% | 4.35 MiB |     1 | 4.35 MiB | `Composer\Command\BaseCommand::initialize`                 | `./composer/src/Composer/Command/BaseCommand.php`              |
| 55.6% | 4.35 MiB |     1 | 4.35 MiB | `Composer\Command\BaseCommand::tryComposer`                | `./composer/src/Composer/Command/BaseCommand.php`              |
| 55.6% | 4.35 MiB |     1 | 4.35 MiB | `Composer\Console\Application::getComposer`                | `./composer/src/Composer/Console/Application.php`              |
| 55.6% | 4.35 MiB |     1 | 4.35 MiB | `Composer\Factory::create`                                 | `./composer/src/Composer/Factory.php`                          |
| 55.6% | 4.35 MiB |     2 | 2.17 MiB | `Composer\Factory::createComposer`                         | `./composer/src/Composer/Factory.php`                          |
| 23.8% | 1.86 MiB |     1 | 1.86 MiB | `Composer\Console\Application::getDefaultCommands`         | `./composer/src/Composer/Console/Application.php`              |
| 12.0% |  961 KiB |     1 |  961 KiB | `Composer\Package\Loader\RootPackageLoader::load`          | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
| 12.0% |  960 KiB |     1 |  960 KiB | `Composer\Factory::createHttpDownloader`                   | `./composer/src/Composer/Factory.php`                          |
| 11.3% |  906 KiB |     1 |  906 KiB | `Composer\Util\HttpDownloader::__construct`                | `./composer/src/Composer/Util/HttpDownloader.php`              |
|  8.6% |  689 KiB |     1 |  689 KiB | `Composer\Json\JsonFile::validateJsonSchema`               | `./composer/src/Composer/Json/JsonFile.php`                    |
|  8.6% |  689 KiB |     1 |  689 KiB | `Composer\Json\JsonFile::validateSchema`                   | `./composer/src/Composer/Json/JsonFile.php`                    |
|  8.5% |  678 KiB |     1 |  678 KiB | `Composer\Util\Http\CurlDownloader::__construct`           | `./composer/src/Composer/Util/Http/CurlDownloader.php`         |
|  5.3% |  423 KiB |     1 |  423 KiB | `Composer\Factory::createDownloadManager`                  | `./composer/src/Composer/Factory.php`                          |
|  4.1% |  326 KiB |     1 |  326 KiB | `Composer\Command\DumpAutoloadCommand::execute`            | `./composer/src/Composer/Command/DumpAutoloadCommand.php`      |
|  4.0% |  323 KiB |     1 |  323 KiB | `Composer\Autoload\AutoloadGenerator::dump`                | `./composer/src/Composer/Autoload/AutoloadGenerator.php`       |
|  4.0% |  322 KiB |     1 |  322 KiB | `Composer\Package\Version\VersionGuesser::guessVersion`    | `./composer/src/Composer/Package/Version/VersionGuesser.php`   |
|  3.7% |  298 KiB |     1 |  298 KiB | `Composer\Package\Version\VersionGuesser::guessGitVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php`   |

###### Standard library

|     % |     Size |  Calls |     Mean | Function                     | Location         |
| ----: | -------: | -----: | -------: | ---------------------------- | ---------------- |
|  2.9% |  232 KiB |      5 | 46.4 KiB | `json_decode`                | `<unknown>`      |
|  0.9% |   71 KiB |    162 |    449 B | `rewind`                     | `FilterIterator` |
|  0.7% | 52.8 KiB |     13 | 4.06 KiB | `file_get_contents`          | `<unknown>`      |
| <0.1% | 1.59 KiB |  3,317 |   0.49 B | `implode`                    | `<unknown>`      |
| <0.1% |    983 B |  3,422 |  0.287 B | `explode`                    | `<unknown>`      |
| <0.1% |    768 B |      8 |     96 B | `putenv`                     | `<unknown>`      |
| <0.1% |    752 B |      3 |    251 B | `array_replace_recursive`    | `<unknown>`      |
| <0.1% |    718 B |      1 |    718 B | `date_default_timezone_get`  | `<unknown>`      |
| <0.1% |    479 B | 31,904 |  0.015 B | `substr`                     | `<unknown>`      |
| <0.1% |    471 B |     21 |   22.4 B | `fopen`                      | `<unknown>`      |
| <0.1% |    432 B |     13 |   33.2 B | `array_unshift`              | `<unknown>`      |
| <0.1% |    408 B |      2 |    204 B | `spl_autoload_register`      | `<unknown>`      |
| <0.1% |    384 B |      3 |    128 B | `bind`                       | `Closure`        |
| <0.1% |    384 B |  1,376 |  0.279 B | `preg_match_all`             | `<unknown>`      |
| <0.1% |    376 B |      3 |    125 B | `class_exists`               | `<unknown>`      |
| <0.1% |    368 B |      9 |   40.9 B | `create`                     | `WeakReference`  |
| <0.1% |    344 B |  3,228 |  0.107 B | `preg_replace_callback`      | `<unknown>`      |
| <0.1% |    328 B |      1 |    328 B | `register_shutdown_function` | `<unknown>`      |
| <0.1% |    320 B |     31 |   10.3 B | `set_error_handler`          | `<unknown>`      |
| <0.1% |    256 B |      2 |    128 B | `set_exception_handler`      | `<unknown>`      |

##### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise.

###### `main` (`./profile-memory.php`)

|      % |     Size | Calls | Caller | Location    |
| -----: | -------: | ----: | ------ | ----------- |
| 100.0% | 7.81 MiB |     1 | `root` | `<unknown>` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Caller | Location               |
| -----: | -------: | ----: | ------ | ---------------------- |
| 100.0% | 7.05 MiB |     1 | `main` | `./profile-memory.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Caller                              | Location                                          |
| -----: | -------: | ----: | ----------------------------------- | ------------------------------------------------- |
| 100.0% | 7.05 MiB |     1 | `Composer\Console\Application::run` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Caller                                       | Location                                            |
| -----: | -------: | ----: | -------------------------------------------- | --------------------------------------------------- |
| 100.0% | 7.05 MiB |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Autoload\ClassLoader::loadClass` (`./composer/vendor/composer/ClassLoader.php`)

|     % |     Size | Calls | Caller                                             | Location                                               |
| ----: | -------: | ----: | -------------------------------------------------- | ------------------------------------------------------ |
| 22.0% | 1.55 MiB |    31 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php`      |
|  9.4% |  678 KiB |     1 | `Composer\Util\Http\CurlDownloader::__construct`   | `./composer/src/Composer/Util/Http/CurlDownloader.php` |
|  9.0% |  646 KiB |    11 | `Composer\Factory::createComposer`                 | `./composer/src/Composer/Factory.php`                  |
|  6.7% |  479 KiB |     9 | `Composer\Console\Application::doRun`              | `./composer/src/Composer/Console/Application.php`      |
|  5.8% |  419 KiB |    13 | `Composer\Factory::createDownloadManager`          | `./composer/src/Composer/Factory.php`                  |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`./composer/vendor/composer/ClassLoader.php:575`)

|  % | Size | Calls | Caller                                     | Location                                     |
| -: | ---: | ----: | ------------------------------------------ | -------------------------------------------- |
|  — |    — |   225 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Caller                                | Location                                          |
| -----: | -------: | ----: | ------------------------------------- | ------------------------------------------------- |
| 100.0% | 4.68 MiB |     1 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Caller                                         | Location                                            |
| -----: | -------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
| 100.0% | 4.67 MiB |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

|      % |     Size | Calls | Caller                                                | Location                                            |
| -----: | -------: | ----: | ----------------------------------------------------- | --------------------------------------------------- |
| 100.0% | 4.67 MiB |     1 | `Symfony\Component\Console\Application::doRunCommand` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % |     Size | Calls | Caller                                           | Location                                                |
| -----: | -------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% | 4.35 MiB |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % |     Size | Calls | Caller                                     | Location                                          |
| -----: | -------: | ----: | ------------------------------------------ | ------------------------------------------------- |
| 100.0% | 4.35 MiB |     1 | `Composer\Command\BaseCommand::initialize` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Caller                                      | Location                                          |
| -----: | -------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% | 4.35 MiB |     1 | `Composer\Command\BaseCommand::tryComposer` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

|      % |     Size | Calls | Caller                                      | Location                                          |
| -----: | -------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% | 4.35 MiB |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

|      % |     Size | Calls | Caller                                   | Location                              |
| -----: | -------: | ----: | ---------------------------------------- | ------------------------------------- |
| 100.0% | 4.35 MiB |     1 | `Composer\Factory::create`               | `./composer/src/Composer/Factory.php` |
|      — |        — |     1 | `Composer\Factory::createGlobalComposer` | `./composer/src/Composer/Factory.php` |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

|      % |    Size | Calls | Caller                                | Location                                          |
| -----: | ------: | ----: | ------------------------------------- | ------------------------------------------------- |
| 100.0% | 1.9 MiB |     2 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

|      % |    Size | Calls | Caller                                        | Location                                            |
| -----: | ------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% | 1.9 MiB |     3 | `Symfony\Component\Console\Application::find` | `./composer/vendor/symfony/console/Application.php` |
|      — |       — |    34 | `Symfony\Component\Console\Application::add`  | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Caller                                        | Location                                            |
| -----: | -------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% | 1.86 MiB |     1 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

|      % |    Size | Calls | Caller                             | Location                              |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 961 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createHttpDownloader` (`./composer/src/Composer/Factory.php`)

|      % |    Size | Calls | Caller                             | Location                              |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 960 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Util\HttpDownloader::__construct` (`./composer/src/Composer/Util/HttpDownloader.php`)

|      % |    Size | Calls | Caller                                   | Location                              |
| -----: | ------: | ----: | ---------------------------------------- | ------------------------------------- |
| 100.0% | 906 KiB |     1 | `Composer\Factory::createHttpDownloader` | `./composer/src/Composer/Factory.php` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % |    Size | Calls | Caller                                   | Location                                    |
| -----: | ------: | ----: | ---------------------------------------- | ------------------------------------------- |
| 100.0% | 689 KiB |     1 | `Composer\Json\JsonFile::validateSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % |    Size | Calls | Caller                             | Location                              |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 689 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Util\Http\CurlDownloader::__construct` (`./composer/src/Composer/Util/Http/CurlDownloader.php`)

|      % |    Size | Calls | Caller                                      | Location                                          |
| -----: | ------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% | 678 KiB |     1 | `Composer\Util\HttpDownloader::__construct` | `./composer/src/Composer/Util/HttpDownloader.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % |    Size | Calls | Caller                                       | Location                                    |
| -----: | ------: | ----: | -------------------------------------------- | ------------------------------------------- |
| 100.0% | 581 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % |    Size | Calls | Caller                        | Location                                                                   |
| -----: | ------: | ----: | ----------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 581 KiB |     1 | `JsonSchema\Validator::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

|      % |    Size | Calls | Caller                                                        | Location                                                                                      |
| -----: | ------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% | 560 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint::check`              | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|      — |       — |    44 | `JsonSchema\Constraints\ObjectConstraint::validateProperties` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

|      % |    Size | Calls | Caller                           | Location                                                                   |
| -----: | ------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 560 KiB |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

|      % |    Size | Calls | Caller                             | Location                              |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 423 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|     % |     Size | Calls | Caller                                | Location                                                                       |
| ----: | -------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 96.9% |  339 KiB |     1 | `JsonSchema\SchemaStorage::getSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |
|  3.1% | 10.8 KiB |     1 | `JsonSchema\Validator::validate`      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`     |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|  % | Size | Calls | Caller                                       | Location                                                                       |
| -: | ---: | ----: | -------------------------------------------- | ------------------------------------------------------------------------------ |
|  — |    — |     5 | `JsonSchema\SchemaStorage::resolveRefSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % |    Size | Calls | Caller                                              | Location                                                                                |
| -----: | ------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 339 KiB |    45 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|      — |       — |     8 | `JsonSchema\SchemaStorage::resolveRef`              | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % |    Size | Calls | Caller                                 | Location                                                                       |
| -----: | ------: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% | 339 KiB |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

|      % |    Size | Calls | Caller                                           | Location                                                |
| -----: | ------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% | 326 KiB |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

|      % |    Size | Calls | Caller                                          | Location                                                  |
| -----: | ------: | ----: | ----------------------------------------------- | --------------------------------------------------------- |
| 100.0% | 323 KiB |     1 | `Composer\Command\DumpAutoloadCommand::execute` | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |

###### `Composer\Package\Version\VersionGuesser::guessVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|      % |    Size | Calls | Caller                                            | Location                                                       |
| -----: | ------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
| 100.0% | 322 KiB |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % |    Size | Calls | Caller                                  | Location                                                                          |
| -----: | ------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% | 304 KiB |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % |    Size | Calls | Caller                                | Location                                                                       |
| -----: | ------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% | 304 KiB |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `Composer\Package\Version\VersionGuesser::guessGitVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|      % |    Size | Calls | Caller                                                  | Location                                                     |
| -----: | ------: | ----: | ------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 298 KiB |     1 | `Composer\Package\Version\VersionGuesser::guessVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php` |

###### `json_decode` (`<unknown>`)

|     % |    Size | Calls | Caller                                    | Location                                                                          |
| ----: | ------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 99.6% | 231 KiB |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
|  0.4% |   960 B |     2 | `Composer\Json\JsonFile::parseJson`       | `./composer/src/Composer/Json/JsonFile.php`                                       |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % |     Size | Calls | Caller                                                           | Location                                                        |
| ----: | -------: | ----: | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| 87.2% |  176 KiB |    30 | `Composer\Console\Application::getDefaultCommands`               | `./composer/src/Composer/Console/Application.php`               |
| 12.0% | 24.2 KiB |     3 | `Symfony\Component\Console\Application::getDefaultCommands`      | `./composer/vendor/symfony/console/Application.php`             |
|  0.9% | 1.75 KiB |     1 | `Symfony\Component\Console\Command\CompleteCommand::__construct` | `./composer/vendor/symfony/console/Command/CompleteCommand.php` |

###### `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` (`./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php`)

|      % |    Size | Calls | Caller                                      | Location                                                 |
| -----: | ------: | ----: | ------------------------------------------- | -------------------------------------------------------- |
| 100.0% | 194 KiB |     3 | `Composer\Autoload\AutoloadGenerator::dump` | `./composer/src/Composer/Autoload/AutoloadGenerator.php` |

###### `rewind` (`FilterIterator`)

|      % |   Size | Calls | Caller                                                    | Location                                                                   |
| -----: | -----: | ----: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 71 KiB |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |

###### `file_get_contents` (`<unknown>`)

|      % |     Size | Calls | Caller                                                | Location                                                                                        |
| -----: | -------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 52.8 KiB |     1 | `JsonSchema\Uri\Retrievers\FileGetContents::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php` |

###### `implode` (`<unknown>`)

|     % |     Size | Calls | Caller                                                     | Location                                                  |
| ----: | -------: | ----: | ---------------------------------------------------------- | --------------------------------------------------------- |
| 91.6% | 1.45 KiB |     2 | `Composer\Util\StreamContextFactory::getTlsDefaults`       | `./composer/src/Composer/Util/StreamContextFactory.php`   |
|  8.4% |    136 B |    89 | `Symfony\Component\Console\Input\InputOption::__construct` | `./composer/vendor/symfony/console/Input/InputOption.php` |

###### `explode` (`<unknown>`)

|     % |  Size | Calls | Caller                                                       | Location                                                                            |
| ----: | ----: | ----: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| 48.1% | 473 B |     2 | `Symfony\Component\Console\Command\Command::__construct`     | `./composer/vendor/symfony/console/Command/Command.php`                             |
| 35.1% | 345 B |   194 | `Symfony\Component\Console\Input\InputDefinition::addOption` | `./composer/vendor/symfony/console/Input/InputDefinition.php`                       |
| 13.1% | 129 B |    25 | `JsonSchema\Entity\JsonPointer::__construct`                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php` |
|  3.7% |  36 B |     1 | `Composer\ClassMapGenerator\PhpFileParser::getExtraTypes`    | `./composer/vendor/composer/class-map-generator/src/PhpFileParser.php`              |

###### `putenv` (`<unknown>`)

|     % |  Size | Calls | Caller                                               | Location                                            |
| ----: | ----: | ----: | ---------------------------------------------------- | --------------------------------------------------- |
| 56.3% | 432 B |     2 | `Symfony\Component\Console\Application::run`         | `./composer/vendor/symfony/console/Application.php` |
| 26.0% | 200 B |     3 | `Composer\Util\Platform::putEnv`                     | `./composer/src/Composer/Util/Platform.php`         |
|  9.4% |  72 B |     2 | `Composer\Util\Platform::clearEnv`                   | `./composer/src/Composer/Util/Platform.php`         |
|  8.3% |  64 B |     1 | `Symfony\Component\Console\Application::configureIO` | `./composer/vendor/symfony/console/Application.php` |

###### `array_replace_recursive` (`<unknown>`)

|     % |  Size | Calls | Caller                                        | Location                                            |
| ----: | ----: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 50.0% | 376 B |     1 | `Composer\Util\HttpDownloader::__construct`   | `./composer/src/Composer/Util/HttpDownloader.php`   |
| 50.0% | 376 B |     1 | `Composer\Util\RemoteFilesystem::__construct` | `./composer/src/Composer/Util/RemoteFilesystem.php` |

###### `date_default_timezone_get` (`<unknown>`)

|      % |  Size | Calls | Caller                         | Location                                    |
| -----: | ----: | ----: | ------------------------------ | ------------------------------------------- |
| 100.0% | 718 B |     1 | `Composer\Util\Silencer::call` | `./composer/src/Composer/Util/Silencer.php` |

###### `substr` (`<unknown>`)

|     % |  Size | Calls | Caller                                                     | Location                                                  |
| ----: | ----: | ----: | ---------------------------------------------------------- | --------------------------------------------------------- |
| 91.6% | 439 B |    11 | `Symfony\Component\Console\Input\InputOption::__construct` | `./composer/vendor/symfony/console/Input/InputOption.php` |
|  8.4% |  40 B |     3 | `Symfony\Component\Console\Input\ArrayInput::parse`        | `./composer/vendor/symfony/console/Input/ArrayInput.php`  |

###### `fopen` (`<unknown>`)

|      % |  Size | Calls | Caller | Location               |
| -----: | ----: | ----: | ------ | ---------------------- |
| 100.0% | 471 B |     1 | `main` | `./profile-memory.php` |

###### `array_unshift` (`<unknown>`)

|     % |  Size | Calls | Caller                                                 | Location                                                      |
| ----: | ----: | ----: | ------------------------------------------------------ | ------------------------------------------------------------- |
| 50.0% | 216 B |     3 | `Composer\Installer\InstallationManager::addInstaller` | `./composer/src/Composer/Installer/InstallationManager.php`   |
| 50.0% | 216 B |     9 | `Seld\Signal\SignalHandler::create`                    | `./composer/vendor/seld/signal-handler/src/SignalHandler.php` |

###### `spl_autoload_register` (`<unknown>`)

|     % |  Size | Calls | Caller                                                    | Location                                       |
| ----: | ----: | ----: | --------------------------------------------------------- | ---------------------------------------------- |
| 92.2% | 376 B |     1 | `ComposerAutoloaderInitComposerPhar1724333316::getLoader` | `./composer/vendor/composer/autoload_real.php` |
|  7.8% |  32 B |     1 | `Composer\Autoload\ClassLoader::register`                 | `./composer/vendor/composer/ClassLoader.php`   |

###### `bind` (`Closure`)

|      % |  Size | Calls | Caller                                                    | Location                                     |
| -----: | ----: | ----: | --------------------------------------------------------- | -------------------------------------------- |
| 100.0% | 384 B |     1 | `Composer\Autoload\ClassLoader::initializeIncludeClosure` | `./composer/vendor/composer/ClassLoader.php` |

###### `preg_match_all` (`<unknown>`)

|     % |  Size | Calls | Caller                                                               | Location                                                          |
| ----: | ----: | ----: | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 56.3% | 216 B |    20 | `Symfony\Component\Console\Formatter\OutputFormatter::formatAndWrap` | `./composer/vendor/symfony/console/Formatter/OutputFormatter.php` |
| 43.8% | 168 B | 1,320 | `Composer\Pcre\Preg::matchAll`                                       | `./composer/vendor/composer/pcre/src/Preg.php`                    |

###### `class_exists` (`<unknown>`)

|      % |  Size | Calls | Caller                                   | Location                              |
| -----: | ----: | ----: | ---------------------------------------- | ------------------------------------- |
| 100.0% | 376 B |     2 | `Composer\Factory::createArchiveManager` | `./composer/src/Composer/Factory.php` |

###### `create` (`WeakReference`)

|      % |  Size | Calls | Caller                              | Location                                                      |
| -----: | ----: | ----: | ----------------------------------- | ------------------------------------------------------------- |
| 100.0% | 368 B |     9 | `Seld\Signal\SignalHandler::create` | `./composer/vendor/seld/signal-handler/src/SignalHandler.php` |

###### `preg_replace_callback` (`<unknown>`)

|  % | Size | Calls | Caller                                | Location                                       |
| -: | ---: | ----: | ------------------------------------- | ---------------------------------------------- |
|  — |    — | 3,221 | `Composer\Pcre\Preg::replaceCallback` | `./composer/vendor/composer/pcre/src/Preg.php` |

###### `register_shutdown_function` (`<unknown>`)

|      % |  Size | Calls | Caller                                      | Location                                          |
| -----: | ----: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% | 328 B |     1 | `Composer\Console\Application::__construct` | `./composer/src/Composer/Console/Application.php` |

###### `set_error_handler` (`<unknown>`)

|      % |  Size | Calls | Caller                                 | Location                                        |
| -----: | ----: | ----: | -------------------------------------- | ----------------------------------------------- |
| 100.0% | 320 B |     1 | `Composer\Util\ErrorHandler::register` | `./composer/src/Composer/Util/ErrorHandler.php` |

###### `set_exception_handler` (`<unknown>`)

|      % |  Size | Calls | Caller                                       | Location                                            |
| -----: | ----: | ----: | -------------------------------------------- | --------------------------------------------------- |
| 100.0% | 256 B |     2 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

##### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise.

###### `root` (`<unknown>`)

|     % |     Size | Calls | Callee | Location               |
| ----: | -------: | ----: | ------ | ---------------------- |
| 99.8% | 7.81 MiB |     1 | `main` | `./profile-memory.php` |

###### `main` (`./profile-memory.php`)

|     % |     Size | Calls | Callee                                                    | Location                                                 |
| ----: | -------: | ----: | --------------------------------------------------------- | -------------------------------------------------------- |
| 90.3% | 7.05 MiB |     1 | `Composer\Console\Application::run`                       | `./composer/src/Composer/Console/Application.php`        |
|  4.7% |  377 KiB |     3 | `Composer\Autoload\ClassLoader::loadClass`                | `./composer/vendor/composer/ClassLoader.php`             |
|  1.5% |  120 KiB |     1 | `Composer\Console\Application::__construct`               | `./composer/src/Composer/Console/Application.php`        |
|  1.4% |  111 KiB |     1 | `require`                                                 | `./composer/src/bootstrap.php`                           |
|  1.2% | 93.7 KiB |     1 | `Symfony\Component\Console\Input\ArrayInput::__construct` | `./composer/vendor/symfony/console/Input/ArrayInput.php` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Callee                                       | Location                                            |
| -----: | -------: | ----: | -------------------------------------------- | --------------------------------------------------- |
| 100.0% | 7.05 MiB |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Callee                                               | Location                                            |
| -----: | -------: | ----: | ---------------------------------------------------- | --------------------------------------------------- |
| 100.0% | 7.05 MiB |     1 | `Composer\Console\Application::doRun`                | `./composer/src/Composer/Console/Application.php`   |
|  <0.1% | 1.42 KiB |     1 | `Symfony\Component\Console\Application::configureIO` | `./composer/vendor/symfony/console/Application.php` |
|  <0.1% |    432 B |     2 | `putenv`                                             | `<unknown>`                                         |
|  <0.1% |    256 B |     2 | `set_exception_handler`                              | `<unknown>`                                         |
|  <0.1% |     48 B |     1 | `Symfony\Component\Console\Terminal::getHeight`      | `./composer/vendor/symfony/console/Terminal.php`    |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|     % |     Size | Calls | Callee                                         | Location                                            |
| ----: | -------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
| 66.4% | 4.68 MiB |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |
| 26.9% |  1.9 MiB |     2 | `Symfony\Component\Console\Application::find`  | `./composer/vendor/symfony/console/Application.php` |
|  6.6% |  479 KiB |     9 | `Composer\Autoload\ClassLoader::loadClass`     | `./composer/vendor/composer/ClassLoader.php`        |
| <0.1% | 3.53 KiB |     2 | `Composer\Util\Silencer::call`                 | `./composer/src/Composer/Util/Silencer.php`         |
| <0.1% |    376 B |     1 | `Composer\IO\ConsoleIO::__construct`           | `./composer/src/Composer/IO/ConsoleIO.php`          |

###### `Composer\Autoload\ClassLoader::loadClass` (`./composer/vendor/composer/ClassLoader.php`)

|     % |  Size | Calls | Callee                                                                | Location                                         |
| ----: | ----: | ----: | --------------------------------------------------------------------- | ------------------------------------------------ |
| <0.1% | 376 B |   226 | `Composer\Autoload\ClassLoader::findFile`                             | `./composer/vendor/composer/ClassLoader.php`     |
|     — |     — |   225 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575` |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`./composer/vendor/composer/ClassLoader.php:575`)

|    % |     Size | Calls | Callee    | Location                                                   |
| ---: | -------: | ----: | --------- | ---------------------------------------------------------- |
| 1.0% |   68 KiB |     1 | `include` | `./composer/src/Composer/Command/BumpCommand.php`          |
| 0.1% | 7.13 KiB |     1 | `include` | `./composer/src/Composer/Command/RequireCommand.php`       |
| 0.1% | 6.89 KiB |     1 | `include` | `./composer/src/Composer/Command/ShowCommand.php`          |
| 0.1% | 6.86 KiB |     1 | `include` | `./composer/src/Composer/Command/ProhibitsCommand.php`     |
| 0.1% | 5.34 KiB |     1 | `include` | `./composer/src/Composer/Package/RootPackageInterface.php` |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

|     % |     Size | Calls | Callee                                                 | Location                                            |
| ----: | -------: | ----: | ------------------------------------------------------ | --------------------------------------------------- |
| 99.9% | 4.67 MiB |     1 | `Symfony\Component\Console\Application::doRunCommand`  | `./composer/vendor/symfony/console/Application.php` |
|  0.1% | 4.17 KiB |     1 | `Symfony\Component\Console\Application::getDefinition` | `./composer/vendor/symfony/console/Application.php` |
| <0.1% | 2.03 KiB |     1 | `Symfony\Component\Console\Input\Input::bind`          | `./composer/vendor/symfony/console/Input/Input.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Callee                                           | Location                                                |
| -----: | -------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% | 4.67 MiB |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % |     Size | Calls | Callee                                                                  | Location                                                  |
| ----: | -------: | ----: | ----------------------------------------------------------------------- | --------------------------------------------------------- |
| 93.1% | 4.35 MiB |     1 | `Composer\Command\BaseCommand::initialize`                              | `./composer/src/Composer/Command/BaseCommand.php`         |
|  6.8% |  326 KiB |     1 | `Composer\Command\DumpAutoloadCommand::execute`                         | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |
|  0.1% | 2.97 KiB |     1 | `Symfony\Component\Console\Command\Command::mergeApplicationDefinition` | `./composer/vendor/symfony/console/Command/Command.php`   |
| <0.1% |    792 B |     1 | `Symfony\Component\Console\Input\Input::bind`                           | `./composer/vendor/symfony/console/Input/Input.php`       |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

|     % |     Size | Calls | Callee                                               | Location                                                      |
| ----: | -------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------- |
| 99.9% | 4.35 MiB |     1 | `Composer\Command\BaseCommand::tryComposer`          | `./composer/src/Composer/Command/BaseCommand.php`             |
|  0.1% | 2.39 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`                  |
| <0.1% |    248 B |     1 | `Composer\EventDispatcher\EventDispatcher::dispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % |     Size | Calls | Callee                                      | Location                                          |
| -----: | -------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% | 4.35 MiB |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Callee                     | Location                              |
| -----: | -------: | ----: | -------------------------- | ------------------------------------- |
| 100.0% | 4.35 MiB |     1 | `Composer\Factory::create` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

|      % |     Size | Calls | Callee                             | Location                              |
| -----: | -------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 4.35 MiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

|     % |    Size | Calls | Callee                                            | Location                                                       |
| ----: | ------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
| 21.6% | 961 KiB |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
| 21.6% | 960 KiB |     1 | `Composer\Factory::createHttpDownloader`          | `./composer/src/Composer/Factory.php`                          |
| 15.5% | 689 KiB |     1 | `Composer\Json\JsonFile::validateSchema`          | `./composer/src/Composer/Json/JsonFile.php`                    |
| 14.5% | 646 KiB |    11 | `Composer\Autoload\ClassLoader::loadClass`        | `./composer/vendor/composer/ClassLoader.php`                   |
|  9.5% | 423 KiB |     1 | `Composer\Factory::createDownloadManager`         | `./composer/src/Composer/Factory.php`                          |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

|      % |    Size | Calls | Callee                                        | Location                                            |
| -----: | ------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% | 1.9 MiB |     3 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

|     % |     Size | Calls | Callee                                             | Location                                            |
| ----: | -------: | ----: | -------------------------------------------------- | --------------------------------------------------- |
| 98.2% | 1.86 MiB |     1 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php`   |
|     — |        — |    34 | `Symfony\Component\Console\Application::add`       | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

|     % |     Size | Calls | Callee                                                      | Location                                                |
| ----: | -------: | ----: | ----------------------------------------------------------- | ------------------------------------------------------- |
| 83.1% | 1.55 MiB |    31 | `Composer\Autoload\ClassLoader::loadClass`                  | `./composer/vendor/composer/ClassLoader.php`            |
|  9.3% |  176 KiB |    30 | `Symfony\Component\Console\Command\Command::__construct`    | `./composer/vendor/symfony/console/Command/Command.php` |
|  7.1% |  136 KiB |     1 | `Symfony\Component\Console\Application::getDefaultCommands` | `./composer/vendor/symfony/console/Application.php`     |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

|     % |     Size | Calls | Callee                                                                 | Location                                                           |
| ----: | -------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 33.5% |  322 KiB |     1 | `Composer\Package\Version\VersionGuesser::guessVersion`                | `./composer/src/Composer/Package/Version/VersionGuesser.php`       |
| 25.6% |  247 KiB |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./composer/src/Composer/Repository/RepositoryFactory.php`         |
| 17.3% |  166 KiB |     1 | `Composer\Package\Loader\ArrayLoader::load`                            | `./composer/src/Composer/Package/Loader/ArrayLoader.php`           |
| 14.2% |  137 KiB |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./composer/src/Composer/Package/Loader/ValidatingArrayLoader.php` |
|  9.3% | 89.5 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`                             | `./composer/vendor/composer/ClassLoader.php`                       |

###### `Composer\Factory::createHttpDownloader` (`./composer/src/Composer/Factory.php`)

|     % |     Size | Calls | Callee                                      | Location                                          |
| ----: | -------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 94.4% |  906 KiB |     1 | `Composer\Util\HttpDownloader::__construct` | `./composer/src/Composer/Util/HttpDownloader.php` |
|  5.5% | 53.2 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`  | `./composer/vendor/composer/ClassLoader.php`      |

###### `Composer\Util\HttpDownloader::__construct` (`./composer/src/Composer/Util/HttpDownloader.php`)

|     % |     Size | Calls | Callee                                               | Location                                                |
| ----: | -------: | ----: | ---------------------------------------------------- | ------------------------------------------------------- |
| 74.9% |  678 KiB |     1 | `Composer\Util\Http\CurlDownloader::__construct`     | `./composer/src/Composer/Util/Http/CurlDownloader.php`  |
| 21.9% |  198 KiB |     3 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`            |
|  2.8% | 25.3 KiB |     1 | `Composer\Util\StreamContextFactory::getTlsDefaults` | `./composer/src/Composer/Util/StreamContextFactory.php` |
|  0.2% | 1.56 KiB |     1 | `Composer\Util\RemoteFilesystem::__construct`        | `./composer/src/Composer/Util/RemoteFilesystem.php`     |
| <0.1% |    376 B |     1 | `array_replace_recursive`                            | `<unknown>`                                             |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|     % |     Size | Calls | Callee                                               | Location                                                                                    |
| ----: | -------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 84.4% |  581 KiB |     1 | `JsonSchema\Validator::check`                        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                  |
| 12.4% | 85.1 KiB |     1 | `JsonSchema\Constraints\BaseConstraint::__construct` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php` |
|  3.1% | 21.6 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`                                                |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % |    Size | Calls | Callee                                       | Location                                    |
| -----: | ------: | ----: | -------------------------------------------- | ------------------------------------------- |
| 100.0% | 689 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Util\Http\CurlDownloader::__construct` (`./composer/src/Composer/Util/Http/CurlDownloader.php`)

|      % |    Size | Calls | Callee                                     | Location                                     |
| -----: | ------: | ----: | ------------------------------------------ | -------------------------------------------- |
| 100.0% | 678 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |
|  <0.1% |   152 B |     1 | `curl_multi_init`                          | `<unknown>`                                  |
|  <0.1% |    56 B |     1 | `curl_share_init`                          | `<unknown>`                                  |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % |    Size | Calls | Callee                           | Location                                                                   |
| -----: | ------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 581 KiB |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|     % |     Size | Calls | Callee                                              | Location                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 96.3% |  560 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint::check`    | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|  1.9% |   11 KiB |     1 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`          |
|  1.9% | 10.8 KiB |     1 | `JsonSchema\SchemaStorage::addSchema`               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

|     % |     Size | Calls | Callee                                              | Location                                                                                         |
| ----: | -------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 60.7% |  339 KiB |    45 | `JsonSchema\SchemaStorage::resolveRefSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|  7.6% | 42.4 KiB |    45 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`             |
|     — |        — |    45 | `JsonSchema\Constraints\UndefinedConstraint::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

|      % |    Size | Calls | Callee                                              | Location                                                                                |
| -----: | ------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 560 KiB |     1 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

|     % |    Size | Calls | Callee                                               | Location                                                 |
| ----: | ------: | ----: | ---------------------------------------------------- | -------------------------------------------------------- |
| 99.2% | 419 KiB |    13 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`             |
|  0.2% |   696 B |    13 | `Composer\Downloader\DownloadManager::setDownloader` | `./composer/src/Composer/Downloader/DownloadManager.php` |
| <0.1% |   112 B |     1 | `Composer\Cache::__construct`                        | `./composer/src/Composer/Cache.php`                      |
| <0.1% |   104 B |     1 | `Composer\Downloader\GitDownloader::__construct`     | `./composer/src/Composer/Downloader/GitDownloader.php`   |
| <0.1% |    16 B |     8 | `Composer\Downloader\FileDownloader::__construct`    | `./composer/src/Composer/Downloader/FileDownloader.php`  |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|     % |     Size | Calls | Callee                                  | Location                                                                          |
| ----: | -------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
| 86.7% |  304 KiB |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
| 13.2% | 46.1 KiB |     2 | `JsonSchema\SchemaStorage::expandRefs`  | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`    |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % |    Size | Calls | Callee                                       | Location                                                                            |
| -----: | ------: | ----: | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% | 339 KiB |     5 | `JsonSchema\SchemaStorage::getSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`      |
|  <0.1% |   129 B |     5 | `JsonSchema\Entity\JsonPointer::__construct` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php` |
|      — |       — |     8 | `JsonSchema\SchemaStorage::resolveRefSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`      |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|  % | Size | Calls | Callee                                 | Location                                                                       |
| -: | ---: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
|  — |    — |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % |    Size | Calls | Callee                                | Location                                                                       |
| -----: | ------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% | 339 KiB |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

|     % |     Size | Calls | Callee                                                       | Location                                                      |
| ----: | -------: | ----: | ------------------------------------------------------------ | ------------------------------------------------------------- |
| 99.0% |  323 KiB |     1 | `Composer\Autoload\AutoloadGenerator::dump`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`      |
|  1.0% | 3.11 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`                   | `./composer/vendor/composer/ClassLoader.php`                  |
|  0.1% |    248 B |     1 | `Composer\EventDispatcher\EventDispatcher::dispatch`         | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| <0.1% |     40 B |     1 | `Composer\Command\BaseCommand::getPlatformRequirementFilter` | `./composer/src/Composer/Command/BaseCommand.php`             |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

|     % |     Size | Calls | Callee                                                      | Location                                                                   |
| ----: | -------: | ----: | ----------------------------------------------------------- | -------------------------------------------------------------------------- |
| 60.0% |  194 KiB |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths`   | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
| 20.8% | 67.1 KiB |     1 | `Composer\Autoload\AutoloadGenerator::getStaticFile`        | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                   |
| 11.3% | 36.4 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`                  | `./composer/vendor/composer/ClassLoader.php`                               |
|  2.9% | 9.47 KiB |     1 | `Composer\ClassMapGenerator\ClassMapGenerator::__construct` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
|  2.3% | 7.59 KiB |     1 | `Composer\Autoload\AutoloadGenerator::getPlatformCheck`     | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                   |

###### `Composer\Package\Version\VersionGuesser::guessVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|     % |     Size | Calls | Callee                                                     | Location                                                     |
| ----: | -------: | ----: | ---------------------------------------------------------- | ------------------------------------------------------------ |
| 92.3% |  298 KiB |     1 | `Composer\Package\Version\VersionGuesser::guessGitVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php` |
|  7.7% | 24.9 KiB |     1 | `Composer\Package\Version\VersionGuesser::guessSvnVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|     % |     Size | Calls | Callee                                                | Location                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 76.1% |  231 KiB |     1 | `json_decode`                                         | `<unknown>`                                                                                     |
| 17.4% | 52.8 KiB |     1 | `JsonSchema\Uri\Retrievers\FileGetContents::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php` |
|  6.4% | 19.3 KiB |     1 | `JsonSchema\Uri\UriRetriever::getUriRetriever`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`               |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % |    Size | Calls | Callee                                    | Location                                                                          |
| -----: | ------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% | 304 KiB |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `Composer\Package\Version\VersionGuesser::guessGitVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|     % |     Size | Calls | Callee                                      | Location                                           |
| ----: | -------: | ----: | ------------------------------------------- | -------------------------------------------------- |
| 74.5% |  222 KiB |     2 | `Composer\Util\ProcessExecutor::execute`    | `./composer/src/Composer/Util/ProcessExecutor.php` |
| 24.6% | 73.1 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`  | `./composer/vendor/composer/ClassLoader.php`       |
|  0.9% | 2.63 KiB |     1 | `Composer\Util\Git::cleanEnv`               | `./composer/src/Composer/Util/Git.php`             |
| <0.1% |     16 B |     1 | `Composer\Util\Git::getNoShowSignatureFlag` | `./composer/src/Composer/Util/Git.php`             |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % |     Size | Calls | Callee                                                     | Location                                                    |
| ----: | -------: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------- |
| 22.1% | 44.6 KiB |     1 | `Composer\Command\InstallCommand::configure`               | `./composer/src/Composer/Command/InstallCommand.php`        |
| 20.6% | 41.6 KiB |     1 | `Composer\Command\InitCommand::configure`                  | `./composer/src/Composer/Command/InitCommand.php`           |
| 10.1% | 20.4 KiB |     1 | `Symfony\Component\Console\Command\HelpCommand::configure` | `./composer/vendor/symfony/console/Command/HelpCommand.php` |
|  3.7% | 7.57 KiB |     1 | `Composer\Command\ConfigCommand::configure`                | `./composer/src/Composer/Command/ConfigCommand.php`         |
|  3.7% | 7.41 KiB |     1 | `Composer\Command\UpdateCommand::configure`                | `./composer/src/Composer/Command/UpdateCommand.php`         |

###### `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` (`./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php`)

|     % |     Size | Calls | Callee                                                  | Location                                                               |
| ----: | -------: | ----: | ------------------------------------------------------- | ---------------------------------------------------------------------- |
| 36.7% |   71 KiB |     3 | `rewind`                                                | `FilterIterator`                                                       |
| 32.2% | 62.4 KiB |     2 | `Composer\Autoload\ClassLoader::loadClass`              | `./composer/vendor/composer/ClassLoader.php`                           |
| 17.7% | 34.3 KiB |     3 | `Symfony\Component\Finder\Finder::getIterator`          | `./composer/vendor/symfony/finder/Finder.php`                          |
| 11.8% | 22.8 KiB |   660 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./composer/vendor/composer/class-map-generator/src/PhpFileParser.php` |
|  1.7% | 3.29 KiB |     3 | `Symfony\Component\Finder\Finder::files`                | `./composer/vendor/symfony/finder/Finder.php`                          |

###### `rewind` (`FilterIterator`)

|      % |   Size | Calls | Callee                                                                  | Location                                                                   |
| -----: | -----: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 71 KiB |   153 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` | `./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php` |

###### `class_exists` (`<unknown>`)

|      % |  Size | Calls | Callee                                     | Location                                     |
| -----: | ----: | ----: | ------------------------------------------ | -------------------------------------------- |
| 100.0% | 376 B |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `preg_replace_callback` (`<unknown>`)

|  % | Size | Calls | Callee                                                  | Location                                 |
| -: | ---: | ----: | ------------------------------------------------------- | ---------------------------------------- |
|  — |    — |     3 | `Composer\Config::{closure:Composer\Config::process()}` | `./composer/src/Composer/Config.php:531` |

## Retained block

### Hottest functions

#### Self retained blocks

Functions with the most retained blocks recorded within the function body, excluding callees.

|     % | Retained blocks | Calls |   Mean | Function                                                              | Location                                                                       |
| ----: | --------------: | ----: | -----: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 80.5% |          28,503 |   225 | 126.68 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                               |
|  7.6% |           2,700 |     5 |    540 | `json_decode`                                                         | `<unknown>`                                                                    |
|  3.0% |           1,060 | 1,061 |  0.999 | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |
|  2.3% |             824 |     1 |    824 | `Composer\Autoload\AutoloadGenerator::getStaticFile`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                       |
|  0.6% |             226 |     1 |    226 | `ComposerAutoloaderInitComposerPhar1724333316::loadClassLoader`       | `./composer/vendor/composer/autoload_real.php`                                 |
|  0.6% |             219 |     1 |    219 | `ComposerAutoloaderInitComposerPhar1724333316::getLoader`             | `./composer/vendor/composer/autoload_real.php`                                 |
|  0.5% |             173 |     1 |    173 | `require`                                                             | `./composer/vendor/react/promise/src/functions_include.php`                    |
|  0.4% |             140 |    10 |     14 | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `./composer/vendor/composer/autoload_real.php:35`                              |
|  0.4% |             130 |   284 |  0.458 | `Symfony\Component\Console\Input\InputDefinition::addOption`          | `./composer/vendor/symfony/console/Input/InputDefinition.php`                  |
|  0.3% |             112 |     — |      — | `root`                                                                | `<unknown>`                                                                    |
|  0.2% |              57 |     1 |     57 | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-grapheme/bootstrap.php`               |
|  0.1% |              50 |    34 |  1.471 | `Symfony\Component\Console\Input\InputDefinition::addArgument`        | `./composer/vendor/symfony/console/Input/InputDefinition.php`                  |
|  0.1% |              43 |     1 |     43 | `include`                                                             | `./composer/vendor/autoload.php`                                               |
|  0.1% |              34 |     1 |     34 | `Composer\Console\Application::getDefaultCommands`                    | `./composer/src/Composer/Console/Application.php`                              |
|  0.1% |              34 |    34 |      1 | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                        |
|  0.1% |              29 |     1 |     29 | `Composer\Command\UpdateCommand::configure`                           | `./composer/src/Composer/Command/UpdateCommand.php`                            |
|  0.1% |              28 |     1 |     28 | `Composer\Command\RequireCommand::configure`                          | `./composer/src/Composer/Command/RequireCommand.php`                           |
|  0.1% |              24 |     1 |     24 | `Composer\Command\CreateProjectCommand::configure`                    | `./composer/src/Composer/Command/CreateProjectCommand.php`                     |
|  0.1% |              24 |     1 |     24 | `Composer\Command\ShowCommand::configure`                             | `./composer/src/Composer/Command/ShowCommand.php`                              |
|  0.1% |              21 |     1 |     21 | `Composer\Command\InstallCommand::configure`                          | `./composer/src/Composer/Command/InstallCommand.php`                           |

##### Categories

Categories accounting for at least 1.0% of self retained blocks.

###### Third-party

|     % | Retained blocks | Calls |   Mean | Function                                                              | Location                                                                             |
| ----: | --------------: | ----: | -----: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 80.5% |          28,503 |   225 | 126.68 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                     |
|  3.0% |           1,060 | 1,061 |  0.999 | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`       |
|  0.6% |             226 |     1 |    226 | `ComposerAutoloaderInitComposerPhar1724333316::loadClassLoader`       | `./composer/vendor/composer/autoload_real.php`                                       |
|  0.6% |             219 |     1 |    219 | `ComposerAutoloaderInitComposerPhar1724333316::getLoader`             | `./composer/vendor/composer/autoload_real.php`                                       |
|  0.5% |             173 |     1 |    173 | `require`                                                             | `./composer/vendor/react/promise/src/functions_include.php`                          |
|  0.4% |             140 |    10 |     14 | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `./composer/vendor/composer/autoload_real.php:35`                                    |
|  0.4% |             130 |   284 |  0.458 | `Symfony\Component\Console\Input\InputDefinition::addOption`          | `./composer/vendor/symfony/console/Input/InputDefinition.php`                        |
|  0.2% |              57 |     1 |     57 | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-grapheme/bootstrap.php`                     |
|  0.1% |              50 |    34 |  1.471 | `Symfony\Component\Console\Input\InputDefinition::addArgument`        | `./composer/vendor/symfony/console/Input/InputDefinition.php`                        |
|  0.1% |              43 |     1 |     43 | `include`                                                             | `./composer/vendor/autoload.php`                                                     |
|  0.1% |              34 |    34 |      1 | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                              |
|  0.1% |              19 |    19 |      1 | `JsonSchema\Entity\JsonPointer::__toString`                           | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php`  |
|  0.1% |              19 |     1 |     19 | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-normalizer/bootstrap.php`                   |
| <0.1% |              16 |     1 |     16 | `Composer\ClassMapGenerator\PhpFileCleaner::setTypeConfig`            | `./composer/vendor/composer/class-map-generator/src/PhpFileCleaner.php`              |
| <0.1% |              10 |   105 |  0.095 | `JsonSchema\Constraints\Factory::createInstanceFor`                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php` |
| <0.1% |               9 |     1 |      9 | `Symfony\Component\Console\Application::getDefaultInputDefinition`    | `./composer/vendor/symfony/console/Application.php`                                  |
| <0.1% |               6 |    10 |    0.6 | `Symfony\Component\Console\Color::parseColor`                         | `./composer/vendor/symfony/console/Color.php`                                        |
| <0.1% |               5 |     3 |  1.667 | `Composer\CaBundle\CaBundle::validateCaFile`                          | `./composer/vendor/composer/ca-bundle/src/CaBundle.php`                              |
| <0.1% |               5 |     1 |      5 | `Symfony\Component\Console\Application::getDefaultHelperSet`          | `./composer/vendor/symfony/console/Application.php`                                  |
| <0.1% |               5 |     5 |      1 | `Symfony\Component\Console\Command\Command::addOption`                | `./composer/vendor/symfony/console/Command/Command.php`                              |

###### Standard library

|     % | Retained blocks |  Calls |   Mean | Function                     | Location        |
| ----: | --------------: | -----: | -----: | ---------------------------- | --------------- |
|  7.6% |           2,700 |      5 |    540 | `json_decode`                | `<unknown>`     |
| <0.1% |              17 |  3,422 |  0.005 | `explode`                    | `<unknown>`     |
| <0.1% |              15 |      8 |  1.875 | `putenv`                     | `<unknown>`     |
| <0.1% |              12 | 31,904 | <0.001 | `substr`                     | `<unknown>`     |
| <0.1% |              11 |      1 |     11 | `date_default_timezone_get`  | `<unknown>`     |
| <0.1% |               9 |  3,228 |  0.003 | `preg_replace_callback`      | `<unknown>`     |
| <0.1% |               7 |  1,376 |  0.005 | `preg_match_all`             | `<unknown>`     |
| <0.1% |               6 |  3,317 |  0.002 | `implode`                    | `<unknown>`     |
| <0.1% |               5 |    716 |  0.007 | `ltrim`                      | `<unknown>`     |
| <0.1% |               4 |      3 |  1.333 | `array_replace_recursive`    | `<unknown>`     |
| <0.1% |               4 |     13 |  0.308 | `array_unshift`              | `<unknown>`     |
| <0.1% |               4 |     21 |   0.19 | `fopen`                      | `<unknown>`     |
| <0.1% |               3 |      3 |      1 | `define`                     | `<unknown>`     |
| <0.1% |               3 |      9 |  0.333 | `file_put_contents`          | `<unknown>`     |
| <0.1% |               3 |      1 |      3 | `register_shutdown_function` | `<unknown>`     |
| <0.1% |               3 |      2 |    1.5 | `spl_autoload_register`      | `<unknown>`     |
| <0.1% |               2 |     33 |  0.061 | `array_map`                  | `<unknown>`     |
| <0.1% |               2 |      5 |    0.4 | `array_push`                 | `<unknown>`     |
| <0.1% |               2 |      3 |  0.667 | `bind`                       | `Closure`       |
| <0.1% |               2 |      9 |  0.222 | `create`                     | `WeakReference` |

###### Ours

|     % | Retained blocks | Calls |  Mean | Function                                                 | Location                                                      |
| ----: | --------------: | ----: | ----: | -------------------------------------------------------- | ------------------------------------------------------------- |
|  2.3% |             824 |     1 |   824 | `Composer\Autoload\AutoloadGenerator::getStaticFile`     | `./composer/src/Composer/Autoload/AutoloadGenerator.php`      |
|  0.1% |              34 |     1 |    34 | `Composer\Console\Application::getDefaultCommands`       | `./composer/src/Composer/Console/Application.php`             |
|  0.1% |              29 |     1 |    29 | `Composer\Command\UpdateCommand::configure`              | `./composer/src/Composer/Command/UpdateCommand.php`           |
|  0.1% |              28 |     1 |    28 | `Composer\Command\RequireCommand::configure`             | `./composer/src/Composer/Command/RequireCommand.php`          |
|  0.1% |              24 |     1 |    24 | `Composer\Command\CreateProjectCommand::configure`       | `./composer/src/Composer/Command/CreateProjectCommand.php`    |
|  0.1% |              24 |     1 |    24 | `Composer\Command\ShowCommand::configure`                | `./composer/src/Composer/Command/ShowCommand.php`             |
|  0.1% |              21 |     1 |    21 | `Composer\Command\InstallCommand::configure`             | `./composer/src/Composer/Command/InstallCommand.php`          |
|  0.1% |              21 |     1 |    21 | `Composer\Command\RemoveCommand::configure`              | `./composer/src/Composer/Command/RemoveCommand.php`           |
|  0.1% |              20 |     1 |    20 | `main`                                                   | `./profile-memory.php`                                        |
| <0.1% |              17 |     5 |   3.4 | `Composer\EventDispatcher\EventDispatcher::getListeners` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| <0.1% |              17 |     1 |    17 | `Composer\Package\Loader\ArrayLoader::createObject`      | `./composer/src/Composer/Package/Loader/ArrayLoader.php`      |
| <0.1% |              16 |     1 |    16 | `Composer\Factory::createDownloadManager`                | `./composer/src/Composer/Factory.php`                         |
| <0.1% |              15 |     1 |    15 | `Composer\Command\OutdatedCommand::configure`            | `./composer/src/Composer/Command/OutdatedCommand.php`         |
| <0.1% |              13 |     1 |    13 | `Composer\Command\ConfigCommand::configure`              | `./composer/src/Composer/Command/ConfigCommand.php`           |
| <0.1% |              12 |     1 |    12 | `Composer\Command\InitCommand::configure`                | `./composer/src/Composer/Command/InitCommand.php`             |
| <0.1% |              12 |     1 |    12 | `Composer\Command\ReinstallCommand::configure`           | `./composer/src/Composer/Command/ReinstallCommand.php`        |
| <0.1% |              12 |     2 |     6 | `Composer\Util\PackageSorter::sortPackages`              | `./composer/src/Composer/Util/PackageSorter.php`              |
| <0.1% |              11 |    64 | 0.172 | `Composer\Config::setSourceOfConfigValue`                | `./composer/src/Composer/Config.php`                          |
| <0.1% |              11 |     1 |    11 | `Composer\Util\HttpDownloader::__construct`              | `./composer/src/Composer/Util/HttpDownloader.php`             |
| <0.1% |              10 |     1 |    10 | `Composer\Command\DumpAutoloadCommand::configure`        | `./composer/src/Composer/Command/DumpAutoloadCommand.php`     |

#### Total retained blocks

Functions with the most retained blocks recorded within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

|      % | Retained blocks | Calls |    Mean | Function                                                              | Location                                                |
| -----: | --------------: | ----: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |          35,420 |     — |       — | `root`                                                                | `<unknown>`                                             |
|  99.7% |          35,308 |     1 |  35,308 | `main`                                                                | `./profile-memory.php`                                  |
|  86.5% |          30,641 |     1 |  30,641 | `Composer\Console\Application::run`                                   | `./composer/src/Composer/Console/Application.php`       |
|  86.5% |          30,641 |     1 |  30,641 | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`     |
|  86.5% |          30,629 |     1 |  30,629 | `Composer\Console\Application::doRun`                                 | `./composer/src/Composer/Console/Application.php`       |
|  81.2% |          28,753 |   226 | 127.226 | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`            |
|  80.8% |          28,607 |   225 | 127.142 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`        |
|  59.1% |          20,929 |     1 |  20,929 | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`     |
|  58.9% |          20,877 |     1 |  20,877 | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`     |
|  58.9% |          20,877 |     1 |  20,877 | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php` |
|  52.9% |          18,751 |     1 |  18,751 | `Composer\Command\BaseCommand::initialize`                            | `./composer/src/Composer/Command/BaseCommand.php`       |
|  52.9% |          18,727 |     1 |  18,727 | `Composer\Command\BaseCommand::tryComposer`                           | `./composer/src/Composer/Command/BaseCommand.php`       |
|  52.9% |          18,727 |     1 |  18,727 | `Composer\Console\Application::getComposer`                           | `./composer/src/Composer/Console/Application.php`       |
|  52.9% |          18,727 |     1 |  18,727 | `Composer\Factory::create`                                            | `./composer/src/Composer/Factory.php`                   |
|  52.9% |          18,727 |     2 | 9,363.5 | `Composer\Factory::createComposer`                                    | `./composer/src/Composer/Factory.php`                   |
|  20.8% |           7,359 |     3 |   2,453 | `Symfony\Component\Console\Application::find`                         | `./composer/vendor/symfony/console/Application.php`     |
|  20.8% |           7,359 |   148 |  49.723 | `Symfony\Component\Console\Application::init`                         | `./composer/vendor/symfony/console/Application.php`     |
|  20.3% |           7,184 |     1 |   7,184 | `Composer\Console\Application::getDefaultCommands`                    | `./composer/src/Composer/Console/Application.php`       |
|  15.6% |           5,528 |     1 |   5,528 | `Composer\Json\JsonFile::validateJsonSchema`                          | `./composer/src/Composer/Json/JsonFile.php`             |
|  15.6% |           5,528 |     1 |   5,528 | `Composer\Json\JsonFile::validateSchema`                              | `./composer/src/Composer/Json/JsonFile.php`             |

##### Categories

Categories accounting for at least 1.0% of self retained blocks.

###### Third-party

|     % | Retained blocks | Calls |    Mean | Function                                                              | Location                                                                                      |
| ----: | --------------: | ----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 86.5% |          30,641 |     1 |  30,641 | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`                                           |
| 81.2% |          28,753 |   226 | 127.226 | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`                                                  |
| 80.8% |          28,607 |   225 | 127.142 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                              |
| 59.1% |          20,929 |     1 |  20,929 | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`                                           |
| 58.9% |          20,877 |     1 |  20,877 | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`                                           |
| 58.9% |          20,877 |     1 |  20,877 | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php`                                       |
| 20.8% |           7,359 |     3 |   2,453 | `Symfony\Component\Console\Application::find`                         | `./composer/vendor/symfony/console/Application.php`                                           |
| 20.8% |           7,359 |   148 |  49.723 | `Symfony\Component\Console\Application::init`                         | `./composer/vendor/symfony/console/Application.php`                                           |
| 13.3% |           4,720 |     1 |   4,720 | `JsonSchema\Validator::check`                                         | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                    |
| 13.3% |           4,720 |     1 |   4,720 | `JsonSchema\Validator::validate`                                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                    |
| 12.9% |           4,567 |    45 | 101.489 | `JsonSchema\Constraints\Constraint::checkUndefined`                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`       |
| 12.9% |           4,567 |     1 |   4,567 | `JsonSchema\Constraints\SchemaConstraint::check`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
| 11.2% |           3,955 |     2 | 1,977.5 | `JsonSchema\SchemaStorage::addSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
| 10.9% |           3,847 |     5 |   769.4 | `JsonSchema\SchemaStorage::resolveRef`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
| 10.9% |           3,847 |    53 |  72.585 | `JsonSchema\SchemaStorage::resolveRefSchema`                          | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
| 10.9% |           3,846 |     6 |     641 | `JsonSchema\SchemaStorage::getSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  7.8% |           2,772 |     1 |   2,772 | `JsonSchema\Uri\UriRetriever::loadSchema`                             | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`             |
|  7.8% |           2,772 |     1 |   2,772 | `JsonSchema\Uri\UriRetriever::retrieve`                               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`             |
|  4.1% |           1,435 |    34 |  42.206 | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                                       |
|  3.3% |           1,181 | 1,061 |   1.113 | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |

###### Standard library

|     % | Retained blocks |  Calls |   Mean | Function                     | Location         |
| ----: | --------------: | -----: | -----: | ---------------------------- | ---------------- |
|  7.6% |           2,700 |      5 |    540 | `json_decode`                | `<unknown>`      |
|  0.1% |              49 |    162 |  0.302 | `rewind`                     | `FilterIterator` |
| <0.1% |              17 |  3,422 |  0.005 | `explode`                    | `<unknown>`      |
| <0.1% |              15 |      8 |  1.875 | `putenv`                     | `<unknown>`      |
| <0.1% |              12 | 31,904 | <0.001 | `substr`                     | `<unknown>`      |
| <0.1% |              11 |      1 |     11 | `date_default_timezone_get`  | `<unknown>`      |
| <0.1% |               9 |  3,228 |  0.003 | `preg_replace_callback`      | `<unknown>`      |
| <0.1% |               7 |  1,376 |  0.005 | `preg_match_all`             | `<unknown>`      |
| <0.1% |               6 |  3,317 |  0.002 | `implode`                    | `<unknown>`      |
| <0.1% |               5 |    716 |  0.007 | `ltrim`                      | `<unknown>`      |
| <0.1% |               4 |      3 |  1.333 | `array_replace_recursive`    | `<unknown>`      |
| <0.1% |               4 |     13 |  0.308 | `array_unshift`              | `<unknown>`      |
| <0.1% |               4 |     21 |   0.19 | `fopen`                      | `<unknown>`      |
| <0.1% |               3 |      3 |      1 | `define`                     | `<unknown>`      |
| <0.1% |               3 |      9 |  0.333 | `file_put_contents`          | `<unknown>`      |
| <0.1% |               3 |      1 |      3 | `register_shutdown_function` | `<unknown>`      |
| <0.1% |               3 |      2 |    1.5 | `spl_autoload_register`      | `<unknown>`      |
| <0.1% |               2 |     33 |  0.061 | `array_map`                  | `<unknown>`      |
| <0.1% |               2 |      5 |    0.4 | `array_push`                 | `<unknown>`      |
| <0.1% |               2 |      3 |  0.667 | `bind`                       | `Closure`        |

###### Ours

|     % | Retained blocks | Calls |    Mean | Function                                                   | Location                                                       |
| ----: | --------------: | ----: | ------: | ---------------------------------------------------------- | -------------------------------------------------------------- |
| 99.7% |          35,308 |     1 |  35,308 | `main`                                                     | `./profile-memory.php`                                         |
| 86.5% |          30,641 |     1 |  30,641 | `Composer\Console\Application::run`                        | `./composer/src/Composer/Console/Application.php`              |
| 86.5% |          30,629 |     1 |  30,629 | `Composer\Console\Application::doRun`                      | `./composer/src/Composer/Console/Application.php`              |
| 52.9% |          18,751 |     1 |  18,751 | `Composer\Command\BaseCommand::initialize`                 | `./composer/src/Composer/Command/BaseCommand.php`              |
| 52.9% |          18,727 |     1 |  18,727 | `Composer\Command\BaseCommand::tryComposer`                | `./composer/src/Composer/Command/BaseCommand.php`              |
| 52.9% |          18,727 |     1 |  18,727 | `Composer\Console\Application::getComposer`                | `./composer/src/Composer/Console/Application.php`              |
| 52.9% |          18,727 |     1 |  18,727 | `Composer\Factory::create`                                 | `./composer/src/Composer/Factory.php`                          |
| 52.9% |          18,727 |     2 | 9,363.5 | `Composer\Factory::createComposer`                         | `./composer/src/Composer/Factory.php`                          |
| 20.3% |           7,184 |     1 |   7,184 | `Composer\Console\Application::getDefaultCommands`         | `./composer/src/Composer/Console/Application.php`              |
| 15.6% |           5,528 |     1 |   5,528 | `Composer\Json\JsonFile::validateJsonSchema`               | `./composer/src/Composer/Json/JsonFile.php`                    |
| 15.6% |           5,528 |     1 |   5,528 | `Composer\Json\JsonFile::validateSchema`                   | `./composer/src/Composer/Json/JsonFile.php`                    |
| 11.8% |           4,176 |     1 |   4,176 | `Composer\Package\Loader\RootPackageLoader::load`          | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
|  6.0% |           2,109 |     1 |   2,109 | `Composer\Command\DumpAutoloadCommand::execute`            | `./composer/src/Composer/Command/DumpAutoloadCommand.php`      |
|  5.9% |           2,078 |     1 |   2,078 | `Composer\Autoload\AutoloadGenerator::dump`                | `./composer/src/Composer/Autoload/AutoloadGenerator.php`       |
|  5.2% |           1,837 |     1 |   1,837 | `Composer\Factory::createDownloadManager`                  | `./composer/src/Composer/Factory.php`                          |
|  4.2% |           1,497 |     1 |   1,497 | `Composer\Factory::createHttpDownloader`                   | `./composer/src/Composer/Factory.php`                          |
|  3.9% |           1,394 |     1 |   1,394 | `Composer\Package\Version\VersionGuesser::guessVersion`    | `./composer/src/Composer/Package/Version/VersionGuesser.php`   |
|  3.5% |           1,239 |     1 |   1,239 | `Composer\Package\Version\VersionGuesser::guessGitVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php`   |
|  3.5% |           1,222 |     1 |   1,222 | `Composer\Util\HttpDownloader::__construct`                | `./composer/src/Composer/Util/HttpDownloader.php`              |
|  3.0% |           1,066 |     1 |   1,066 | `Composer\Console\Application::__construct`                | `./composer/src/Composer/Console/Application.php`              |

##### Callers

Callers with the largest contribution to each function's total retained blocks. Inlining can make caller attribution imprecise.

###### `main` (`./profile-memory.php`)

|      % | Retained blocks | Calls | Caller | Location    |
| -----: | --------------: | ----: | ------ | ----------- |
| 100.0% |          35,308 |     1 | `root` | `<unknown>` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller | Location               |
| -----: | --------------: | ----: | ------ | ---------------------- |
| 100.0% |          30,641 |     1 | `main` | `./profile-memory.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                              | Location                                          |
| -----: | --------------: | ----: | ----------------------------------- | ------------------------------------------------- |
| 100.0% |          30,641 |     1 | `Composer\Console\Application::run` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller                                       | Location                                            |
| -----: | --------------: | ----: | -------------------------------------------- | --------------------------------------------------- |
| 100.0% |          30,629 |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Autoload\ClassLoader::loadClass` (`./composer/vendor/composer/ClassLoader.php`)

|     % | Retained blocks | Calls | Caller                                             | Location                                          |
| ----: | --------------: | ----: | -------------------------------------------------- | ------------------------------------------------- |
| 17.8% |           5,113 |    31 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php` |
|  8.8% |           2,541 |    11 | `Composer\Factory::createComposer`                 | `./composer/src/Composer/Factory.php`             |
|  8.1% |           2,318 |     9 | `Composer\Console\Application::doRun`              | `./composer/src/Composer/Console/Application.php` |
|  6.8% |           1,950 |     3 | `main`                                             | `./profile-memory.php`                            |
|  6.3% |           1,815 |    13 | `Composer\Factory::createDownloadManager`          | `./composer/src/Composer/Factory.php`             |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`./composer/vendor/composer/ClassLoader.php:575`)

|  % | Retained blocks | Calls | Caller                                     | Location                                     |
| -: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  — |               — |   225 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                                | Location                                          |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------- |
| 100.0% |          20,929 |     1 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                                         | Location                                            |
| -----: | --------------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
| 100.0% |          20,877 |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

|      % | Retained blocks | Calls | Caller                                                | Location                                            |
| -----: | --------------: | ----: | ----------------------------------------------------- | --------------------------------------------------- |
| 100.0% |          20,877 |     1 | `Symfony\Component\Console\Application::doRunCommand` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % | Retained blocks | Calls | Caller                                           | Location                                                |
| -----: | --------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% |          18,751 |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % | Retained blocks | Calls | Caller                                     | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------ | ------------------------------------------------- |
| 100.0% |          18,727 |     1 | `Composer\Command\BaseCommand::initialize` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller                                      | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% |          18,727 |     1 | `Composer\Command\BaseCommand::tryComposer` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Caller                                      | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% |          18,727 |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Caller                                   | Location                              |
| -----: | --------------: | ----: | ---------------------------------------- | ------------------------------------- |
| 100.0% |          18,727 |     1 | `Composer\Factory::create`               | `./composer/src/Composer/Factory.php` |
|      — |               — |     1 | `Composer\Factory::createGlobalComposer` | `./composer/src/Composer/Factory.php` |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                                | Location                                          |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------- |
| 100.0% |           7,359 |     2 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                                        | Location                                            |
| -----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% |           7,359 |     3 | `Symfony\Component\Console\Application::find` | `./composer/vendor/symfony/console/Application.php` |
|      — |               — |    34 | `Symfony\Component\Console\Application::add`  | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller                                        | Location                                            |
| -----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% |           7,184 |     1 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % | Retained blocks | Calls | Caller                                   | Location                                    |
| -----: | --------------: | ----: | ---------------------------------------- | ------------------------------------------- |
| 100.0% |           5,528 |     1 | `Composer\Json\JsonFile::validateSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |           5,528 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % | Retained blocks | Calls | Caller                                       | Location                                    |
| -----: | --------------: | ----: | -------------------------------------------- | ------------------------------------------- |
| 100.0% |           4,720 |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % | Retained blocks | Calls | Caller                        | Location                                                                   |
| -----: | --------------: | ----: | ----------------------------- | -------------------------------------------------------------------------- |
| 100.0% |           4,720 |     1 | `JsonSchema\Validator::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

|      % | Retained blocks | Calls | Caller                                                        | Location                                                                                      |
| -----: | --------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% |           4,567 |     1 | `JsonSchema\Constraints\SchemaConstraint::check`              | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|      — |               — |    44 | `JsonSchema\Constraints\ObjectConstraint::validateProperties` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

|      % | Retained blocks | Calls | Caller                           | Location                                                                   |
| -----: | --------------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
| 100.0% |           4,567 |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

|      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |           4,176 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|     % | Retained blocks | Calls | Caller                                | Location                                                                       |
| ----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 97.2% |           3,846 |     1 | `JsonSchema\SchemaStorage::getSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |
|  2.8% |             109 |     1 | `JsonSchema\Validator::validate`      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`     |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|  % | Retained blocks | Calls | Caller                                       | Location                                                                       |
| -: | --------------: | ----: | -------------------------------------------- | ------------------------------------------------------------------------------ |
|  — |               — |     5 | `JsonSchema\SchemaStorage::resolveRefSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Caller                                              | Location                                                                                |
| -----: | --------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |           3,847 |    45 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|      — |               — |     8 | `JsonSchema\SchemaStorage::resolveRef`              | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Caller                                 | Location                                                                       |
| -----: | --------------: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           3,846 |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % | Retained blocks | Calls | Caller                                  | Location                                                                          |
| -----: | --------------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |           2,772 |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % | Retained blocks | Calls | Caller                                | Location                                                                       |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           2,772 |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `json_decode` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                    | Location                                                                          |
| ----: | --------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 99.6% |           2,690 |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
|  0.4% |              10 |     2 | `Composer\Json\JsonFile::parseJson`       | `./composer/src/Composer/Json/JsonFile.php`                                       |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

|      % | Retained blocks | Calls | Caller                                           | Location                                                |
| -----: | --------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% |           2,109 |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

|      % | Retained blocks | Calls | Caller                                          | Location                                                  |
| -----: | --------------: | ----: | ----------------------------------------------- | --------------------------------------------------------- |
| 100.0% |           2,078 |     1 | `Composer\Command\DumpAutoloadCommand::execute` | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |           1,837 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createHttpDownloader` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |           1,497 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % | Retained blocks | Calls | Caller                                                           | Location                                                        |
| ----: | --------------: | ----: | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| 89.1% |           1,279 |    30 | `Composer\Console\Application::getDefaultCommands`               | `./composer/src/Composer/Console/Application.php`               |
|  9.8% |             141 |     3 | `Symfony\Component\Console\Application::getDefaultCommands`      | `./composer/vendor/symfony/console/Application.php`             |
|  1.0% |              15 |     1 | `Symfony\Component\Console\Command\CompleteCommand::__construct` | `./composer/vendor/symfony/console/Command/CompleteCommand.php` |

###### `Composer\Package\Version\VersionGuesser::guessVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|      % | Retained blocks | Calls | Caller                                            | Location                                                       |
| -----: | --------------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
| 100.0% |           1,394 |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |

###### `Composer\Package\Version\VersionGuesser::guessGitVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|      % | Retained blocks | Calls | Caller                                                  | Location                                                     |
| -----: | --------------: | ----: | ------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |           1,239 |     1 | `Composer\Package\Version\VersionGuesser::guessVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php` |

###### `Composer\Util\HttpDownloader::__construct` (`./composer/src/Composer/Util/HttpDownloader.php`)

|      % | Retained blocks | Calls | Caller                                   | Location                              |
| -----: | --------------: | ----: | ---------------------------------------- | ------------------------------------- |
| 100.0% |           1,222 |     1 | `Composer\Factory::createHttpDownloader` | `./composer/src/Composer/Factory.php` |

###### `JsonSchema\SchemaStorage::expandRefs` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Caller                                | Location                                                                       |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           1,181 |     2 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `Composer\Console\Application::__construct` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller | Location               |
| -----: | --------------: | ----: | ------ | ---------------------- |
| 100.0% |           1,066 |     1 | `main` | `./profile-memory.php` |

###### `rewind` (`FilterIterator`)

|      % | Retained blocks | Calls | Caller                                                    | Location                                                                   |
| -----: | --------------: | ----: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| 100.0% |              49 |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |

###### `explode` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                                       | Location                                                                            |
| ----: | --------------: | ----: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| 58.8% |              10 |   194 | `Symfony\Component\Console\Input\InputDefinition::addOption` | `./composer/vendor/symfony/console/Input/InputDefinition.php`                       |
| 29.4% |               5 |     2 | `Symfony\Component\Console\Command\Command::__construct`     | `./composer/vendor/symfony/console/Command/Command.php`                             |
|  5.9% |               1 |     1 | `Composer\ClassMapGenerator\PhpFileParser::getExtraTypes`    | `./composer/vendor/composer/class-map-generator/src/PhpFileParser.php`              |
|  5.9% |               1 |    25 | `JsonSchema\Entity\JsonPointer::__construct`                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php` |

###### `putenv` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                               | Location                                            |
| ----: | --------------: | ----: | ---------------------------------------------------- | --------------------------------------------------- |
| 40.0% |               6 |     3 | `Composer\Util\Platform::putEnv`                     | `./composer/src/Composer/Util/Platform.php`         |
| 33.3% |               5 |     2 | `Symfony\Component\Console\Application::run`         | `./composer/vendor/symfony/console/Application.php` |
| 13.3% |               2 |     2 | `Composer\Util\Platform::clearEnv`                   | `./composer/src/Composer/Util/Platform.php`         |
| 13.3% |               2 |     1 | `Symfony\Component\Console\Application::configureIO` | `./composer/vendor/symfony/console/Application.php` |

###### `substr` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                                     | Location                                                  |
| ----: | --------------: | ----: | ---------------------------------------------------------- | --------------------------------------------------------- |
| 91.7% |              11 |    11 | `Symfony\Component\Console\Input\InputOption::__construct` | `./composer/vendor/symfony/console/Input/InputOption.php` |
|  8.3% |               1 |     3 | `Symfony\Component\Console\Input\ArrayInput::parse`        | `./composer/vendor/symfony/console/Input/ArrayInput.php`  |

###### `date_default_timezone_get` (`<unknown>`)

|      % | Retained blocks | Calls | Caller                         | Location                                    |
| -----: | --------------: | ----: | ------------------------------ | ------------------------------------------- |
| 100.0% |              11 |     1 | `Composer\Util\Silencer::call` | `./composer/src/Composer/Util/Silencer.php` |

###### `preg_replace_callback` (`<unknown>`)

|  % | Retained blocks | Calls | Caller                                | Location                                       |
| -: | --------------: | ----: | ------------------------------------- | ---------------------------------------------- |
|  — |               — | 3,221 | `Composer\Pcre\Preg::replaceCallback` | `./composer/vendor/composer/pcre/src/Preg.php` |

###### `preg_match_all` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                                               | Location                                                          |
| ----: | --------------: | ----: | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 71.4% |               5 | 1,320 | `Composer\Pcre\Preg::matchAll`                                       | `./composer/vendor/composer/pcre/src/Preg.php`                    |
| 28.6% |               2 |    20 | `Symfony\Component\Console\Formatter\OutputFormatter::formatAndWrap` | `./composer/vendor/symfony/console/Formatter/OutputFormatter.php` |

###### `implode` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                                     | Location                                                  |
| ----: | --------------: | ----: | ---------------------------------------------------------- | --------------------------------------------------------- |
| 66.7% |               4 |    89 | `Symfony\Component\Console\Input\InputOption::__construct` | `./composer/vendor/symfony/console/Input/InputOption.php` |
| 33.3% |               2 |     2 | `Composer\Util\StreamContextFactory::getTlsDefaults`       | `./composer/src/Composer/Util/StreamContextFactory.php`   |

###### `ltrim` (`<unknown>`)

|      % | Retained blocks | Calls | Caller                                                     | Location                                                  |
| -----: | --------------: | ----: | ---------------------------------------------------------- | --------------------------------------------------------- |
| 100.0% |               5 |    89 | `Symfony\Component\Console\Input\InputOption::__construct` | `./composer/vendor/symfony/console/Input/InputOption.php` |

###### `array_replace_recursive` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                        | Location                                            |
| ----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 50.0% |               2 |     1 | `Composer\Util\HttpDownloader::__construct`   | `./composer/src/Composer/Util/HttpDownloader.php`   |
| 50.0% |               2 |     1 | `Composer\Util\RemoteFilesystem::__construct` | `./composer/src/Composer/Util/RemoteFilesystem.php` |

###### `array_unshift` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                                 | Location                                                      |
| ----: | --------------: | ----: | ------------------------------------------------------ | ------------------------------------------------------------- |
| 50.0% |               2 |     3 | `Composer\Installer\InstallationManager::addInstaller` | `./composer/src/Composer/Installer/InstallationManager.php`   |
| 50.0% |               2 |     9 | `Seld\Signal\SignalHandler::create`                    | `./composer/vendor/seld/signal-handler/src/SignalHandler.php` |

###### `fopen` (`<unknown>`)

|      % | Retained blocks | Calls | Caller | Location               |
| -----: | --------------: | ----: | ------ | ---------------------- |
| 100.0% |               4 |     1 | `main` | `./profile-memory.php` |

###### `define` (`<unknown>`)

|      % | Retained blocks | Calls | Caller    | Location                                                           |
| -----: | --------------: | ----: | --------- | ------------------------------------------------------------------ |
| 100.0% |               3 |     3 | `require` | `./composer/vendor/symfony/polyfill-intl-grapheme/bootstrap80.php` |

###### `file_put_contents` (`<unknown>`)

|      % | Retained blocks | Calls | Caller                                                                          | Location                                              |
| -----: | --------------: | ----: | ------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 100.0% |               3 |     1 | `Composer\Console\Application::{closure:Composer\Console\Application::doRun()}` | `./composer/src/Composer/Console/Application.php:349` |

###### `register_shutdown_function` (`<unknown>`)

|      % | Retained blocks | Calls | Caller                                      | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% |               3 |     1 | `Composer\Console\Application::__construct` | `./composer/src/Composer/Console/Application.php` |

###### `spl_autoload_register` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                                    | Location                                       |
| ----: | --------------: | ----: | --------------------------------------------------------- | ---------------------------------------------- |
| 66.7% |               2 |     1 | `ComposerAutoloaderInitComposerPhar1724333316::getLoader` | `./composer/vendor/composer/autoload_real.php` |
| 33.3% |               1 |     1 | `Composer\Autoload\ClassLoader::register`                 | `./composer/vendor/composer/ClassLoader.php`   |

###### `array_map` (`<unknown>`)

|      % | Retained blocks | Calls | Caller                              | Location                                                      |
| -----: | --------------: | ----: | ----------------------------------- | ------------------------------------------------------------- |
| 100.0% |               2 |     9 | `Seld\Signal\SignalHandler::create` | `./composer/vendor/seld/signal-handler/src/SignalHandler.php` |

###### `array_push` (`<unknown>`)

|      % | Retained blocks | Calls | Caller                                                | Location                                                      |
| -----: | --------------: | ----: | ----------------------------------------------------- | ------------------------------------------------------------- |
| 100.0% |               2 |     5 | `Composer\EventDispatcher\EventDispatcher::pushEvent` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `bind` (`Closure`)

|      % | Retained blocks | Calls | Caller                                                    | Location                                     |
| -----: | --------------: | ----: | --------------------------------------------------------- | -------------------------------------------- |
| 100.0% |               2 |     1 | `Composer\Autoload\ClassLoader::initializeIncludeClosure` | `./composer/vendor/composer/ClassLoader.php` |

##### Callees

Callees with the largest contribution to each function's total retained blocks. Inlining can make callee attribution imprecise.

###### `root` (`<unknown>`)

|     % | Retained blocks | Calls | Callee | Location               |
| ----: | --------------: | ----: | ------ | ---------------------- |
| 99.7% |          35,308 |     1 | `main` | `./profile-memory.php` |

###### `main` (`./profile-memory.php`)

|     % | Retained blocks | Calls | Callee                                                 | Location                                              |
| ----: | --------------: | ----: | ------------------------------------------------------ | ----------------------------------------------------- |
| 86.8% |          30,641 |     1 | `Composer\Console\Application::run`                    | `./composer/src/Composer/Console/Application.php`     |
|  5.5% |           1,950 |     3 | `Composer\Autoload\ClassLoader::loadClass`             | `./composer/vendor/composer/ClassLoader.php`          |
|  3.0% |           1,066 |     1 | `Composer\Console\Application::__construct`            | `./composer/src/Composer/Console/Application.php`     |
|  2.6% |             903 |     1 | `require`                                              | `./composer/src/bootstrap.php`                        |
|  1.5% |             543 |     1 | `Symfony\Component\Console\Output\Output::__construct` | `./composer/vendor/symfony/console/Output/Output.php` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Callee                                       | Location                                            |
| -----: | --------------: | ----: | -------------------------------------------- | --------------------------------------------------- |
| 100.0% |          30,641 |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Callee                                               | Location                                            |
| -----: | --------------: | ----: | ---------------------------------------------------- | --------------------------------------------------- |
| 100.0% |          30,629 |     1 | `Composer\Console\Application::doRun`                | `./composer/src/Composer/Console/Application.php`   |
|  <0.1% |               5 |     1 | `Symfony\Component\Console\Application::configureIO` | `./composer/vendor/symfony/console/Application.php` |
|  <0.1% |               5 |     2 | `putenv`                                             | `<unknown>`                                         |
|  <0.1% |               1 |     1 | `Symfony\Component\Console\Terminal::getHeight`      | `./composer/vendor/symfony/console/Terminal.php`    |
|  <0.1% |               1 |     2 | `set_exception_handler`                              | `<unknown>`                                         |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|     % | Retained blocks | Calls | Callee                                         | Location                                            |
| ----: | --------------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
| 68.3% |          20,929 |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |
| 24.0% |           7,359 |     2 | `Symfony\Component\Console\Application::find`  | `./composer/vendor/symfony/console/Application.php` |
|  7.6% |           2,318 |     9 | `Composer\Autoload\ClassLoader::loadClass`     | `./composer/vendor/composer/ClassLoader.php`        |
| <0.1% |               9 |     2 | `Composer\Util\Silencer::call`                 | `./composer/src/Composer/Util/Silencer.php`         |
| <0.1% |               3 |     1 | `Composer\Util\ErrorHandler::register`         | `./composer/src/Composer/Util/ErrorHandler.php`     |

###### `Composer\Autoload\ClassLoader::loadClass` (`./composer/vendor/composer/ClassLoader.php`)

|     % | Retained blocks | Calls | Callee                                                                | Location                                         |
| ----: | --------------: | ----: | --------------------------------------------------------------------- | ------------------------------------------------ |
| <0.1% |               2 |   226 | `Composer\Autoload\ClassLoader::findFile`                             | `./composer/vendor/composer/ClassLoader.php`     |
|     — |               — |   225 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575` |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`./composer/vendor/composer/ClassLoader.php:575`)

|     % | Retained blocks | Calls | Callee    | Location                                                   |
| ----: | --------------: | ----: | --------- | ---------------------------------------------------------- |
| <0.1% |               7 |     1 | `include` | `./composer/src/Composer/Command/RequireCommand.php`       |
| <0.1% |               5 |     1 | `include` | `./composer/src/Composer/Command/BumpCommand.php`          |
| <0.1% |               5 |     1 | `include` | `./composer/src/Composer/Command/CreateProjectCommand.php` |
| <0.1% |               5 |     1 | `include` | `./composer/src/Composer/Command/HomeCommand.php`          |
| <0.1% |               5 |     1 | `include` | `./composer/src/Composer/Command/InstallCommand.php`       |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

|     % | Retained blocks | Calls | Callee                                                 | Location                                            |
| ----: | --------------: | ----: | ------------------------------------------------------ | --------------------------------------------------- |
| 99.8% |          20,877 |     1 | `Symfony\Component\Console\Application::doRunCommand`  | `./composer/vendor/symfony/console/Application.php` |
|  0.2% |              42 |     1 | `Symfony\Component\Console\Application::getDefinition` | `./composer/vendor/symfony/console/Application.php` |
| <0.1% |              10 |     1 | `Symfony\Component\Console\Input\Input::bind`          | `./composer/vendor/symfony/console/Input/Input.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Callee                                           | Location                                                |
| -----: | --------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% |          20,877 |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % | Retained blocks | Calls | Callee                                                                  | Location                                                  |
| ----: | --------------: | ----: | ----------------------------------------------------------------------- | --------------------------------------------------------- |
| 89.8% |          18,751 |     1 | `Composer\Command\BaseCommand::initialize`                              | `./composer/src/Composer/Command/BaseCommand.php`         |
| 10.1% |           2,109 |     1 | `Composer\Command\DumpAutoloadCommand::execute`                         | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |
|  0.1% |              12 |     1 | `Symfony\Component\Console\Command\Command::mergeApplicationDefinition` | `./composer/vendor/symfony/console/Command/Command.php`   |
| <0.1% |               5 |     1 | `Symfony\Component\Console\Input\Input::bind`                           | `./composer/vendor/symfony/console/Input/Input.php`       |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

|     % | Retained blocks | Calls | Callee                                               | Location                                                      |
| ----: | --------------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------- |
| 99.9% |          18,727 |     1 | `Composer\Command\BaseCommand::tryComposer`          | `./composer/src/Composer/Command/BaseCommand.php`             |
|  0.1% |              21 |     1 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`                  |
| <0.1% |               3 |     1 | `Composer\EventDispatcher\EventDispatcher::dispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % | Retained blocks | Calls | Callee                                      | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% |          18,727 |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Callee                     | Location                              |
| -----: | --------------: | ----: | -------------------------- | ------------------------------------- |
| 100.0% |          18,727 |     1 | `Composer\Factory::create` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Callee                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |          18,727 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

|     % | Retained blocks | Calls | Callee                                            | Location                                                       |
| ----: | --------------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
| 29.5% |           5,528 |     1 | `Composer\Json\JsonFile::validateSchema`          | `./composer/src/Composer/Json/JsonFile.php`                    |
| 22.3% |           4,176 |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
| 13.6% |           2,541 |    11 | `Composer\Autoload\ClassLoader::loadClass`        | `./composer/vendor/composer/ClassLoader.php`                   |
|  9.8% |           1,837 |     1 | `Composer\Factory::createDownloadManager`         | `./composer/src/Composer/Factory.php`                          |
|  8.0% |           1,497 |     1 | `Composer\Factory::createHttpDownloader`          | `./composer/src/Composer/Factory.php`                          |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Callee                                        | Location                                            |
| -----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% |           7,359 |     3 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

|     % | Retained blocks | Calls | Callee                                             | Location                                            |
| ----: | --------------: | ----: | -------------------------------------------------- | --------------------------------------------------- |
| 97.6% |           7,184 |     1 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php`   |
|     — |               — |    34 | `Symfony\Component\Console\Application::add`       | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

|     % | Retained blocks | Calls | Callee                                                      | Location                                                |
| ----: | --------------: | ----: | ----------------------------------------------------------- | ------------------------------------------------------- |
| 71.2% |           5,113 |    31 | `Composer\Autoload\ClassLoader::loadClass`                  | `./composer/vendor/composer/ClassLoader.php`            |
| 17.8% |           1,279 |    30 | `Symfony\Component\Console\Command\Command::__construct`    | `./composer/vendor/symfony/console/Command/Command.php` |
| 10.6% |             758 |     1 | `Symfony\Component\Console\Application::getDefaultCommands` | `./composer/vendor/symfony/console/Application.php`     |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|     % | Retained blocks | Calls | Callee                                               | Location                                                                                    |
| ----: | --------------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 85.4% |           4,720 |     1 | `JsonSchema\Validator::check`                        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                  |
| 11.3% |             624 |     1 | `JsonSchema\Constraints\BaseConstraint::__construct` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php` |
|  3.3% |             181 |     1 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`                                                |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % | Retained blocks | Calls | Callee                                       | Location                                    |
| -----: | --------------: | ----: | -------------------------------------------- | ------------------------------------------- |
| 100.0% |           5,528 |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % | Retained blocks | Calls | Callee                           | Location                                                                   |
| -----: | --------------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
| 100.0% |           4,720 |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|     % | Retained blocks | Calls | Callee                                              | Location                                                                                      |
| ----: | --------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 96.8% |           4,567 |     1 | `JsonSchema\Constraints\SchemaConstraint::check`    | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|  2.3% |             109 |     1 | `JsonSchema\SchemaStorage::addSchema`               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  0.9% |              44 |     1 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`          |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

|     % | Retained blocks | Calls | Callee                                              | Location                                                                                         |
| ----: | --------------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 84.2% |           3,847 |    45 | `JsonSchema\SchemaStorage::resolveRefSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|  3.0% |             136 |    45 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`             |
|     — |               — |    45 | `JsonSchema\Constraints\UndefinedConstraint::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

|      % | Retained blocks | Calls | Callee                                              | Location                                                                                |
| -----: | --------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |           4,567 |     1 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

|     % | Retained blocks | Calls | Callee                                                                 | Location                                                           |
| ----: | --------------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 33.4% |           1,394 |     1 | `Composer\Package\Version\VersionGuesser::guessVersion`                | `./composer/src/Composer/Package/Version/VersionGuesser.php`       |
| 22.9% |             957 |     1 | `Composer\Package\Loader\ArrayLoader::load`                            | `./composer/src/Composer/Package/Loader/ArrayLoader.php`           |
| 20.9% |             871 |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./composer/src/Composer/Repository/RepositoryFactory.php`         |
| 15.5% |             647 |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./composer/src/Composer/Package/Loader/ValidatingArrayLoader.php` |
|  7.3% |             305 |     1 | `Composer\Autoload\ClassLoader::loadClass`                             | `./composer/vendor/composer/ClassLoader.php`                       |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|     % | Retained blocks | Calls | Callee                                  | Location                                                                          |
| ----: | --------------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
| 70.1% |           2,772 |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
| 29.9% |           1,181 |     2 | `JsonSchema\SchemaStorage::expandRefs`  | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`    |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Callee                                       | Location                                                                            |
| -----: | --------------: | ----: | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |           3,846 |     5 | `JsonSchema\SchemaStorage::getSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`      |
|  <0.1% |               1 |     5 | `JsonSchema\Entity\JsonPointer::__construct` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php` |
|      — |               — |     8 | `JsonSchema\SchemaStorage::resolveRefSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`      |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|  % | Retained blocks | Calls | Callee                                 | Location                                                                       |
| -: | --------------: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
|  — |               — |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Callee                                | Location                                                                       |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           3,846 |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|     % | Retained blocks | Calls | Callee                                                | Location                                                                                        |
| ----: | --------------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 97.0% |           2,690 |     1 | `json_decode`                                         | `<unknown>`                                                                                     |
|  2.8% |              79 |     1 | `JsonSchema\Uri\UriRetriever::getUriRetriever`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`               |
| <0.1% |               1 |     1 | `JsonSchema\Uri\Retrievers\FileGetContents::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % | Retained blocks | Calls | Callee                                    | Location                                                                          |
| -----: | --------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |           2,772 |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

|     % | Retained blocks | Calls | Callee                                                       | Location                                                      |
| ----: | --------------: | ----: | ------------------------------------------------------------ | ------------------------------------------------------------- |
| 98.5% |           2,078 |     1 | `Composer\Autoload\AutoloadGenerator::dump`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`      |
|  1.3% |              27 |     1 | `Composer\Autoload\ClassLoader::loadClass`                   | `./composer/vendor/composer/ClassLoader.php`                  |
|  0.1% |               3 |     1 | `Composer\EventDispatcher\EventDispatcher::dispatch`         | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| <0.1% |               1 |     1 | `Composer\Command\BaseCommand::getPlatformRequirementFilter` | `./composer/src/Composer/Command/BaseCommand.php`             |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

|     % | Retained blocks | Calls | Callee                                                      | Location                                                                   |
| ----: | --------------: | ----: | ----------------------------------------------------------- | -------------------------------------------------------------------------- |
| 41.0% |             852 |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths`   | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
| 39.7% |             824 |     1 | `Composer\Autoload\AutoloadGenerator::getStaticFile`        | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                   |
|  8.1% |             169 |     1 | `Composer\Autoload\ClassLoader::loadClass`                  | `./composer/vendor/composer/ClassLoader.php`                               |
|  4.2% |              88 |     1 | `Composer\ClassMapGenerator\ClassMapGenerator::__construct` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
|  2.9% |              61 |     1 | `Composer\Autoload\AutoloadGenerator::getPlatformCheck`     | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                   |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

|     % | Retained blocks | Calls | Callee                                               | Location                                                 |
| ----: | --------------: | ----: | ---------------------------------------------------- | -------------------------------------------------------- |
| 98.8% |           1,815 |    13 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`             |
|  0.1% |               2 |     1 | `Composer\Cache::__construct`                        | `./composer/src/Composer/Cache.php`                      |
|  0.1% |               2 |    13 | `Composer\Downloader\DownloadManager::setDownloader` | `./composer/src/Composer/Downloader/DownloadManager.php` |
|  0.1% |               1 |     8 | `Composer\Downloader\FileDownloader::__construct`    | `./composer/src/Composer/Downloader/FileDownloader.php`  |
|  0.1% |               1 |     1 | `Composer\Downloader\GitDownloader::__construct`     | `./composer/src/Composer/Downloader/GitDownloader.php`   |

###### `Composer\Factory::createHttpDownloader` (`./composer/src/Composer/Factory.php`)

|     % | Retained blocks | Calls | Callee                                      | Location                                          |
| ----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 81.6% |           1,222 |     1 | `Composer\Util\HttpDownloader::__construct` | `./composer/src/Composer/Util/HttpDownloader.php` |
| 18.1% |             271 |     1 | `Composer\Autoload\ClassLoader::loadClass`  | `./composer/vendor/composer/ClassLoader.php`      |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % | Retained blocks | Calls | Callee                                                     | Location                                                    |
| ----: | --------------: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------- |
| 35.5% |             510 |     1 | `Composer\Command\InitCommand::configure`                  | `./composer/src/Composer/Command/InitCommand.php`           |
| 18.3% |             263 |     1 | `Composer\Command\InstallCommand::configure`               | `./composer/src/Composer/Command/InstallCommand.php`        |
|  8.4% |             120 |     1 | `Symfony\Component\Console\Command\HelpCommand::configure` | `./composer/vendor/symfony/console/Command/HelpCommand.php` |
|  3.1% |              44 |     1 | `Composer\Command\ConfigCommand::configure`                | `./composer/src/Composer/Command/ConfigCommand.php`         |
|  2.9% |              42 |     1 | `Composer\Command\UpdateCommand::configure`                | `./composer/src/Composer/Command/UpdateCommand.php`         |

###### `Composer\Package\Version\VersionGuesser::guessVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|     % | Retained blocks | Calls | Callee                                                     | Location                                                     |
| ----: | --------------: | ----: | ---------------------------------------------------------- | ------------------------------------------------------------ |
| 88.9% |           1,239 |     1 | `Composer\Package\Version\VersionGuesser::guessGitVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php` |
| 11.1% |             155 |     1 | `Composer\Package\Version\VersionGuesser::guessSvnVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php` |

###### `Composer\Package\Version\VersionGuesser::guessGitVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|     % | Retained blocks | Calls | Callee                                      | Location                                           |
| ----: | --------------: | ----: | ------------------------------------------- | -------------------------------------------------- |
| 80.7% |           1,000 |     2 | `Composer\Util\ProcessExecutor::execute`    | `./composer/src/Composer/Util/ProcessExecutor.php` |
| 18.8% |             233 |     1 | `Composer\Autoload\ClassLoader::loadClass`  | `./composer/vendor/composer/ClassLoader.php`       |
|  0.4% |               5 |     1 | `Composer\Util\Git::cleanEnv`               | `./composer/src/Composer/Util/Git.php`             |
|  0.1% |               1 |     1 | `Composer\Util\Git::getNoShowSignatureFlag` | `./composer/src/Composer/Util/Git.php`             |

###### `Composer\Util\HttpDownloader::__construct` (`./composer/src/Composer/Util/HttpDownloader.php`)

|     % | Retained blocks | Calls | Callee                                               | Location                                                |
| ----: | --------------: | ----: | ---------------------------------------------------- | ------------------------------------------------------- |
| 68.8% |             841 |     3 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`            |
| 15.4% |             188 |     1 | `Composer\Util\StreamContextFactory::getTlsDefaults` | `./composer/src/Composer/Util/StreamContextFactory.php` |
| 14.2% |             174 |     1 | `Composer\Util\Http\CurlDownloader::__construct`     | `./composer/src/Composer/Util/Http/CurlDownloader.php`  |
|  0.5% |               6 |     1 | `Composer\Util\RemoteFilesystem::__construct`        | `./composer/src/Composer/Util/RemoteFilesystem.php`     |
|  0.2% |               2 |     1 | `array_replace_recursive`                            | `<unknown>`                                             |

###### `JsonSchema\SchemaStorage::expandRefs` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|    % | Retained blocks | Calls | Callee                                      | Location                                                                            |
| ---: | --------------: | ----: | ------------------------------------------- | ----------------------------------------------------------------------------------- |
| 8.6% |             102 |     1 | `Composer\Autoload\ClassLoader::loadClass`  | `./composer/vendor/composer/ClassLoader.php`                                        |
| 1.6% |              19 |    19 | `JsonSchema\Entity\JsonPointer::__toString` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php` |

###### `Composer\Console\Application::__construct` (`./composer/src/Composer/Console/Application.php`)

|     % | Retained blocks | Calls | Callee                                               | Location                                                      |
| ----: | --------------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------- |
| 86.4% |             921 |     4 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`                  |
| 10.5% |             112 |     1 | `Symfony\Component\Console\Application::__construct` | `./composer/vendor/symfony/console/Application.php`           |
|  1.5% |              16 |     1 | `Composer\Util\Silencer::call`                       | `./composer/src/Composer/Util/Silencer.php`                   |
|  0.8% |               8 |     1 | `Seld\Signal\SignalHandler::create`                  | `./composer/vendor/seld/signal-handler/src/SignalHandler.php` |
|  0.3% |               3 |     1 | `register_shutdown_function`                         | `<unknown>`                                                   |

###### `rewind` (`FilterIterator`)

|      % | Retained blocks | Calls | Callee                                                                  | Location                                                                   |
| -----: | --------------: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 100.0% |              49 |   153 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` | `./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php` |

###### `preg_replace_callback` (`<unknown>`)

|  % | Retained blocks | Calls | Callee                                                  | Location                                 |
| -: | --------------: | ----: | ------------------------------------------------------- | ---------------------------------------- |
|  — |               — |     3 | `Composer\Config::{closure:Composer\Config::process()}` | `./composer/src/Composer/Config.php:531` |

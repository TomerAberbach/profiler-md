# Retained heap and retained block profile

Retained 7.82 MiB and recorded 35,342 retained blocks.

| Category         |     % |     Size | Retained blocks |
| ---------------- | ----: | -------: | --------------: |
| Third-party      | 90.7% | 7.09 MiB |          30,823 |
| Ours             |  5.5% |  438 KiB |           1,584 |
| Standard library |  3.7% |  294 KiB |           2,823 |
| Native           |  0.2% | 13.3 KiB |             112 |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-php-workload/`.

`—` stands for an unrecorded number of calls or a recursive call's cost, which may be overcounted.

## Retained heap

### Hottest functions

#### Self size

Functions with the most bytes retained within the function body, excluding callees.

|     % |     Size | Calls |     Mean | Function                                                              | Location                                                                       |
| ----: | -------: | ----: | -------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 86.1% | 6.73 MiB |   225 | 30.6 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                               |
|  2.9% |  231 KiB |     5 | 46.3 KiB | `json_decode`                                                         | `<unknown>`                                                                    |
|  0.9% |   69 KiB |    34 | 2.03 KiB | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                        |
|  0.8% |   66 KiB |     1 |   66 KiB | `Composer\Autoload\AutoloadGenerator::getStaticFile`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                       |
|  0.8% | 65.6 KiB |     5 | 13.1 KiB | `Composer\EventDispatcher\EventDispatcher::getListeners`              | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`                  |
|  0.8% |   64 KiB |     3 | 21.3 KiB | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths`             | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php`     |
|  0.8% |   64 KiB |    57 | 1.12 KiB | `Composer\IO\ConsoleIO::writeError`                                   | `./composer/src/Composer/IO/ConsoleIO.php`                                     |
|  0.7% | 52.4 KiB |    13 | 4.03 KiB | `file_get_contents`                                                   | `<unknown>`                                                                    |
|  0.4% | 33.1 KiB |     1 | 33.1 KiB | `ComposerAutoloaderInitComposerPhar1718050272::loadClassLoader`       | `./composer/vendor/composer/autoload_real.php`                                 |
|  0.4% |   33 KiB | 1,056 |     32 B | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |
|  0.4% | 32.9 KiB |   284 |    119 B | `Symfony\Component\Console\Input\InputDefinition::addOption`          | `./composer/vendor/symfony/console/Input/InputDefinition.php`                  |
|  0.3% | 27.1 KiB |     1 | 27.1 KiB | `require`                                                             | `./composer/vendor/react/promise/src/functions_include.php`                    |
|  0.3% | 23.6 KiB |     1 | 23.6 KiB | `ComposerAutoloaderInitComposerPhar1718050272::getLoader`             | `./composer/vendor/composer/autoload_real.php`                                 |
|  0.2% | 13.3 KiB |     — |        — | `root`                                                                | `<unknown>`                                                                    |
|  0.2% | 13.2 KiB |    52 |    259 B | `Symfony\Component\Console\Output\BufferedOutput::doWrite`            | `./composer/vendor/symfony/console/Output/BufferedOutput.php`                  |
|  0.1% | 10.6 KiB |    10 | 1.06 KiB | `{closure:ComposerAutoloaderInitComposerPhar1718050272::getLoader()}` | `./composer/vendor/composer/autoload_real.php:35`                              |
|  0.1% | 9.48 KiB |     1 | 9.48 KiB | `Composer\Console\Application::getDefaultCommands`                    | `./composer/src/Composer/Console/Application.php`                              |
|  0.1% | 9.18 KiB |    34 |    276 B | `Symfony\Component\Console\Input\InputDefinition::addArgument`        | `./composer/vendor/symfony/console/Input/InputDefinition.php`                  |
|  0.1% | 9.05 KiB |     1 | 9.05 KiB | `include`                                                             | `./composer/src/Composer/Package/RootPackage.php`                              |
|  0.1% | 8.63 KiB |     1 | 8.63 KiB | `include`                                                             | `./composer/src/Composer/Package/CompletePackage.php`                          |

##### Categories

Categories accounting for at least 1.0% of self size.

###### Third-party

|     % |     Size | Calls |     Mean | Function                                                              | Location                                                                            |
| ----: | -------: | ----: | -------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 86.1% | 6.73 MiB |   225 | 30.6 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                    |
|  0.9% |   69 KiB |    34 | 2.03 KiB | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                             |
|  0.8% |   64 KiB |     3 | 21.3 KiB | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths`             | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php`          |
|  0.4% | 33.1 KiB |     1 | 33.1 KiB | `ComposerAutoloaderInitComposerPhar1718050272::loadClassLoader`       | `./composer/vendor/composer/autoload_real.php`                                      |
|  0.4% |   33 KiB | 1,056 |     32 B | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`      |
|  0.4% | 32.9 KiB |   284 |    119 B | `Symfony\Component\Console\Input\InputDefinition::addOption`          | `./composer/vendor/symfony/console/Input/InputDefinition.php`                       |
|  0.3% | 27.1 KiB |     1 | 27.1 KiB | `require`                                                             | `./composer/vendor/react/promise/src/functions_include.php`                         |
|  0.3% | 23.6 KiB |     1 | 23.6 KiB | `ComposerAutoloaderInitComposerPhar1718050272::getLoader`             | `./composer/vendor/composer/autoload_real.php`                                      |
|  0.2% | 13.2 KiB |    52 |    259 B | `Symfony\Component\Console\Output\BufferedOutput::doWrite`            | `./composer/vendor/symfony/console/Output/BufferedOutput.php`                       |
|  0.1% | 10.6 KiB |    10 | 1.06 KiB | `{closure:ComposerAutoloaderInitComposerPhar1718050272::getLoader()}` | `./composer/vendor/composer/autoload_real.php:35`                                   |
|  0.1% | 9.18 KiB |    34 |    276 B | `Symfony\Component\Console\Input\InputDefinition::addArgument`        | `./composer/vendor/symfony/console/Input/InputDefinition.php`                       |
|  0.1% | 7.11 KiB |     1 | 7.11 KiB | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-grapheme/bootstrap.php`                    |
|  0.1% | 5.37 KiB |     1 | 5.37 KiB | `include`                                                             | `./composer/vendor/autoload.php`                                                    |
|  0.1% | 4.33 KiB |     1 | 4.33 KiB | `include`                                                             | `./composer/vendor/symfony/console/Command/HelpCommand.php`                         |
| <0.1% | 2.76 KiB |    19 |    149 B | `JsonSchema\Entity\JsonPointer::__toString`                           | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php` |
| <0.1% | 2.55 KiB |    34 |   76.9 B | `Symfony\Component\Console\Application::add`                          | `./composer/vendor/symfony/console/Application.php`                                 |
| <0.1% | 2.33 KiB |     1 | 2.33 KiB | `Composer\ClassMapGenerator\PhpFileCleaner::setTypeConfig`            | `./composer/vendor/composer/class-map-generator/src/PhpFileCleaner.php`             |
| <0.1% | 1.77 KiB |     1 | 1.77 KiB | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-normalizer/bootstrap.php`                  |
| <0.1% |  1.7 KiB |     1 |  1.7 KiB | `include`                                                             | `./composer/vendor/symfony/process/Pipes/UnixPipes.php`                             |
| <0.1% | 1.37 KiB |     1 | 1.37 KiB | `include`                                                             | `./composer/vendor/symfony/console/Input/ArrayInput.php`                            |

###### Ours

|    % |     Size | Calls |     Mean | Function                                                 | Location                                                       |
| ---: | -------: | ----: | -------: | -------------------------------------------------------- | -------------------------------------------------------------- |
| 0.8% |   66 KiB |     1 |   66 KiB | `Composer\Autoload\AutoloadGenerator::getStaticFile`     | `./composer/src/Composer/Autoload/AutoloadGenerator.php`       |
| 0.8% | 65.6 KiB |     5 | 13.1 KiB | `Composer\EventDispatcher\EventDispatcher::getListeners` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`  |
| 0.8% |   64 KiB |    57 | 1.12 KiB | `Composer\IO\ConsoleIO::writeError`                      | `./composer/src/Composer/IO/ConsoleIO.php`                     |
| 0.1% | 9.48 KiB |     1 | 9.48 KiB | `Composer\Console\Application::getDefaultCommands`       | `./composer/src/Composer/Console/Application.php`              |
| 0.1% | 9.05 KiB |     1 | 9.05 KiB | `include`                                                | `./composer/src/Composer/Package/RootPackage.php`              |
| 0.1% | 8.63 KiB |     1 | 8.63 KiB | `include`                                                | `./composer/src/Composer/Package/CompletePackage.php`          |
| 0.1% | 7.13 KiB |     1 | 7.13 KiB | `include`                                                | `./composer/src/Composer/Command/RequireCommand.php`           |
| 0.1% | 7.02 KiB |     1 | 7.02 KiB | `include`                                                | `./composer/src/Composer/Command/InitCommand.php`              |
| 0.1% | 6.89 KiB |     1 | 6.89 KiB | `include`                                                | `./composer/src/Composer/Command/ShowCommand.php`              |
| 0.1% | 6.86 KiB |     1 | 6.86 KiB | `include`                                                | `./composer/src/Composer/Command/DependsCommand.php`           |
| 0.1% | 6.86 KiB |     1 | 6.86 KiB | `include`                                                | `./composer/src/Composer/Command/ProhibitsCommand.php`         |
| 0.1% | 6.63 KiB |     1 | 6.63 KiB | `include`                                                | `./composer/src/Composer/Console/Application.php`              |
| 0.1% | 5.34 KiB |     1 | 5.34 KiB | `include`                                                | `./composer/src/Composer/Package/RootPackageInterface.php`     |
| 0.1% | 5.33 KiB |     1 | 5.33 KiB | `include`                                                | `./composer/src/Composer/Package/CompletePackageInterface.php` |
| 0.1% | 4.36 KiB |     1 | 4.36 KiB | `include`                                                | `./composer/src/Composer/Command/CreateProjectCommand.php`     |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                                | `./composer/src/Composer/Command/AboutCommand.php`             |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                                | `./composer/src/Composer/Command/HomeCommand.php`              |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                                | `./composer/src/Composer/Command/InstallCommand.php`           |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                                | `./composer/src/Composer/Command/OutdatedCommand.php`          |
| 0.1% | 4.34 KiB |     1 | 4.34 KiB | `include`                                                | `./composer/src/Composer/Command/ReinstallCommand.php`         |

###### Standard library

|     % |     Size |  Calls |     Mean | Function                     | Location        |
| ----: | -------: | -----: | -------: | ---------------------------- | --------------- |
|  2.9% |  231 KiB |      5 | 46.3 KiB | `json_decode`                | `<unknown>`     |
|  0.7% | 52.4 KiB |     13 | 4.03 KiB | `file_get_contents`          | `<unknown>`     |
| <0.1% | 1.59 KiB |  3,319 |  0.489 B | `implode`                    | `<unknown>`     |
| <0.1% |    983 B |  3,392 |   0.29 B | `explode`                    | `<unknown>`     |
| <0.1% |    768 B |      8 |     96 B | `putenv`                     | `<unknown>`     |
| <0.1% |    752 B |      3 |    251 B | `array_replace_recursive`    | `<unknown>`     |
| <0.1% |    718 B |      1 |    718 B | `date_default_timezone_get`  | `<unknown>`     |
| <0.1% |    479 B | 31,559 | 0.0152 B | `substr`                     | `<unknown>`     |
| <0.1% |    471 B |     21 |   22.4 B | `fopen`                      | `<unknown>`     |
| <0.1% |    432 B |     13 |   33.2 B | `array_unshift`              | `<unknown>`     |
| <0.1% |    408 B |      2 |    204 B | `spl_autoload_register`      | `<unknown>`     |
| <0.1% |    384 B |      3 |    128 B | `bind`                       | `Closure`       |
| <0.1% |    384 B |  1,460 |  0.263 B | `preg_match_all`             | `<unknown>`     |
| <0.1% |    368 B |      9 |   40.9 B | `create`                     | `WeakReference` |
| <0.1% |    344 B |  3,198 |  0.108 B | `preg_replace_callback`      | `<unknown>`     |
| <0.1% |    328 B |      1 |    328 B | `register_shutdown_function` | `<unknown>`     |
| <0.1% |    320 B |     44 |   7.27 B | `set_error_handler`          | `<unknown>`     |
| <0.1% |    256 B |      2 |    128 B | `set_exception_handler`      | `<unknown>`     |
| <0.1% |    216 B |     33 |   6.55 B | `array_map`                  | `<unknown>`     |
| <0.1% |    216 B |      5 |   43.2 B | `array_push`                 | `<unknown>`     |

#### Total size

Functions with the most bytes retained within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

|      % |     Size | Calls |     Mean | Function                                                              | Location                                                       |
| -----: | -------: | ----: | -------: | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| 100.0% | 7.82 MiB |     — |        — | `root`                                                                | `<unknown>`                                                    |
|  99.8% |  7.8 MiB |     1 |  7.8 MiB | `main`                                                                | `./profile-memory.php`                                         |
|  90.1% | 7.04 MiB |     1 | 7.04 MiB | `Composer\Console\Application::run`                                   | `./composer/src/Composer/Console/Application.php`              |
|  90.1% | 7.04 MiB |     1 | 7.04 MiB | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`            |
|  90.1% | 7.04 MiB |     1 | 7.04 MiB | `Composer\Console\Application::doRun`                                 | `./composer/src/Composer/Console/Application.php`              |
|  88.1% | 6.89 MiB |   226 | 31.2 KiB | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`                   |
|  87.1% | 6.81 MiB |   225 |   31 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`               |
|  59.6% | 4.66 MiB |     1 | 4.66 MiB | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`            |
|  59.5% | 4.65 MiB |     1 | 4.65 MiB | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`            |
|  59.5% | 4.65 MiB |     1 | 4.65 MiB | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php`        |
|  55.4% | 4.33 MiB |     1 | 4.33 MiB | `Composer\Command\BaseCommand::initialize`                            | `./composer/src/Composer/Command/BaseCommand.php`              |
|  55.4% | 4.33 MiB |     1 | 4.33 MiB | `Composer\Command\BaseCommand::tryComposer`                           | `./composer/src/Composer/Command/BaseCommand.php`              |
|  55.4% | 4.33 MiB |     1 | 4.33 MiB | `Composer\Console\Application::getComposer`                           | `./composer/src/Composer/Console/Application.php`              |
|  55.4% | 4.33 MiB |     1 | 4.33 MiB | `Composer\Factory::create`                                            | `./composer/src/Composer/Factory.php`                          |
|  55.4% | 4.33 MiB |     2 | 2.16 MiB | `Composer\Factory::createComposer`                                    | `./composer/src/Composer/Factory.php`                          |
|  24.4% |  1.9 MiB |     3 |  650 KiB | `Symfony\Component\Console\Application::find`                         | `./composer/vendor/symfony/console/Application.php`            |
|  24.4% |  1.9 MiB |   148 | 13.2 KiB | `Symfony\Component\Console\Application::init`                         | `./composer/vendor/symfony/console/Application.php`            |
|  23.9% | 1.87 MiB |     1 | 1.87 MiB | `Composer\Console\Application::getDefaultCommands`                    | `./composer/src/Composer/Console/Application.php`              |
|  12.0% |  959 KiB |     1 |  959 KiB | `Composer\Factory::createHttpDownloader`                              | `./composer/src/Composer/Factory.php`                          |
|  11.9% |  949 KiB |     1 |  949 KiB | `Composer\Package\Loader\RootPackageLoader::load`                     | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |

##### Categories

Categories accounting for at least 1.0% of self size.

###### Third-party

|     % |     Size | Calls |     Mean | Function                                                              | Location                                                                                      |
| ----: | -------: | ----: | -------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 90.1% | 7.04 MiB |     1 | 7.04 MiB | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`                                           |
| 88.1% | 6.89 MiB |   226 | 31.2 KiB | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`                                                  |
| 87.1% | 6.81 MiB |   225 |   31 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                              |
| 59.6% | 4.66 MiB |     1 | 4.66 MiB | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`                                           |
| 59.5% | 4.65 MiB |     1 | 4.65 MiB | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`                                           |
| 59.5% | 4.65 MiB |     1 | 4.65 MiB | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php`                                       |
| 24.4% |  1.9 MiB |     3 |  650 KiB | `Symfony\Component\Console\Application::find`                         | `./composer/vendor/symfony/console/Application.php`                                           |
| 24.4% |  1.9 MiB |   148 | 13.2 KiB | `Symfony\Component\Console\Application::init`                         | `./composer/vendor/symfony/console/Application.php`                                           |
|  7.2% |  580 KiB |     1 |  580 KiB | `JsonSchema\Validator::check`                                         | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                    |
|  7.2% |  580 KiB |     1 |  580 KiB | `JsonSchema\Validator::validate`                                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                    |
|  7.0% |  558 KiB |    45 | 12.4 KiB | `JsonSchema\Constraints\Constraint::checkUndefined`                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`       |
|  7.0% |  558 KiB |     1 |  558 KiB | `JsonSchema\Constraints\SchemaConstraint::check`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|  4.2% |  339 KiB |     2 |  169 KiB | `JsonSchema\SchemaStorage::addSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  4.1% |  328 KiB |     5 | 65.6 KiB | `JsonSchema\SchemaStorage::resolveRef`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  4.1% |  328 KiB |    53 | 6.19 KiB | `JsonSchema\SchemaStorage::resolveRefSchema`                          | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  4.1% |  328 KiB |     6 | 54.7 KiB | `JsonSchema\SchemaStorage::getSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  3.7% |  292 KiB |     1 |  292 KiB | `JsonSchema\Uri\UriRetriever::loadSchema`                             | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`             |
|  3.7% |  292 KiB |     1 |  292 KiB | `JsonSchema\Uri\UriRetriever::retrieve`                               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`             |
|  3.4% |  276 KiB |    34 | 8.11 KiB | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                                       |
|  2.9% |  229 KiB |   105 | 2.18 KiB | `JsonSchema\Constraints\Factory::createInstanceFor`                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`          |

###### Ours

|     % |     Size | Calls |     Mean | Function                                                   | Location                                                       |
| ----: | -------: | ----: | -------: | ---------------------------------------------------------- | -------------------------------------------------------------- |
| 99.8% |  7.8 MiB |     1 |  7.8 MiB | `main`                                                     | `./profile-memory.php`                                         |
| 90.1% | 7.04 MiB |     1 | 7.04 MiB | `Composer\Console\Application::run`                        | `./composer/src/Composer/Console/Application.php`              |
| 90.1% | 7.04 MiB |     1 | 7.04 MiB | `Composer\Console\Application::doRun`                      | `./composer/src/Composer/Console/Application.php`              |
| 55.4% | 4.33 MiB |     1 | 4.33 MiB | `Composer\Command\BaseCommand::initialize`                 | `./composer/src/Composer/Command/BaseCommand.php`              |
| 55.4% | 4.33 MiB |     1 | 4.33 MiB | `Composer\Command\BaseCommand::tryComposer`                | `./composer/src/Composer/Command/BaseCommand.php`              |
| 55.4% | 4.33 MiB |     1 | 4.33 MiB | `Composer\Console\Application::getComposer`                | `./composer/src/Composer/Console/Application.php`              |
| 55.4% | 4.33 MiB |     1 | 4.33 MiB | `Composer\Factory::create`                                 | `./composer/src/Composer/Factory.php`                          |
| 55.4% | 4.33 MiB |     2 | 2.16 MiB | `Composer\Factory::createComposer`                         | `./composer/src/Composer/Factory.php`                          |
| 23.9% | 1.87 MiB |     1 | 1.87 MiB | `Composer\Console\Application::getDefaultCommands`         | `./composer/src/Composer/Console/Application.php`              |
| 12.0% |  959 KiB |     1 |  959 KiB | `Composer\Factory::createHttpDownloader`                   | `./composer/src/Composer/Factory.php`                          |
| 11.9% |  949 KiB |     1 |  949 KiB | `Composer\Package\Loader\RootPackageLoader::load`          | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
| 11.3% |  906 KiB |     1 |  906 KiB | `Composer\Util\HttpDownloader::__construct`                | `./composer/src/Composer/Util/HttpDownloader.php`              |
|  8.6% |  687 KiB |     1 |  687 KiB | `Composer\Json\JsonFile::validateJsonSchema`               | `./composer/src/Composer/Json/JsonFile.php`                    |
|  8.6% |  687 KiB |     1 |  687 KiB | `Composer\Json\JsonFile::validateSchema`                   | `./composer/src/Composer/Json/JsonFile.php`                    |
|  8.5% |  678 KiB |     1 |  678 KiB | `Composer\Util\Http\CurlDownloader::__construct`           | `./composer/src/Composer/Util/Http/CurlDownloader.php`         |
|  5.2% |  420 KiB |     1 |  420 KiB | `Composer\Factory::createDownloadManager`                  | `./composer/src/Composer/Factory.php`                          |
|  4.1% |  325 KiB |     1 |  325 KiB | `Composer\Command\DumpAutoloadCommand::execute`            | `./composer/src/Composer/Command/DumpAutoloadCommand.php`      |
|  4.0% |  322 KiB |     1 |  322 KiB | `Composer\Package\Version\VersionGuesser::guessVersion`    | `./composer/src/Composer/Package/Version/VersionGuesser.php`   |
|  4.0% |  322 KiB |     1 |  322 KiB | `Composer\Autoload\AutoloadGenerator::dump`                | `./composer/src/Composer/Autoload/AutoloadGenerator.php`       |
|  3.7% |  297 KiB |     1 |  297 KiB | `Composer\Package\Version\VersionGuesser::guessGitVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php`   |

###### Standard library

|     % |     Size |  Calls |     Mean | Function                     | Location         |
| ----: | -------: | -----: | -------: | ---------------------------- | ---------------- |
|  2.9% |  231 KiB |      5 | 46.3 KiB | `json_decode`                | `<unknown>`      |
|  0.7% | 52.4 KiB |     13 | 4.03 KiB | `file_get_contents`          | `<unknown>`      |
|  0.1% | 7.04 KiB |    161 |   44.7 B | `rewind`                     | `FilterIterator` |
| <0.1% | 1.59 KiB |  3,319 |  0.489 B | `implode`                    | `<unknown>`      |
| <0.1% |    983 B |  3,392 |   0.29 B | `explode`                    | `<unknown>`      |
| <0.1% |    768 B |      8 |     96 B | `putenv`                     | `<unknown>`      |
| <0.1% |    752 B |      3 |    251 B | `array_replace_recursive`    | `<unknown>`      |
| <0.1% |    718 B |      1 |    718 B | `date_default_timezone_get`  | `<unknown>`      |
| <0.1% |    479 B | 31,559 | 0.0152 B | `substr`                     | `<unknown>`      |
| <0.1% |    471 B |     21 |   22.4 B | `fopen`                      | `<unknown>`      |
| <0.1% |    432 B |     13 |   33.2 B | `array_unshift`              | `<unknown>`      |
| <0.1% |    408 B |      2 |    204 B | `spl_autoload_register`      | `<unknown>`      |
| <0.1% |    384 B |      3 |    128 B | `bind`                       | `Closure`        |
| <0.1% |    384 B |  1,460 |  0.263 B | `preg_match_all`             | `<unknown>`      |
| <0.1% |    376 B |      3 |    125 B | `class_exists`               | `<unknown>`      |
| <0.1% |    368 B |      9 |   40.9 B | `create`                     | `WeakReference`  |
| <0.1% |    344 B |  3,198 |  0.108 B | `preg_replace_callback`      | `<unknown>`      |
| <0.1% |    328 B |      1 |    328 B | `register_shutdown_function` | `<unknown>`      |
| <0.1% |    320 B |     44 |   7.27 B | `set_error_handler`          | `<unknown>`      |
| <0.1% |    256 B |      2 |    128 B | `set_exception_handler`      | `<unknown>`      |

##### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise.

###### `main` (`./profile-memory.php`)

|      % |    Size | Calls | Caller | Location    |
| -----: | ------: | ----: | ------ | ----------- |
| 100.0% | 7.8 MiB |     1 | `root` | `<unknown>` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Caller | Location               |
| -----: | -------: | ----: | ------ | ---------------------- |
| 100.0% | 7.04 MiB |     1 | `main` | `./profile-memory.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Caller                              | Location                                          |
| -----: | -------: | ----: | ----------------------------------- | ------------------------------------------------- |
| 100.0% | 7.04 MiB |     1 | `Composer\Console\Application::run` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Caller                                       | Location                                            |
| -----: | -------: | ----: | -------------------------------------------- | --------------------------------------------------- |
| 100.0% | 7.04 MiB |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Autoload\ClassLoader::loadClass` (`./composer/vendor/composer/ClassLoader.php`)

|     % |     Size | Calls | Caller                                             | Location                                               |
| ----: | -------: | ----: | -------------------------------------------------- | ------------------------------------------------------ |
| 21.5% | 1.48 MiB |    31 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php`      |
|  9.6% |  678 KiB |     1 | `Composer\Util\Http\CurlDownloader::__construct`   | `./composer/src/Composer/Util/Http/CurlDownloader.php` |
|  9.1% |  645 KiB |    11 | `Composer\Factory::createComposer`                 | `./composer/src/Composer/Factory.php`                  |
|  5.9% |  416 KiB |    13 | `Composer\Factory::createDownloadManager`          | `./composer/src/Composer/Factory.php`                  |
|  5.8% |  408 KiB |     9 | `Composer\Console\Application::doRun`              | `./composer/src/Composer/Console/Application.php`      |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`./composer/vendor/composer/ClassLoader.php:575`)

|  % | Size | Calls | Caller                                     | Location                                     |
| -: | ---: | ----: | ------------------------------------------ | -------------------------------------------- |
|  — |    — |   225 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Caller                                | Location                                          |
| -----: | -------: | ----: | ------------------------------------- | ------------------------------------------------- |
| 100.0% | 4.66 MiB |     1 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Caller                                         | Location                                            |
| -----: | -------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
| 100.0% | 4.65 MiB |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

|      % |     Size | Calls | Caller                                                | Location                                            |
| -----: | -------: | ----: | ----------------------------------------------------- | --------------------------------------------------- |
| 100.0% | 4.65 MiB |     1 | `Symfony\Component\Console\Application::doRunCommand` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % |     Size | Calls | Caller                                           | Location                                                |
| -----: | -------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% | 4.33 MiB |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % |     Size | Calls | Caller                                     | Location                                          |
| -----: | -------: | ----: | ------------------------------------------ | ------------------------------------------------- |
| 100.0% | 4.33 MiB |     1 | `Composer\Command\BaseCommand::initialize` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Caller                                      | Location                                          |
| -----: | -------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% | 4.33 MiB |     1 | `Composer\Command\BaseCommand::tryComposer` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

|      % |     Size | Calls | Caller                                      | Location                                          |
| -----: | -------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% | 4.33 MiB |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

|      % |     Size | Calls | Caller                                   | Location                              |
| -----: | -------: | ----: | ---------------------------------------- | ------------------------------------- |
| 100.0% | 4.33 MiB |     1 | `Composer\Factory::create`               | `./composer/src/Composer/Factory.php` |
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
| 100.0% | 1.87 MiB |     1 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Factory::createHttpDownloader` (`./composer/src/Composer/Factory.php`)

|      % |    Size | Calls | Caller                             | Location                              |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 959 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

|      % |    Size | Calls | Caller                             | Location                              |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 949 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Util\HttpDownloader::__construct` (`./composer/src/Composer/Util/HttpDownloader.php`)

|      % |    Size | Calls | Caller                                   | Location                              |
| -----: | ------: | ----: | ---------------------------------------- | ------------------------------------- |
| 100.0% | 906 KiB |     1 | `Composer\Factory::createHttpDownloader` | `./composer/src/Composer/Factory.php` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % |    Size | Calls | Caller                                   | Location                                    |
| -----: | ------: | ----: | ---------------------------------------- | ------------------------------------------- |
| 100.0% | 687 KiB |     1 | `Composer\Json\JsonFile::validateSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % |    Size | Calls | Caller                             | Location                              |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 687 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Util\Http\CurlDownloader::__construct` (`./composer/src/Composer/Util/Http/CurlDownloader.php`)

|      % |    Size | Calls | Caller                                      | Location                                          |
| -----: | ------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% | 678 KiB |     1 | `Composer\Util\HttpDownloader::__construct` | `./composer/src/Composer/Util/HttpDownloader.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % |    Size | Calls | Caller                                       | Location                                    |
| -----: | ------: | ----: | -------------------------------------------- | ------------------------------------------- |
| 100.0% | 580 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % |    Size | Calls | Caller                        | Location                                                                   |
| -----: | ------: | ----: | ----------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 580 KiB |     1 | `JsonSchema\Validator::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

|      % |    Size | Calls | Caller                                                        | Location                                                                                      |
| -----: | ------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% | 558 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint::check`              | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|      — |       — |    44 | `JsonSchema\Constraints\ObjectConstraint::validateProperties` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

|      % |    Size | Calls | Caller                           | Location                                                                   |
| -----: | ------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 558 KiB |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

|      % |    Size | Calls | Caller                             | Location                              |
| -----: | ------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 420 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|     % |     Size | Calls | Caller                                | Location                                                                       |
| ----: | -------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 96.8% |  328 KiB |     1 | `JsonSchema\SchemaStorage::getSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |
|  3.2% | 10.8 KiB |     1 | `JsonSchema\Validator::validate`      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`     |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|  % | Size | Calls | Caller                                       | Location                                                                       |
| -: | ---: | ----: | -------------------------------------------- | ------------------------------------------------------------------------------ |
|  — |    — |     5 | `JsonSchema\SchemaStorage::resolveRefSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % |    Size | Calls | Caller                                              | Location                                                                                |
| -----: | ------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 328 KiB |    45 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|      — |       — |     8 | `JsonSchema\SchemaStorage::resolveRef`              | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % |    Size | Calls | Caller                                 | Location                                                                       |
| -----: | ------: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% | 328 KiB |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

|      % |    Size | Calls | Caller                                           | Location                                                |
| -----: | ------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% | 325 KiB |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Package\Version\VersionGuesser::guessVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|      % |    Size | Calls | Caller                                            | Location                                                       |
| -----: | ------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
| 100.0% | 322 KiB |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

|      % |    Size | Calls | Caller                                          | Location                                                  |
| -----: | ------: | ----: | ----------------------------------------------- | --------------------------------------------------------- |
| 100.0% | 322 KiB |     1 | `Composer\Command\DumpAutoloadCommand::execute` | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |

###### `Composer\Package\Version\VersionGuesser::guessGitVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|      % |    Size | Calls | Caller                                                  | Location                                                     |
| -----: | ------: | ----: | ------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 297 KiB |     1 | `Composer\Package\Version\VersionGuesser::guessVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % |    Size | Calls | Caller                                  | Location                                                                          |
| -----: | ------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% | 292 KiB |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % |    Size | Calls | Caller                                | Location                                                                       |
| -----: | ------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% | 292 KiB |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % |     Size | Calls | Caller                                                           | Location                                                        |
| ----: | -------: | ----: | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| 90.6% |  250 KiB |    30 | `Composer\Console\Application::getDefaultCommands`               | `./composer/src/Composer/Console/Application.php`               |
|  8.8% | 24.2 KiB |     3 | `Symfony\Component\Console\Application::getDefaultCommands`      | `./composer/vendor/symfony/console/Application.php`             |
|  0.6% | 1.75 KiB |     1 | `Symfony\Component\Console\Command\CompleteCommand::__construct` | `./composer/vendor/symfony/console/Command/CompleteCommand.php` |

###### `json_decode` (`<unknown>`)

|     % |    Size | Calls | Caller                                    | Location                                                                          |
| ----: | ------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 99.6% | 230 KiB |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
|  0.4% |   960 B |     2 | `Composer\Json\JsonFile::parseJson`       | `./composer/src/Composer/Json/JsonFile.php`                                       |

###### `JsonSchema\Constraints\Factory::createInstanceFor` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`)

|     % |     Size | Calls | Caller                                              | Location                                                                                |
| ----: | -------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 37.0% | 84.5 KiB |    42 | `JsonSchema\Constraints\Constraint::checkObject`    | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
| 22.9% | 52.4 KiB |    45 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
| 13.5% |   31 KiB |     2 | `JsonSchema\Constraints\Constraint::checkFormat`    | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|  9.0% | 20.6 KiB |     5 | `JsonSchema\Constraints\Constraint::checkType`      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|  6.6% | 15.2 KiB |     1 | `JsonSchema\Constraints\Constraint::checkArray`     | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `file_get_contents` (`<unknown>`)

|      % |     Size | Calls | Caller                                                | Location                                                                                        |
| -----: | -------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 52.4 KiB |     1 | `JsonSchema\Uri\Retrievers\FileGetContents::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php` |

###### `rewind` (`FilterIterator`)

|      % |     Size | Calls | Caller                                                    | Location                                                                   |
| -----: | -------: | ----: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 7.04 KiB |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |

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
| 92.2% | 376 B |     1 | `ComposerAutoloaderInitComposerPhar1718050272::getLoader` | `./composer/vendor/composer/autoload_real.php` |
|  7.8% |  32 B |     1 | `Composer\Autoload\ClassLoader::register`                 | `./composer/vendor/composer/ClassLoader.php`   |

###### `bind` (`Closure`)

|      % |  Size | Calls | Caller                                                    | Location                                     |
| -----: | ----: | ----: | --------------------------------------------------------- | -------------------------------------------- |
| 100.0% | 384 B |     1 | `Composer\Autoload\ClassLoader::initializeIncludeClosure` | `./composer/vendor/composer/ClassLoader.php` |

###### `preg_match_all` (`<unknown>`)

|     % |  Size | Calls | Caller                                                               | Location                                                          |
| ----: | ----: | ----: | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 56.3% | 216 B |    52 | `Symfony\Component\Console\Formatter\OutputFormatter::formatAndWrap` | `./composer/vendor/symfony/console/Formatter/OutputFormatter.php` |
| 43.8% | 168 B | 1,308 | `Composer\Pcre\Preg::matchAll`                                       | `./composer/vendor/composer/pcre/src/Preg.php`                    |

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
|  — |    — | 3,191 | `Composer\Pcre\Preg::replaceCallback` | `./composer/vendor/composer/pcre/src/Preg.php` |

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

|     % |    Size | Calls | Callee | Location               |
| ----: | ------: | ----: | ------ | ---------------------- |
| 99.8% | 7.8 MiB |     1 | `main` | `./profile-memory.php` |

###### `main` (`./profile-memory.php`)

|     % |     Size | Calls | Callee                                                    | Location                                                 |
| ----: | -------: | ----: | --------------------------------------------------------- | -------------------------------------------------------- |
| 90.2% | 7.04 MiB |     1 | `Composer\Console\Application::run`                       | `./composer/src/Composer/Console/Application.php`        |
|  4.7% |  378 KiB |     3 | `Composer\Autoload\ClassLoader::loadClass`                | `./composer/vendor/composer/ClassLoader.php`             |
|  1.5% |  120 KiB |     1 | `Composer\Console\Application::__construct`               | `./composer/src/Composer/Console/Application.php`        |
|  1.4% |  111 KiB |     1 | `require`                                                 | `./composer/src/bootstrap.php`                           |
|  1.2% | 93.7 KiB |     1 | `Symfony\Component\Console\Input\ArrayInput::__construct` | `./composer/vendor/symfony/console/Input/ArrayInput.php` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Callee                                       | Location                                            |
| -----: | -------: | ----: | -------------------------------------------- | --------------------------------------------------- |
| 100.0% | 7.04 MiB |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Callee                                               | Location                                            |
| -----: | -------: | ----: | ---------------------------------------------------- | --------------------------------------------------- |
| 100.0% | 7.04 MiB |     1 | `Composer\Console\Application::doRun`                | `./composer/src/Composer/Console/Application.php`   |
|  <0.1% | 1.42 KiB |     1 | `Symfony\Component\Console\Application::configureIO` | `./composer/vendor/symfony/console/Application.php` |
|  <0.1% |    432 B |     2 | `putenv`                                             | `<unknown>`                                         |
|  <0.1% |    256 B |     2 | `set_exception_handler`                              | `<unknown>`                                         |
|  <0.1% |     48 B |     1 | `Symfony\Component\Console\Terminal::getHeight`      | `./composer/vendor/symfony/console/Terminal.php`    |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|     % |     Size | Calls | Callee                                         | Location                                            |
| ----: | -------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
| 66.2% | 4.66 MiB |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |
| 27.0% |  1.9 MiB |     2 | `Symfony\Component\Console\Application::find`  | `./composer/vendor/symfony/console/Application.php` |
|  5.7% |  408 KiB |     9 | `Composer\Autoload\ClassLoader::loadClass`     | `./composer/vendor/composer/ClassLoader.php`        |
|  0.9% |   64 KiB |     2 | `Composer\IO\ConsoleIO::writeError`            | `./composer/src/Composer/IO/ConsoleIO.php`          |
|  0.2% | 13.7 KiB |     2 | `Composer\Util\Silencer::call`                 | `./composer/src/Composer/Util/Silencer.php`         |

###### `Composer\Autoload\ClassLoader::loadClass` (`./composer/vendor/composer/ClassLoader.php`)

|     % |  Size | Calls | Callee                                                                | Location                                         |
| ----: | ----: | ----: | --------------------------------------------------------------------- | ------------------------------------------------ |
| <0.1% | 376 B |   226 | `Composer\Autoload\ClassLoader::findFile`                             | `./composer/vendor/composer/ClassLoader.php`     |
|     — |     — |   225 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575` |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`./composer/vendor/composer/ClassLoader.php:575`)

|    % |     Size | Calls | Callee    | Location                                                       |
| ---: | -------: | ----: | --------- | -------------------------------------------------------------- |
| 0.1% | 7.13 KiB |     1 | `include` | `./composer/src/Composer/Command/RequireCommand.php`           |
| 0.1% | 6.89 KiB |     1 | `include` | `./composer/src/Composer/Command/ShowCommand.php`              |
| 0.1% | 6.86 KiB |     1 | `include` | `./composer/src/Composer/Command/ProhibitsCommand.php`         |
| 0.1% | 5.34 KiB |     1 | `include` | `./composer/src/Composer/Package/RootPackageInterface.php`     |
| 0.1% | 5.33 KiB |     1 | `include` | `./composer/src/Composer/Package/CompletePackageInterface.php` |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

|     % |     Size | Calls | Callee                                                 | Location                                            |
| ----: | -------: | ----: | ------------------------------------------------------ | --------------------------------------------------- |
| 99.9% | 4.65 MiB |     1 | `Symfony\Component\Console\Application::doRunCommand`  | `./composer/vendor/symfony/console/Application.php` |
|  0.1% | 4.17 KiB |     1 | `Symfony\Component\Console\Application::getDefinition` | `./composer/vendor/symfony/console/Application.php` |
| <0.1% | 2.03 KiB |     1 | `Symfony\Component\Console\Input\Input::bind`          | `./composer/vendor/symfony/console/Input/Input.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

|      % |     Size | Calls | Callee                                           | Location                                                |
| -----: | -------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% | 4.65 MiB |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % |     Size | Calls | Callee                                                                  | Location                                                  |
| ----: | -------: | ----: | ----------------------------------------------------------------------- | --------------------------------------------------------- |
| 93.1% | 4.33 MiB |     1 | `Composer\Command\BaseCommand::initialize`                              | `./composer/src/Composer/Command/BaseCommand.php`         |
|  6.8% |  325 KiB |     1 | `Composer\Command\DumpAutoloadCommand::execute`                         | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |
|  0.1% | 2.97 KiB |     1 | `Symfony\Component\Console\Command\Command::mergeApplicationDefinition` | `./composer/vendor/symfony/console/Command/Command.php`   |
| <0.1% |    792 B |     1 | `Symfony\Component\Console\Input\Input::bind`                           | `./composer/vendor/symfony/console/Input/Input.php`       |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

|     % |     Size | Calls | Callee                                               | Location                                                      |
| ----: | -------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------- |
| 99.9% | 4.33 MiB |     1 | `Composer\Command\BaseCommand::tryComposer`          | `./composer/src/Composer/Command/BaseCommand.php`             |
|  0.1% | 2.39 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`                  |
| <0.1% |    248 B |     1 | `Composer\EventDispatcher\EventDispatcher::dispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % |     Size | Calls | Callee                                      | Location                                          |
| -----: | -------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% | 4.33 MiB |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

|      % |     Size | Calls | Callee                     | Location                              |
| -----: | -------: | ----: | -------------------------- | ------------------------------------- |
| 100.0% | 4.33 MiB |     1 | `Composer\Factory::create` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

|      % |     Size | Calls | Callee                             | Location                              |
| -----: | -------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% | 4.33 MiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

|     % |    Size | Calls | Callee                                            | Location                                                       |
| ----: | ------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
| 21.6% | 959 KiB |     1 | `Composer\Factory::createHttpDownloader`          | `./composer/src/Composer/Factory.php`                          |
| 21.4% | 949 KiB |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
| 15.5% | 687 KiB |     1 | `Composer\Json\JsonFile::validateSchema`          | `./composer/src/Composer/Json/JsonFile.php`                    |
| 14.6% | 645 KiB |    11 | `Composer\Autoload\ClassLoader::loadClass`        | `./composer/vendor/composer/ClassLoader.php`                   |
|  9.5% | 420 KiB |     1 | `Composer\Factory::createDownloadManager`         | `./composer/src/Composer/Factory.php`                          |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

|      % |    Size | Calls | Callee                                        | Location                                            |
| -----: | ------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% | 1.9 MiB |     3 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

|     % |     Size | Calls | Callee                                             | Location                                            |
| ----: | -------: | ----: | -------------------------------------------------- | --------------------------------------------------- |
| 98.2% | 1.87 MiB |     1 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php`   |
|     — |        — |    34 | `Symfony\Component\Console\Application::add`       | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

|     % |     Size | Calls | Callee                                                      | Location                                                |
| ----: | -------: | ----: | ----------------------------------------------------------- | ------------------------------------------------------- |
| 79.4% | 1.48 MiB |    31 | `Composer\Autoload\ClassLoader::loadClass`                  | `./composer/vendor/composer/ClassLoader.php`            |
| 13.0% |  250 KiB |    30 | `Symfony\Component\Console\Command\Command::__construct`    | `./composer/vendor/symfony/console/Command/Command.php` |
|  7.1% |  136 KiB |     1 | `Symfony\Component\Console\Application::getDefaultCommands` | `./composer/vendor/symfony/console/Application.php`     |

###### `Composer\Factory::createHttpDownloader` (`./composer/src/Composer/Factory.php`)

|     % |     Size | Calls | Callee                                      | Location                                          |
| ----: | -------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 94.4% |  906 KiB |     1 | `Composer\Util\HttpDownloader::__construct` | `./composer/src/Composer/Util/HttpDownloader.php` |
|  5.6% | 53.3 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`  | `./composer/vendor/composer/ClassLoader.php`      |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

|     % |     Size | Calls | Callee                                                                 | Location                                                           |
| ----: | -------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 34.0% |  322 KiB |     1 | `Composer\Package\Version\VersionGuesser::guessVersion`                | `./composer/src/Composer/Package/Version/VersionGuesser.php`       |
| 26.0% |  247 KiB |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./composer/src/Composer/Repository/RepositoryFactory.php`         |
| 16.4% |  156 KiB |     1 | `Composer\Package\Loader\ArrayLoader::load`                            | `./composer/src/Composer/Package/Loader/ArrayLoader.php`           |
| 14.1% |  134 KiB |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./composer/src/Composer/Package/Loader/ValidatingArrayLoader.php` |
|  9.4% | 89.6 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`                             | `./composer/vendor/composer/ClassLoader.php`                       |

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
| 84.4% |  580 KiB |     1 | `JsonSchema\Validator::check`                        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                  |
| 12.4% | 85.1 KiB |     1 | `JsonSchema\Constraints\BaseConstraint::__construct` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php` |
|  3.1% | 21.6 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`                                                |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % |    Size | Calls | Callee                                       | Location                                    |
| -----: | ------: | ----: | -------------------------------------------- | ------------------------------------------- |
| 100.0% | 687 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Util\Http\CurlDownloader::__construct` (`./composer/src/Composer/Util/Http/CurlDownloader.php`)

|      % |    Size | Calls | Callee                                     | Location                                     |
| -----: | ------: | ----: | ------------------------------------------ | -------------------------------------------- |
| 100.0% | 678 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |
|  <0.1% |   152 B |     1 | `curl_multi_init`                          | `<unknown>`                                  |
|  <0.1% |    56 B |     1 | `curl_share_init`                          | `<unknown>`                                  |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % |    Size | Calls | Callee                           | Location                                                                   |
| -----: | ------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 580 KiB |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|     % |     Size | Calls | Callee                                              | Location                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 96.2% |  558 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint::check`    | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|  1.9% |   11 KiB |     1 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`          |
|  1.9% | 10.8 KiB |     1 | `JsonSchema\SchemaStorage::addSchema`               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

|     % |     Size | Calls | Callee                                              | Location                                                                                         |
| ----: | -------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 58.8% |  328 KiB |    45 | `JsonSchema\SchemaStorage::resolveRefSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|  9.4% | 52.4 KiB |    45 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`             |
|     — |        — |    45 | `JsonSchema\Constraints\UndefinedConstraint::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

|      % |    Size | Calls | Callee                                              | Location                                                                                |
| -----: | ------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 558 KiB |     1 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

|     % |    Size | Calls | Callee                                               | Location                                                 |
| ----: | ------: | ----: | ---------------------------------------------------- | -------------------------------------------------------- |
| 99.2% | 416 KiB |    13 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`             |
|  0.2% |   696 B |    13 | `Composer\Downloader\DownloadManager::setDownloader` | `./composer/src/Composer/Downloader/DownloadManager.php` |
| <0.1% |   112 B |     1 | `Composer\Cache::__construct`                        | `./composer/src/Composer/Cache.php`                      |
| <0.1% |   104 B |     1 | `Composer\Downloader\GitDownloader::__construct`     | `./composer/src/Composer/Downloader/GitDownloader.php`   |
| <0.1% |    16 B |     8 | `Composer\Downloader\FileDownloader::__construct`    | `./composer/src/Composer/Downloader/FileDownloader.php`  |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|     % |     Size | Calls | Callee                                  | Location                                                                          |
| ----: | -------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
| 86.3% |  292 KiB |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
| 13.6% | 45.9 KiB |     2 | `JsonSchema\SchemaStorage::expandRefs`  | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`    |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % |    Size | Calls | Callee                                       | Location                                                                            |
| -----: | ------: | ----: | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% | 328 KiB |     5 | `JsonSchema\SchemaStorage::getSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`      |
|  <0.1% |   129 B |     5 | `JsonSchema\Entity\JsonPointer::__construct` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php` |
|      — |       — |     8 | `JsonSchema\SchemaStorage::resolveRefSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`      |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|  % | Size | Calls | Callee                                 | Location                                                                       |
| -: | ---: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
|  — |    — |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % |    Size | Calls | Callee                                | Location                                                                       |
| -----: | ------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% | 328 KiB |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

|     % |     Size | Calls | Callee                                                       | Location                                                      |
| ----: | -------: | ----: | ------------------------------------------------------------ | ------------------------------------------------------------- |
| 99.0% |  322 KiB |     1 | `Composer\Autoload\AutoloadGenerator::dump`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`      |
|  1.0% | 3.11 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`                   | `./composer/vendor/composer/ClassLoader.php`                  |
|  0.1% |    248 B |     1 | `Composer\EventDispatcher\EventDispatcher::dispatch`         | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| <0.1% |     40 B |     1 | `Composer\Command\BaseCommand::getPlatformRequirementFilter` | `./composer/src/Composer/Command/BaseCommand.php`             |

###### `Composer\Package\Version\VersionGuesser::guessVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|     % |     Size | Calls | Callee                                                     | Location                                                     |
| ----: | -------: | ----: | ---------------------------------------------------------- | ------------------------------------------------------------ |
| 92.3% |  297 KiB |     1 | `Composer\Package\Version\VersionGuesser::guessGitVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php` |
|  7.7% | 24.9 KiB |     1 | `Composer\Package\Version\VersionGuesser::guessSvnVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php` |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

|     % |     Size | Calls | Callee                                                      | Location                                                                   |
| ----: | -------: | ----: | ----------------------------------------------------------- | -------------------------------------------------------------------------- |
| 60.2% |  194 KiB |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths`   | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
| 20.5% |   66 KiB |     1 | `Composer\Autoload\AutoloadGenerator::getStaticFile`        | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                   |
| 11.3% | 36.4 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`                  | `./composer/vendor/composer/ClassLoader.php`                               |
|  2.9% | 9.47 KiB |     1 | `Composer\ClassMapGenerator\ClassMapGenerator::__construct` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
|  2.4% | 7.59 KiB |     1 | `Composer\Autoload\AutoloadGenerator::getPlatformCheck`     | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                   |

###### `Composer\Package\Version\VersionGuesser::guessGitVersion` (`./composer/src/Composer/Package/Version/VersionGuesser.php`)

|     % |     Size | Calls | Callee                                      | Location                                           |
| ----: | -------: | ----: | ------------------------------------------- | -------------------------------------------------- |
| 74.5% |  222 KiB |     2 | `Composer\Util\ProcessExecutor::execute`    | `./composer/src/Composer/Util/ProcessExecutor.php` |
| 24.6% | 73.1 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`  | `./composer/vendor/composer/ClassLoader.php`       |
|  0.9% | 2.63 KiB |     1 | `Composer\Util\Git::cleanEnv`               | `./composer/src/Composer/Util/Git.php`             |
| <0.1% |     16 B |     1 | `Composer\Util\Git::getNoShowSignatureFlag` | `./composer/src/Composer/Util/Git.php`             |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|     % |     Size | Calls | Callee                                                | Location                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 78.8% |  230 KiB |     1 | `json_decode`                                         | `<unknown>`                                                                                     |
| 17.9% | 52.4 KiB |     1 | `JsonSchema\Uri\Retrievers\FileGetContents::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php` |
|  3.2% | 9.35 KiB |     1 | `JsonSchema\Uri\UriRetriever::getUriRetriever`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`               |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % |    Size | Calls | Callee                                    | Location                                                                          |
| -----: | ------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% | 292 KiB |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % |     Size | Calls | Callee                                                     | Location                                                    |
| ----: | -------: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------- |
| 18.5% | 51.1 KiB |     1 | `Composer\Command\InitCommand::configure`                  | `./composer/src/Composer/Command/InitCommand.php`           |
| 16.2% | 44.6 KiB |     1 | `Composer\Command\InstallCommand::configure`               | `./composer/src/Composer/Command/InstallCommand.php`        |
|  7.4% | 20.4 KiB |     1 | `Symfony\Component\Console\Command\HelpCommand::configure` | `./composer/vendor/symfony/console/Command/HelpCommand.php` |
|  2.7% | 7.57 KiB |     1 | `Composer\Command\ConfigCommand::configure`                | `./composer/src/Composer/Command/ConfigCommand.php`         |
|  2.7% | 7.41 KiB |     1 | `Composer\Command\UpdateCommand::configure`                | `./composer/src/Composer/Command/UpdateCommand.php`         |

###### `JsonSchema\Constraints\Factory::createInstanceFor` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`)

|     % |    Size | Calls | Callee                                     | Location                                     |
| ----: | ------: | ----: | ------------------------------------------ | -------------------------------------------- |
| 99.5% | 227 KiB |     8 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `rewind` (`FilterIterator`)

|      % |     Size | Calls | Callee                                                                  | Location                                                                   |
| -----: | -------: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 100.0% | 7.04 KiB |   152 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` | `./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php` |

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

|     % | Retained blocks | Calls |    Mean | Function                                                              | Location                                                                       |
| ----: | --------------: | ----: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 80.5% |          28,453 |   225 | 126.458 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                               |
|  7.6% |           2,690 |     5 |     538 | `json_decode`                                                         | `<unknown>`                                                                    |
|  3.0% |           1,055 | 1,056 |   0.999 | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |
|  2.3% |             812 |     1 |     812 | `Composer\Autoload\AutoloadGenerator::getStaticFile`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                       |
|  0.6% |             226 |     1 |     226 | `ComposerAutoloaderInitComposerPhar1718050272::loadClassLoader`       | `./composer/vendor/composer/autoload_real.php`                                 |
|  0.6% |             219 |     1 |     219 | `ComposerAutoloaderInitComposerPhar1718050272::getLoader`             | `./composer/vendor/composer/autoload_real.php`                                 |
|  0.5% |             173 |     1 |     173 | `require`                                                             | `./composer/vendor/react/promise/src/functions_include.php`                    |
|  0.4% |             140 |    10 |      14 | `{closure:ComposerAutoloaderInitComposerPhar1718050272::getLoader()}` | `./composer/vendor/composer/autoload_real.php:35`                              |
|  0.4% |             130 |   284 |   0.458 | `Symfony\Component\Console\Input\InputDefinition::addOption`          | `./composer/vendor/symfony/console/Input/InputDefinition.php`                  |
|  0.3% |             112 |     — |       — | `root`                                                                | `<unknown>`                                                                    |
|  0.2% |              57 |     1 |      57 | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-grapheme/bootstrap.php`               |
|  0.1% |              50 |    34 |   1.471 | `Symfony\Component\Console\Input\InputDefinition::addArgument`        | `./composer/vendor/symfony/console/Input/InputDefinition.php`                  |
|  0.1% |              43 |     1 |      43 | `include`                                                             | `./composer/vendor/autoload.php`                                               |
|  0.1% |              35 |    34 |   1.029 | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                        |
|  0.1% |              34 |     1 |      34 | `Composer\Console\Application::getDefaultCommands`                    | `./composer/src/Composer/Console/Application.php`                              |
|  0.1% |              29 |     1 |      29 | `Composer\Command\UpdateCommand::configure`                           | `./composer/src/Composer/Command/UpdateCommand.php`                            |
|  0.1% |              28 |     1 |      28 | `Composer\Command\RequireCommand::configure`                          | `./composer/src/Composer/Command/RequireCommand.php`                           |
|  0.1% |              25 |     1 |      25 | `Composer\Command\InitCommand::configure`                             | `./composer/src/Composer/Command/InitCommand.php`                              |
|  0.1% |              24 |     1 |      24 | `Composer\Command\CreateProjectCommand::configure`                    | `./composer/src/Composer/Command/CreateProjectCommand.php`                     |
|  0.1% |              24 |     1 |      24 | `Composer\Command\ShowCommand::configure`                             | `./composer/src/Composer/Command/ShowCommand.php`                              |

##### Categories

Categories accounting for at least 1.0% of self retained blocks.

###### Third-party

|     % | Retained blocks | Calls |    Mean | Function                                                              | Location                                                                             |
| ----: | --------------: | ----: | ------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 80.5% |          28,453 |   225 | 126.458 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                     |
|  3.0% |           1,055 | 1,056 |   0.999 | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`       |
|  0.6% |             226 |     1 |     226 | `ComposerAutoloaderInitComposerPhar1718050272::loadClassLoader`       | `./composer/vendor/composer/autoload_real.php`                                       |
|  0.6% |             219 |     1 |     219 | `ComposerAutoloaderInitComposerPhar1718050272::getLoader`             | `./composer/vendor/composer/autoload_real.php`                                       |
|  0.5% |             173 |     1 |     173 | `require`                                                             | `./composer/vendor/react/promise/src/functions_include.php`                          |
|  0.4% |             140 |    10 |      14 | `{closure:ComposerAutoloaderInitComposerPhar1718050272::getLoader()}` | `./composer/vendor/composer/autoload_real.php:35`                                    |
|  0.4% |             130 |   284 |   0.458 | `Symfony\Component\Console\Input\InputDefinition::addOption`          | `./composer/vendor/symfony/console/Input/InputDefinition.php`                        |
|  0.2% |              57 |     1 |      57 | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-grapheme/bootstrap.php`                     |
|  0.1% |              50 |    34 |   1.471 | `Symfony\Component\Console\Input\InputDefinition::addArgument`        | `./composer/vendor/symfony/console/Input/InputDefinition.php`                        |
|  0.1% |              43 |     1 |      43 | `include`                                                             | `./composer/vendor/autoload.php`                                                     |
|  0.1% |              35 |    34 |   1.029 | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                              |
|  0.1% |              19 |    19 |       1 | `JsonSchema\Entity\JsonPointer::__toString`                           | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php`  |
|  0.1% |              19 |     1 |      19 | `require`                                                             | `./composer/vendor/symfony/polyfill-intl-normalizer/bootstrap.php`                   |
| <0.1% |              16 |     1 |      16 | `Composer\ClassMapGenerator\PhpFileCleaner::setTypeConfig`            | `./composer/vendor/composer/class-map-generator/src/PhpFileCleaner.php`              |
| <0.1% |              10 |   105 |   0.095 | `JsonSchema\Constraints\Factory::createInstanceFor`                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php` |
| <0.1% |               9 |     1 |       9 | `Symfony\Component\Console\Application::getDefaultInputDefinition`    | `./composer/vendor/symfony/console/Application.php`                                  |
| <0.1% |               6 |    10 |     0.6 | `Symfony\Component\Console\Color::parseColor`                         | `./composer/vendor/symfony/console/Color.php`                                        |
| <0.1% |               5 |     3 |   1.667 | `Composer\CaBundle\CaBundle::validateCaFile`                          | `./composer/vendor/composer/ca-bundle/src/CaBundle.php`                              |
| <0.1% |               5 |     1 |       5 | `Symfony\Component\Console\Application::getDefaultHelperSet`          | `./composer/vendor/symfony/console/Application.php`                                  |
| <0.1% |               5 |     5 |       1 | `Symfony\Component\Console\Command\Command::addOption`                | `./composer/vendor/symfony/console/Command/Command.php`                              |

###### Standard library

|     % | Retained blocks |  Calls |   Mean | Function                     | Location        |
| ----: | --------------: | -----: | -----: | ---------------------------- | --------------- |
|  7.6% |           2,690 |      5 |    538 | `json_decode`                | `<unknown>`     |
| <0.1% |              17 |  3,392 |  0.005 | `explode`                    | `<unknown>`     |
| <0.1% |              15 |      8 |  1.875 | `putenv`                     | `<unknown>`     |
| <0.1% |              12 | 31,559 | <0.001 | `substr`                     | `<unknown>`     |
| <0.1% |              11 |      1 |     11 | `date_default_timezone_get`  | `<unknown>`     |
| <0.1% |               9 |  3,198 |  0.003 | `preg_replace_callback`      | `<unknown>`     |
| <0.1% |               7 |  1,460 |  0.005 | `preg_match_all`             | `<unknown>`     |
| <0.1% |               6 |  3,319 |  0.002 | `implode`                    | `<unknown>`     |
| <0.1% |               5 |    710 |  0.007 | `ltrim`                      | `<unknown>`     |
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
|  2.3% |             812 |     1 |   812 | `Composer\Autoload\AutoloadGenerator::getStaticFile`     | `./composer/src/Composer/Autoload/AutoloadGenerator.php`      |
|  0.1% |              34 |     1 |    34 | `Composer\Console\Application::getDefaultCommands`       | `./composer/src/Composer/Console/Application.php`             |
|  0.1% |              29 |     1 |    29 | `Composer\Command\UpdateCommand::configure`              | `./composer/src/Composer/Command/UpdateCommand.php`           |
|  0.1% |              28 |     1 |    28 | `Composer\Command\RequireCommand::configure`             | `./composer/src/Composer/Command/RequireCommand.php`          |
|  0.1% |              25 |     1 |    25 | `Composer\Command\InitCommand::configure`                | `./composer/src/Composer/Command/InitCommand.php`             |
|  0.1% |              24 |     1 |    24 | `Composer\Command\CreateProjectCommand::configure`       | `./composer/src/Composer/Command/CreateProjectCommand.php`    |
|  0.1% |              24 |     1 |    24 | `Composer\Command\ShowCommand::configure`                | `./composer/src/Composer/Command/ShowCommand.php`             |
|  0.1% |              21 |     1 |    21 | `Composer\Command\InstallCommand::configure`             | `./composer/src/Composer/Command/InstallCommand.php`          |
|  0.1% |              21 |     1 |    21 | `Composer\Command\RemoveCommand::configure`              | `./composer/src/Composer/Command/RemoveCommand.php`           |
|  0.1% |              20 |     1 |    20 | `main`                                                   | `./profile-memory.php`                                        |
|  0.1% |              18 |     5 |   3.6 | `Composer\EventDispatcher\EventDispatcher::getListeners` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| <0.1% |              16 |     1 |    16 | `Composer\Factory::createDownloadManager`                | `./composer/src/Composer/Factory.php`                         |
| <0.1% |              15 |     1 |    15 | `Composer\Command\OutdatedCommand::configure`            | `./composer/src/Composer/Command/OutdatedCommand.php`         |
| <0.1% |              13 |     1 |    13 | `Composer\Command\ConfigCommand::configure`              | `./composer/src/Composer/Command/ConfigCommand.php`           |
| <0.1% |              12 |     1 |    12 | `Composer\Command\ReinstallCommand::configure`           | `./composer/src/Composer/Command/ReinstallCommand.php`        |
| <0.1% |              12 |     2 |     6 | `Composer\Util\PackageSorter::sortPackages`              | `./composer/src/Composer/Util/PackageSorter.php`              |
| <0.1% |              11 |    64 | 0.172 | `Composer\Config::setSourceOfConfigValue`                | `./composer/src/Composer/Config.php`                          |
| <0.1% |              11 |     1 |    11 | `Composer\Util\HttpDownloader::__construct`              | `./composer/src/Composer/Util/HttpDownloader.php`             |
| <0.1% |              10 |     1 |    10 | `Composer\Command\DumpAutoloadCommand::configure`        | `./composer/src/Composer/Command/DumpAutoloadCommand.php`     |
| <0.1% |              10 |     1 |    10 | `includeIfExists`                                        | `./composer/src/bootstrap.php`                                |

#### Total retained blocks

Functions with the most retained blocks recorded within the function and its callees, excluding recursive calls. Means divide by every call, including recursive ones.

|      % | Retained blocks | Calls |      Mean | Function                                                              | Location                                                |
| -----: | --------------: | ----: | --------: | --------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |          35,342 |     — |         — | `root`                                                                | `<unknown>`                                             |
|  99.7% |          35,230 |     1 |    35,230 | `main`                                                                | `./profile-memory.php`                                  |
|  86.5% |          30,560 |     1 |    30,560 | `Composer\Console\Application::run`                                   | `./composer/src/Composer/Console/Application.php`       |
|  86.5% |          30,560 |     1 |    30,560 | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`     |
|  86.4% |          30,548 |     1 |    30,548 | `Composer\Console\Application::doRun`                                 | `./composer/src/Composer/Console/Application.php`       |
|  81.2% |          28,701 |   226 |   126.996 | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`            |
|  80.8% |          28,556 |   225 |   126.916 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`        |
|  58.9% |          20,801 |     1 |    20,801 | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`     |
|  58.7% |          20,749 |     1 |    20,749 | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`     |
|  58.7% |          20,749 |     1 |    20,749 | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php` |
|  52.7% |          18,635 |     1 |    18,635 | `Composer\Command\BaseCommand::initialize`                            | `./composer/src/Composer/Command/BaseCommand.php`       |
|  52.7% |          18,611 |     1 |    18,611 | `Composer\Command\BaseCommand::tryComposer`                           | `./composer/src/Composer/Command/BaseCommand.php`       |
|  52.7% |          18,611 |     1 |    18,611 | `Composer\Console\Application::getComposer`                           | `./composer/src/Composer/Console/Application.php`       |
|  52.7% |          18,611 |     1 |    18,611 | `Composer\Factory::create`                                            | `./composer/src/Composer/Factory.php`                   |
|  52.7% |          18,611 |     2 |   9,305.5 | `Composer\Factory::createComposer`                                    | `./composer/src/Composer/Factory.php`                   |
|  21.1% |           7,441 |     3 | 2,480.333 | `Symfony\Component\Console\Application::find`                         | `./composer/vendor/symfony/console/Application.php`     |
|  21.1% |           7,441 |   148 |    50.277 | `Symfony\Component\Console\Application::init`                         | `./composer/vendor/symfony/console/Application.php`     |
|  20.6% |           7,266 |     1 |     7,266 | `Composer\Console\Application::getDefaultCommands`                    | `./composer/src/Composer/Console/Application.php`       |
|  15.6% |           5,513 |     1 |     5,513 | `Composer\Json\JsonFile::validateJsonSchema`                          | `./composer/src/Composer/Json/JsonFile.php`             |
|  15.6% |           5,513 |     1 |     5,513 | `Composer\Json\JsonFile::validateSchema`                              | `./composer/src/Composer/Json/JsonFile.php`             |

##### Categories

Categories accounting for at least 1.0% of self retained blocks.

###### Third-party

|     % | Retained blocks | Calls |      Mean | Function                                                              | Location                                                                                      |
| ----: | --------------: | ----: | --------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 86.5% |          30,560 |     1 |    30,560 | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`                                           |
| 81.2% |          28,701 |   226 |   126.996 | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`                                                  |
| 80.8% |          28,556 |   225 |   126.916 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                              |
| 58.9% |          20,801 |     1 |    20,801 | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`                                           |
| 58.7% |          20,749 |     1 |    20,749 | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`                                           |
| 58.7% |          20,749 |     1 |    20,749 | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php`                                       |
| 21.1% |           7,441 |     3 | 2,480.333 | `Symfony\Component\Console\Application::find`                         | `./composer/vendor/symfony/console/Application.php`                                           |
| 21.1% |           7,441 |   148 |    50.277 | `Symfony\Component\Console\Application::init`                         | `./composer/vendor/symfony/console/Application.php`                                           |
| 13.3% |           4,705 |     1 |     4,705 | `JsonSchema\Validator::check`                                         | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                    |
| 13.3% |           4,705 |     1 |     4,705 | `JsonSchema\Validator::validate`                                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                    |
| 12.9% |           4,552 |    45 |   101.156 | `JsonSchema\Constraints\Constraint::checkUndefined`                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`       |
| 12.9% |           4,552 |     1 |     4,552 | `JsonSchema\Constraints\SchemaConstraint::check`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
| 11.1% |           3,939 |     2 |   1,969.5 | `JsonSchema\SchemaStorage::addSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
| 10.8% |           3,831 |     5 |     766.2 | `JsonSchema\SchemaStorage::resolveRef`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
| 10.8% |           3,831 |    53 |    72.283 | `JsonSchema\SchemaStorage::resolveRefSchema`                          | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
| 10.8% |           3,830 |     6 |   638.333 | `JsonSchema\SchemaStorage::getSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  7.8% |           2,761 |     1 |     2,761 | `JsonSchema\Uri\UriRetriever::loadSchema`                             | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`             |
|  7.8% |           2,761 |     1 |     2,761 | `JsonSchema\Uri\UriRetriever::retrieve`                               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`             |
|  4.3% |           1,526 |    34 |    44.882 | `Symfony\Component\Console\Command\Command::__construct`              | `./composer/vendor/symfony/console/Command/Command.php`                                       |
|  3.3% |           1,176 | 1,056 |     1.114 | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |

###### Standard library

|     % | Retained blocks |  Calls |   Mean | Function                     | Location         |
| ----: | --------------: | -----: | -----: | ---------------------------- | ---------------- |
|  7.6% |           2,690 |      5 |    538 | `json_decode`                | `<unknown>`      |
|  0.1% |              48 |    161 |  0.298 | `rewind`                     | `FilterIterator` |
| <0.1% |              17 |  3,392 |  0.005 | `explode`                    | `<unknown>`      |
| <0.1% |              15 |      8 |  1.875 | `putenv`                     | `<unknown>`      |
| <0.1% |              12 | 31,559 | <0.001 | `substr`                     | `<unknown>`      |
| <0.1% |              11 |      1 |     11 | `date_default_timezone_get`  | `<unknown>`      |
| <0.1% |               9 |  3,198 |  0.003 | `preg_replace_callback`      | `<unknown>`      |
| <0.1% |               7 |  1,460 |  0.005 | `preg_match_all`             | `<unknown>`      |
| <0.1% |               6 |  3,319 |  0.002 | `implode`                    | `<unknown>`      |
| <0.1% |               5 |    710 |  0.007 | `ltrim`                      | `<unknown>`      |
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
| 99.7% |          35,230 |     1 |  35,230 | `main`                                                     | `./profile-memory.php`                                         |
| 86.5% |          30,560 |     1 |  30,560 | `Composer\Console\Application::run`                        | `./composer/src/Composer/Console/Application.php`              |
| 86.4% |          30,548 |     1 |  30,548 | `Composer\Console\Application::doRun`                      | `./composer/src/Composer/Console/Application.php`              |
| 52.7% |          18,635 |     1 |  18,635 | `Composer\Command\BaseCommand::initialize`                 | `./composer/src/Composer/Command/BaseCommand.php`              |
| 52.7% |          18,611 |     1 |  18,611 | `Composer\Command\BaseCommand::tryComposer`                | `./composer/src/Composer/Command/BaseCommand.php`              |
| 52.7% |          18,611 |     1 |  18,611 | `Composer\Console\Application::getComposer`                | `./composer/src/Composer/Console/Application.php`              |
| 52.7% |          18,611 |     1 |  18,611 | `Composer\Factory::create`                                 | `./composer/src/Composer/Factory.php`                          |
| 52.7% |          18,611 |     2 | 9,305.5 | `Composer\Factory::createComposer`                         | `./composer/src/Composer/Factory.php`                          |
| 20.6% |           7,266 |     1 |   7,266 | `Composer\Console\Application::getDefaultCommands`         | `./composer/src/Composer/Console/Application.php`              |
| 15.6% |           5,513 |     1 |   5,513 | `Composer\Json\JsonFile::validateJsonSchema`               | `./composer/src/Composer/Json/JsonFile.php`                    |
| 15.6% |           5,513 |     1 |   5,513 | `Composer\Json\JsonFile::validateSchema`                   | `./composer/src/Composer/Json/JsonFile.php`                    |
| 11.6% |           4,096 |     1 |   4,096 | `Composer\Package\Loader\RootPackageLoader::load`          | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
|  5.9% |           2,097 |     1 |   2,097 | `Composer\Command\DumpAutoloadCommand::execute`            | `./composer/src/Composer/Command/DumpAutoloadCommand.php`      |
|  5.8% |           2,066 |     1 |   2,066 | `Composer\Autoload\AutoloadGenerator::dump`                | `./composer/src/Composer/Autoload/AutoloadGenerator.php`       |
|  5.2% |           1,834 |     1 |   1,834 | `Composer\Factory::createDownloadManager`                  | `./composer/src/Composer/Factory.php`                          |
|  4.2% |           1,497 |     1 |   1,497 | `Composer\Factory::createHttpDownloader`                   | `./composer/src/Composer/Factory.php`                          |
|  3.9% |           1,394 |     1 |   1,394 | `Composer\Package\Version\VersionGuesser::guessVersion`    | `./composer/src/Composer/Package/Version/VersionGuesser.php`   |
|  3.5% |           1,239 |     1 |   1,239 | `Composer\Package\Version\VersionGuesser::guessGitVersion` | `./composer/src/Composer/Package/Version/VersionGuesser.php`   |
|  3.5% |           1,220 |     1 |   1,220 | `Composer\Util\HttpDownloader::__construct`                | `./composer/src/Composer/Util/HttpDownloader.php`              |
|  3.0% |           1,066 |     1 |   1,066 | `Composer\Console\Application::__construct`                | `./composer/src/Composer/Console/Application.php`              |

##### Callers

Callers with the largest contribution to each function's total retained blocks. Inlining can make caller attribution imprecise.

###### `main` (`./profile-memory.php`)

|      % | Retained blocks | Calls | Caller | Location    |
| -----: | --------------: | ----: | ------ | ----------- |
| 100.0% |          35,230 |     1 | `root` | `<unknown>` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller | Location               |
| -----: | --------------: | ----: | ------ | ---------------------- |
| 100.0% |          30,560 |     1 | `main` | `./profile-memory.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                              | Location                                          |
| -----: | --------------: | ----: | ----------------------------------- | ------------------------------------------------- |
| 100.0% |          30,560 |     1 | `Composer\Console\Application::run` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller                                       | Location                                            |
| -----: | --------------: | ----: | -------------------------------------------- | --------------------------------------------------- |
| 100.0% |          30,548 |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Autoload\ClassLoader::loadClass` (`./composer/vendor/composer/ClassLoader.php`)

|     % | Retained blocks | Calls | Caller                                             | Location                                          |
| ----: | --------------: | ----: | -------------------------------------------------- | ------------------------------------------------- |
| 17.8% |           5,104 |    31 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php` |
|  8.8% |           2,530 |    11 | `Composer\Factory::createComposer`                 | `./composer/src/Composer/Factory.php`             |
|  8.0% |           2,283 |     9 | `Composer\Console\Application::doRun`              | `./composer/src/Composer/Console/Application.php` |
|  6.8% |           1,953 |     3 | `main`                                             | `./profile-memory.php`                            |
|  6.3% |           1,812 |    13 | `Composer\Factory::createDownloadManager`          | `./composer/src/Composer/Factory.php`             |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`./composer/vendor/composer/ClassLoader.php:575`)

|  % | Retained blocks | Calls | Caller                                     | Location                                     |
| -: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  — |               — |   225 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                                | Location                                          |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------- |
| 100.0% |          20,801 |     1 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                                         | Location                                            |
| -----: | --------------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
| 100.0% |          20,749 |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

|      % | Retained blocks | Calls | Caller                                                | Location                                            |
| -----: | --------------: | ----: | ----------------------------------------------------- | --------------------------------------------------- |
| 100.0% |          20,749 |     1 | `Symfony\Component\Console\Application::doRunCommand` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % | Retained blocks | Calls | Caller                                           | Location                                                |
| -----: | --------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% |          18,635 |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % | Retained blocks | Calls | Caller                                     | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------ | ------------------------------------------------- |
| 100.0% |          18,611 |     1 | `Composer\Command\BaseCommand::initialize` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller                                      | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% |          18,611 |     1 | `Composer\Command\BaseCommand::tryComposer` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Caller                                      | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% |          18,611 |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Caller                                   | Location                              |
| -----: | --------------: | ----: | ---------------------------------------- | ------------------------------------- |
| 100.0% |          18,611 |     1 | `Composer\Factory::create`               | `./composer/src/Composer/Factory.php` |
|      — |               — |     1 | `Composer\Factory::createGlobalComposer` | `./composer/src/Composer/Factory.php` |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                                | Location                                          |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------- |
| 100.0% |           7,441 |     2 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Caller                                        | Location                                            |
| -----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% |           7,441 |     3 | `Symfony\Component\Console\Application::find` | `./composer/vendor/symfony/console/Application.php` |
|      — |               — |    34 | `Symfony\Component\Console\Application::add`  | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller                                        | Location                                            |
| -----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% |           7,266 |     1 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % | Retained blocks | Calls | Caller                                   | Location                                    |
| -----: | --------------: | ----: | ---------------------------------------- | ------------------------------------------- |
| 100.0% |           5,513 |     1 | `Composer\Json\JsonFile::validateSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |           5,513 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % | Retained blocks | Calls | Caller                                       | Location                                    |
| -----: | --------------: | ----: | -------------------------------------------- | ------------------------------------------- |
| 100.0% |           4,705 |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % | Retained blocks | Calls | Caller                        | Location                                                                   |
| -----: | --------------: | ----: | ----------------------------- | -------------------------------------------------------------------------- |
| 100.0% |           4,705 |     1 | `JsonSchema\Validator::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

|      % | Retained blocks | Calls | Caller                                                        | Location                                                                                      |
| -----: | --------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% |           4,552 |     1 | `JsonSchema\Constraints\SchemaConstraint::check`              | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|      — |               — |    44 | `JsonSchema\Constraints\ObjectConstraint::validateProperties` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

|      % | Retained blocks | Calls | Caller                           | Location                                                                   |
| -----: | --------------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
| 100.0% |           4,552 |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

|      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |           4,096 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|     % | Retained blocks | Calls | Caller                                | Location                                                                       |
| ----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 97.2% |           3,830 |     1 | `JsonSchema\SchemaStorage::getSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |
|  2.8% |             109 |     1 | `JsonSchema\Validator::validate`      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`     |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|  % | Retained blocks | Calls | Caller                                       | Location                                                                       |
| -: | --------------: | ----: | -------------------------------------------- | ------------------------------------------------------------------------------ |
|  — |               — |     5 | `JsonSchema\SchemaStorage::resolveRefSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Caller                                              | Location                                                                                |
| -----: | --------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |           3,831 |    45 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|      — |               — |     8 | `JsonSchema\SchemaStorage::resolveRef`              | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Caller                                 | Location                                                                       |
| -----: | --------------: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           3,830 |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % | Retained blocks | Calls | Caller                                  | Location                                                                          |
| -----: | --------------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |           2,761 |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % | Retained blocks | Calls | Caller                                | Location                                                                       |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           2,761 |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `json_decode` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                    | Location                                                                          |
| ----: | --------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 99.6% |           2,680 |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
|  0.4% |              10 |     2 | `Composer\Json\JsonFile::parseJson`       | `./composer/src/Composer/Json/JsonFile.php`                                       |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

|      % | Retained blocks | Calls | Caller                                           | Location                                                |
| -----: | --------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% |           2,097 |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

|      % | Retained blocks | Calls | Caller                                          | Location                                                  |
| -----: | --------------: | ----: | ----------------------------------------------- | --------------------------------------------------------- |
| 100.0% |           2,066 |     1 | `Composer\Command\DumpAutoloadCommand::execute` | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |           1,834 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % | Retained blocks | Calls | Caller                                                           | Location                                                        |
| ----: | --------------: | ----: | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| 89.8% |           1,370 |    30 | `Composer\Console\Application::getDefaultCommands`               | `./composer/src/Composer/Console/Application.php`               |
|  9.2% |             141 |     3 | `Symfony\Component\Console\Application::getDefaultCommands`      | `./composer/vendor/symfony/console/Application.php`             |
|  1.0% |              15 |     1 | `Symfony\Component\Console\Command\CompleteCommand::__construct` | `./composer/vendor/symfony/console/Command/CompleteCommand.php` |

###### `Composer\Factory::createHttpDownloader` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |           1,497 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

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
| 100.0% |           1,220 |     1 | `Composer\Factory::createHttpDownloader` | `./composer/src/Composer/Factory.php` |

###### `JsonSchema\SchemaStorage::expandRefs` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Caller                                | Location                                                                       |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           1,176 |     2 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `Composer\Console\Application::__construct` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Caller | Location               |
| -----: | --------------: | ----: | ------ | ---------------------- |
| 100.0% |           1,066 |     1 | `main` | `./profile-memory.php` |

###### `rewind` (`FilterIterator`)

|      % | Retained blocks | Calls | Caller                                                    | Location                                                                   |
| -----: | --------------: | ----: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| 100.0% |              48 |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |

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
|  — |               — | 3,191 | `Composer\Pcre\Preg::replaceCallback` | `./composer/vendor/composer/pcre/src/Preg.php` |

###### `preg_match_all` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                                               | Location                                                          |
| ----: | --------------: | ----: | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 71.4% |               5 | 1,308 | `Composer\Pcre\Preg::matchAll`                                       | `./composer/vendor/composer/pcre/src/Preg.php`                    |
| 28.6% |               2 |    52 | `Symfony\Component\Console\Formatter\OutputFormatter::formatAndWrap` | `./composer/vendor/symfony/console/Formatter/OutputFormatter.php` |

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
| 100.0% |               3 |     1 | `Composer\Console\Application::{closure:Composer\Console\Application::doRun()}` | `./composer/src/Composer/Console/Application.php:353` |

###### `register_shutdown_function` (`<unknown>`)

|      % | Retained blocks | Calls | Caller                                      | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% |               3 |     1 | `Composer\Console\Application::__construct` | `./composer/src/Composer/Console/Application.php` |

###### `spl_autoload_register` (`<unknown>`)

|     % | Retained blocks | Calls | Caller                                                    | Location                                       |
| ----: | --------------: | ----: | --------------------------------------------------------- | ---------------------------------------------- |
| 66.7% |               2 |     1 | `ComposerAutoloaderInitComposerPhar1718050272::getLoader` | `./composer/vendor/composer/autoload_real.php` |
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
| 99.7% |          35,230 |     1 | `main` | `./profile-memory.php` |

###### `main` (`./profile-memory.php`)

|     % | Retained blocks | Calls | Callee                                                 | Location                                              |
| ----: | --------------: | ----: | ------------------------------------------------------ | ----------------------------------------------------- |
| 86.7% |          30,560 |     1 | `Composer\Console\Application::run`                    | `./composer/src/Composer/Console/Application.php`     |
|  5.5% |           1,953 |     3 | `Composer\Autoload\ClassLoader::loadClass`             | `./composer/vendor/composer/ClassLoader.php`          |
|  3.0% |           1,066 |     1 | `Composer\Console\Application::__construct`            | `./composer/src/Composer/Console/Application.php`     |
|  2.6% |             903 |     1 | `require`                                              | `./composer/src/bootstrap.php`                        |
|  1.5% |             543 |     1 | `Symfony\Component\Console\Output\Output::__construct` | `./composer/vendor/symfony/console/Output/Output.php` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Callee                                       | Location                                            |
| -----: | --------------: | ----: | -------------------------------------------- | --------------------------------------------------- |
| 100.0% |          30,560 |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Callee                                               | Location                                            |
| -----: | --------------: | ----: | ---------------------------------------------------- | --------------------------------------------------- |
| 100.0% |          30,548 |     1 | `Composer\Console\Application::doRun`                | `./composer/src/Composer/Console/Application.php`   |
|  <0.1% |               5 |     1 | `Symfony\Component\Console\Application::configureIO` | `./composer/vendor/symfony/console/Application.php` |
|  <0.1% |               5 |     2 | `putenv`                                             | `<unknown>`                                         |
|  <0.1% |               1 |     1 | `Symfony\Component\Console\Terminal::getHeight`      | `./composer/vendor/symfony/console/Terminal.php`    |
|  <0.1% |               1 |     2 | `set_exception_handler`                              | `<unknown>`                                         |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|     % | Retained blocks | Calls | Callee                                         | Location                                            |
| ----: | --------------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
| 68.1% |          20,801 |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |
| 24.4% |           7,441 |     2 | `Symfony\Component\Console\Application::find`  | `./composer/vendor/symfony/console/Application.php` |
|  7.5% |           2,283 |     9 | `Composer\Autoload\ClassLoader::loadClass`     | `./composer/vendor/composer/ClassLoader.php`        |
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
| <0.1% |               5 |     1 | `include` | `./composer/src/Composer/Command/CreateProjectCommand.php` |
| <0.1% |               5 |     1 | `include` | `./composer/src/Composer/Command/HomeCommand.php`          |
| <0.1% |               5 |     1 | `include` | `./composer/src/Composer/Command/InstallCommand.php`       |
| <0.1% |               5 |     1 | `include` | `./composer/src/Composer/Command/OutdatedCommand.php`      |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

|     % | Retained blocks | Calls | Callee                                                 | Location                                            |
| ----: | --------------: | ----: | ------------------------------------------------------ | --------------------------------------------------- |
| 99.8% |          20,749 |     1 | `Symfony\Component\Console\Application::doRunCommand`  | `./composer/vendor/symfony/console/Application.php` |
|  0.2% |              42 |     1 | `Symfony\Component\Console\Application::getDefinition` | `./composer/vendor/symfony/console/Application.php` |
| <0.1% |              10 |     1 | `Symfony\Component\Console\Input\Input::bind`          | `./composer/vendor/symfony/console/Input/Input.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Callee                                           | Location                                                |
| -----: | --------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
| 100.0% |          20,749 |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % | Retained blocks | Calls | Callee                                                                  | Location                                                  |
| ----: | --------------: | ----: | ----------------------------------------------------------------------- | --------------------------------------------------------- |
| 89.8% |          18,635 |     1 | `Composer\Command\BaseCommand::initialize`                              | `./composer/src/Composer/Command/BaseCommand.php`         |
| 10.1% |           2,097 |     1 | `Composer\Command\DumpAutoloadCommand::execute`                         | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |
|  0.1% |              12 |     1 | `Symfony\Component\Console\Command\Command::mergeApplicationDefinition` | `./composer/vendor/symfony/console/Command/Command.php`   |
| <0.1% |               5 |     1 | `Symfony\Component\Console\Input\Input::bind`                           | `./composer/vendor/symfony/console/Input/Input.php`       |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

|     % | Retained blocks | Calls | Callee                                               | Location                                                      |
| ----: | --------------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------- |
| 99.9% |          18,611 |     1 | `Composer\Command\BaseCommand::tryComposer`          | `./composer/src/Composer/Command/BaseCommand.php`             |
|  0.1% |              21 |     1 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`                  |
| <0.1% |               3 |     1 | `Composer\EventDispatcher\EventDispatcher::dispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

|      % | Retained blocks | Calls | Callee                                      | Location                                          |
| -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 100.0% |          18,611 |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

|      % | Retained blocks | Calls | Callee                     | Location                              |
| -----: | --------------: | ----: | -------------------------- | ------------------------------------- |
| 100.0% |          18,611 |     1 | `Composer\Factory::create` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

|      % | Retained blocks | Calls | Callee                             | Location                              |
| -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
| 100.0% |          18,611 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

|     % | Retained blocks | Calls | Callee                                            | Location                                                       |
| ----: | --------------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
| 29.6% |           5,513 |     1 | `Composer\Json\JsonFile::validateSchema`          | `./composer/src/Composer/Json/JsonFile.php`                    |
| 22.0% |           4,096 |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
| 13.6% |           2,530 |    11 | `Composer\Autoload\ClassLoader::loadClass`        | `./composer/vendor/composer/ClassLoader.php`                   |
|  9.9% |           1,834 |     1 | `Composer\Factory::createDownloadManager`         | `./composer/src/Composer/Factory.php`                          |
|  8.0% |           1,497 |     1 | `Composer\Factory::createHttpDownloader`          | `./composer/src/Composer/Factory.php`                          |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

|      % | Retained blocks | Calls | Callee                                        | Location                                            |
| -----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% |           7,441 |     3 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

|     % | Retained blocks | Calls | Callee                                             | Location                                            |
| ----: | --------------: | ----: | -------------------------------------------------- | --------------------------------------------------- |
| 97.6% |           7,266 |     1 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php`   |
|     — |               — |    34 | `Symfony\Component\Console\Application::add`       | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

|     % | Retained blocks | Calls | Callee                                                      | Location                                                |
| ----: | --------------: | ----: | ----------------------------------------------------------- | ------------------------------------------------------- |
| 70.2% |           5,104 |    31 | `Composer\Autoload\ClassLoader::loadClass`                  | `./composer/vendor/composer/ClassLoader.php`            |
| 18.9% |           1,370 |    30 | `Symfony\Component\Console\Command\Command::__construct`    | `./composer/vendor/symfony/console/Command/Command.php` |
| 10.4% |             758 |     1 | `Symfony\Component\Console\Application::getDefaultCommands` | `./composer/vendor/symfony/console/Application.php`     |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|     % | Retained blocks | Calls | Callee                                               | Location                                                                                    |
| ----: | --------------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 85.3% |           4,705 |     1 | `JsonSchema\Validator::check`                        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                  |
| 11.3% |             624 |     1 | `JsonSchema\Constraints\BaseConstraint::__construct` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php` |
|  3.3% |             181 |     1 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`                                                |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

|      % | Retained blocks | Calls | Callee                                       | Location                                    |
| -----: | --------------: | ----: | -------------------------------------------- | ------------------------------------------- |
| 100.0% |           5,513 |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|      % | Retained blocks | Calls | Callee                           | Location                                                                   |
| -----: | --------------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
| 100.0% |           4,705 |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

|     % | Retained blocks | Calls | Callee                                              | Location                                                                                      |
| ----: | --------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 96.7% |           4,552 |     1 | `JsonSchema\Constraints\SchemaConstraint::check`    | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |
|  2.3% |             109 |     1 | `JsonSchema\SchemaStorage::addSchema`               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                |
|  0.9% |              44 |     1 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`          |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

|     % | Retained blocks | Calls | Callee                                              | Location                                                                                         |
| ----: | --------------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 84.2% |           3,831 |    45 | `JsonSchema\SchemaStorage::resolveRefSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|  3.0% |             137 |    45 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`             |
|     — |               — |    45 | `JsonSchema\Constraints\UndefinedConstraint::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

|      % | Retained blocks | Calls | Callee                                              | Location                                                                                |
| -----: | --------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |           4,552 |     1 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

|     % | Retained blocks | Calls | Callee                                                                 | Location                                                           |
| ----: | --------------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 34.0% |           1,394 |     1 | `Composer\Package\Version\VersionGuesser::guessVersion`                | `./composer/src/Composer/Package/Version/VersionGuesser.php`       |
| 21.4% |             877 |     1 | `Composer\Package\Loader\ArrayLoader::load`                            | `./composer/src/Composer/Package/Loader/ArrayLoader.php`           |
| 21.3% |             873 |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./composer/src/Composer/Repository/RepositoryFactory.php`         |
| 15.7% |             645 |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./composer/src/Composer/Package/Loader/ValidatingArrayLoader.php` |
|  7.4% |             305 |     1 | `Composer\Autoload\ClassLoader::loadClass`                             | `./composer/vendor/composer/ClassLoader.php`                       |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|     % | Retained blocks | Calls | Callee                                  | Location                                                                          |
| ----: | --------------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
| 70.1% |           2,761 |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
| 29.9% |           1,176 |     2 | `JsonSchema\SchemaStorage::expandRefs`  | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`    |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Callee                                       | Location                                                                            |
| -----: | --------------: | ----: | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |           3,830 |     5 | `JsonSchema\SchemaStorage::getSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`      |
|  <0.1% |               1 |     5 | `JsonSchema\Entity\JsonPointer::__construct` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php` |
|      — |               — |     8 | `JsonSchema\SchemaStorage::resolveRefSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`      |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|  % | Retained blocks | Calls | Callee                                 | Location                                                                       |
| -: | --------------: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
|  — |               — |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|      % | Retained blocks | Calls | Callee                                | Location                                                                       |
| -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |           3,830 |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|     % | Retained blocks | Calls | Callee                                                | Location                                                                                        |
| ----: | --------------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 97.1% |           2,680 |     1 | `json_decode`                                         | `<unknown>`                                                                                     |
|  2.8% |              78 |     1 | `JsonSchema\Uri\UriRetriever::getUriRetriever`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`               |
| <0.1% |               1 |     1 | `JsonSchema\Uri\Retrievers\FileGetContents::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|      % | Retained blocks | Calls | Callee                                    | Location                                                                          |
| -----: | --------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |           2,761 |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

|     % | Retained blocks | Calls | Callee                                                       | Location                                                      |
| ----: | --------------: | ----: | ------------------------------------------------------------ | ------------------------------------------------------------- |
| 98.5% |           2,066 |     1 | `Composer\Autoload\AutoloadGenerator::dump`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`      |
|  1.3% |              27 |     1 | `Composer\Autoload\ClassLoader::loadClass`                   | `./composer/vendor/composer/ClassLoader.php`                  |
|  0.1% |               3 |     1 | `Composer\EventDispatcher\EventDispatcher::dispatch`         | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| <0.1% |               1 |     1 | `Composer\Command\BaseCommand::getPlatformRequirementFilter` | `./composer/src/Composer/Command/BaseCommand.php`             |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

|     % | Retained blocks | Calls | Callee                                                      | Location                                                                   |
| ----: | --------------: | ----: | ----------------------------------------------------------- | -------------------------------------------------------------------------- |
| 41.2% |             852 |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths`   | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
| 39.3% |             812 |     1 | `Composer\Autoload\AutoloadGenerator::getStaticFile`        | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                   |
|  8.2% |             169 |     1 | `Composer\Autoload\ClassLoader::loadClass`                  | `./composer/vendor/composer/ClassLoader.php`                               |
|  4.3% |              88 |     1 | `Composer\ClassMapGenerator\ClassMapGenerator::__construct` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
|  3.0% |              61 |     1 | `Composer\Autoload\AutoloadGenerator::getPlatformCheck`     | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                   |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

|     % | Retained blocks | Calls | Callee                                               | Location                                                 |
| ----: | --------------: | ----: | ---------------------------------------------------- | -------------------------------------------------------- |
| 98.8% |           1,812 |    13 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`             |
|  0.1% |               2 |     1 | `Composer\Cache::__construct`                        | `./composer/src/Composer/Cache.php`                      |
|  0.1% |               2 |    13 | `Composer\Downloader\DownloadManager::setDownloader` | `./composer/src/Composer/Downloader/DownloadManager.php` |
|  0.1% |               1 |     8 | `Composer\Downloader\FileDownloader::__construct`    | `./composer/src/Composer/Downloader/FileDownloader.php`  |
|  0.1% |               1 |     1 | `Composer\Downloader\GitDownloader::__construct`     | `./composer/src/Composer/Downloader/GitDownloader.php`   |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

|     % | Retained blocks | Calls | Callee                                                     | Location                                                    |
| ----: | --------------: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------- |
| 39.4% |             601 |     1 | `Composer\Command\InitCommand::configure`                  | `./composer/src/Composer/Command/InitCommand.php`           |
| 17.2% |             262 |     1 | `Composer\Command\InstallCommand::configure`               | `./composer/src/Composer/Command/InstallCommand.php`        |
|  7.9% |             120 |     1 | `Symfony\Component\Console\Command\HelpCommand::configure` | `./composer/vendor/symfony/console/Command/HelpCommand.php` |
|  2.9% |              44 |     1 | `Composer\Command\ConfigCommand::configure`                | `./composer/src/Composer/Command/ConfigCommand.php`         |
|  2.8% |              42 |     1 | `Composer\Command\UpdateCommand::configure`                | `./composer/src/Composer/Command/UpdateCommand.php`         |

###### `Composer\Factory::createHttpDownloader` (`./composer/src/Composer/Factory.php`)

|     % | Retained blocks | Calls | Callee                                      | Location                                          |
| ----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
| 81.5% |           1,220 |     1 | `Composer\Util\HttpDownloader::__construct` | `./composer/src/Composer/Util/HttpDownloader.php` |
| 18.2% |             273 |     1 | `Composer\Autoload\ClassLoader::loadClass`  | `./composer/vendor/composer/ClassLoader.php`      |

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
| 68.8% |             839 |     3 | `Composer\Autoload\ClassLoader::loadClass`           | `./composer/vendor/composer/ClassLoader.php`            |
| 15.4% |             188 |     1 | `Composer\Util\StreamContextFactory::getTlsDefaults` | `./composer/src/Composer/Util/StreamContextFactory.php` |
| 14.3% |             174 |     1 | `Composer\Util\Http\CurlDownloader::__construct`     | `./composer/src/Composer/Util/Http/CurlDownloader.php`  |
|  0.5% |               6 |     1 | `Composer\Util\RemoteFilesystem::__construct`        | `./composer/src/Composer/Util/RemoteFilesystem.php`     |
|  0.2% |               2 |     1 | `array_replace_recursive`                            | `<unknown>`                                             |

###### `JsonSchema\SchemaStorage::expandRefs` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

|    % | Retained blocks | Calls | Callee                                      | Location                                                                            |
| ---: | --------------: | ----: | ------------------------------------------- | ----------------------------------------------------------------------------------- |
| 8.7% |             102 |     1 | `Composer\Autoload\ClassLoader::loadClass`  | `./composer/vendor/composer/ClassLoader.php`                                        |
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
| 100.0% |              48 |   152 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` | `./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php` |

###### `preg_replace_callback` (`<unknown>`)

|  % | Retained blocks | Calls | Callee                                                  | Location                                 |
| -: | --------------: | ----: | ------------------------------------------------------- | ---------------------------------------- |
|  — |               — |     3 | `Composer\Config::{closure:Composer\Config::process()}` | `./composer/src/Composer/Config.php:531` |

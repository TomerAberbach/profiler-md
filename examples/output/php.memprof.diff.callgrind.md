# Retained heap and retained block profile diff

Retained 7.82 MiB (+7.079 KiB, +0.1%) and recorded 35,342 → 35,420 retained blocks (+78 retained blocks, +0.2%).

| Category         | Change |      Delta |     % |              Size | Retained blocks |
| ---------------- | -----: | ---------: | ----: | ----------------: | --------------: |
| Third-party      |  +0.1% | +3.838 KiB | 90.7% |          7.09 MiB | 30,823 → 30,877 |
| Ours             |  +0.5% | +2.046 KiB |  5.5% | 438 KiB → 440 KiB |   1,584 → 1,598 |
| Standard library |  +0.4% | +1.193 KiB |  3.7% | 294 KiB → 295 KiB |   2,823 → 2,833 |
| Native           |   0.0% |        0 B |  0.2% |          13.3 KiB |             112 |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-php-workload/`.

`—` stands for an unrecorded number of calls.

## Retained heap

### Hottest functions

#### Self size

##### Regressions

Functions with the largest increase in bytes retained within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|   Change |       Delta |             % |                Size |         Calls |                Mean | Function                                                              | Location                                                                                |
| -------: | ----------: | ------------: | ------------------: | ------------: | ------------------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|    +1.1% | +77.863 KiB | 86.1% → 87.0% |  6.73 MiB → 6.8 MiB |           225 |   30.6 KiB → 31 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                        |
|      new |     +64 KiB |   0.0% → 0.8% |        0 B → 64 KiB |             3 |      0 B → 21.3 KiB | `Composer\EventDispatcher\EventDispatcher::dispatch`                  | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`                           |
|      new |     +64 KiB |   0.0% → 0.8% |        0 B → 64 KiB |             2 |        0 B → 32 KiB | `JsonSchema\Constraints\Constraint::checkString`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
| +1587.6% |     +64 KiB |   0.1% → 0.8% |   4.03 KiB → 68 KiB |             1 |   4.03 KiB → 68 KiB | `include`                                                             | `./composer/src/Composer/Command/BumpCommand.php`                                       |
|  +228.8% |  +2.234 KiB |         <0.1% |  1,000 B → 3.21 KiB |             1 |  1,000 B → 3.21 KiB | `Composer\Package\Loader\ArrayLoader::createObject`                   | `./composer/src/Composer/Package/Loader/ArrayLoader.php`                                |
|    +1.6% |  +1.062 KiB |          0.8% |   66 KiB → 67.1 KiB |             1 |   66 KiB → 67.1 KiB | `Composer\Autoload\AutoloadGenerator::getStaticFile`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                                |
|    +0.3% |      +800 B |          2.9% |   231 KiB → 232 KiB |             5 | 46.3 KiB → 46.4 KiB | `json_decode`                                                         | `<unknown>`                                                                             |
|   +24.8% |      +640 B |         <0.1% | 2.52 KiB → 3.15 KiB |             1 | 2.52 KiB → 3.15 KiB | `include`                                                             | `./composer/src/Composer/Package/BasePackage.php`                                       |
|    +0.8% |      +422 B |          0.7% | 52.4 KiB → 52.8 KiB |            13 | 4.03 KiB → 4.06 KiB | `file_get_contents`                                                   | `<unknown>`                                                                             |
|    +3.6% |      +320 B |          0.1% | 8.63 KiB → 8.95 KiB |             1 | 8.63 KiB → 8.95 KiB | `include`                                                             | `./composer/src/Composer/Package/CompletePackage.php`                                   |
|    +0.5% |      +160 B |          0.4% |   33 KiB → 33.1 KiB | 1,056 → 1,061 |                32 B | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |
|      new |      +128 B |  0.0% → <0.1% |         0 B → 128 B |         0 → 2 |          0 B → 64 B | `hash`                                                                | `<unknown>`                                                                             |
|      new |       +48 B |  0.0% → <0.1% |          0 B → 48 B |         0 → 1 |          0 B → 48 B | `Composer\Util\Platform::isDocker`                                    | `./composer/src/Composer/Util/Platform.php`                                             |

###### Third-party

| Change |       Delta |             % |               Size |         Calls |              Mean | Function                                                              | Location                                                                                |
| -----: | ----------: | ------------: | -----------------: | ------------: | ----------------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +1.1% | +77.863 KiB | 86.1% → 87.0% | 6.73 MiB → 6.8 MiB |           225 | 30.6 KiB → 31 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                        |
|    new |     +64 KiB |   0.0% → 0.8% |       0 B → 64 KiB |             2 |      0 B → 32 KiB | `JsonSchema\Constraints\Constraint::checkString`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|  +0.5% |      +160 B |          0.4% |  33 KiB → 33.1 KiB | 1,056 → 1,061 |              32 B | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |

###### Ours

|   Change |      Delta |            % |                Size | Calls |                Mean | Function                                             | Location                                                      |
| -------: | ---------: | -----------: | ------------------: | ----: | ------------------: | ---------------------------------------------------- | ------------------------------------------------------------- |
|      new |    +64 KiB |  0.0% → 0.8% |        0 B → 64 KiB |     3 |      0 B → 21.3 KiB | `Composer\EventDispatcher\EventDispatcher::dispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| +1587.6% |    +64 KiB |  0.1% → 0.8% |   4.03 KiB → 68 KiB |     1 |   4.03 KiB → 68 KiB | `include`                                            | `./composer/src/Composer/Command/BumpCommand.php`             |
|  +228.8% | +2.234 KiB |        <0.1% |  1,000 B → 3.21 KiB |     1 |  1,000 B → 3.21 KiB | `Composer\Package\Loader\ArrayLoader::createObject`  | `./composer/src/Composer/Package/Loader/ArrayLoader.php`      |
|    +1.6% | +1.062 KiB |         0.8% |   66 KiB → 67.1 KiB |     1 |   66 KiB → 67.1 KiB | `Composer\Autoload\AutoloadGenerator::getStaticFile` | `./composer/src/Composer/Autoload/AutoloadGenerator.php`      |
|   +24.8% |     +640 B |        <0.1% | 2.52 KiB → 3.15 KiB |     1 | 2.52 KiB → 3.15 KiB | `include`                                            | `./composer/src/Composer/Package/BasePackage.php`             |
|    +3.6% |     +320 B |         0.1% | 8.63 KiB → 8.95 KiB |     1 | 8.63 KiB → 8.95 KiB | `include`                                            | `./composer/src/Composer/Package/CompletePackage.php`         |
|      new |      +48 B | 0.0% → <0.1% |          0 B → 48 B | 0 → 1 |          0 B → 48 B | `Composer\Util\Platform::isDocker`                   | `./composer/src/Composer/Util/Platform.php`                   |

###### Standard library

| Change |  Delta |            % |                Size | Calls |                Mean | Function            | Location    |
| -----: | -----: | -----------: | ------------------: | ----: | ------------------: | ------------------- | ----------- |
|  +0.3% | +800 B |         2.9% |   231 KiB → 232 KiB |     5 | 46.3 KiB → 46.4 KiB | `json_decode`       | `<unknown>` |
|  +0.8% | +422 B |         0.7% | 52.4 KiB → 52.8 KiB |    13 | 4.03 KiB → 4.06 KiB | `file_get_contents` | `<unknown>` |
|    new | +128 B | 0.0% → <0.1% |         0 B → 128 B | 0 → 2 |          0 B → 64 B | `hash`              | `<unknown>` |

##### Improvements

Functions with the largest decrease in bytes retained within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |            % |                Size |   Calls |                Mean | Function                                                   | Location                                                                   |
| ------: | ---------: | -----------: | ------------------: | ------: | ------------------: | ---------------------------------------------------------- | -------------------------------------------------------------------------- |
| removed |    -64 KiB |  0.8% → 0.0% |        64 KiB → 0 B |       3 |      21.3 KiB → 0 B | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths`  | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
|  -97.6% |    -64 KiB | 0.8% → <0.1% | 65.6 KiB → 1.58 KiB |       5 |    13.1 KiB → 323 B | `Composer\EventDispatcher\EventDispatcher::getListeners`   | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`              |
| removed |    -64 KiB |  0.8% → 0.0% |        64 KiB → 0 B | 57 → 25 |      1.12 KiB → 0 B | `Composer\IO\ConsoleIO::writeError`                        | `./composer/src/Composer/IO/ConsoleIO.php`                                 |
|  -92.7% |    -64 KiB |  0.9% → 0.1% |   69 KiB → 5.05 KiB |      34 |    2.03 KiB → 152 B | `Symfony\Component\Console\Command\Command::__construct`   | `./composer/vendor/symfony/console/Command/Command.php`                    |
|  -77.3% | -10.18 KiB | 0.2% → <0.1% |    13.2 KiB → 3 KiB | 52 → 20 |       259 B → 153 B | `Symfony\Component\Console\Output\BufferedOutput::doWrite` | `./composer/vendor/symfony/console/Output/BufferedOutput.php`              |
|  -59.0% | -2.234 KiB |        <0.1% | 3.79 KiB → 1.56 KiB |       1 | 3.79 KiB → 1.56 KiB | `Composer\Command\InitCommand::configure`                  | `./composer/src/Composer/Command/InitCommand.php`                          |
| removed |     -128 B | <0.1% → 0.0% |         128 B → 0 B |   4 → 0 |          32 B → 0 B | `md5`                                                      | `<unknown>`                                                                |

###### Third-party

|  Change |      Delta |            % |              Size |   Calls |             Mean | Function                                                   | Location                                                                   |
| ------: | ---------: | -----------: | ----------------: | ------: | ---------------: | ---------------------------------------------------------- | -------------------------------------------------------------------------- |
| removed |    -64 KiB |  0.8% → 0.0% |      64 KiB → 0 B |       3 |   21.3 KiB → 0 B | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths`  | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
|  -92.7% |    -64 KiB |  0.9% → 0.1% | 69 KiB → 5.05 KiB |      34 | 2.03 KiB → 152 B | `Symfony\Component\Console\Command\Command::__construct`   | `./composer/vendor/symfony/console/Command/Command.php`                    |
|  -77.3% | -10.18 KiB | 0.2% → <0.1% |  13.2 KiB → 3 KiB | 52 → 20 |    259 B → 153 B | `Symfony\Component\Console\Output\BufferedOutput::doWrite` | `./composer/vendor/symfony/console/Output/BufferedOutput.php`              |

###### Ours

|  Change |      Delta |            % |                Size |   Calls |                Mean | Function                                                 | Location                                                      |
| ------: | ---------: | -----------: | ------------------: | ------: | ------------------: | -------------------------------------------------------- | ------------------------------------------------------------- |
|  -97.6% |    -64 KiB | 0.8% → <0.1% | 65.6 KiB → 1.58 KiB |       5 |    13.1 KiB → 323 B | `Composer\EventDispatcher\EventDispatcher::getListeners` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| removed |    -64 KiB |  0.8% → 0.0% |        64 KiB → 0 B | 57 → 25 |      1.12 KiB → 0 B | `Composer\IO\ConsoleIO::writeError`                      | `./composer/src/Composer/IO/ConsoleIO.php`                    |
|  -59.0% | -2.234 KiB |        <0.1% | 3.79 KiB → 1.56 KiB |       1 | 3.79 KiB → 1.56 KiB | `Composer\Command\InitCommand::configure`                | `./composer/src/Composer/Command/InitCommand.php`             |

###### Standard library

|  Change |  Delta |            % |        Size | Calls |       Mean | Function | Location    |
| ------: | -----: | -----------: | ----------: | ----: | ---------: | -------- | ----------- |
| removed | -128 B | <0.1% → 0.0% | 128 B → 0 B | 4 → 0 | 32 B → 0 B | `md5`    | `<unknown>` |

#### Total size

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in bytes retained within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self size on the base or the current side.

|   Change |        Delta |             % |                Size |     Calls |                Mean | Function                                                                | Location                                                                                         |
| -------: | -----------: | ------------: | ------------------: | --------: | ------------------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|    +2.0% |   +142.8 KiB | 88.1% → 89.8% | 6.89 MiB → 7.03 MiB |       226 | 31.2 KiB → 31.8 KiB | `Composer\Autoload\ClassLoader::loadClass`                              | `./composer/vendor/composer/ClassLoader.php`                                                     |
|    +2.0% | +141.863 KiB | 87.1% → 88.8% | 6.81 MiB → 6.95 MiB |       225 |   31 KiB → 31.6 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}`   | `./composer/vendor/composer/ClassLoader.php:575`                                                 |
|  +164.5% |      +64 KiB |   0.5% → 1.3% |  38.9 KiB → 103 KiB |         2 | 19.5 KiB → 51.5 KiB | `JsonSchema\Constraints\Constraint::checkString`                        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`          |
|   +96.0% |      +64 KiB |   0.8% → 1.6% |  66.6 KiB → 131 KiB |        45 |  1.48 KiB → 2.9 KiB | `JsonSchema\Constraints\UndefinedConstraint::validateTypes`             | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php` |
|  +909.7% |      +64 KiB |   0.1% → 0.9% |   7.04 KiB → 71 KiB | 837 → 844 |     8.61 B → 86.2 B | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` | `./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php`                       |
| +1587.6% |      +64 KiB |   0.1% → 0.8% |   4.03 KiB → 68 KiB |         1 |   4.03 KiB → 68 KiB | `include`                                                               | `./composer/src/Composer/Command/BumpCommand.php`                                                |
|  +909.7% |      +64 KiB |   0.1% → 0.9% |   7.04 KiB → 71 KiB | 161 → 162 |      44.7 B → 449 B | `rewind`                                                                | `FilterIterator`                                                                                 |
|    +0.4% |  +19.962 KiB | 59.6% → 59.8% | 4.66 MiB → 4.68 MiB |         1 | 4.66 MiB → 4.68 MiB | `Symfony\Component\Console\Application::doRun`                          | `./composer/vendor/symfony/console/Application.php`                                              |
|    +0.4% |  +19.962 KiB | 59.5% → 59.7% | 4.65 MiB → 4.67 MiB |         1 | 4.65 MiB → 4.67 MiB | `Symfony\Component\Console\Application::doRunCommand`                   | `./composer/vendor/symfony/console/Application.php`                                              |
|    +0.4% |  +19.962 KiB | 59.5% → 59.7% | 4.65 MiB → 4.67 MiB |         1 | 4.65 MiB → 4.67 MiB | `Symfony\Component\Console\Command\Command::run`                        | `./composer/vendor/symfony/console/Command/Command.php`                                          |
|    +0.4% |  +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |         1 | 4.33 MiB → 4.35 MiB | `Composer\Command\BaseCommand::initialize`                              | `./composer/src/Composer/Command/BaseCommand.php`                                                |
|    +0.4% |  +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |         1 | 4.33 MiB → 4.35 MiB | `Composer\Command\BaseCommand::tryComposer`                             | `./composer/src/Composer/Command/BaseCommand.php`                                                |
|    +0.4% |  +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |         1 | 4.33 MiB → 4.35 MiB | `Composer\Console\Application::getComposer`                             | `./composer/src/Composer/Console/Application.php`                                                |
|    +0.4% |  +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |         1 | 4.33 MiB → 4.35 MiB | `Composer\Factory::create`                                              | `./composer/src/Composer/Factory.php`                                                            |
|    +0.4% |  +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |         2 | 2.16 MiB → 2.17 MiB | `Composer\Factory::createComposer`                                      | `./composer/src/Composer/Factory.php`                                                            |
|    +1.3% |  +12.074 KiB | 11.9% → 12.0% |   949 KiB → 961 KiB |         1 |   949 KiB → 961 KiB | `Composer\Package\Loader\RootPackageLoader::load`                       | `./composer/src/Composer/Package/Loader/RootPackageLoader.php`                                   |
|    +3.4% |  +11.349 KiB |   4.2% → 4.4% |   339 KiB → 350 KiB |         2 |   169 KiB → 175 KiB | `JsonSchema\SchemaStorage::addSchema`                                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|    +3.5% |  +11.349 KiB |   4.1% → 4.2% |   328 KiB → 339 KiB |         6 | 54.7 KiB → 56.5 KiB | `JsonSchema\SchemaStorage::getSchema`                                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|    +3.5% |  +11.349 KiB |   4.1% → 4.2% |   328 KiB → 339 KiB |         5 | 65.6 KiB → 67.9 KiB | `JsonSchema\SchemaStorage::resolveRef`                                  | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|    +3.5% |  +11.349 KiB |   4.1% → 4.2% |   328 KiB → 339 KiB |        53 |  6.19 KiB → 6.4 KiB | `JsonSchema\SchemaStorage::resolveRefSchema`                            | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |

###### Third-party

|  Change |        Delta |             % |                Size |     Calls |                Mean | Function                                                                | Location                                                                                         |
| ------: | -----------: | ------------: | ------------------: | --------: | ------------------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|   +2.0% |   +142.8 KiB | 88.1% → 89.8% | 6.89 MiB → 7.03 MiB |       226 | 31.2 KiB → 31.8 KiB | `Composer\Autoload\ClassLoader::loadClass`                              | `./composer/vendor/composer/ClassLoader.php`                                                     |
|   +2.0% | +141.863 KiB | 87.1% → 88.8% | 6.81 MiB → 6.95 MiB |       225 |   31 KiB → 31.6 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}`   | `./composer/vendor/composer/ClassLoader.php:575`                                                 |
| +164.5% |      +64 KiB |   0.5% → 1.3% |  38.9 KiB → 103 KiB |         2 | 19.5 KiB → 51.5 KiB | `JsonSchema\Constraints\Constraint::checkString`                        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`          |
|  +96.0% |      +64 KiB |   0.8% → 1.6% |  66.6 KiB → 131 KiB |        45 |  1.48 KiB → 2.9 KiB | `JsonSchema\Constraints\UndefinedConstraint::validateTypes`             | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php` |
| +909.7% |      +64 KiB |   0.1% → 0.9% |   7.04 KiB → 71 KiB | 837 → 844 |     8.61 B → 86.2 B | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` | `./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php`                       |
|   +0.4% |  +19.962 KiB | 59.6% → 59.8% | 4.66 MiB → 4.68 MiB |         1 | 4.66 MiB → 4.68 MiB | `Symfony\Component\Console\Application::doRun`                          | `./composer/vendor/symfony/console/Application.php`                                              |
|   +0.4% |  +19.962 KiB | 59.5% → 59.7% | 4.65 MiB → 4.67 MiB |         1 | 4.65 MiB → 4.67 MiB | `Symfony\Component\Console\Application::doRunCommand`                   | `./composer/vendor/symfony/console/Application.php`                                              |
|   +0.4% |  +19.962 KiB | 59.5% → 59.7% | 4.65 MiB → 4.67 MiB |         1 | 4.65 MiB → 4.67 MiB | `Symfony\Component\Console\Command\Command::run`                        | `./composer/vendor/symfony/console/Command/Command.php`                                          |
|   +3.4% |  +11.349 KiB |   4.2% → 4.4% |   339 KiB → 350 KiB |         2 |   169 KiB → 175 KiB | `JsonSchema\SchemaStorage::addSchema`                                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|   +3.5% |  +11.349 KiB |   4.1% → 4.2% |   328 KiB → 339 KiB |         6 | 54.7 KiB → 56.5 KiB | `JsonSchema\SchemaStorage::getSchema`                                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|   +3.5% |  +11.349 KiB |   4.1% → 4.2% |   328 KiB → 339 KiB |         5 | 65.6 KiB → 67.9 KiB | `JsonSchema\SchemaStorage::resolveRef`                                  | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|   +3.5% |  +11.349 KiB |   4.1% → 4.2% |   328 KiB → 339 KiB |        53 |  6.19 KiB → 6.4 KiB | `JsonSchema\SchemaStorage::resolveRefSchema`                            | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|   +3.8% |  +11.193 KiB |   3.7% → 3.8% |   292 KiB → 304 KiB |         1 |   292 KiB → 304 KiB | `JsonSchema\Uri\UriRetriever::loadSchema`                               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`                |
|   +3.8% |  +11.193 KiB |   3.7% → 3.8% |   292 KiB → 304 KiB |         1 |   292 KiB → 304 KiB | `JsonSchema\Uri\UriRetriever::retrieve`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`                |
| +107.0% |      +10 KiB |   0.1% → 0.2% | 9.35 KiB → 19.3 KiB |         1 | 9.35 KiB → 19.3 KiB | `JsonSchema\Uri\UriRetriever::getUriRetriever`                          | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`                |
|   +0.1% |    +8.04 KiB |         90.1% | 7.04 MiB → 7.05 MiB |         1 | 7.04 MiB → 7.05 MiB | `Symfony\Component\Console\Application::run`                            | `./composer/vendor/symfony/console/Application.php`                                              |
|   +0.2% |   +1.349 KiB |          7.0% |   558 KiB → 560 KiB |        45 |            12.4 KiB | `JsonSchema\Constraints\Constraint::checkUndefined`                     | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`          |
|   +0.2% |   +1.349 KiB |          7.0% |   558 KiB → 560 KiB |         1 |   558 KiB → 560 KiB | `JsonSchema\Constraints\SchemaConstraint::check`                        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`    |
|   +0.2% |   +1.349 KiB |   7.2% → 7.3% |   580 KiB → 581 KiB |         1 |   580 KiB → 581 KiB | `JsonSchema\Validator::check`                                           | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                       |
|   +0.2% |   +1.349 KiB |   7.2% → 7.3% |   580 KiB → 581 KiB |         1 |   580 KiB → 581 KiB | `JsonSchema\Validator::validate`                                        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                       |

###### Ours

|   Change |       Delta |             % |                Size | Calls |                Mean | Function                                                               | Location                                                           |
| -------: | ----------: | ------------: | ------------------: | ----: | ------------------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
| +1587.6% |     +64 KiB |   0.1% → 0.8% |   4.03 KiB → 68 KiB |     1 |   4.03 KiB → 68 KiB | `include`                                                              | `./composer/src/Composer/Command/BumpCommand.php`                  |
|    +0.4% | +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |     1 | 4.33 MiB → 4.35 MiB | `Composer\Command\BaseCommand::initialize`                             | `./composer/src/Composer/Command/BaseCommand.php`                  |
|    +0.4% | +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |     1 | 4.33 MiB → 4.35 MiB | `Composer\Command\BaseCommand::tryComposer`                            | `./composer/src/Composer/Command/BaseCommand.php`                  |
|    +0.4% | +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |     1 | 4.33 MiB → 4.35 MiB | `Composer\Console\Application::getComposer`                            | `./composer/src/Composer/Console/Application.php`                  |
|    +0.4% | +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |     1 | 4.33 MiB → 4.35 MiB | `Composer\Factory::create`                                             | `./composer/src/Composer/Factory.php`                              |
|    +0.4% | +18.892 KiB | 55.4% → 55.6% | 4.33 MiB → 4.35 MiB |     2 | 2.16 MiB → 2.17 MiB | `Composer\Factory::createComposer`                                     | `./composer/src/Composer/Factory.php`                              |
|    +1.3% | +12.074 KiB | 11.9% → 12.0% |   949 KiB → 961 KiB |     1 |   949 KiB → 961 KiB | `Composer\Package\Loader\RootPackageLoader::load`                      | `./composer/src/Composer/Package/Loader/RootPackageLoader.php`     |
|    +6.4% |  +9.937 KiB |   1.9% → 2.1% |   156 KiB → 166 KiB |     1 |   156 KiB → 166 KiB | `Composer\Package\Loader\ArrayLoader::createObject`                    | `./composer/src/Composer/Package/Loader/ArrayLoader.php`           |
|    +6.4% |  +9.937 KiB |   1.9% → 2.1% |   156 KiB → 166 KiB |     1 |   156 KiB → 166 KiB | `Composer\Package\Loader\ArrayLoader::load`                            | `./composer/src/Composer/Package/Loader/ArrayLoader.php`           |
|    +0.1% |   +8.04 KiB |         90.1% | 7.04 MiB → 7.05 MiB |     1 | 7.04 MiB → 7.05 MiB | `Composer\Console\Application::doRun`                                  | `./composer/src/Composer/Console/Application.php`                  |
|    +0.1% |   +8.04 KiB |         90.1% | 7.04 MiB → 7.05 MiB |     1 | 7.04 MiB → 7.05 MiB | `Composer\Console\Application::run`                                    | `./composer/src/Composer/Console/Application.php`                  |
|    +0.1% |  +7.079 KiB |         99.8% |  7.8 MiB → 7.81 MiB |     1 |  7.8 MiB → 7.81 MiB | `main`                                                                 | `./profile-memory.php`                                             |
|    +0.7% |  +2.933 KiB |   5.2% → 5.3% |   420 KiB → 423 KiB |     1 |   420 KiB → 423 KiB | `Composer\Factory::createDownloadManager`                              | `./composer/src/Composer/Factory.php`                              |
|    +2.0% |  +2.656 KiB |          1.7% |   134 KiB → 137 KiB |     1 |   134 KiB → 137 KiB | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./composer/src/Composer/Package/Loader/ValidatingArrayLoader.php` |
|    +0.2% |  +1.349 KiB |          8.6% |   687 KiB → 689 KiB |     1 |   687 KiB → 689 KiB | `Composer\Json\JsonFile::validateJsonSchema`                           | `./composer/src/Composer/Json/JsonFile.php`                        |
|    +0.2% |  +1.349 KiB |          8.6% |   687 KiB → 689 KiB |     1 |   687 KiB → 689 KiB | `Composer\Json\JsonFile::validateSchema`                               | `./composer/src/Composer/Json/JsonFile.php`                        |
|    +0.3% |   +1.07 KiB |          4.0% |   322 KiB → 323 KiB |     1 |   322 KiB → 323 KiB | `Composer\Autoload\AutoloadGenerator::dump`                            | `./composer/src/Composer/Autoload/AutoloadGenerator.php`           |
|    +0.3% |   +1.07 KiB |          4.1% |   325 KiB → 326 KiB |     1 |   325 KiB → 326 KiB | `Composer\Command\DumpAutoloadCommand::execute`                        | `./composer/src/Composer/Command/DumpAutoloadCommand.php`          |
|    +1.6% |  +1.062 KiB |          0.8% |   66 KiB → 67.1 KiB |     1 |   66 KiB → 67.1 KiB | `Composer\Autoload\AutoloadGenerator::getStaticFile`                   | `./composer/src/Composer/Autoload/AutoloadGenerator.php`           |
|    +0.8% |      +968 B |          1.5% |   123 KiB → 124 KiB |     1 |   123 KiB → 124 KiB | `Composer\Factory::createInstallationManager`                          | `./composer/src/Composer/Factory.php`                              |

###### Standard library

|  Change |   Delta |            % |                Size |     Calls |                Mean | Function            | Location         |
| ------: | ------: | -----------: | ------------------: | --------: | ------------------: | ------------------- | ---------------- |
| +909.7% | +64 KiB |  0.1% → 0.9% |   7.04 KiB → 71 KiB | 161 → 162 |      44.7 B → 449 B | `rewind`            | `FilterIterator` |
|   +0.3% |  +800 B |         2.9% |   231 KiB → 232 KiB |         5 | 46.3 KiB → 46.4 KiB | `json_decode`       | `<unknown>`      |
|   +0.8% |  +422 B |         0.7% | 52.4 KiB → 52.8 KiB |        13 | 4.03 KiB → 4.06 KiB | `file_get_contents` | `<unknown>`      |
|     new |  +128 B | 0.0% → <0.1% |         0 B → 128 B |     0 → 2 |          0 B → 64 B | `hash`              | `<unknown>`      |

##### Improvements

Functions with the largest decrease in bytes retained within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self size on the base or the current side.

| Change |      Delta |             % |                Size |   Calls |                Mean | Function                                                   | Location                                                                                |
| -----: | ---------: | ------------: | ------------------: | ------: | ------------------: | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| -95.9% | -74.18 KiB |  1.0% → <0.1% | 77.4 KiB → 3.21 KiB | 57 → 25 |    1.36 KiB → 131 B | `Composer\IO\ConsoleIO::writeError`                        | `./composer/src/Composer/IO/ConsoleIO.php`                                              |
| -32.4% |    -74 KiB |   2.9% → 1.9% |   229 KiB → 155 KiB |     105 | 2.18 KiB → 1.47 KiB | `JsonSchema\Constraints\Factory::createInstanceFor`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`    |
| -26.7% | -73.48 KiB |   3.4% → 2.5% |   276 KiB → 202 KiB |      34 | 8.11 KiB → 5.95 KiB | `Symfony\Component\Console\Command\Command::__construct`   | `./composer/vendor/symfony/console/Command/Command.php`                                 |
| -97.2% |    -64 KiB |  0.8% → <0.1% | 65.8 KiB → 1.82 KiB |       5 |    13.2 KiB → 373 B | `Composer\EventDispatcher\EventDispatcher::doDispatch`     | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`                           |
| -97.6% |    -64 KiB |  0.8% → <0.1% | 65.6 KiB → 1.58 KiB |       5 |    13.1 KiB → 323 B | `Composer\EventDispatcher\EventDispatcher::getListeners`   | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`                           |
| -75.7% |    -64 KiB |   1.1% → 0.3% | 84.5 KiB → 20.5 KiB |      42 |    2.01 KiB → 501 B | `JsonSchema\Constraints\Constraint::checkObject`           | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
| -76.1% | -10.18 KiB |  0.2% → <0.1% | 13.4 KiB → 3.21 KiB | 59 → 27 |       232 B → 122 B | `Composer\IO\ConsoleIO::doWrite`                           | `./composer/src/Composer/IO/ConsoleIO.php`                                              |
| -75.0% | -10.18 KiB |  0.2% → <0.1% |  13.6 KiB → 3.4 KiB | 54 → 22 |       257 B → 158 B | `Composer\Util\ErrorHandler::handle`                       | `./composer/src/Composer/Util/ErrorHandler.php`                                         |
| -69.1% | -10.18 KiB |   0.2% → 0.1% | 14.7 KiB → 4.55 KiB |      16 |       943 B → 291 B | `Composer\Util\Silencer::call`                             | `./composer/src/Composer/Util/Silencer.php`                                             |
| -73.5% | -10.18 KiB |  0.2% → <0.1% | 13.8 KiB → 3.67 KiB |      16 |       886 B → 235 B | `Composer\Util\Silencer::suppress`                         | `./composer/src/Composer/Util/Silencer.php`                                             |
| -77.3% | -10.18 KiB |  0.2% → <0.1% |    13.2 KiB → 3 KiB | 52 → 20 |       259 B → 153 B | `Symfony\Component\Console\Output\BufferedOutput::doWrite` | `./composer/vendor/symfony/console/Output/BufferedOutput.php`                           |
| -76.1% | -10.18 KiB |  0.2% → <0.1% | 13.4 KiB → 3.21 KiB | 52 → 20 |       264 B → 164 B | `Symfony\Component\Console\Output\Output::write`           | `./composer/vendor/symfony/console/Output/Output.php`                                   |
| -18.6% | -9.519 KiB |   0.6% → 0.5% | 51.1 KiB → 41.6 KiB |       1 | 51.1 KiB → 41.6 KiB | `Composer\Command\InitCommand::configure`                  | `./composer/src/Composer/Command/InitCommand.php`                                       |
|  -0.5% | -8.675 KiB | 23.9% → 23.8% | 1.87 MiB → 1.86 MiB |       1 | 1.87 MiB → 1.86 MiB | `Composer\Console\Application::getDefaultCommands`         | `./composer/src/Composer/Console/Application.php`                                       |
|  -0.4% | -8.675 KiB | 24.4% → 24.2% |             1.9 MiB |       3 |   650 KiB → 647 KiB | `Symfony\Component\Console\Application::find`              | `./composer/vendor/symfony/console/Application.php`                                     |
|  -0.4% | -8.675 KiB | 24.4% → 24.2% |             1.9 MiB |     148 | 13.2 KiB → 13.1 KiB | `Symfony\Component\Console\Application::init`              | `./composer/vendor/symfony/console/Application.php`                                     |
|  -1.0% |     -504 B |          0.6% | 48.2 KiB → 47.8 KiB |       1 | 48.2 KiB → 47.8 KiB | `Composer\IO\BaseIO::loadConfiguration`                    | `./composer/src/Composer/IO/BaseIO.php`                                                 |
|  -0.7% |     -368 B |   0.7% → 0.6% | 52.1 KiB → 51.8 KiB |       1 | 52.1 KiB → 51.8 KiB | `Composer\Repository\ComposerRepository::__construct`      | `./composer/src/Composer/Repository/ComposerRepository.php`                             |
|  -0.1% |     -368 B |          3.1% |             247 KiB |       1 |             247 KiB | `Composer\Repository\RepositoryFactory::createRepos`       | `./composer/src/Composer/Repository/RepositoryFactory.php`                              |
|  -0.1% |     -368 B |          3.1% |             247 KiB |       1 |             247 KiB | `Composer\Repository\RepositoryFactory::defaultRepos`      | `./composer/src/Composer/Repository/RepositoryFactory.php`                              |

###### Third-party

| Change |      Delta |             % |                Size |   Calls |                Mean | Function                                                   | Location                                                                                |
| -----: | ---------: | ------------: | ------------------: | ------: | ------------------: | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| -32.4% |    -74 KiB |   2.9% → 1.9% |   229 KiB → 155 KiB |     105 | 2.18 KiB → 1.47 KiB | `JsonSchema\Constraints\Factory::createInstanceFor`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`    |
| -26.7% | -73.48 KiB |   3.4% → 2.5% |   276 KiB → 202 KiB |      34 | 8.11 KiB → 5.95 KiB | `Symfony\Component\Console\Command\Command::__construct`   | `./composer/vendor/symfony/console/Command/Command.php`                                 |
| -75.7% |    -64 KiB |   1.1% → 0.3% | 84.5 KiB → 20.5 KiB |      42 |    2.01 KiB → 501 B | `JsonSchema\Constraints\Constraint::checkObject`           | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
| -77.3% | -10.18 KiB |  0.2% → <0.1% |    13.2 KiB → 3 KiB | 52 → 20 |       259 B → 153 B | `Symfony\Component\Console\Output\BufferedOutput::doWrite` | `./composer/vendor/symfony/console/Output/BufferedOutput.php`                           |
| -76.1% | -10.18 KiB |  0.2% → <0.1% | 13.4 KiB → 3.21 KiB | 52 → 20 |       264 B → 164 B | `Symfony\Component\Console\Output\Output::write`           | `./composer/vendor/symfony/console/Output/Output.php`                                   |
|  -0.4% | -8.675 KiB | 24.4% → 24.2% |             1.9 MiB |       3 |   650 KiB → 647 KiB | `Symfony\Component\Console\Application::find`              | `./composer/vendor/symfony/console/Application.php`                                     |
|  -0.4% | -8.675 KiB | 24.4% → 24.2% |             1.9 MiB |     148 | 13.2 KiB → 13.1 KiB | `Symfony\Component\Console\Application::init`              | `./composer/vendor/symfony/console/Application.php`                                     |

###### Ours

| Change |      Delta |             % |                Size |   Calls |                Mean | Function                                                  | Location                                                      |
| -----: | ---------: | ------------: | ------------------: | ------: | ------------------: | --------------------------------------------------------- | ------------------------------------------------------------- |
| -95.9% | -74.18 KiB |  1.0% → <0.1% | 77.4 KiB → 3.21 KiB | 57 → 25 |    1.36 KiB → 131 B | `Composer\IO\ConsoleIO::writeError`                       | `./composer/src/Composer/IO/ConsoleIO.php`                    |
| -97.2% |    -64 KiB |  0.8% → <0.1% | 65.8 KiB → 1.82 KiB |       5 |    13.2 KiB → 373 B | `Composer\EventDispatcher\EventDispatcher::doDispatch`    | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| -97.6% |    -64 KiB |  0.8% → <0.1% | 65.6 KiB → 1.58 KiB |       5 |    13.1 KiB → 323 B | `Composer\EventDispatcher\EventDispatcher::getListeners`  | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| -76.1% | -10.18 KiB |  0.2% → <0.1% | 13.4 KiB → 3.21 KiB | 59 → 27 |       232 B → 122 B | `Composer\IO\ConsoleIO::doWrite`                          | `./composer/src/Composer/IO/ConsoleIO.php`                    |
| -75.0% | -10.18 KiB |  0.2% → <0.1% |  13.6 KiB → 3.4 KiB | 54 → 22 |       257 B → 158 B | `Composer\Util\ErrorHandler::handle`                      | `./composer/src/Composer/Util/ErrorHandler.php`               |
| -69.1% | -10.18 KiB |   0.2% → 0.1% | 14.7 KiB → 4.55 KiB |      16 |       943 B → 291 B | `Composer\Util\Silencer::call`                            | `./composer/src/Composer/Util/Silencer.php`                   |
| -73.5% | -10.18 KiB |  0.2% → <0.1% | 13.8 KiB → 3.67 KiB |      16 |       886 B → 235 B | `Composer\Util\Silencer::suppress`                        | `./composer/src/Composer/Util/Silencer.php`                   |
| -18.6% | -9.519 KiB |   0.6% → 0.5% | 51.1 KiB → 41.6 KiB |       1 | 51.1 KiB → 41.6 KiB | `Composer\Command\InitCommand::configure`                 | `./composer/src/Composer/Command/InitCommand.php`             |
|  -0.5% | -8.675 KiB | 23.9% → 23.8% | 1.87 MiB → 1.86 MiB |       1 | 1.87 MiB → 1.86 MiB | `Composer\Console\Application::getDefaultCommands`        | `./composer/src/Composer/Console/Application.php`             |
|  -1.0% |     -504 B |          0.6% | 48.2 KiB → 47.8 KiB |       1 | 48.2 KiB → 47.8 KiB | `Composer\IO\BaseIO::loadConfiguration`                   | `./composer/src/Composer/IO/BaseIO.php`                       |
|  -0.7% |     -368 B |   0.7% → 0.6% | 52.1 KiB → 51.8 KiB |       1 | 52.1 KiB → 51.8 KiB | `Composer\Repository\ComposerRepository::__construct`     | `./composer/src/Composer/Repository/ComposerRepository.php`   |
|  -0.1% |     -368 B |          3.1% |             247 KiB |       1 |             247 KiB | `Composer\Repository\RepositoryFactory::createRepos`      | `./composer/src/Composer/Repository/RepositoryFactory.php`    |
|  -0.1% |     -368 B |          3.1% |             247 KiB |       1 |             247 KiB | `Composer\Repository\RepositoryFactory::defaultRepos`     | `./composer/src/Composer/Repository/RepositoryFactory.php`    |
|  -0.1% |     -368 B |          3.1% |             247 KiB |       1 |             247 KiB | `Composer\Repository\RepositoryManager::createRepository` | `./composer/src/Composer/Repository/RepositoryManager.php`    |
|  -0.1% |      -64 B |          1.0% | 78.4 KiB → 78.3 KiB |       1 | 78.4 KiB → 78.3 KiB | `Composer\Factory::loadRootPackage`                       | `./composer/src/Composer/Factory.php`                         |

###### Standard library

|  Change |  Delta |            % |        Size | Calls |       Mean | Function | Location    |
| ------: | -----: | -----------: | ----------: | ----: | ---------: | -------- | ----------- |
| removed | -128 B | <0.1% → 0.0% | 128 B → 0 B | 4 → 0 | 32 B → 0 B | `md5`    | `<unknown>` |

##### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise.

###### `Composer\Autoload\ClassLoader::loadClass` (`./composer/vendor/composer/ClassLoader.php`)

|  Change |       Delta |             % |                Size | Calls | Caller                                                                  | Location                                                                             |
| ------: | ----------: | ------------: | ------------------: | ----: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
|  -32.5% |     -74 KiB |   3.2% → 2.1% |   227 KiB → 153 KiB |     8 | `JsonSchema\Constraints\Factory::createInstanceFor`                     | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php` |
|  +17.4% | +70.886 KiB |   5.8% → 6.7% |   408 KiB → 479 KiB |     9 | `Composer\Console\Application::doRun`                                   | `./composer/src/Composer/Console/Application.php`                                    |
|   +4.3% | +64.804 KiB | 21.5% → 22.0% | 1.48 MiB → 1.55 MiB |    31 | `Composer\Console\Application::getDefaultCommands`                      | `./composer/src/Composer/Console/Application.php`                                    |
| +909.7% |     +64 KiB |   0.1% → 1.0% |   7.04 KiB → 71 KiB |     1 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` | `./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php`           |
| +107.8% |     +10 KiB |   0.1% → 0.3% | 9.28 KiB → 19.3 KiB |     1 | `JsonSchema\Uri\UriRetriever::getUriRetriever`                          | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`    |

###### `JsonSchema\Constraints\Constraint::checkString` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

|  Change |   Delta |      % |               Size | Calls | Caller                                                      | Location                                                                                         |
| ------: | ------: | -----: | -----------------: | ----: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| +164.5% | +64 KiB | 100.0% | 38.9 KiB → 103 KiB |     2 | `JsonSchema\Constraints\UndefinedConstraint::validateTypes` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php` |

###### `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` (`./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php`)

|  Change |   Delta |      % |              Size |     Calls | Caller   | Location         |
| ------: | ------: | -----: | ----------------: | --------: | -------- | ---------------- |
| +909.7% | +64 KiB | 100.0% | 7.04 KiB → 71 KiB | 152 → 153 | `rewind` | `FilterIterator` |

###### `include` (`./composer/src/Composer/Command/BumpCommand.php`)

|   Change |   Delta |      % |              Size | Calls | Caller                                                                | Location                                         |
| -------: | ------: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ------------------------------------------------ |
| +1587.6% | +64 KiB | 100.0% | 4.03 KiB → 68 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575` |

###### `rewind` (`FilterIterator`)

|  Change |   Delta |      % |              Size | Calls | Caller                                                    | Location                                                                   |
| ------: | ------: | -----: | ----------------: | ----: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| +909.7% | +64 KiB | 100.0% | 7.04 KiB → 71 KiB |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

| Change |       Delta |      % |                Size | Calls | Caller                                | Location                                          |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------- | ------------------------------------------------- |
|  +0.4% | +19.962 KiB | 100.0% | 4.66 MiB → 4.68 MiB |     1 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

| Change |       Delta |      % |                Size | Calls | Caller                                         | Location                                            |
| -----: | ----------: | -----: | ------------------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
|  +0.4% | +19.962 KiB | 100.0% | 4.65 MiB → 4.67 MiB |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

| Change |       Delta |      % |                Size | Calls | Caller                                                | Location                                            |
| -----: | ----------: | -----: | ------------------: | ----: | ----------------------------------------------------- | --------------------------------------------------- |
|  +0.4% | +19.962 KiB | 100.0% | 4.65 MiB → 4.67 MiB |     1 | `Symfony\Component\Console\Application::doRunCommand` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

| Change |       Delta |      % |                Size | Calls | Caller                                           | Location                                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
|  +0.4% | +18.892 KiB | 100.0% | 4.33 MiB → 4.35 MiB |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

| Change |       Delta |      % |                Size | Calls | Caller                                     | Location                                          |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------ | ------------------------------------------------- |
|  +0.4% | +18.892 KiB | 100.0% | 4.33 MiB → 4.35 MiB |     1 | `Composer\Command\BaseCommand::initialize` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

| Change |       Delta |      % |                Size | Calls | Caller                                      | Location                                          |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
|  +0.4% | +18.892 KiB | 100.0% | 4.33 MiB → 4.35 MiB |     1 | `Composer\Command\BaseCommand::tryComposer` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

| Change |       Delta |      % |                Size | Calls | Caller                                      | Location                                          |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
|  +0.4% | +18.892 KiB | 100.0% | 4.33 MiB → 4.35 MiB |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

| Change |       Delta |      % |                Size | Calls | Caller                     | Location                              |
| -----: | ----------: | -----: | ------------------: | ----: | -------------------------- | ------------------------------------- |
|  +0.4% | +18.892 KiB | 100.0% | 4.33 MiB → 4.35 MiB |     1 | `Composer\Factory::create` | `./composer/src/Composer/Factory.php` |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

| Change |       Delta |      % |              Size | Calls | Caller                             | Location                              |
| -----: | ----------: | -----: | ----------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +1.3% | +12.074 KiB | 100.0% | 949 KiB → 961 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change |       Delta |             % |              Size | Calls | Caller                                | Location                                                                       |
| -----: | ----------: | ------------: | ----------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
|  +3.5% | +11.349 KiB | 96.8% → 96.9% | 328 KiB → 339 KiB |     1 | `JsonSchema\SchemaStorage::getSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change |       Delta |      % |              Size | Calls | Caller                                 | Location                                                                       |
| -----: | ----------: | -----: | ----------------: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
|  +3.5% | +11.349 KiB | 100.0% | 328 KiB → 339 KiB |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change |       Delta |      % |              Size | Calls | Caller                                              | Location                                                                                |
| -----: | ----------: | -----: | ----------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +3.5% | +11.349 KiB | 100.0% | 328 KiB → 339 KiB |    45 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

| Change |       Delta |      % |              Size | Calls | Caller                                  | Location                                                                          |
| -----: | ----------: | -----: | ----------------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
|  +3.8% | +11.193 KiB | 100.0% | 292 KiB → 304 KiB |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

| Change |       Delta |      % |              Size | Calls | Caller                                | Location                                                                       |
| -----: | ----------: | -----: | ----------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
|  +3.8% | +11.193 KiB | 100.0% | 292 KiB → 304 KiB |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\Uri\UriRetriever::getUriRetriever` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|  Change |   Delta |      % |                Size | Calls | Caller                                    | Location                                                                          |
| ------: | ------: | -----: | ------------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
| +107.0% | +10 KiB | 100.0% | 9.35 KiB → 19.3 KiB |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

| Change |     Delta |      % |                Size | Calls | Caller                              | Location                                          |
| -----: | --------: | -----: | ------------------: | ----: | ----------------------------------- | ------------------------------------------------- |
|  +0.1% | +8.04 KiB | 100.0% | 7.04 MiB → 7.05 MiB |     1 | `Composer\Console\Application::run` | `./composer/src/Composer/Console/Application.php` |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

| Change |      Delta |      % |              Size | Calls | Caller                                           | Location                                                                                      |
| -----: | ---------: | -----: | ----------------: | ----: | ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
|  +0.2% | +1.349 KiB | 100.0% | 558 KiB → 560 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

| Change |      Delta |      % |              Size | Calls | Caller                           | Location                                                                   |
| -----: | ---------: | -----: | ----------------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
|  +0.2% | +1.349 KiB | 100.0% | 558 KiB → 560 KiB |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

| Change |      Delta |      % |              Size | Calls | Caller                                       | Location                                    |
| -----: | ---------: | -----: | ----------------: | ----: | -------------------------------------------- | ------------------------------------------- |
|  +0.2% | +1.349 KiB | 100.0% | 580 KiB → 581 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

| Change |      Delta |      % |              Size | Calls | Caller                        | Location                                                                   |
| -----: | ---------: | -----: | ----------------: | ----: | ----------------------------- | -------------------------------------------------------------------------- |
|  +0.2% | +1.349 KiB | 100.0% | 580 KiB → 581 KiB |     1 | `JsonSchema\Validator::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `Composer\Package\Loader\ArrayLoader::createObject` (`./composer/src/Composer/Package/Loader/ArrayLoader.php`)

| Change |      Delta |      % |              Size | Calls | Caller                                      | Location                                                 |
| -----: | ---------: | -----: | ----------------: | ----: | ------------------------------------------- | -------------------------------------------------------- |
|  +6.4% | +9.937 KiB | 100.0% | 156 KiB → 166 KiB |     1 | `Composer\Package\Loader\ArrayLoader::load` | `./composer/src/Composer/Package/Loader/ArrayLoader.php` |

###### `Composer\Package\Loader\ArrayLoader::load` (`./composer/src/Composer/Package/Loader/ArrayLoader.php`)

| Change |      Delta |      % |              Size | Calls | Caller                                            | Location                                                       |
| -----: | ---------: | -----: | ----------------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
|  +6.4% | +9.937 KiB | 100.0% | 156 KiB → 166 KiB |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

| Change |     Delta |      % |                Size | Calls | Caller                                       | Location                                            |
| -----: | --------: | -----: | ------------------: | ----: | -------------------------------------------- | --------------------------------------------------- |
|  +0.1% | +8.04 KiB | 100.0% | 7.04 MiB → 7.05 MiB |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

| Change |     Delta |      % |                Size | Calls | Caller | Location               |
| -----: | --------: | -----: | ------------------: | ----: | ------ | ---------------------- |
|  +0.1% | +8.04 KiB | 100.0% | 7.04 MiB → 7.05 MiB |     1 | `main` | `./profile-memory.php` |

###### `main` (`./profile-memory.php`)

| Change |      Delta |      % |               Size | Calls | Caller | Location    |
| -----: | ---------: | -----: | -----------------: | ----: | ------ | ----------- |
|  +0.1% | +7.079 KiB | 100.0% | 7.8 MiB → 7.81 MiB |     1 | `root` | `<unknown>` |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

| Change |      Delta |      % |              Size | Calls | Caller                             | Location                              |
| -----: | ---------: | -----: | ----------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +0.7% | +2.933 KiB | 100.0% | 420 KiB → 423 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` (`./composer/src/Composer/Package/Loader/ValidatingArrayLoader.php`)

| Change |      Delta |      % |              Size | Calls | Caller                                            | Location                                                       |
| -----: | ---------: | -----: | ----------------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
|  +2.0% | +2.656 KiB | 100.0% | 134 KiB → 137 KiB |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

| Change |      Delta |      % |              Size | Calls | Caller                                   | Location                                    |
| -----: | ---------: | -----: | ----------------: | ----: | ---------------------------------------- | ------------------------------------------- |
|  +0.2% | +1.349 KiB | 100.0% | 687 KiB → 689 KiB |     1 | `Composer\Json\JsonFile::validateSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

| Change |      Delta |      % |              Size | Calls | Caller                             | Location                              |
| -----: | ---------: | -----: | ----------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +0.2% | +1.349 KiB | 100.0% | 687 KiB → 689 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

| Change |     Delta |      % |              Size | Calls | Caller                                          | Location                                                  |
| -----: | --------: | -----: | ----------------: | ----: | ----------------------------------------------- | --------------------------------------------------------- |
|  +0.3% | +1.07 KiB | 100.0% | 322 KiB → 323 KiB |     1 | `Composer\Command\DumpAutoloadCommand::execute` | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

| Change |     Delta |      % |              Size | Calls | Caller                                           | Location                                                |
| -----: | --------: | -----: | ----------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
|  +0.3% | +1.07 KiB | 100.0% | 325 KiB → 326 KiB |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Autoload\AutoloadGenerator::getStaticFile` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

| Change |      Delta |      % |              Size | Calls | Caller                                      | Location                                                 |
| -----: | ---------: | -----: | ----------------: | ----: | ------------------------------------------- | -------------------------------------------------------- |
|  +1.6% | +1.062 KiB | 100.0% | 66 KiB → 67.1 KiB |     1 | `Composer\Autoload\AutoloadGenerator::dump` | `./composer/src/Composer/Autoload/AutoloadGenerator.php` |

###### `Composer\Factory::createInstallationManager` (`./composer/src/Composer/Factory.php`)

| Change |  Delta |      % |              Size | Calls | Caller                             | Location                              |
| -----: | -----: | -----: | ----------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +0.8% | +968 B | 100.0% | 123 KiB → 124 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `json_decode` (`<unknown>`)

| Change |  Delta |     % |              Size | Calls | Caller                                    | Location                                                                          |
| -----: | -----: | ----: | ----------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
|  +0.3% | +800 B | 99.6% | 230 KiB → 231 KiB |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `file_get_contents` (`<unknown>`)

| Change |  Delta |      % |                Size | Calls | Caller                                                | Location                                                                                        |
| -----: | -----: | -----: | ------------------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|  +0.8% | +422 B | 100.0% | 52.4 KiB → 52.8 KiB |     1 | `JsonSchema\Uri\Retrievers\FileGetContents::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php` |

###### `hash` (`<unknown>`)

| Change | Delta |            % |       Size | Calls | Caller                                    | Location                                     |
| -----: | ----: | -----------: | ---------: | ----: | ----------------------------------------- | -------------------------------------------- |
|    new | +64 B | 0.0% → 50.0% | 0 B → 64 B | 0 → 1 | `Composer\Package\Locker::__construct`    | `./composer/src/Composer/Package/Locker.php` |
|    new | +64 B | 0.0% → 50.0% | 0 B → 64 B | 0 → 1 | `Composer\Package\Locker::getContentHash` | `./composer/src/Composer/Package/Locker.php` |

###### `Composer\IO\ConsoleIO::writeError` (`./composer/src/Composer/IO/ConsoleIO.php`)

|  Change |      Delta |              % |                Size |   Calls | Caller                                | Location                                          |
| ------: | ---------: | -------------: | ------------------: | ------: | ------------------------------------- | ------------------------------------------------- |
| removed |    -64 KiB |   82.7% → 0.0% |        64 KiB → 0 B |       2 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |
|  -76.1% | -10.18 KiB | 17.3% → 100.0% | 13.4 KiB → 3.21 KiB | 47 → 15 | `Composer\Util\ErrorHandler::handle`  | `./composer/src/Composer/Util/ErrorHandler.php`   |

###### `JsonSchema\Constraints\Factory::createInstanceFor` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`)

| Change |   Delta |             % |                Size | Calls | Caller                                              | Location                                                                                |
| -----: | ------: | ------------: | ------------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| -75.7% | -64 KiB | 37.0% → 13.3% | 84.5 KiB → 20.5 KiB |    42 | `JsonSchema\Constraints\Constraint::checkObject`    | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
| -19.1% | -10 KiB | 22.9% → 27.4% | 52.4 KiB → 42.4 KiB |    45 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

| Change |      Delta |             % |              Size | Calls | Caller                                             | Location                                          |
| -----: | ---------: | ------------: | ----------------: | ----: | -------------------------------------------------- | ------------------------------------------------- |
| -29.4% | -73.48 KiB | 90.6% → 87.2% | 250 KiB → 176 KiB |    30 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\EventDispatcher\EventDispatcher::doDispatch` (`./composer/src/Composer/EventDispatcher/EventDispatcher.php`)

| Change |   Delta |             % |                Size | Calls | Caller                                               | Location                                                      |
| -----: | ------: | ------------: | ------------------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------- |
| -98.0% | -64 KiB | 99.3% → 73.4% | 65.3 KiB → 1.34 KiB |     3 | `Composer\EventDispatcher\EventDispatcher::dispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `Composer\EventDispatcher\EventDispatcher::getListeners` (`./composer/src/Composer/EventDispatcher/EventDispatcher.php`)

| Change |   Delta |      % |                Size | Calls | Caller                                                 | Location                                                      |
| -----: | ------: | -----: | ------------------: | ----: | ------------------------------------------------------ | ------------------------------------------------------------- |
| -97.6% | -64 KiB | 100.0% | 65.6 KiB → 1.58 KiB |     5 | `Composer\EventDispatcher\EventDispatcher::doDispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `Composer\IO\ConsoleIO::doWrite` (`./composer/src/Composer/IO/ConsoleIO.php`)

| Change |      Delta |      % |                Size |   Calls | Caller                              | Location                                   |
| -----: | ---------: | -----: | ------------------: | ------: | ----------------------------------- | ------------------------------------------ |
| -76.1% | -10.18 KiB | 100.0% | 13.4 KiB → 3.21 KiB | 57 → 25 | `Composer\IO\ConsoleIO::writeError` | `./composer/src/Composer/IO/ConsoleIO.php` |

###### `Composer\Util\ErrorHandler::handle` (`./composer/src/Composer/Util/ErrorHandler.php`)

| Change |      Delta |             % |                Size | Calls | Caller                             | Location                                    |
| -----: | ---------: | ------------: | ------------------: | ----: | ---------------------------------- | ------------------------------------------- |
| -75.1% | -10.18 KiB | 99.9% → 99.5% | 13.6 KiB → 3.38 KiB |    15 | `Composer\Util\Silencer::suppress` | `./composer/src/Composer/Util/Silencer.php` |

###### `Composer\Util\Silencer::call` (`./composer/src/Composer/Util/Silencer.php`)

| Change |      Delta |             % |                Size | Calls | Caller                                | Location                                          |
| -----: | ---------: | ------------: | ------------------: | ----: | ------------------------------------- | ------------------------------------------------- |
| -74.2% | -10.18 KiB | 93.1% → 77.6% | 13.7 KiB → 3.53 KiB |     2 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Util\Silencer::suppress` (`./composer/src/Composer/Util/Silencer.php`)

| Change |      Delta |      % |                Size | Calls | Caller                         | Location                                    |
| -----: | ---------: | -----: | ------------------: | ----: | ------------------------------ | ------------------------------------------- |
| -73.5% | -10.18 KiB | 100.0% | 13.8 KiB → 3.67 KiB |    16 | `Composer\Util\Silencer::call` | `./composer/src/Composer/Util/Silencer.php` |

###### `Symfony\Component\Console\Output\BufferedOutput::doWrite` (`./composer/vendor/symfony/console/Output/BufferedOutput.php`)

| Change |      Delta |      % |             Size |   Calls | Caller                                           | Location                                              |
| -----: | ---------: | -----: | ---------------: | ------: | ------------------------------------------------ | ----------------------------------------------------- |
| -77.3% | -10.18 KiB | 100.0% | 13.2 KiB → 3 KiB | 52 → 20 | `Symfony\Component\Console\Output\Output::write` | `./composer/vendor/symfony/console/Output/Output.php` |

###### `Symfony\Component\Console\Output\Output::write` (`./composer/vendor/symfony/console/Output/Output.php`)

| Change |      Delta |      % |                Size |   Calls | Caller                           | Location                                   |
| -----: | ---------: | -----: | ------------------: | ------: | -------------------------------- | ------------------------------------------ |
| -76.1% | -10.18 KiB | 100.0% | 13.4 KiB → 3.21 KiB | 52 → 20 | `Composer\IO\ConsoleIO::doWrite` | `./composer/src/Composer/IO/ConsoleIO.php` |

###### `Composer\Command\InitCommand::configure` (`./composer/src/Composer/Command/InitCommand.php`)

| Change |      Delta |      % |                Size | Calls | Caller                                                   | Location                                                |
| -----: | ---------: | -----: | ------------------: | ----: | -------------------------------------------------------- | ------------------------------------------------------- |
| -18.6% | -9.519 KiB | 100.0% | 51.1 KiB → 41.6 KiB |     1 | `Symfony\Component\Console\Command\Command::__construct` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

| Change |      Delta |      % |                Size | Calls | Caller                                        | Location                                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
|  -0.5% | -8.675 KiB | 100.0% | 1.87 MiB → 1.86 MiB |     1 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

| Change |      Delta |      % |    Size | Calls | Caller                                | Location                                          |
| -----: | ---------: | -----: | ------: | ----: | ------------------------------------- | ------------------------------------------------- |
|  -0.4% | -8.675 KiB | 100.0% | 1.9 MiB |     2 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

| Change |      Delta |      % |    Size | Calls | Caller                                        | Location                                            |
| -----: | ---------: | -----: | ------: | ----: | --------------------------------------------- | --------------------------------------------------- |
|  -0.4% | -8.675 KiB | 100.0% | 1.9 MiB |     3 | `Symfony\Component\Console\Application::find` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\IO\BaseIO::loadConfiguration` (`./composer/src/Composer/IO/BaseIO.php`)

| Change |  Delta |      % |                Size | Calls | Caller                             | Location                              |
| -----: | -----: | -----: | ------------------: | ----: | ---------------------------------- | ------------------------------------- |
|  -1.0% | -504 B | 100.0% | 48.2 KiB → 47.8 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Repository\ComposerRepository::__construct` (`./composer/src/Composer/Repository/ComposerRepository.php`)

| Change |  Delta |      % |                Size | Calls | Caller                                                    | Location                                                   |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------- | ---------------------------------------------------------- |
|  -0.7% | -368 B | 100.0% | 52.1 KiB → 51.8 KiB |     1 | `Composer\Repository\RepositoryManager::createRepository` | `./composer/src/Composer/Repository/RepositoryManager.php` |

###### `Composer\Repository\RepositoryFactory::createRepos` (`./composer/src/Composer/Repository/RepositoryFactory.php`)

| Change |  Delta |      % |    Size | Calls | Caller                                                | Location                                                   |
| -----: | -----: | -----: | ------: | ----: | ----------------------------------------------------- | ---------------------------------------------------------- |
|  -0.1% | -368 B | 100.0% | 247 KiB |     1 | `Composer\Repository\RepositoryFactory::defaultRepos` | `./composer/src/Composer/Repository/RepositoryFactory.php` |

###### `Composer\Repository\RepositoryFactory::defaultRepos` (`./composer/src/Composer/Repository/RepositoryFactory.php`)

| Change |  Delta |      % |    Size | Calls | Caller                                            | Location                                                       |
| -----: | -----: | -----: | ------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
|  -0.1% | -368 B | 100.0% | 247 KiB |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |

###### `Composer\Repository\RepositoryManager::createRepository` (`./composer/src/Composer/Repository/RepositoryManager.php`)

| Change |  Delta |      % |    Size | Calls | Caller                                               | Location                                                   |
| -----: | -----: | -----: | ------: | ----: | ---------------------------------------------------- | ---------------------------------------------------------- |
|  -0.1% | -368 B | 100.0% | 247 KiB |     1 | `Composer\Repository\RepositoryFactory::createRepos` | `./composer/src/Composer/Repository/RepositoryFactory.php` |

###### `Composer\Factory::loadRootPackage` (`./composer/src/Composer/Factory.php`)

| Change | Delta |      % |                Size | Calls | Caller                             | Location                              |
| -----: | ----: | -----: | ------------------: | ----: | ---------------------------------- | ------------------------------------- |
|  -0.1% | -64 B | 100.0% | 78.4 KiB → 78.3 KiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `md5` (`<unknown>`)

|  Change | Delta |            % |       Size | Calls | Caller                                    | Location                                     |
| ------: | ----: | -----------: | ---------: | ----: | ----------------------------------------- | -------------------------------------------- |
| removed | -64 B | 50.0% → 0.0% | 64 B → 0 B | 1 → 0 | `Composer\Package\Locker::__construct`    | `./composer/src/Composer/Package/Locker.php` |
| removed | -64 B | 50.0% → 0.0% | 64 B → 0 B | 1 → 0 | `Composer\Package\Locker::getContentHash` | `./composer/src/Composer/Package/Locker.php` |

##### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise.

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`./composer/vendor/composer/ClassLoader.php:575`)

|   Change |   Delta |           % |              Size | Calls | Callee    | Location                                          |
| -------: | ------: | ----------: | ----------------: | ----: | --------- | ------------------------------------------------- |
| +1587.6% | +64 KiB | 0.1% → 1.0% | 4.03 KiB → 68 KiB |     1 | `include` | `./composer/src/Composer/Command/BumpCommand.php` |

###### `JsonSchema\Constraints\UndefinedConstraint::validateTypes` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php`)

|  Change |   Delta |             % |               Size | Calls | Callee                                           | Location                                                                                |
| ------: | ------: | ------------: | -----------------: | ----: | ------------------------------------------------ | --------------------------------------------------------------------------------------- |
| +164.5% | +64 KiB | 58.4% → 78.8% | 38.9 KiB → 103 KiB |     2 | `JsonSchema\Constraints\Constraint::checkString` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` (`./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php`)

|  Change |   Delta |      % |              Size | Calls | Callee                                     | Location                                     |
| ------: | ------: | -----: | ----------------: | ----: | ------------------------------------------ | -------------------------------------------- |
| +909.7% | +64 KiB | 100.0% | 7.04 KiB → 71 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `rewind` (`FilterIterator`)

|  Change |   Delta |      % |              Size |     Calls | Callee                                                                  | Location                                                                   |
| ------: | ------: | -----: | ----------------: | --------: | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| +909.7% | +64 KiB | 100.0% | 7.04 KiB → 71 KiB | 152 → 153 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` | `./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php` |

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

| Change |       Delta |     % |                Size | Calls | Callee                                                | Location                                            |
| -----: | ----------: | ----: | ------------------: | ----: | ----------------------------------------------------- | --------------------------------------------------- |
|  +0.4% | +19.962 KiB | 99.9% | 4.65 MiB → 4.67 MiB |     1 | `Symfony\Component\Console\Application::doRunCommand` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

| Change |       Delta |      % |                Size | Calls | Callee                                           | Location                                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
|  +0.4% | +19.962 KiB | 100.0% | 4.65 MiB → 4.67 MiB |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

| Change |       Delta |     % |                Size | Calls | Callee                                          | Location                                                  |
| -----: | ----------: | ----: | ------------------: | ----: | ----------------------------------------------- | --------------------------------------------------------- |
|  +0.4% | +18.892 KiB | 93.1% | 4.33 MiB → 4.35 MiB |     1 | `Composer\Command\BaseCommand::initialize`      | `./composer/src/Composer/Command/BaseCommand.php`         |
|  +0.3% |   +1.07 KiB |  6.8% |   325 KiB → 326 KiB |     1 | `Composer\Command\DumpAutoloadCommand::execute` | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

| Change |       Delta |     % |                Size | Calls | Callee                                      | Location                                          |
| -----: | ----------: | ----: | ------------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
|  +0.4% | +18.892 KiB | 99.9% | 4.33 MiB → 4.35 MiB |     1 | `Composer\Command\BaseCommand::tryComposer` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

| Change |       Delta |      % |                Size | Calls | Callee                                      | Location                                          |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
|  +0.4% | +18.892 KiB | 100.0% | 4.33 MiB → 4.35 MiB |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

| Change |       Delta |      % |                Size | Calls | Callee                     | Location                              |
| -----: | ----------: | -----: | ------------------: | ----: | -------------------------- | ------------------------------------- |
|  +0.4% | +18.892 KiB | 100.0% | 4.33 MiB → 4.35 MiB |     1 | `Composer\Factory::create` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

| Change |       Delta |      % |                Size | Calls | Callee                             | Location                              |
| -----: | ----------: | -----: | ------------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +0.4% | +18.892 KiB | 100.0% | 4.33 MiB → 4.35 MiB |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

| Change |       Delta |             % |              Size | Calls | Callee                                            | Location                                                       |
| -----: | ----------: | ------------: | ----------------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
|  +1.3% | +12.074 KiB | 21.4% → 21.6% | 949 KiB → 961 KiB |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
|  +0.7% |  +2.933 KiB |          9.5% | 420 KiB → 423 KiB |     1 | `Composer\Factory::createDownloadManager`         | `./composer/src/Composer/Factory.php`                          |
|  +0.2% |  +1.349 KiB |         15.5% | 687 KiB → 689 KiB |     1 | `Composer\Json\JsonFile::validateSchema`          | `./composer/src/Composer/Json/JsonFile.php`                    |
|  +0.8% |      +968 B |          2.8% | 123 KiB → 124 KiB |     1 | `Composer\Factory::createInstallationManager`     | `./composer/src/Composer/Factory.php`                          |
|  +0.1% |      +772 B | 14.6% → 14.5% | 645 KiB → 646 KiB |    11 | `Composer\Autoload\ClassLoader::loadClass`        | `./composer/vendor/composer/ClassLoader.php`                   |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

| Change |      Delta |             % |                Size | Calls | Callee                                                                 | Location                                                           |
| -----: | ---------: | ------------: | ------------------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
|  +6.4% | +9.937 KiB | 16.4% → 17.3% |   156 KiB → 166 KiB |     1 | `Composer\Package\Loader\ArrayLoader::load`                            | `./composer/src/Composer/Package/Loader/ArrayLoader.php`           |
|  +2.0% | +2.656 KiB | 14.1% → 14.2% |   134 KiB → 137 KiB |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./composer/src/Composer/Package/Loader/ValidatingArrayLoader.php` |
|  -0.1% |     -368 B | 26.0% → 25.6% |             247 KiB |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./composer/src/Composer/Repository/RepositoryFactory.php`         |
|  -0.2% |     -172 B |   9.4% → 9.3% | 89.6 KiB → 89.5 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass`                             | `./composer/vendor/composer/ClassLoader.php`                       |
|    ~0% |       +8 B | 34.0% → 33.5% |             322 KiB |     1 | `Composer\Package\Version\VersionGuesser::guessVersion`                | `./composer/src/Composer/Package/Version/VersionGuesser.php`       |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change |       Delta |             % |                Size | Calls | Callee                                  | Location                                                                          |
| -----: | ----------: | ------------: | ------------------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
|  +3.8% | +11.193 KiB | 86.3% → 86.7% |   292 KiB → 304 KiB |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
|  +0.3% |      +160 B | 13.6% → 13.2% | 45.9 KiB → 46.1 KiB |     2 | `JsonSchema\SchemaStorage::expandRefs`  | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`    |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change |       Delta |      % |              Size | Calls | Callee                                | Location                                                                       |
| -----: | ----------: | -----: | ----------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
|  +3.5% | +11.349 KiB | 100.0% | 328 KiB → 339 KiB |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change |       Delta |      % |              Size | Calls | Callee                                | Location                                                                       |
| -----: | ----------: | -----: | ----------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
|  +3.5% | +11.349 KiB | 100.0% | 328 KiB → 339 KiB |     5 | `JsonSchema\SchemaStorage::getSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|  Change |   Delta |             % |                Size | Calls | Callee                                                | Location                                                                                        |
| ------: | ------: | ------------: | ------------------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| +107.0% | +10 KiB |   3.2% → 6.4% | 9.35 KiB → 19.3 KiB |     1 | `JsonSchema\Uri\UriRetriever::getUriRetriever`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`               |
|   +0.3% |  +800 B | 78.8% → 76.1% |   230 KiB → 231 KiB |     1 | `json_decode`                                         | `<unknown>`                                                                                     |
|   +0.8% |  +422 B | 17.9% → 17.4% | 52.4 KiB → 52.8 KiB |     1 | `JsonSchema\Uri\Retrievers\FileGetContents::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/Retrievers/FileGetContents.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

| Change |       Delta |      % |              Size | Calls | Callee                                    | Location                                                                          |
| -----: | ----------: | -----: | ----------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
|  +3.8% | +11.193 KiB | 100.0% | 292 KiB → 304 KiB |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `JsonSchema\Uri\UriRetriever::getUriRetriever` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

|  Change |   Delta |             % |                Size | Calls | Callee                                     | Location                                     |
| ------: | ------: | ------------: | ------------------: | ----: | ------------------------------------------ | -------------------------------------------- |
| +107.8% | +10 KiB | 99.2% → 99.6% | 9.28 KiB → 19.3 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

| Change |     Delta |      % |                Size | Calls | Callee                                | Location                                          |
| -----: | --------: | -----: | ------------------: | ----: | ------------------------------------- | ------------------------------------------------- |
|  +0.1% | +8.04 KiB | 100.0% | 7.04 MiB → 7.05 MiB |     1 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

| Change |       Delta |             % |                Size | Calls | Callee                                              | Location                                                                             |
| -----: | ----------: | ------------: | ------------------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------ |
|  +3.5% | +11.349 KiB | 58.8% → 60.7% |   328 KiB → 339 KiB |    45 | `JsonSchema\SchemaStorage::resolveRefSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`       |
| -19.1% |     -10 KiB |   9.4% → 7.6% | 52.4 KiB → 42.4 KiB |    45 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

| Change |      Delta |      % |              Size | Calls | Callee                                              | Location                                                                                |
| -----: | ---------: | -----: | ----------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +0.2% | +1.349 KiB | 100.0% | 558 KiB → 560 KiB |     1 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

| Change |      Delta |      % |              Size | Calls | Callee                           | Location                                                                   |
| -----: | ---------: | -----: | ----------------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
|  +0.2% | +1.349 KiB | 100.0% | 580 KiB → 581 KiB |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

| Change |      Delta |             % |              Size | Calls | Callee                                           | Location                                                                                      |
| -----: | ---------: | ------------: | ----------------: | ----: | ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
|  +0.2% | +1.349 KiB | 96.2% → 96.3% | 558 KiB → 560 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |

###### `Composer\Package\Loader\ArrayLoader::createObject` (`./composer/src/Composer/Package/Loader/ArrayLoader.php`)

| Change |      Delta |             % |              Size | Calls | Callee                                     | Location                                     |
| -----: | ---------: | ------------: | ----------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +5.0% | +7.703 KiB | 99.3% → 98.0% | 155 KiB → 163 KiB | 1 → 2 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Package\Loader\ArrayLoader::load` (`./composer/src/Composer/Package/Loader/ArrayLoader.php`)

| Change |      Delta |      % |              Size | Calls | Callee                                              | Location                                                 |
| -----: | ---------: | -----: | ----------------: | ----: | --------------------------------------------------- | -------------------------------------------------------- |
|  +6.4% | +9.937 KiB | 100.0% | 156 KiB → 166 KiB |     1 | `Composer\Package\Loader\ArrayLoader::createObject` | `./composer/src/Composer/Package/Loader/ArrayLoader.php` |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|  Change |       Delta |             % |                Size | Calls | Callee                                         | Location                                            |
| ------: | ----------: | ------------: | ------------------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
|  +17.4% | +70.886 KiB |   5.7% → 6.6% |   408 KiB → 479 KiB |     9 | `Composer\Autoload\ClassLoader::loadClass`     | `./composer/vendor/composer/ClassLoader.php`        |
| removed |     -64 KiB |   0.9% → 0.0% |        64 KiB → 0 B |     2 | `Composer\IO\ConsoleIO::writeError`            | `./composer/src/Composer/IO/ConsoleIO.php`          |
|   +0.4% | +19.962 KiB | 66.2% → 66.4% | 4.66 MiB → 4.68 MiB |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |
|  -74.2% |  -10.18 KiB |  0.2% → <0.1% | 13.7 KiB → 3.53 KiB |     2 | `Composer\Util\Silencer::call`                 | `./composer/src/Composer/Util/Silencer.php`         |
|   -0.4% |  -8.675 KiB | 27.0% → 26.9% |             1.9 MiB |     2 | `Symfony\Component\Console\Application::find`  | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

| Change |     Delta |      % |                Size | Calls | Callee                                       | Location                                            |
| -----: | --------: | -----: | ------------------: | ----: | -------------------------------------------- | --------------------------------------------------- |
|  +0.1% | +8.04 KiB | 100.0% | 7.04 MiB → 7.05 MiB |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `main` (`./profile-memory.php`)

| Change |     Delta |             % |                Size | Calls | Callee                                     | Location                                          |
| -----: | --------: | ------------: | ------------------: | ----: | ------------------------------------------ | ------------------------------------------------- |
|  +0.1% | +8.04 KiB | 90.2% → 90.3% | 7.04 MiB → 7.05 MiB |     1 | `Composer\Console\Application::run`        | `./composer/src/Composer/Console/Application.php` |
|  -0.3% |    -984 B |          4.7% |   378 KiB → 377 KiB |     3 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php`      |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

| Change |      Delta |     % |              Size | Calls | Callee                                     | Location                                     |
| -----: | ---------: | ----: | ----------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +0.7% | +2.933 KiB | 99.2% | 416 KiB → 419 KiB |    13 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` (`./composer/src/Composer/Package/Loader/ValidatingArrayLoader.php`)

| Change |      Delta |     % |              Size | Calls | Callee                                     | Location                                     |
| -----: | ---------: | ----: | ----------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +2.0% | +2.656 KiB | 99.4% | 133 KiB → 136 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

| Change |      Delta |     % |              Size | Calls | Callee                        | Location                                                                   |
| -----: | ---------: | ----: | ----------------: | ----: | ----------------------------- | -------------------------------------------------------------------------- |
|  +0.2% | +1.349 KiB | 84.4% | 580 KiB → 581 KiB |     1 | `JsonSchema\Validator::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

| Change |      Delta |      % |              Size | Calls | Callee                                       | Location                                    |
| -----: | ---------: | -----: | ----------------: | ----: | -------------------------------------------- | ------------------------------------------- |
|  +0.2% | +1.349 KiB | 100.0% | 687 KiB → 689 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

| Change |      Delta |             % |              Size | Calls | Callee                                                    | Location                                                                   |
| -----: | ---------: | ------------: | ----------------: | ----: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
|  +1.6% | +1.062 KiB | 20.5% → 20.8% | 66 KiB → 67.1 KiB |     1 | `Composer\Autoload\AutoloadGenerator::getStaticFile`      | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                   |
|    ~0% |       +8 B | 60.2% → 60.0% |           194 KiB |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

| Change |     Delta |     % |              Size | Calls | Callee                                      | Location                                                 |
| -----: | --------: | ----: | ----------------: | ----: | ------------------------------------------- | -------------------------------------------------------- |
|  +0.3% | +1.07 KiB | 99.0% | 322 KiB → 323 KiB |     1 | `Composer\Autoload\AutoloadGenerator::dump` | `./composer/src/Composer/Autoload/AutoloadGenerator.php` |

###### `Composer\Factory::createInstallationManager` (`./composer/src/Composer/Factory.php`)

| Change |  Delta |     % |              Size | Calls | Callee                                     | Location                                     |
| -----: | -----: | ----: | ----------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +0.8% | +968 B | 99.9% | 122 KiB → 123 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\IO\ConsoleIO::writeError` (`./composer/src/Composer/IO/ConsoleIO.php`)

| Change |      Delta |              % |                Size |   Calls | Callee                           | Location                                   |
| -----: | ---------: | -------------: | ------------------: | ------: | -------------------------------- | ------------------------------------------ |
| -76.1% | -10.18 KiB | 17.3% → 100.0% | 13.4 KiB → 3.21 KiB | 57 → 25 | `Composer\IO\ConsoleIO::doWrite` | `./composer/src/Composer/IO/ConsoleIO.php` |

###### `JsonSchema\Constraints\Factory::createInstanceFor` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`)

| Change |   Delta |             % |              Size | Calls | Callee                                     | Location                                     |
| -----: | ------: | ------------: | ----------------: | ----: | ------------------------------------------ | -------------------------------------------- |
| -32.5% | -74 KiB | 99.5% → 99.2% | 227 KiB → 153 KiB |     8 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

| Change |      Delta |             % |                Size | Calls | Callee                                       | Location                                             |
| -----: | ---------: | ------------: | ------------------: | ----: | -------------------------------------------- | ---------------------------------------------------- |
| -18.6% | -9.519 KiB | 18.5% → 20.6% | 51.1 KiB → 41.6 KiB |     1 | `Composer\Command\InitCommand::configure`    | `./composer/src/Composer/Command/InitCommand.php`    |
|  +0.1% |      +40 B | 16.2% → 22.1% |            44.6 KiB |     1 | `Composer\Command\InstallCommand::configure` | `./composer/src/Composer/Command/InstallCommand.php` |

###### `Composer\EventDispatcher\EventDispatcher::doDispatch` (`./composer/src/Composer/EventDispatcher/EventDispatcher.php`)

| Change |   Delta |             % |                Size | Calls | Callee                                                   | Location                                                      |
| -----: | ------: | ------------: | ------------------: | ----: | -------------------------------------------------------- | ------------------------------------------------------------- |
| -97.6% | -64 KiB | 99.6% → 86.7% | 65.6 KiB → 1.58 KiB |     5 | `Composer\EventDispatcher\EventDispatcher::getListeners` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `JsonSchema\Constraints\Constraint::checkObject` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

| Change |   Delta |      % |                Size | Calls | Callee                                              | Location                                                                             |
| -----: | ------: | -----: | ------------------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------ |
| -75.7% | -64 KiB | 100.0% | 84.5 KiB → 20.5 KiB |    42 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php` |

###### `Composer\IO\ConsoleIO::doWrite` (`./composer/src/Composer/IO/ConsoleIO.php`)

| Change |      Delta |      % |                Size |   Calls | Callee                                           | Location                                              |
| -----: | ---------: | -----: | ------------------: | ------: | ------------------------------------------------ | ----------------------------------------------------- |
| -76.1% | -10.18 KiB | 100.0% | 13.4 KiB → 3.21 KiB | 52 → 20 | `Symfony\Component\Console\Output\Output::write` | `./composer/vendor/symfony/console/Output/Output.php` |

###### `Composer\Util\ErrorHandler::handle` (`./composer/src/Composer/Util/ErrorHandler.php`)

| Change |      Delta |             % |                Size |   Calls | Callee                              | Location                                   |
| -----: | ---------: | ------------: | ------------------: | ------: | ----------------------------------- | ------------------------------------------ |
| -76.1% | -10.18 KiB | 98.6% → 94.4% | 13.4 KiB → 3.21 KiB | 47 → 15 | `Composer\IO\ConsoleIO::writeError` | `./composer/src/Composer/IO/ConsoleIO.php` |

###### `Composer\Util\Silencer::call` (`./composer/src/Composer/Util/Silencer.php`)

| Change |      Delta |             % |                Size | Calls | Callee                             | Location                                    |
| -----: | ---------: | ------------: | ------------------: | ----: | ---------------------------------- | ------------------------------------------- |
| -73.5% | -10.18 KiB | 94.0% → 80.5% | 13.8 KiB → 3.67 KiB |    16 | `Composer\Util\Silencer::suppress` | `./composer/src/Composer/Util/Silencer.php` |

###### `Composer\Util\Silencer::suppress` (`./composer/src/Composer/Util/Silencer.php`)

| Change |      Delta |             % |                Size | Calls | Callee                               | Location                                        |
| -----: | ---------: | ------------: | ------------------: | ----: | ------------------------------------ | ----------------------------------------------- |
| -75.1% | -10.18 KiB | 97.9% → 92.1% | 13.6 KiB → 3.38 KiB |    15 | `Composer\Util\ErrorHandler::handle` | `./composer/src/Composer/Util/ErrorHandler.php` |

###### `Symfony\Component\Console\Output\Output::write` (`./composer/vendor/symfony/console/Output/Output.php`)

| Change |      Delta |             % |             Size |   Calls | Callee                                                     | Location                                                      |
| -----: | ---------: | ------------: | ---------------: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------- |
| -77.3% | -10.18 KiB | 98.4% → 93.4% | 13.2 KiB → 3 KiB | 52 → 20 | `Symfony\Component\Console\Output\BufferedOutput::doWrite` | `./composer/vendor/symfony/console/Output/BufferedOutput.php` |

###### `Composer\Command\InitCommand::configure` (`./composer/src/Composer/Command/InitCommand.php`)

| Change |      Delta |             % |                Size | Calls | Callee                                     | Location                                     |
| -----: | ---------: | ------------: | ------------------: | ----: | ------------------------------------------ | -------------------------------------------- |
| -16.0% | -7.285 KiB | 89.1% → 91.9% | 45.5 KiB → 38.2 KiB | 2 → 1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

| Change |       Delta |             % |                Size | Calls | Callee                                                   | Location                                                |
| -----: | ----------: | ------------: | ------------------: | ----: | -------------------------------------------------------- | ------------------------------------------------------- |
| -29.4% |  -73.48 KiB |  13.0% → 9.3% |   250 KiB → 176 KiB |    30 | `Symfony\Component\Console\Command\Command::__construct` | `./composer/vendor/symfony/console/Command/Command.php` |
|  +4.3% | +64.804 KiB | 79.4% → 83.1% | 1.48 MiB → 1.55 MiB |    31 | `Composer\Autoload\ClassLoader::loadClass`               | `./composer/vendor/composer/ClassLoader.php`            |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

| Change |      Delta |      % |    Size | Calls | Callee                                        | Location                                            |
| -----: | ---------: | -----: | ------: | ----: | --------------------------------------------- | --------------------------------------------------- |
|  -0.4% | -8.675 KiB | 100.0% | 1.9 MiB |     3 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

| Change |      Delta |     % |                Size | Calls | Callee                                             | Location                                          |
| -----: | ---------: | ----: | ------------------: | ----: | -------------------------------------------------- | ------------------------------------------------- |
|  -0.5% | -8.675 KiB | 98.2% | 1.87 MiB → 1.86 MiB |     1 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\IO\BaseIO::loadConfiguration` (`./composer/src/Composer/IO/BaseIO.php`)

| Change |  Delta |      % |                Size | Calls | Callee                                     | Location                                     |
| -----: | -----: | -----: | ------------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  -1.0% | -504 B | 100.0% | 48.2 KiB → 47.7 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Repository\ComposerRepository::__construct` (`./composer/src/Composer/Repository/ComposerRepository.php`)

| Change |  Delta |     % |                Size | Calls | Callee                                     | Location                                     |
| -----: | -----: | ----: | ------------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  -0.7% | -368 B | 97.9% | 51.1 KiB → 50.7 KiB |     2 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Repository\RepositoryFactory::createRepos` (`./composer/src/Composer/Repository/RepositoryFactory.php`)

| Change |  Delta |      % |    Size | Calls | Callee                                                    | Location                                                   |
| -----: | -----: | -----: | ------: | ----: | --------------------------------------------------------- | ---------------------------------------------------------- |
|  -0.1% | -368 B | 100.0% | 247 KiB |     1 | `Composer\Repository\RepositoryManager::createRepository` | `./composer/src/Composer/Repository/RepositoryManager.php` |

###### `Composer\Repository\RepositoryFactory::defaultRepos` (`./composer/src/Composer/Repository/RepositoryFactory.php`)

| Change |  Delta |      % |    Size | Calls | Callee                                               | Location                                                   |
| -----: | -----: | -----: | ------: | ----: | ---------------------------------------------------- | ---------------------------------------------------------- |
|  -0.1% | -368 B | 100.0% | 247 KiB |     1 | `Composer\Repository\RepositoryFactory::createRepos` | `./composer/src/Composer/Repository/RepositoryFactory.php` |

###### `Composer\Repository\RepositoryManager::createRepository` (`./composer/src/Composer/Repository/RepositoryManager.php`)

| Change |  Delta |             % |                Size | Calls | Callee                                                | Location                                                    |
| -----: | -----: | ------------: | ------------------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------- |
|  -0.7% | -368 B | 21.1% → 21.0% | 52.1 KiB → 51.8 KiB |     1 | `Composer\Repository\ComposerRepository::__construct` | `./composer/src/Composer/Repository/ComposerRepository.php` |

###### `Composer\Factory::loadRootPackage` (`./composer/src/Composer/Factory.php`)

| Change | Delta |      % |                Size | Calls | Callee                                     | Location                                     |
| -----: | ----: | -----: | ------------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  -0.1% | -64 B | 100.0% | 78.4 KiB → 78.3 KiB |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

## Retained block

### Hottest functions

#### Self retained blocks

##### Regressions

Functions with the largest increase in retained blocks recorded within the function body, excluding callees. Categories account for at least 1.0% of self retained blocks on the base or the current side.

|  Change | Delta |            % | Retained blocks |         Calls |             Mean | Function                                                              | Location                                                                                |
| ------: | ----: | -----------: | --------------: | ------------: | ---------------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|   +0.2% |   +50 |        80.5% | 28,453 → 28,503 |           225 | 126.458 → 126.68 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                        |
| +325.0% |   +13 |        <0.1% |          4 → 17 |             1 |           4 → 17 | `Composer\Package\Loader\ArrayLoader::createObject`                   | `./composer/src/Composer/Package/Loader/ArrayLoader.php`                                |
|   +1.5% |   +12 |         2.3% |       812 → 824 |             1 |        812 → 824 | `Composer\Autoload\AutoloadGenerator::getStaticFile`                  | `./composer/src/Composer/Autoload/AutoloadGenerator.php`                                |
|   +0.4% |   +10 |         7.6% |   2,690 → 2,700 |             5 |        538 → 540 | `json_decode`                                                         | `<unknown>`                                                                             |
|   +0.5% |    +5 |         3.0% |   1,055 → 1,060 | 1,056 → 1,061 |            0.999 | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |
|     new |    +2 | 0.0% → <0.1% |           0 → 2 |         0 → 2 |            0 → 1 | `hash`                                                                | `<unknown>`                                                                             |
|     new |    +1 | 0.0% → <0.1% |           0 → 1 |             3 |        0 → 0.333 | `Composer\EventDispatcher\EventDispatcher::dispatch`                  | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`                           |
|     new |    +1 | 0.0% → <0.1% |           0 → 1 |         0 → 1 |            0 → 1 | `Composer\Util\Platform::isDocker`                                    | `./composer/src/Composer/Util/Platform.php`                                             |
|     new |    +1 | 0.0% → <0.1% |           0 → 1 |             2 |          0 → 0.5 | `JsonSchema\Constraints\Constraint::checkString`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|  +25.0% |    +1 |        <0.1% |           4 → 5 |             1 |            4 → 5 | `include`                                                             | `./composer/src/Composer/Command/BumpCommand.php`                                       |
|  +50.0% |    +1 |        <0.1% |           2 → 3 |             1 |            2 → 3 | `include`                                                             | `./composer/src/Composer/Package/BasePackage.php`                                       |

###### Third-party

| Change | Delta |            % | Retained blocks |         Calls |             Mean | Function                                                              | Location                                                                                |
| -----: | ----: | -----------: | --------------: | ------------: | ---------------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +0.2% |   +50 |        80.5% | 28,453 → 28,503 |           225 | 126.458 → 126.68 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                        |
|  +0.5% |    +5 |         3.0% |   1,055 → 1,060 | 1,056 → 1,061 |            0.999 | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`          |
|    new |    +1 | 0.0% → <0.1% |           0 → 1 |             2 |          0 → 0.5 | `JsonSchema\Constraints\Constraint::checkString`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### Standard library

| Change | Delta |            % | Retained blocks | Calls |      Mean | Function      | Location    |
| -----: | ----: | -----------: | --------------: | ----: | --------: | ------------- | ----------- |
|  +0.4% |   +10 |         7.6% |   2,690 → 2,700 |     5 | 538 → 540 | `json_decode` | `<unknown>` |
|    new |    +2 | 0.0% → <0.1% |           0 → 2 | 0 → 2 |     0 → 1 | `hash`        | `<unknown>` |

###### Ours

|  Change | Delta |            % | Retained blocks | Calls |      Mean | Function                                             | Location                                                      |
| ------: | ----: | -----------: | --------------: | ----: | --------: | ---------------------------------------------------- | ------------------------------------------------------------- |
| +325.0% |   +13 |        <0.1% |          4 → 17 |     1 |    4 → 17 | `Composer\Package\Loader\ArrayLoader::createObject`  | `./composer/src/Composer/Package/Loader/ArrayLoader.php`      |
|   +1.5% |   +12 |         2.3% |       812 → 824 |     1 | 812 → 824 | `Composer\Autoload\AutoloadGenerator::getStaticFile` | `./composer/src/Composer/Autoload/AutoloadGenerator.php`      |
|     new |    +1 | 0.0% → <0.1% |           0 → 1 |     3 | 0 → 0.333 | `Composer\EventDispatcher\EventDispatcher::dispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
|     new |    +1 | 0.0% → <0.1% |           0 → 1 | 0 → 1 |     0 → 1 | `Composer\Util\Platform::isDocker`                   | `./composer/src/Composer/Util/Platform.php`                   |
|  +25.0% |    +1 |        <0.1% |           4 → 5 |     1 |     4 → 5 | `include`                                            | `./composer/src/Composer/Command/BumpCommand.php`             |
|  +50.0% |    +1 |        <0.1% |           2 → 3 |     1 |     2 → 3 | `include`                                            | `./composer/src/Composer/Package/BasePackage.php`             |

##### Improvements

Functions with the largest decrease in retained blocks recorded within the function body, excluding callees. Categories account for at least 1.0% of self retained blocks on the base or the current side.

|  Change | Delta |            % | Retained blocks |   Calls |      Mean | Function                                                  | Location                                                                   |
| ------: | ----: | -----------: | --------------: | ------: | --------: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
|  -52.0% |   -13 | 0.1% → <0.1% |         25 → 12 |       1 |   25 → 12 | `Composer\Command\InitCommand::configure`                 | `./composer/src/Composer/Command/InitCommand.php`                          |
| removed |    -2 | <0.1% → 0.0% |           2 → 0 |   4 → 0 |   0.5 → 0 | `md5`                                                     | `<unknown>`                                                                |
| removed |    -1 | <0.1% → 0.0% |           1 → 0 |       3 | 0.333 → 0 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
|   -5.6% |    -1 | 0.1% → <0.1% |         18 → 17 |       5 | 3.6 → 3.4 | `Composer\EventDispatcher\EventDispatcher::getListeners`  | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`              |
| removed |    -1 | <0.1% → 0.0% |           1 → 0 | 57 → 25 | 0.018 → 0 | `Composer\IO\ConsoleIO::writeError`                       | `./composer/src/Composer/IO/ConsoleIO.php`                                 |
|   -2.9% |    -1 |         0.1% |         35 → 34 |      34 | 1.029 → 1 | `Symfony\Component\Console\Command\Command::__construct`  | `./composer/vendor/symfony/console/Command/Command.php`                    |

###### Third-party

|  Change | Delta |            % | Retained blocks | Calls |      Mean | Function                                                  | Location                                                                   |
| ------: | ----: | -----------: | --------------: | ----: | --------: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| removed |    -1 | <0.1% → 0.0% |           1 → 0 |     3 | 0.333 → 0 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |
|   -2.9% |    -1 |         0.1% |         35 → 34 |    34 | 1.029 → 1 | `Symfony\Component\Console\Command\Command::__construct`  | `./composer/vendor/symfony/console/Command/Command.php`                    |

###### Standard library

|  Change | Delta |            % | Retained blocks | Calls |    Mean | Function | Location    |
| ------: | ----: | -----------: | --------------: | ----: | ------: | -------- | ----------- |
| removed |    -2 | <0.1% → 0.0% |           2 → 0 | 4 → 0 | 0.5 → 0 | `md5`    | `<unknown>` |

###### Ours

|  Change | Delta |            % | Retained blocks |   Calls |      Mean | Function                                                 | Location                                                      |
| ------: | ----: | -----------: | --------------: | ------: | --------: | -------------------------------------------------------- | ------------------------------------------------------------- |
|  -52.0% |   -13 | 0.1% → <0.1% |         25 → 12 |       1 |   25 → 12 | `Composer\Command\InitCommand::configure`                | `./composer/src/Composer/Command/InitCommand.php`             |
|   -5.6% |    -1 | 0.1% → <0.1% |         18 → 17 |       5 | 3.6 → 3.4 | `Composer\EventDispatcher\EventDispatcher::getListeners` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
| removed |    -1 | <0.1% → 0.0% |           1 → 0 | 57 → 25 | 0.018 → 0 | `Composer\IO\ConsoleIO::writeError`                      | `./composer/src/Composer/IO/ConsoleIO.php`                    |

#### Total retained blocks

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in retained blocks recorded within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self retained blocks on the base or the current side.

| Change | Delta |             % | Retained blocks | Calls |              Mean | Function                                                              | Location                                                                       |
| -----: | ----: | ------------: | --------------: | ----: | ----------------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
|  +0.6% |  +128 | 58.9% → 59.1% | 20,801 → 20,929 |     1 |   20,801 → 20,929 | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`                            |
|  +0.6% |  +128 | 58.7% → 58.9% | 20,749 → 20,877 |     1 |   20,749 → 20,877 | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`                            |
|  +0.6% |  +128 | 58.7% → 58.9% | 20,749 → 20,877 |     1 |   20,749 → 20,877 | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php`                        |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,635 → 18,751 |     1 |   18,635 → 18,751 | `Composer\Command\BaseCommand::initialize`                            | `./composer/src/Composer/Command/BaseCommand.php`                              |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,611 → 18,727 |     1 |   18,611 → 18,727 | `Composer\Command\BaseCommand::tryComposer`                           | `./composer/src/Composer/Command/BaseCommand.php`                              |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,611 → 18,727 |     1 |   18,611 → 18,727 | `Composer\Console\Application::getComposer`                           | `./composer/src/Composer/Console/Application.php`                              |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,611 → 18,727 |     1 |   18,611 → 18,727 | `Composer\Factory::create`                                            | `./composer/src/Composer/Factory.php`                                          |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,611 → 18,727 |     2 | 9,305.5 → 9,363.5 | `Composer\Factory::createComposer`                                    | `./composer/src/Composer/Factory.php`                                          |
|  +0.3% |   +81 | 86.4% → 86.5% | 30,548 → 30,629 |     1 |   30,548 → 30,629 | `Composer\Console\Application::doRun`                                 | `./composer/src/Composer/Console/Application.php`                              |
|  +0.3% |   +81 |         86.5% | 30,560 → 30,641 |     1 |   30,560 → 30,641 | `Composer\Console\Application::run`                                   | `./composer/src/Composer/Console/Application.php`                              |
|  +0.3% |   +81 |         86.5% | 30,560 → 30,641 |     1 |   30,560 → 30,641 | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`                            |
|  +9.1% |   +80 |   2.5% → 2.7% |       877 → 957 |     1 |         877 → 957 | `Composer\Package\Loader\ArrayLoader::createObject`                   | `./composer/src/Composer/Package/Loader/ArrayLoader.php`                       |
|  +9.1% |   +80 |   2.5% → 2.7% |       877 → 957 |     1 |         877 → 957 | `Composer\Package\Loader\ArrayLoader::load`                           | `./composer/src/Composer/Package/Loader/ArrayLoader.php`                       |
|  +2.0% |   +80 | 11.6% → 11.8% |   4,096 → 4,176 |     1 |     4,096 → 4,176 | `Composer\Package\Loader\RootPackageLoader::load`                     | `./composer/src/Composer/Package/Loader/RootPackageLoader.php`                 |
|  +0.2% |   +78 |         99.7% | 35,230 → 35,308 |     1 |   35,230 → 35,308 | `main`                                                                | `./profile-memory.php`                                                         |
|  +0.2% |   +78 |        100.0% | 35,342 → 35,420 |     — |                 — | `root`                                                                | `<unknown>`                                                                    |
|  +0.2% |   +52 |         81.2% | 28,701 → 28,753 |   226 | 126.996 → 127.226 | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`                                   |
|  +0.2% |   +51 |         80.8% | 28,556 → 28,607 |   225 | 126.916 → 127.142 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                               |
|  +0.4% |   +16 | 11.1% → 11.2% |   3,939 → 3,955 |     2 | 1,969.5 → 1,977.5 | `JsonSchema\SchemaStorage::addSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |
|  +0.4% |   +16 | 10.8% → 10.9% |   3,830 → 3,846 |     6 |     638.333 → 641 | `JsonSchema\SchemaStorage::getSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### Third-party

| Change | Delta |             % | Retained blocks |         Calls |              Mean | Function                                                              | Location                                                                                         |
| -----: | ----: | ------------: | --------------: | ------------: | ----------------: | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +0.6% |  +128 | 58.9% → 59.1% | 20,801 → 20,929 |             1 |   20,801 → 20,929 | `Symfony\Component\Console\Application::doRun`                        | `./composer/vendor/symfony/console/Application.php`                                              |
|  +0.6% |  +128 | 58.7% → 58.9% | 20,749 → 20,877 |             1 |   20,749 → 20,877 | `Symfony\Component\Console\Application::doRunCommand`                 | `./composer/vendor/symfony/console/Application.php`                                              |
|  +0.6% |  +128 | 58.7% → 58.9% | 20,749 → 20,877 |             1 |   20,749 → 20,877 | `Symfony\Component\Console\Command\Command::run`                      | `./composer/vendor/symfony/console/Command/Command.php`                                          |
|  +0.3% |   +81 |         86.5% | 30,560 → 30,641 |             1 |   30,560 → 30,641 | `Symfony\Component\Console\Application::run`                          | `./composer/vendor/symfony/console/Application.php`                                              |
|  +0.2% |   +52 |         81.2% | 28,701 → 28,753 |           226 | 126.996 → 127.226 | `Composer\Autoload\ClassLoader::loadClass`                            | `./composer/vendor/composer/ClassLoader.php`                                                     |
|  +0.2% |   +51 |         80.8% | 28,556 → 28,607 |           225 | 126.916 → 127.142 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `./composer/vendor/composer/ClassLoader.php:575`                                                 |
|  +0.4% |   +16 | 11.1% → 11.2% |   3,939 → 3,955 |             2 | 1,969.5 → 1,977.5 | `JsonSchema\SchemaStorage::addSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|  +0.4% |   +16 | 10.8% → 10.9% |   3,830 → 3,846 |             6 |     638.333 → 641 | `JsonSchema\SchemaStorage::getSchema`                                 | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|  +0.4% |   +16 | 10.8% → 10.9% |   3,831 → 3,847 |             5 |     766.2 → 769.4 | `JsonSchema\SchemaStorage::resolveRef`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|  +0.4% |   +16 | 10.8% → 10.9% |   3,831 → 3,847 |            53 |   72.283 → 72.585 | `JsonSchema\SchemaStorage::resolveRefSchema`                          | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|  +0.3% |   +15 |         12.9% |   4,552 → 4,567 |            45 | 101.156 → 101.489 | `JsonSchema\Constraints\Constraint::checkUndefined`                   | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`          |
|  +0.3% |   +15 |         12.9% |   4,552 → 4,567 |             1 |     4,552 → 4,567 | `JsonSchema\Constraints\SchemaConstraint::check`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`    |
|  +0.3% |   +15 |         13.3% |   4,705 → 4,720 |             1 |     4,705 → 4,720 | `JsonSchema\Validator::check`                                         | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                       |
|  +0.3% |   +15 |         13.3% |   4,705 → 4,720 |             1 |     4,705 → 4,720 | `JsonSchema\Validator::validate`                                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`                       |
|  +0.4% |   +11 |          7.8% |   2,761 → 2,772 |             1 |     2,761 → 2,772 | `JsonSchema\Uri\UriRetriever::loadSchema`                             | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`                |
|  +0.4% |   +11 |          7.8% |   2,761 → 2,772 |             1 |     2,761 → 2,772 | `JsonSchema\Uri\UriRetriever::retrieve`                               | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`                |
|  +0.4% |    +5 |          3.3% |   1,176 → 1,181 | 1,056 → 1,061 |     1.114 → 1.113 | `JsonSchema\SchemaStorage::expandRefs`                                | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`                   |
|  +0.5% |    +1 |          0.6% |       204 → 205 |             2 |       102 → 102.5 | `JsonSchema\Constraints\Constraint::checkString`                      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`          |
|  +0.3% |    +1 |          0.9% |       312 → 313 |            45 |     6.933 → 6.956 | `JsonSchema\Constraints\UndefinedConstraint::validateTypes`           | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php` |
|  +1.3% |    +1 |          0.2% |         78 → 79 |             1 |           78 → 79 | `JsonSchema\Uri\UriRetriever::getUriRetriever`                        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`                |

###### Standard library

| Change | Delta |            % | Retained blocks |     Calls |          Mean | Function      | Location         |
| -----: | ----: | -----------: | --------------: | --------: | ------------: | ------------- | ---------------- |
|  +0.4% |   +10 |         7.6% |   2,690 → 2,700 |         5 |     538 → 540 | `json_decode` | `<unknown>`      |
|    new |    +2 | 0.0% → <0.1% |           0 → 2 |     0 → 2 |         0 → 1 | `hash`        | `<unknown>`      |
|  +2.1% |    +1 |         0.1% |         48 → 49 | 161 → 162 | 0.298 → 0.302 | `rewind`      | `FilterIterator` |

###### Ours

| Change | Delta |             % | Retained blocks | Calls |              Mean | Function                                             | Location                                                       |
| -----: | ----: | ------------: | --------------: | ----: | ----------------: | ---------------------------------------------------- | -------------------------------------------------------------- |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,635 → 18,751 |     1 |   18,635 → 18,751 | `Composer\Command\BaseCommand::initialize`           | `./composer/src/Composer/Command/BaseCommand.php`              |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,611 → 18,727 |     1 |   18,611 → 18,727 | `Composer\Command\BaseCommand::tryComposer`          | `./composer/src/Composer/Command/BaseCommand.php`              |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,611 → 18,727 |     1 |   18,611 → 18,727 | `Composer\Console\Application::getComposer`          | `./composer/src/Composer/Console/Application.php`              |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,611 → 18,727 |     1 |   18,611 → 18,727 | `Composer\Factory::create`                           | `./composer/src/Composer/Factory.php`                          |
|  +0.6% |  +116 | 52.7% → 52.9% | 18,611 → 18,727 |     2 | 9,305.5 → 9,363.5 | `Composer\Factory::createComposer`                   | `./composer/src/Composer/Factory.php`                          |
|  +0.3% |   +81 | 86.4% → 86.5% | 30,548 → 30,629 |     1 |   30,548 → 30,629 | `Composer\Console\Application::doRun`                | `./composer/src/Composer/Console/Application.php`              |
|  +0.3% |   +81 |         86.5% | 30,560 → 30,641 |     1 |   30,560 → 30,641 | `Composer\Console\Application::run`                  | `./composer/src/Composer/Console/Application.php`              |
|  +9.1% |   +80 |   2.5% → 2.7% |       877 → 957 |     1 |         877 → 957 | `Composer\Package\Loader\ArrayLoader::createObject`  | `./composer/src/Composer/Package/Loader/ArrayLoader.php`       |
|  +9.1% |   +80 |   2.5% → 2.7% |       877 → 957 |     1 |         877 → 957 | `Composer\Package\Loader\ArrayLoader::load`          | `./composer/src/Composer/Package/Loader/ArrayLoader.php`       |
|  +2.0% |   +80 | 11.6% → 11.8% |   4,096 → 4,176 |     1 |     4,096 → 4,176 | `Composer\Package\Loader\RootPackageLoader::load`    | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
|  +0.2% |   +78 |         99.7% | 35,230 → 35,308 |     1 |   35,230 → 35,308 | `main`                                               | `./profile-memory.php`                                         |
|  +0.3% |   +15 |         15.6% |   5,513 → 5,528 |     1 |     5,513 → 5,528 | `Composer\Json\JsonFile::validateJsonSchema`         | `./composer/src/Composer/Json/JsonFile.php`                    |
|  +0.3% |   +15 |         15.6% |   5,513 → 5,528 |     1 |     5,513 → 5,528 | `Composer\Json\JsonFile::validateSchema`             | `./composer/src/Composer/Json/JsonFile.php`                    |
|  +0.6% |   +12 |   5.8% → 5.9% |   2,066 → 2,078 |     1 |     2,066 → 2,078 | `Composer\Autoload\AutoloadGenerator::dump`          | `./composer/src/Composer/Autoload/AutoloadGenerator.php`       |
|  +1.5% |   +12 |          2.3% |       812 → 824 |     1 |         812 → 824 | `Composer\Autoload\AutoloadGenerator::getStaticFile` | `./composer/src/Composer/Autoload/AutoloadGenerator.php`       |
|  +0.6% |   +12 |   5.9% → 6.0% |   2,097 → 2,109 |     1 |     2,097 → 2,109 | `Composer\Command\DumpAutoloadCommand::execute`      | `./composer/src/Composer/Command/DumpAutoloadCommand.php`      |
|  +0.2% |    +3 |          5.2% |   1,834 → 1,837 |     1 |     1,834 → 1,837 | `Composer\Factory::createDownloadManager`            | `./composer/src/Composer/Factory.php`                          |
|  +0.9% |    +3 |          0.9% |       332 → 335 |     1 |         332 → 335 | `Composer\Factory::createInstallationManager`        | `./composer/src/Composer/Factory.php`                          |
|  +1.3% |    +3 |          0.6% |       224 → 227 |     9 |   24.889 → 25.222 | `Composer\Json\JsonFile::__construct`                | `./composer/src/Composer/Json/JsonFile.php`                    |
|  +1.0% |    +2 |          0.6% |       209 → 211 |     1 |         209 → 211 | `Composer\Factory::createArchiveManager`             | `./composer/src/Composer/Factory.php`                          |

##### Improvements

Functions with the largest decrease in retained blocks recorded within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self retained blocks on the base or the current side.

|  Change | Delta |             % | Retained blocks |   Calls |              Mean | Function                                                  | Location                                                                                |
| ------: | ----: | ------------: | --------------: | ------: | ----------------: | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -15.1% |   -91 |   1.7% → 1.4% |       601 → 510 |       1 |         601 → 510 | `Composer\Command\InitCommand::configure`                 | `./composer/src/Composer/Command/InitCommand.php`                                       |
|   -6.0% |   -91 |   4.3% → 4.1% |   1,526 → 1,435 |      34 |   44.882 → 42.206 | `Symfony\Component\Console\Command\Command::__construct`  | `./composer/vendor/symfony/console/Command/Command.php`                                 |
|   -1.1% |   -82 | 20.6% → 20.3% |   7,266 → 7,184 |       1 |     7,266 → 7,184 | `Composer\Console\Application::getDefaultCommands`        | `./composer/src/Composer/Console/Application.php`                                       |
|   -1.1% |   -82 | 21.1% → 20.8% |   7,441 → 7,359 |       3 | 2,480.333 → 2,453 | `Symfony\Component\Console\Application::find`             | `./composer/vendor/symfony/console/Application.php`                                     |
|   -1.1% |   -82 | 21.1% → 20.8% |   7,441 → 7,359 |     148 |   50.277 → 49.723 | `Symfony\Component\Console\Application::init`             | `./composer/vendor/symfony/console/Application.php`                                     |
|   -0.8% |    -2 |          0.7% |       244 → 242 |       1 |         244 → 242 | `Composer\Repository\ComposerRepository::__construct`     | `./composer/src/Composer/Repository/ComposerRepository.php`                             |
|   -0.2% |    -2 |          2.5% |       873 → 871 |       1 |         873 → 871 | `Composer\Repository\RepositoryFactory::createRepos`      | `./composer/src/Composer/Repository/RepositoryFactory.php`                              |
|   -0.2% |    -2 |          2.5% |       873 → 871 |       1 |         873 → 871 | `Composer\Repository\RepositoryFactory::defaultRepos`     | `./composer/src/Composer/Repository/RepositoryFactory.php`                              |
|   -0.2% |    -2 |          2.5% |       873 → 871 |       1 |         873 → 871 | `Composer\Repository\RepositoryManager::createRepository` | `./composer/src/Composer/Repository/RepositoryManager.php`                              |
|   -0.3% |    -2 |          1.8% |       634 → 632 |     105 |     6.038 → 6.019 | `JsonSchema\Constraints\Factory::createInstanceFor`       | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`    |
| removed |    -2 |  <0.1% → 0.0% |           2 → 0 |   4 → 0 |           0.5 → 0 | `md5`                                                     | `<unknown>`                                                                             |
|   -4.8% |    -1 |          0.1% |         21 → 20 |       5 |           4.2 → 4 | `Composer\EventDispatcher\EventDispatcher::doDispatch`    | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`                           |
|   -5.6% |    -1 |  0.1% → <0.1% |         18 → 17 |       5 |         3.6 → 3.4 | `Composer\EventDispatcher\EventDispatcher::getListeners`  | `./composer/src/Composer/EventDispatcher/EventDispatcher.php`                           |
|   -0.3% |    -1 |          0.9% |       324 → 323 |       1 |         324 → 323 | `Composer\IO\BaseIO::loadConfiguration`                   | `./composer/src/Composer/IO/BaseIO.php`                                                 |
|  -25.0% |    -1 |         <0.1% |           4 → 3 | 57 → 25 |       0.07 → 0.12 | `Composer\IO\ConsoleIO::writeError`                       | `./composer/src/Composer/IO/ConsoleIO.php`                                              |
|   -1.3% |    -1 |          0.2% |         76 → 75 |      42 |      1.81 → 1.786 | `JsonSchema\Constraints\Constraint::checkObject`          | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### Third-party

| Change | Delta |             % | Retained blocks | Calls |              Mean | Function                                                 | Location                                                                                |
| -----: | ----: | ------------: | --------------: | ----: | ----------------: | -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -6.0% |   -91 |   4.3% → 4.1% |   1,526 → 1,435 |    34 |   44.882 → 42.206 | `Symfony\Component\Console\Command\Command::__construct` | `./composer/vendor/symfony/console/Command/Command.php`                                 |
|  -1.1% |   -82 | 21.1% → 20.8% |   7,441 → 7,359 |     3 | 2,480.333 → 2,453 | `Symfony\Component\Console\Application::find`            | `./composer/vendor/symfony/console/Application.php`                                     |
|  -1.1% |   -82 | 21.1% → 20.8% |   7,441 → 7,359 |   148 |   50.277 → 49.723 | `Symfony\Component\Console\Application::init`            | `./composer/vendor/symfony/console/Application.php`                                     |
|  -0.3% |    -2 |          1.8% |       634 → 632 |   105 |     6.038 → 6.019 | `JsonSchema\Constraints\Factory::createInstanceFor`      | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`    |
|  -1.3% |    -1 |          0.2% |         76 → 75 |    42 |      1.81 → 1.786 | `JsonSchema\Constraints\Constraint::checkObject`         | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### Standard library

|  Change | Delta |            % | Retained blocks | Calls |    Mean | Function | Location    |
| ------: | ----: | -----------: | --------------: | ----: | ------: | -------- | ----------- |
| removed |    -2 | <0.1% → 0.0% |           2 → 0 | 4 → 0 | 0.5 → 0 | `md5`    | `<unknown>` |

###### Ours

| Change | Delta |             % | Retained blocks |   Calls |          Mean | Function                                                  | Location                                                      |
| -----: | ----: | ------------: | --------------: | ------: | ------------: | --------------------------------------------------------- | ------------------------------------------------------------- |
| -15.1% |   -91 |   1.7% → 1.4% |       601 → 510 |       1 |     601 → 510 | `Composer\Command\InitCommand::configure`                 | `./composer/src/Composer/Command/InitCommand.php`             |
|  -1.1% |   -82 | 20.6% → 20.3% |   7,266 → 7,184 |       1 | 7,266 → 7,184 | `Composer\Console\Application::getDefaultCommands`        | `./composer/src/Composer/Console/Application.php`             |
|  -0.8% |    -2 |          0.7% |       244 → 242 |       1 |     244 → 242 | `Composer\Repository\ComposerRepository::__construct`     | `./composer/src/Composer/Repository/ComposerRepository.php`   |
|  -0.2% |    -2 |          2.5% |       873 → 871 |       1 |     873 → 871 | `Composer\Repository\RepositoryFactory::createRepos`      | `./composer/src/Composer/Repository/RepositoryFactory.php`    |
|  -0.2% |    -2 |          2.5% |       873 → 871 |       1 |     873 → 871 | `Composer\Repository\RepositoryFactory::defaultRepos`     | `./composer/src/Composer/Repository/RepositoryFactory.php`    |
|  -0.2% |    -2 |          2.5% |       873 → 871 |       1 |     873 → 871 | `Composer\Repository\RepositoryManager::createRepository` | `./composer/src/Composer/Repository/RepositoryManager.php`    |
|  -4.8% |    -1 |          0.1% |         21 → 20 |       5 |       4.2 → 4 | `Composer\EventDispatcher\EventDispatcher::doDispatch`    | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
|  -5.6% |    -1 |  0.1% → <0.1% |         18 → 17 |       5 |     3.6 → 3.4 | `Composer\EventDispatcher\EventDispatcher::getListeners`  | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |
|  -0.3% |    -1 |          0.9% |       324 → 323 |       1 |     324 → 323 | `Composer\IO\BaseIO::loadConfiguration`                   | `./composer/src/Composer/IO/BaseIO.php`                       |
| -25.0% |    -1 |         <0.1% |           4 → 3 | 57 → 25 |   0.07 → 0.12 | `Composer\IO\ConsoleIO::writeError`                       | `./composer/src/Composer/IO/ConsoleIO.php`                    |

##### Callers

Callers with the largest change in contribution to each function's total retained blocks. Inlining can make caller attribution imprecise.

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                | Location                                          |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------- |
|  +0.6% |  +128 | 100.0% | 20,801 → 20,929 |     1 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                         | Location                                            |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
|  +0.6% |  +128 | 100.0% | 20,749 → 20,877 |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                                | Location                                            |
| -----: | ----: | -----: | --------------: | ----: | ----------------------------------------------------- | --------------------------------------------------- |
|  +0.6% |  +128 | 100.0% | 20,749 → 20,877 |     1 | `Symfony\Component\Console\Application::doRunCommand` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                           | Location                                                |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
|  +0.6% |  +116 | 100.0% | 18,635 → 18,751 |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                     | Location                                          |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------ | ------------------------------------------------- |
|  +0.6% |  +116 | 100.0% | 18,611 → 18,727 |     1 | `Composer\Command\BaseCommand::initialize` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                      | Location                                          |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
|  +0.6% |  +116 | 100.0% | 18,611 → 18,727 |     1 | `Composer\Command\BaseCommand::tryComposer` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                      | Location                                          |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
|  +0.6% |  +116 | 100.0% | 18,611 → 18,727 |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                     | Location                              |
| -----: | ----: | -----: | --------------: | ----: | -------------------------- | ------------------------------------- |
|  +0.6% |  +116 | 100.0% | 18,611 → 18,727 |     1 | `Composer\Factory::create` | `./composer/src/Composer/Factory.php` |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                       | Location                                            |
| -----: | ----: | -----: | --------------: | ----: | -------------------------------------------- | --------------------------------------------------- |
|  +0.3% |   +81 | 100.0% | 30,548 → 30,629 |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller | Location               |
| -----: | ----: | -----: | --------------: | ----: | ------ | ---------------------- |
|  +0.3% |   +81 | 100.0% | 30,560 → 30,641 |     1 | `main` | `./profile-memory.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                              | Location                                          |
| -----: | ----: | -----: | --------------: | ----: | ----------------------------------- | ------------------------------------------------- |
|  +0.3% |   +81 | 100.0% | 30,560 → 30,641 |     1 | `Composer\Console\Application::run` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Package\Loader\ArrayLoader::createObject` (`./composer/src/Composer/Package/Loader/ArrayLoader.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                      | Location                                                 |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------- | -------------------------------------------------------- |
|  +9.1% |   +80 | 100.0% |       877 → 957 |     1 | `Composer\Package\Loader\ArrayLoader::load` | `./composer/src/Composer/Package/Loader/ArrayLoader.php` |

###### `Composer\Package\Loader\ArrayLoader::load` (`./composer/src/Composer/Package/Loader/ArrayLoader.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                            | Location                                                       |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
|  +9.1% |   +80 | 100.0% |       877 → 957 |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +2.0% |   +80 | 100.0% |   4,096 → 4,176 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `main` (`./profile-memory.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller | Location    |
| -----: | ----: | -----: | --------------: | ----: | ------ | ----------- |
|  +0.2% |   +78 | 100.0% | 35,230 → 35,308 |     1 | `root` | `<unknown>` |

###### `Composer\Autoload\ClassLoader::loadClass` (`./composer/vendor/composer/ClassLoader.php`)

| Change | Delta |           % | Retained blocks | Calls | Caller                                              | Location                                                 |
| -----: | ----: | ----------: | --------------: | ----: | --------------------------------------------------- | -------------------------------------------------------- |
| -13.7% |   -78 | 2.0% → 1.7% |       570 → 492 | 2 → 1 | `Composer\Command\InitCommand::configure`           | `./composer/src/Composer/Command/InitCommand.php`        |
|  +7.7% |   +67 | 3.0% → 3.3% |       871 → 938 | 1 → 2 | `Composer\Package\Loader\ArrayLoader::createObject` | `./composer/src/Composer/Package/Loader/ArrayLoader.php` |
|  +1.5% |   +35 | 8.0% → 8.1% |   2,283 → 2,318 |     9 | `Composer\Console\Application::doRun`               | `./composer/src/Composer/Console/Application.php`        |
|  +0.4% |   +11 |        8.8% |   2,530 → 2,541 |    11 | `Composer\Factory::createComposer`                  | `./composer/src/Composer/Factory.php`                    |
|  +0.2% |    +9 |       17.8% |   5,104 → 5,113 |    31 | `Composer\Console\Application::getDefaultCommands`  | `./composer/src/Composer/Console/Application.php`        |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change | Delta |     % | Retained blocks | Calls | Caller                                | Location                                                                       |
| -----: | ----: | ----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
|  +0.4% |   +16 | 97.2% |   3,830 → 3,846 |     1 | `JsonSchema\SchemaStorage::getSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                 | Location                                                                       |
| -----: | ----: | -----: | --------------: | ----: | -------------------------------------- | ------------------------------------------------------------------------------ |
|  +0.4% |   +16 | 100.0% |   3,830 → 3,846 |     5 | `JsonSchema\SchemaStorage::resolveRef` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::resolveRefSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                              | Location                                                                                |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +0.4% |   +16 | 100.0% |   3,831 → 3,847 |    45 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                           | Location                                                                                      |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
|  +0.3% |   +15 | 100.0% |   4,552 → 4,567 |     1 | `JsonSchema\Constraints\SchemaConstraint::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                           | Location                                                                   |
| -----: | ----: | -----: | --------------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
|  +0.3% |   +15 | 100.0% |   4,552 → 4,567 |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                       | Location                                    |
| -----: | ----: | -----: | --------------: | ----: | -------------------------------------------- | ------------------------------------------- |
|  +0.3% |   +15 | 100.0% |   4,705 → 4,720 |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                        | Location                                                                   |
| -----: | ----: | -----: | --------------: | ----: | ----------------------------- | -------------------------------------------------------------------------- |
|  +0.3% |   +15 | 100.0% |   4,705 → 4,720 |     1 | `JsonSchema\Validator::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                  | Location                                                                          |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
|  +0.4% |   +11 | 100.0% |   2,761 → 2,772 |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                | Location                                                                       |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
|  +0.4% |   +11 | 100.0% |   2,761 → 2,772 |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::expandRefs` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                | Location                                                                       |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
|  +0.4% |    +5 | 100.0% |   1,176 → 1,181 |     2 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\Constraints\Constraint::checkString` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                                      | Location                                                                                         |
| -----: | ----: | -----: | --------------: | ----: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
|  +0.5% |    +1 | 100.0% |       204 → 205 |     2 | `JsonSchema\Constraints\UndefinedConstraint::validateTypes` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php` |

###### `JsonSchema\Uri\UriRetriever::getUriRetriever` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                    | Location                                                                          |
| -----: | ----: | -----: | --------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
|  +1.3% |    +1 | 100.0% |         78 → 79 |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `json_decode` (`<unknown>`)

| Change | Delta |     % | Retained blocks | Calls | Caller                                    | Location                                                                          |
| -----: | ----: | ----: | --------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
|  +0.4% |   +10 | 99.6% |   2,680 → 2,690 |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `hash` (`<unknown>`)

| Change | Delta |            % | Retained blocks | Calls | Caller                                    | Location                                     |
| -----: | ----: | -----------: | --------------: | ----: | ----------------------------------------- | -------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |           0 → 1 | 0 → 1 | `Composer\Package\Locker::__construct`    | `./composer/src/Composer/Package/Locker.php` |
|    new |    +1 | 0.0% → 50.0% |           0 → 1 | 0 → 1 | `Composer\Package\Locker::getContentHash` | `./composer/src/Composer/Package/Locker.php` |

###### `rewind` (`FilterIterator`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                                    | Location                                                                   |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------------------- | -------------------------------------------------------------------------- |
|  +2.1% |    +1 | 100.0% |         48 → 49 |     3 | `Composer\ClassMapGenerator\ClassMapGenerator::scanPaths` | `./composer/vendor/composer/class-map-generator/src/ClassMapGenerator.php` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                   | Location                                    |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------------- | ------------------------------------------- |
|  +0.3% |   +15 | 100.0% |   5,513 → 5,528 |     1 | `Composer\Json\JsonFile::validateSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +0.3% |   +15 | 100.0% |   5,513 → 5,528 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                          | Location                                                  |
| -----: | ----: | -----: | --------------: | ----: | ----------------------------------------------- | --------------------------------------------------------- |
|  +0.6% |   +12 | 100.0% |   2,066 → 2,078 |     1 | `Composer\Command\DumpAutoloadCommand::execute` | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |

###### `Composer\Autoload\AutoloadGenerator::getStaticFile` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                      | Location                                                 |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------- | -------------------------------------------------------- |
|  +1.5% |   +12 | 100.0% |       812 → 824 |     1 | `Composer\Autoload\AutoloadGenerator::dump` | `./composer/src/Composer/Autoload/AutoloadGenerator.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                           | Location                                                |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
|  +0.6% |   +12 | 100.0% |   2,097 → 2,109 |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +0.2% |    +3 | 100.0% |   1,834 → 1,837 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createInstallationManager` (`./composer/src/Composer/Factory.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +0.9% |    +3 | 100.0% |       332 → 335 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Json\JsonFile::__construct` (`./composer/src/Composer/Json/JsonFile.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +1.3% |    +3 | 100.0% |       224 → 227 |     5 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createArchiveManager` (`./composer/src/Composer/Factory.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +1.0% |    +2 | 100.0% |       209 → 211 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Command\InitCommand::configure` (`./composer/src/Composer/Command/InitCommand.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                                   | Location                                                |
| -----: | ----: | -----: | --------------: | ----: | -------------------------------------------------------- | ------------------------------------------------------- |
| -15.1% |   -91 | 100.0% |       601 → 510 |     1 | `Symfony\Component\Console\Command\Command::__construct` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

| Change | Delta |             % | Retained blocks | Calls | Caller                                             | Location                                          |
| -----: | ----: | ------------: | --------------: | ----: | -------------------------------------------------- | ------------------------------------------------- |
|  -6.6% |   -91 | 89.8% → 89.1% |   1,370 → 1,279 |    30 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                        | Location                                            |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
|  -1.1% |   -82 | 100.0% |   7,266 → 7,184 |     1 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                | Location                                          |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------- |
|  -1.1% |   -82 | 100.0% |   7,441 → 7,359 |     2 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                        | Location                                            |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
|  -1.1% |   -82 | 100.0% |   7,441 → 7,359 |     3 | `Symfony\Component\Console\Application::find` | `./composer/vendor/symfony/console/Application.php` |

###### `Composer\Repository\ComposerRepository::__construct` (`./composer/src/Composer/Repository/ComposerRepository.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                                    | Location                                                   |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------------------- | ---------------------------------------------------------- |
|  -0.8% |    -2 | 100.0% |       244 → 242 |     1 | `Composer\Repository\RepositoryManager::createRepository` | `./composer/src/Composer/Repository/RepositoryManager.php` |

###### `Composer\Repository\RepositoryFactory::createRepos` (`./composer/src/Composer/Repository/RepositoryFactory.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                                | Location                                                   |
| -----: | ----: | -----: | --------------: | ----: | ----------------------------------------------------- | ---------------------------------------------------------- |
|  -0.2% |    -2 | 100.0% |       873 → 871 |     1 | `Composer\Repository\RepositoryFactory::defaultRepos` | `./composer/src/Composer/Repository/RepositoryFactory.php` |

###### `Composer\Repository\RepositoryFactory::defaultRepos` (`./composer/src/Composer/Repository/RepositoryFactory.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                            | Location                                                       |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
|  -0.2% |    -2 | 100.0% |       873 → 871 |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |

###### `Composer\Repository\RepositoryManager::createRepository` (`./composer/src/Composer/Repository/RepositoryManager.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                               | Location                                                   |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------------------------- | ---------------------------------------------------------- |
|  -0.2% |    -2 | 100.0% |       873 → 871 |     1 | `Composer\Repository\RepositoryFactory::createRepos` | `./composer/src/Composer/Repository/RepositoryFactory.php` |

###### `JsonSchema\Constraints\Factory::createInstanceFor` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`)

| Change | Delta |             % | Retained blocks | Calls | Caller                                              | Location                                                                                |
| -----: | ----: | ------------: | --------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  -1.3% |    -1 | 12.0% → 11.9% |         76 → 75 |    42 | `JsonSchema\Constraints\Constraint::checkObject`    | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |
|  -0.7% |    -1 | 21.6% → 21.5% |       137 → 136 |    45 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `md5` (`<unknown>`)

|  Change | Delta |            % | Retained blocks | Calls | Caller                                    | Location                                     |
| ------: | ----: | -----------: | --------------: | ----: | ----------------------------------------- | -------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |           1 → 0 | 1 → 0 | `Composer\Package\Locker::__construct`    | `./composer/src/Composer/Package/Locker.php` |
| removed |    -1 | 50.0% → 0.0% |           1 → 0 | 1 → 0 | `Composer\Package\Locker::getContentHash` | `./composer/src/Composer/Package/Locker.php` |

###### `Composer\EventDispatcher\EventDispatcher::doDispatch` (`./composer/src/Composer/EventDispatcher/EventDispatcher.php`)

| Change | Delta |             % | Retained blocks | Calls | Caller                                               | Location                                                      |
| -----: | ----: | ------------: | --------------: | ----: | ---------------------------------------------------- | ------------------------------------------------------------- |
|  -6.7% |    -1 | 71.4% → 70.0% |         15 → 14 |     3 | `Composer\EventDispatcher\EventDispatcher::dispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `Composer\EventDispatcher\EventDispatcher::getListeners` (`./composer/src/Composer/EventDispatcher/EventDispatcher.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                                                 | Location                                                      |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------------------ | ------------------------------------------------------------- |
|  -5.6% |    -1 | 100.0% |         18 → 17 |     5 | `Composer\EventDispatcher\EventDispatcher::doDispatch` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `Composer\IO\BaseIO::loadConfiguration` (`./composer/src/Composer/IO/BaseIO.php`)

| Change | Delta |      % | Retained blocks | Calls | Caller                             | Location                              |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
|  -0.3% |    -1 | 100.0% |       324 → 323 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\IO\ConsoleIO::writeError` (`./composer/src/Composer/IO/ConsoleIO.php`)

|  Change | Delta |            % | Retained blocks | Calls | Caller                                | Location                                          |
| ------: | ----: | -----------: | --------------: | ----: | ------------------------------------- | ------------------------------------------------- |
| removed |    -1 | 25.0% → 0.0% |           1 → 0 |     2 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

##### Callees

Callees with the largest change in contribution to each function's total retained blocks. Inlining can make callee attribution imprecise.

###### `Symfony\Component\Console\Application::doRun` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                                | Location                                            |
| -----: | ----: | ----: | --------------: | ----: | ----------------------------------------------------- | --------------------------------------------------- |
|  +0.6% |  +128 | 99.8% | 20,749 → 20,877 |     1 | `Symfony\Component\Console\Application::doRunCommand` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::doRunCommand` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                           | Location                                                |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------------ | ------------------------------------------------------- |
|  +0.6% |  +128 | 100.0% | 20,749 → 20,877 |     1 | `Symfony\Component\Console\Command\Command::run` | `./composer/vendor/symfony/console/Command/Command.php` |

###### `Symfony\Component\Console\Command\Command::run` (`./composer/vendor/symfony/console/Command/Command.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                          | Location                                                  |
| -----: | ----: | ----: | --------------: | ----: | ----------------------------------------------- | --------------------------------------------------------- |
|  +0.6% |  +116 | 89.8% | 18,635 → 18,751 |     1 | `Composer\Command\BaseCommand::initialize`      | `./composer/src/Composer/Command/BaseCommand.php`         |
|  +0.6% |   +12 | 10.1% |   2,097 → 2,109 |     1 | `Composer\Command\DumpAutoloadCommand::execute` | `./composer/src/Composer/Command/DumpAutoloadCommand.php` |

###### `Composer\Command\BaseCommand::initialize` (`./composer/src/Composer/Command/BaseCommand.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                      | Location                                          |
| -----: | ----: | ----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
|  +0.6% |  +116 | 99.9% | 18,611 → 18,727 |     1 | `Composer\Command\BaseCommand::tryComposer` | `./composer/src/Composer/Command/BaseCommand.php` |

###### `Composer\Command\BaseCommand::tryComposer` (`./composer/src/Composer/Command/BaseCommand.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                      | Location                                          |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------- | ------------------------------------------------- |
|  +0.6% |  +116 | 100.0% | 18,611 → 18,727 |     1 | `Composer\Console\Application::getComposer` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Console\Application::getComposer` (`./composer/src/Composer/Console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                     | Location                              |
| -----: | ----: | -----: | --------------: | ----: | -------------------------- | ------------------------------------- |
|  +0.6% |  +116 | 100.0% | 18,611 → 18,727 |     1 | `Composer\Factory::create` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::create` (`./composer/src/Composer/Factory.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                             | Location                              |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------- | ------------------------------------- |
|  +0.6% |  +116 | 100.0% | 18,611 → 18,727 |     1 | `Composer\Factory::createComposer` | `./composer/src/Composer/Factory.php` |

###### `Composer\Factory::createComposer` (`./composer/src/Composer/Factory.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                            | Location                                                       |
| -----: | ----: | ------------: | --------------: | ----: | ------------------------------------------------- | -------------------------------------------------------------- |
|  +2.0% |   +80 | 22.0% → 22.3% |   4,096 → 4,176 |     1 | `Composer\Package\Loader\RootPackageLoader::load` | `./composer/src/Composer/Package/Loader/RootPackageLoader.php` |
|  +0.3% |   +15 | 29.6% → 29.5% |   5,513 → 5,528 |     1 | `Composer\Json\JsonFile::validateSchema`          | `./composer/src/Composer/Json/JsonFile.php`                    |
|  +0.4% |   +11 |         13.6% |   2,530 → 2,541 |    11 | `Composer\Autoload\ClassLoader::loadClass`        | `./composer/vendor/composer/ClassLoader.php`                   |
|  +0.2% |    +3 |   9.9% → 9.8% |   1,834 → 1,837 |     1 | `Composer\Factory::createDownloadManager`         | `./composer/src/Composer/Factory.php`                          |
|  +0.9% |    +3 |          1.8% |       332 → 335 |     1 | `Composer\Factory::createInstallationManager`     | `./composer/src/Composer/Factory.php`                          |

###### `Composer\Console\Application::doRun` (`./composer/src/Composer/Console/Application.php`)

|  Change | Delta |             % | Retained blocks | Calls | Callee                                         | Location                                            |
| ------: | ----: | ------------: | --------------: | ----: | ---------------------------------------------- | --------------------------------------------------- |
|   +0.6% |  +128 | 68.1% → 68.3% | 20,801 → 20,929 |     1 | `Symfony\Component\Console\Application::doRun` | `./composer/vendor/symfony/console/Application.php` |
|   -1.1% |   -82 | 24.4% → 24.0% |   7,441 → 7,359 |     2 | `Symfony\Component\Console\Application::find`  | `./composer/vendor/symfony/console/Application.php` |
|   +1.5% |   +35 |   7.5% → 7.6% |   2,283 → 2,318 |     9 | `Composer\Autoload\ClassLoader::loadClass`     | `./composer/vendor/composer/ClassLoader.php`        |
| removed |    -1 |  <0.1% → 0.0% |           1 → 0 |     2 | `Composer\IO\ConsoleIO::writeError`            | `./composer/src/Composer/IO/ConsoleIO.php`          |
|     new |    +1 |  0.0% → <0.1% |           0 → 1 | 0 → 1 | `Composer\Util\Platform::isDocker`             | `./composer/src/Composer/Util/Platform.php`         |

###### `Composer\Console\Application::run` (`./composer/src/Composer/Console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                       | Location                                            |
| -----: | ----: | -----: | --------------: | ----: | -------------------------------------------- | --------------------------------------------------- |
|  +0.3% |   +81 | 100.0% | 30,560 → 30,641 |     1 | `Symfony\Component\Console\Application::run` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::run` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                | Location                                          |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------- |
|  +0.3% |   +81 | 100.0% | 30,548 → 30,629 |     1 | `Composer\Console\Application::doRun` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Package\Loader\ArrayLoader::createObject` (`./composer/src/Composer/Package/Loader/ArrayLoader.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | ------------: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +7.7% |   +67 | 99.3% → 98.0% |       871 → 938 | 1 → 2 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Package\Loader\ArrayLoader::load` (`./composer/src/Composer/Package/Loader/ArrayLoader.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                              | Location                                                 |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------------- | -------------------------------------------------------- |
|  +9.1% |   +80 | 100.0% |       877 → 957 |     1 | `Composer\Package\Loader\ArrayLoader::createObject` | `./composer/src/Composer/Package/Loader/ArrayLoader.php` |

###### `Composer\Package\Loader\RootPackageLoader::load` (`./composer/src/Composer/Package/Loader/RootPackageLoader.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                                                 | Location                                                           |
| -----: | ----: | ------------: | --------------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
|  +9.1% |   +80 | 21.4% → 22.9% |       877 → 957 |     1 | `Composer\Package\Loader\ArrayLoader::load`                            | `./composer/src/Composer/Package/Loader/ArrayLoader.php`           |
|  +0.3% |    +2 | 15.7% → 15.5% |       645 → 647 |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./composer/src/Composer/Package/Loader/ValidatingArrayLoader.php` |
|  -0.2% |    -2 | 21.3% → 20.9% |       873 → 871 |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./composer/src/Composer/Repository/RepositoryFactory.php`         |

###### `main` (`./profile-memory.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                     | Location                                          |
| -----: | ----: | ------------: | --------------: | ----: | ------------------------------------------ | ------------------------------------------------- |
|  +0.3% |   +81 | 86.7% → 86.8% | 30,560 → 30,641 |     1 | `Composer\Console\Application::run`        | `./composer/src/Composer/Console/Application.php` |
|  -0.2% |    -3 |          5.5% |   1,953 → 1,950 |     3 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php`      |

###### `root` (`<unknown>`)

| Change | Delta |     % | Retained blocks | Calls | Callee | Location               |
| -----: | ----: | ----: | --------------: | ----: | ------ | ---------------------- |
|  +0.2% |   +78 | 99.7% | 35,230 → 35,308 |     1 | `main` | `./profile-memory.php` |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`./composer/vendor/composer/ClassLoader.php:575`)

| Change | Delta |     % | Retained blocks | Calls | Callee    | Location                                          |
| -----: | ----: | ----: | --------------: | ----: | --------- | ------------------------------------------------- |
| +25.0% |    +1 | <0.1% |           4 → 5 |     1 | `include` | `./composer/src/Composer/Command/BumpCommand.php` |

###### `JsonSchema\SchemaStorage::addSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                  | Location                                                                          |
| -----: | ----: | ----: | --------------: | ----: | --------------------------------------- | --------------------------------------------------------------------------------- |
|  +0.4% |   +11 | 70.1% |   2,761 → 2,772 |     1 | `JsonSchema\Uri\UriRetriever::retrieve` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |
|  +0.4% |    +5 | 29.9% |   1,176 → 1,181 |     2 | `JsonSchema\SchemaStorage::expandRefs`  | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`    |

###### `JsonSchema\SchemaStorage::getSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                | Location                                                                       |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
|  +0.4% |   +16 | 100.0% |   3,830 → 3,846 |     1 | `JsonSchema\SchemaStorage::addSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\SchemaStorage::resolveRef` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                | Location                                                                       |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------------ |
|  +0.4% |   +16 | 100.0% |   3,830 → 3,846 |     5 | `JsonSchema\SchemaStorage::getSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php` |

###### `JsonSchema\Constraints\Constraint::checkUndefined` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                              | Location                                                                             |
| -----: | ----: | ----: | --------------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------ |
|  +0.4% |   +16 | 84.2% |   3,831 → 3,847 |    45 | `JsonSchema\SchemaStorage::resolveRefSchema`        | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php`       |
|  -0.7% |    -1 |  3.0% |       137 → 136 |    45 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php` |

###### `JsonSchema\Constraints\SchemaConstraint::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                              | Location                                                                                |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
|  +0.3% |   +15 | 100.0% |   4,552 → 4,567 |     1 | `JsonSchema\Constraints\Constraint::checkUndefined` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `JsonSchema\Validator::check` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                           | Location                                                                   |
| -----: | ----: | -----: | --------------: | ----: | -------------------------------- | -------------------------------------------------------------------------- |
|  +0.3% |   +15 | 100.0% |   4,705 → 4,720 |     1 | `JsonSchema\Validator::validate` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `JsonSchema\Validator::validate` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                           | Location                                                                                      |
| -----: | ----: | ------------: | --------------: | ----: | ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
|  +0.3% |   +15 | 96.7% → 96.8% |   4,552 → 4,567 |     1 | `JsonSchema\Constraints\SchemaConstraint::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php` |

###### `JsonSchema\Uri\UriRetriever::loadSchema` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                         | Location                                                                          |
| -----: | ----: | ------------: | --------------: | ----: | ---------------------------------------------- | --------------------------------------------------------------------------------- |
|  +0.4% |   +10 | 97.1% → 97.0% |   2,680 → 2,690 |     1 | `json_decode`                                  | `<unknown>`                                                                       |
|  +1.3% |    +1 |          2.8% |         78 → 79 |     1 | `JsonSchema\Uri\UriRetriever::getUriRetriever` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `JsonSchema\Uri\UriRetriever::retrieve` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                    | Location                                                                          |
| -----: | ----: | -----: | --------------: | ----: | ----------------------------------------- | --------------------------------------------------------------------------------- |
|  +0.4% |   +11 | 100.0% |   2,761 → 2,772 |     1 | `JsonSchema\Uri\UriRetriever::loadSchema` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php` |

###### `JsonSchema\Constraints\UndefinedConstraint::validateTypes` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                           | Location                                                                                |
| -----: | ----: | ------------: | --------------: | ----: | ------------------------------------------------ | --------------------------------------------------------------------------------------- |
|  +0.5% |    +1 | 65.4% → 65.5% |       204 → 205 |     2 | `JsonSchema\Constraints\Constraint::checkString` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php` |

###### `JsonSchema\Uri\UriRetriever::getUriRetriever` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | ----: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +1.3% |    +1 | 98.7% |         77 → 78 |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `rewind` (`FilterIterator`)

| Change | Delta |      % | Retained blocks |     Calls | Callee                                                                  | Location                                                                   |
| -----: | ----: | -----: | --------------: | --------: | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
|  +2.1% |    +1 | 100.0% |         48 → 49 | 152 → 153 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator::current` | `./composer/vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./composer/src/Composer/Json/JsonFile.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                        | Location                                                                   |
| -----: | ----: | ------------: | --------------: | ----: | ----------------------------- | -------------------------------------------------------------------------- |
|  +0.3% |   +15 | 85.3% → 85.4% |   4,705 → 4,720 |     1 | `JsonSchema\Validator::check` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php` |

###### `Composer\Json\JsonFile::validateSchema` (`./composer/src/Composer/Json/JsonFile.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                       | Location                                    |
| -----: | ----: | -----: | --------------: | ----: | -------------------------------------------- | ------------------------------------------- |
|  +0.3% |   +15 | 100.0% |   5,513 → 5,528 |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./composer/src/Composer/Json/JsonFile.php` |

###### `Composer\Autoload\AutoloadGenerator::dump` (`./composer/src/Composer/Autoload/AutoloadGenerator.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                               | Location                                                 |
| -----: | ----: | ------------: | --------------: | ----: | ---------------------------------------------------- | -------------------------------------------------------- |
|  +1.5% |   +12 | 39.3% → 39.7% |       812 → 824 |     1 | `Composer\Autoload\AutoloadGenerator::getStaticFile` | `./composer/src/Composer/Autoload/AutoloadGenerator.php` |

###### `Composer\Command\DumpAutoloadCommand::execute` (`./composer/src/Composer/Command/DumpAutoloadCommand.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                      | Location                                                 |
| -----: | ----: | ----: | --------------: | ----: | ------------------------------------------- | -------------------------------------------------------- |
|  +0.6% |   +12 | 98.5% |   2,066 → 2,078 |     1 | `Composer\Autoload\AutoloadGenerator::dump` | `./composer/src/Composer/Autoload/AutoloadGenerator.php` |

###### `Composer\Factory::createDownloadManager` (`./composer/src/Composer/Factory.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | ----: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +0.2% |    +3 | 98.8% |   1,812 → 1,815 |    13 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Factory::createInstallationManager` (`./composer/src/Composer/Factory.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | ----: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +0.9% |    +3 | 99.7% |       331 → 334 |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Json\JsonFile::__construct` (`./composer/src/Composer/Json/JsonFile.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | -----: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +1.3% |    +3 | 100.0% |       224 → 227 |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Factory::createArchiveManager` (`./composer/src/Composer/Factory.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | ------------: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +1.0% |    +2 | 97.1% → 97.2% |       203 → 205 |     2 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Command\InitCommand::configure` (`./composer/src/Composer/Command/InitCommand.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | ------------: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
| -13.7% |   -78 | 94.8% → 96.5% |       570 → 492 | 2 → 1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Symfony\Component\Console\Command\Command::__construct` (`./composer/vendor/symfony/console/Command/Command.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                       | Location                                             |
| -----: | ----: | ------------: | --------------: | ----: | -------------------------------------------- | ---------------------------------------------------- |
| -15.1% |   -91 | 39.4% → 35.5% |       601 → 510 |     1 | `Composer\Command\InitCommand::configure`    | `./composer/src/Composer/Command/InitCommand.php`    |
|  +0.4% |    +1 | 17.2% → 18.3% |       262 → 263 |     1 | `Composer\Command\InstallCommand::configure` | `./composer/src/Composer/Command/InstallCommand.php` |

###### `Composer\Console\Application::getDefaultCommands` (`./composer/src/Composer/Console/Application.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                                   | Location                                                |
| -----: | ----: | ------------: | --------------: | ----: | -------------------------------------------------------- | ------------------------------------------------------- |
|  -6.6% |   -91 | 18.9% → 17.8% |   1,370 → 1,279 |    30 | `Symfony\Component\Console\Command\Command::__construct` | `./composer/vendor/symfony/console/Command/Command.php` |
|  +0.2% |    +9 | 70.2% → 71.2% |   5,104 → 5,113 |    31 | `Composer\Autoload\ClassLoader::loadClass`               | `./composer/vendor/composer/ClassLoader.php`            |

###### `Symfony\Component\Console\Application::find` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                        | Location                                            |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------- | --------------------------------------------------- |
|  -1.1% |   -82 | 100.0% |   7,441 → 7,359 |     3 | `Symfony\Component\Console\Application::init` | `./composer/vendor/symfony/console/Application.php` |

###### `Symfony\Component\Console\Application::init` (`./composer/vendor/symfony/console/Application.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                             | Location                                          |
| -----: | ----: | ----: | --------------: | ----: | -------------------------------------------------- | ------------------------------------------------- |
|  -1.1% |   -82 | 97.6% |   7,266 → 7,184 |     1 | `Composer\Console\Application::getDefaultCommands` | `./composer/src/Composer/Console/Application.php` |

###### `Composer\Repository\ComposerRepository::__construct` (`./composer/src/Composer/Repository/ComposerRepository.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | ------------: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  -0.9% |    -2 | 93.9% → 93.8% |       229 → 227 |     2 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\Repository\RepositoryFactory::createRepos` (`./composer/src/Composer/Repository/RepositoryFactory.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                                    | Location                                                   |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------------------- | ---------------------------------------------------------- |
|  -0.2% |    -2 | 100.0% |       873 → 871 |     1 | `Composer\Repository\RepositoryManager::createRepository` | `./composer/src/Composer/Repository/RepositoryManager.php` |

###### `Composer\Repository\RepositoryFactory::defaultRepos` (`./composer/src/Composer/Repository/RepositoryFactory.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                               | Location                                                   |
| -----: | ----: | -----: | --------------: | ----: | ---------------------------------------------------- | ---------------------------------------------------------- |
|  -0.2% |    -2 | 100.0% |       873 → 871 |     1 | `Composer\Repository\RepositoryFactory::createRepos` | `./composer/src/Composer/Repository/RepositoryFactory.php` |

###### `Composer\Repository\RepositoryManager::createRepository` (`./composer/src/Composer/Repository/RepositoryManager.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                                | Location                                                    |
| -----: | ----: | ------------: | --------------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------- |
|  -0.8% |    -2 | 27.9% → 27.8% |       244 → 242 |     1 | `Composer\Repository\ComposerRepository::__construct` | `./composer/src/Composer/Repository/ComposerRepository.php` |

###### `JsonSchema\Constraints\Factory::createInstanceFor` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | ----: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  -0.3% |    -2 | 98.4% |       624 → 622 |     8 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `Composer\EventDispatcher\EventDispatcher::doDispatch` (`./composer/src/Composer/EventDispatcher/EventDispatcher.php`)

| Change | Delta |             % | Retained blocks | Calls | Callee                                                   | Location                                                      |
| -----: | ----: | ------------: | --------------: | ----: | -------------------------------------------------------- | ------------------------------------------------------------- |
|  -5.6% |    -1 | 85.7% → 85.0% |         18 → 17 |     5 | `Composer\EventDispatcher\EventDispatcher::getListeners` | `./composer/src/Composer/EventDispatcher/EventDispatcher.php` |

###### `Composer\IO\BaseIO::loadConfiguration` (`./composer/src/Composer/IO/BaseIO.php`)

| Change | Delta |     % | Retained blocks | Calls | Callee                                     | Location                                     |
| -----: | ----: | ----: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  -0.3% |    -1 | 99.7% |       323 → 322 |     1 | `Composer\Autoload\ClassLoader::loadClass` | `./composer/vendor/composer/ClassLoader.php` |

###### `JsonSchema\Constraints\Constraint::checkObject` (`./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php`)

| Change | Delta |      % | Retained blocks | Calls | Callee                                              | Location                                                                             |
| -----: | ----: | -----: | --------------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------ |
|  -1.3% |    -1 | 100.0% |         76 → 75 |    42 | `JsonSchema\Constraints\Factory::createInstanceFor` | `./composer/vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php` |

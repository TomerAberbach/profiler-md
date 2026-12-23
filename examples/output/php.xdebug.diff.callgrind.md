# Wall time and memory growth profile diff

Spent 3.56s → 2.16s (-1.404s, -39.4%) and recorded memory growth of 13 MiB → 12.8 MiB (-200.328 KiB, -1.5%).

| Category         | Change |     Delta |             % |              Time |       Memory growth |
| ---------------- | -----: | --------: | ------------: | ----------------: | ------------------: |
| Third-party      | -28.3% | -633.96ms | 62.8% → 74.2% |     2.24s → 1.60s |            10.5 MiB |
| Ours             | -60.8% | -500.17ms | 23.1% → 14.9% | 822.7ms → 322.5ms |   325 KiB → 310 KiB |
| Standard library | -53.5% | -270.14ms | 14.2% → 10.9% | 504.7ms → 234.6ms | 2.11 MiB → 1.98 MiB |
| Native           | -55.6% |   -6.00µs |         <0.1% |    10.8µs → 4.8µs |               248 B |

Paths starting with `./` or `../` are relative to `/tmp/profiler-md-php-workload/composer/`.

`—` stands for an unrecorded number of calls.

## Wall time

### Hottest functions

#### Self time

##### Regressions

Functions with the largest increase in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|    Change |    Delta |            % |              Time | Calls |            Mean | Function                                                                | Location                                                              |
| --------: | -------: | -----------: | ----------------: | ----: | --------------: | ----------------------------------------------------------------------- | --------------------------------------------------------------------- |
|    +68.2% | +75.35ms |  3.1% → 8.6% | 110.5ms → 185.8ms | 2,084 |           0.1ms | `Composer\Pcre\Preg::isMatchStrictGroups`                               | `./vendor/composer/pcre/src/Preg.php:304`                             |
| +12384.3% | +39.81ms | <0.1% → 1.9% |    0.3ms → 40.1ms |     5 |   0.1ms → 8.0ms | `Composer\EventDispatcher\EventDispatcher->doDispatch`                  | `./src/Composer/EventDispatcher/EventDispatcher.php:179`              |
|    +99.6% | +37.32ms |  1.1% → 3.5% |   37.5ms → 74.8ms |    69 |   0.5ms → 1.1ms | `Symfony\Component\Console\Input\InputDefinition->addOptions`           | `./vendor/symfony/console/Input/InputDefinition.php:219`              |
|    +25.3% | +25.49ms |  2.8% → 5.8% | 100.6ms → 126.0ms |    41 |   2.5ms → 3.1ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                      | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`     |
|   +156.8% | +22.84ms |  0.4% → 1.7% |   14.6ms → 37.4ms |   213 |   0.1ms → 0.2ms | `Composer\Console\Input\InputOption->__construct`                       | `./src/Composer/Console/Input/InputOption.php:46`                     |
|  +5505.9% | +22.57ms | <0.1% → 1.1% |    0.4ms → 23.0ms |    25 |  16.4µs → 0.9ms | `Composer\Util\Platform::expandPath`                                    | `./src/Composer/Util/Platform.php:96 → 97`                            |
|  +4277.9% | +21.47ms | <0.1% → 1.0% |    0.5ms → 22.0ms |    44 |  11.4µs → 0.5ms | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`  |
|   +111.1% | +21.46ms |  0.5% → 1.9% |   19.3ms → 40.8ms | 2,322 |  8.3µs → 17.6µs | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                             |
| +15021.1% | +21.04ms | <0.1% → 1.0% |    0.1ms → 21.2ms |     5 |  28.0µs → 4.2ms | `Composer\EventDispatcher\EventDispatcher->getListeners`                | `./src/Composer/EventDispatcher/EventDispatcher.php:535 → 533`        |
|    +83.5% | +20.60ms |  0.7% → 2.1% |   24.7ms → 45.3ms |     1 | 24.7ms → 45.3ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`               | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|  +5188.3% | +17.93ms | <0.1% → 0.8% |    0.3ms → 18.3ms |    15 |  23.0µs → 1.2ms | `Composer\Util\Silencer::call`                                          | `./src/Composer/Util/Silencer.php:63`                                 |
|   +251.8% | +15.04ms |  0.2% → 1.0% |    6.0ms → 21.0ms |     1 |  6.0ms → 21.0ms | `Composer\Command\BaseCommand->initialize`                              | `./src/Composer/Command/BaseCommand.php:221`                          |
|  +2947.7% | +14.59ms | <0.1% → 0.7% |    0.5ms → 15.1ms |     1 |  0.5ms → 15.1ms | `Composer\Factory::getCacheDir`                                         | `./src/Composer/Factory.php:99`                                       |
|  +1145.9% | +13.40ms | <0.1% → 0.7% |    1.2ms → 14.6ms |   148 |   7.9µs → 0.1ms | `Symfony\Component\Console\Application->init`                           | `./vendor/symfony/console/Application.php:1290`                       |
|  +4958.0% | +13.01ms | <0.1% → 0.6% |    0.3ms → 13.3ms |    41 |   6.4µs → 0.3ms | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`      | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`      |
| +17493.0% | +12.01ms | <0.1% → 0.6% |    0.1ms → 12.1ms |     2 |  34.3µs → 6.0ms | `Composer\Factory::useXdg`                                              | `./src/Composer/Factory.php:681 → 703`                                |
|    +75.7% | +10.09ms |  0.4% → 1.1% |   13.3ms → 23.4ms |    41 |   0.3ms → 0.6ms | `php_strip_whitespace`                                                  | `<unknown>`                                                           |
|   +797.4% |  +9.02ms | <0.1% → 0.5% |    1.1ms → 10.2ms |     1 |  1.1ms → 10.2ms | `Composer\Config->__construct`                                          | `./src/Composer/Config.php:122`                                       |
|    +48.8% |  +8.98ms |  0.5% → 1.3% |   18.4ms → 27.4ms |   284 |           0.1ms | `Symfony\Component\Console\Input\InputDefinition->addOption`            | `./vendor/symfony/console/Input/InputDefinition.php:229`              |
|   +306.9% |  +8.78ms |  0.1% → 0.5% |    2.9ms → 11.6ms |    34 |   0.1ms → 0.3ms | `Symfony\Component\Console\Application->add`                            | `./vendor/symfony/console/Application.php:523`                        |

###### Third-party

|    Change |    Delta |            % |              Time |   Calls |            Mean | Function                                                                | Location                                                                                 |
| --------: | -------: | -----------: | ----------------: | ------: | --------------: | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
|    +68.2% | +75.35ms |  3.1% → 8.6% | 110.5ms → 185.8ms |   2,084 |           0.1ms | `Composer\Pcre\Preg::isMatchStrictGroups`                               | `./vendor/composer/pcre/src/Preg.php:304`                                                |
|    +99.6% | +37.32ms |  1.1% → 3.5% |   37.5ms → 74.8ms |      69 |   0.5ms → 1.1ms | `Symfony\Component\Console\Input\InputDefinition->addOptions`           | `./vendor/symfony/console/Input/InputDefinition.php:219`                                 |
|    +25.3% | +25.49ms |  2.8% → 5.8% | 100.6ms → 126.0ms |      41 |   2.5ms → 3.1ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                      | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`                        |
|  +4277.9% | +21.47ms | <0.1% → 1.0% |    0.5ms → 22.0ms |      44 |  11.4µs → 0.5ms | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`                     |
|   +111.1% | +21.46ms |  0.5% → 1.9% |   19.3ms → 40.8ms |   2,322 |  8.3µs → 17.6µs | `Composer\Pcre\Preg::pregMatch`                                         | `./vendor/composer/pcre/src/Preg.php:427`                                                |
|    +83.5% | +20.60ms |  0.7% → 2.1% |   24.7ms → 45.3ms |       1 | 24.7ms → 45.3ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`               | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`                    |
|  +1145.9% | +13.40ms | <0.1% → 0.7% |    1.2ms → 14.6ms |     148 |   7.9µs → 0.1ms | `Symfony\Component\Console\Application->init`                           | `./vendor/symfony/console/Application.php:1290`                                          |
|  +4958.0% | +13.01ms | <0.1% → 0.6% |    0.3ms → 13.3ms |      41 |   6.4µs → 0.3ms | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`      | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`                         |
|    +48.8% |  +8.98ms |  0.5% → 1.3% |   18.4ms → 27.4ms |     284 |           0.1ms | `Symfony\Component\Console\Input\InputDefinition->addOption`            | `./vendor/symfony/console/Input/InputDefinition.php:229`                                 |
|   +306.9% |  +8.78ms |  0.1% → 0.5% |    2.9ms → 11.6ms |      34 |   0.1ms → 0.3ms | `Symfony\Component\Console\Application->add`                            | `./vendor/symfony/console/Application.php:523`                                           |
|  +4566.2% |  +8.39ms | <0.1% → 0.4% |     0.2ms → 8.6ms |      68 |   2.7µs → 0.1ms | `Symfony\Component\Console\Input\InputDefinition->setOptions`           | `./vendor/symfony/console/Input/InputDefinition.php:206`                                 |
|   +747.1% |  +7.01ms | <0.1% → 0.4% |     0.9ms → 7.9ms |       3 |   0.3ms → 2.6ms | `Symfony\Component\Console\Application->find`                           | `./vendor/symfony/console/Application.php:671`                                           |
|  +6248.1% |  +5.52ms | <0.1% → 0.3% |     0.1ms → 5.6ms |      34 |   2.6µs → 0.2ms | `Symfony\Component\Console\Command\Command::getDefaultDescription`      | `./vendor/symfony/console/Command/Command.php:81`                                        |
|   +328.7% |  +5.26ms | <0.1% → 0.3% |     1.6ms → 6.9ms | 50 → 18 |  32.0µs → 0.4ms | `Symfony\Component\Console\Output\Output->write`                        | `./vendor/symfony/console/Output/Output.php:138`                                         |
|   +963.1% |  +4.79ms | <0.1% → 0.2% |     0.5ms → 5.3ms |       1 |   0.5ms → 5.3ms | `Symfony\Component\Console\Command\HelpCommand->configure`              | `./vendor/symfony/console/Command/HelpCommand.php:35`                                    |
|   +421.8% |  +4.63ms | <0.1% → 0.3% |     1.1ms → 5.7ms |      69 |  15.9µs → 0.1ms | `Symfony\Component\Console\Input\InputDefinition->addArguments`         | `./vendor/symfony/console/Input/InputDefinition.php:85`                                  |
|     +7.3% |  +4.57ms |  1.8% → 3.1% |   62.8ms → 67.4ms |     263 |   0.2ms → 0.3ms | `Symfony\Component\Console\Input\InputOption->__construct`              | `./vendor/symfony/console/Input/InputOption.php:62`                                      |
|   +767.9% |  +4.07ms | <0.1% → 0.2% |     0.5ms → 4.6ms |       1 |   0.5ms → 4.6ms | `include`                                                               | `./vendor/symfony/console/Output/ConsoleOutput.php:1`                                    |
|   +113.0% |  +4.06ms |  0.1% → 0.4% |     3.6ms → 7.6ms |       2 |   1.8ms → 3.8ms | `JsonSchema\Constraints\ObjectConstraint->validateProperties`           | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php:135` |
| +51276.0% |  +2.80ms | <0.1% → 0.1% |     5.5µs → 2.8ms |       1 |   5.5µs → 2.8ms | `Symfony\Component\Console\Input\Input->hasArgument`                    | `./vendor/symfony/console/Input/Input.php:131`                                           |

###### Ours

|    Change |    Delta |            % |            Time |   Calls |            Mean | Function                                                  | Location                                                       |
| --------: | -------: | -----------: | --------------: | ------: | --------------: | --------------------------------------------------------- | -------------------------------------------------------------- |
| +12384.3% | +39.81ms | <0.1% → 1.9% |  0.3ms → 40.1ms |       5 |   0.1ms → 8.0ms | `Composer\EventDispatcher\EventDispatcher->doDispatch`    | `./src/Composer/EventDispatcher/EventDispatcher.php:179`       |
|   +156.8% | +22.84ms |  0.4% → 1.7% | 14.6ms → 37.4ms |     213 |   0.1ms → 0.2ms | `Composer\Console\Input\InputOption->__construct`         | `./src/Composer/Console/Input/InputOption.php:46`              |
|  +5505.9% | +22.57ms | <0.1% → 1.1% |  0.4ms → 23.0ms |      25 |  16.4µs → 0.9ms | `Composer\Util\Platform::expandPath`                      | `./src/Composer/Util/Platform.php:96 → 97`                     |
| +15021.1% | +21.04ms | <0.1% → 1.0% |  0.1ms → 21.2ms |       5 |  28.0µs → 4.2ms | `Composer\EventDispatcher\EventDispatcher->getListeners`  | `./src/Composer/EventDispatcher/EventDispatcher.php:535 → 533` |
|  +5188.3% | +17.93ms | <0.1% → 0.8% |  0.3ms → 18.3ms |      15 |  23.0µs → 1.2ms | `Composer\Util\Silencer::call`                            | `./src/Composer/Util/Silencer.php:63`                          |
|   +251.8% | +15.04ms |  0.2% → 1.0% |  6.0ms → 21.0ms |       1 |  6.0ms → 21.0ms | `Composer\Command\BaseCommand->initialize`                | `./src/Composer/Command/BaseCommand.php:221`                   |
|  +2947.7% | +14.59ms | <0.1% → 0.7% |  0.5ms → 15.1ms |       1 |  0.5ms → 15.1ms | `Composer\Factory::getCacheDir`                           | `./src/Composer/Factory.php:99`                                |
| +17493.0% | +12.01ms | <0.1% → 0.6% |  0.1ms → 12.1ms |       2 |  34.3µs → 6.0ms | `Composer\Factory::useXdg`                                | `./src/Composer/Factory.php:681 → 703`                         |
|   +797.4% |  +9.02ms | <0.1% → 0.5% |  1.1ms → 10.2ms |       1 |  1.1ms → 10.2ms | `Composer\Config->__construct`                            | `./src/Composer/Config.php:122`                                |
|    +65.8% |  +8.70ms |  0.4% → 1.0% | 13.2ms → 21.9ms |       1 | 13.2ms → 21.9ms | `Composer\Factory::create`                                | `./src/Composer/Factory.php:617`                               |
|    +73.4% |  +6.83ms |  0.3% → 0.7% |  9.3ms → 16.1ms | 55 → 56 |   0.2ms → 0.3ms | `Composer\Util\Platform::getEnv`                          | `./src/Composer/Util/Platform.php:62 → 64`                     |
|   +421.6% |  +4.25ms | <0.1% → 0.2% |   1.0ms → 5.3ms |      23 |  43.8µs → 0.2ms | `Composer\Config->getComposerEnv`                         | `./src/Composer/Config.php:561 → 560`                          |
|  +5818.0% |  +4.04ms | <0.1% → 0.2% |   0.1ms → 4.1ms |       1 |   0.1ms → 4.1ms | `Composer\Command\InstallCommand->configure`              | `./src/Composer/Command/InstallCommand.php:38`                 |
|  +3075.5% |  +3.77ms | <0.1% → 0.2% |   0.1ms → 3.9ms |       1 |   0.1ms → 3.9ms | `Composer\Factory->createDefaultInstallers`               | `./src/Composer/Factory.php:582`                               |
|  +7646.4% |  +3.48ms | <0.1% → 0.2% |  45.5µs → 3.5ms |       1 |  45.5µs → 3.5ms | `Composer\IO\BaseIO->loadConfiguration`                   | `./src/Composer/IO/BaseIO.php:116`                             |
|  +2288.4% |  +3.29ms | <0.1% → 0.2% |   0.1ms → 3.4ms |       1 |   0.1ms → 3.4ms | `Composer\Command\InitCommand->configure`                 | `./src/Composer/Command/InitCommand.php:51`                    |
|  +3165.7% |  +2.59ms | <0.1% → 0.1% |   0.1ms → 2.7ms |       1 |   0.1ms → 2.7ms | `Composer\Console\Application->getDefaultInputDefinition` | `./src/Composer/Console/Application.php:656 → 652`             |
|   +104.3% |  +2.52ms |  0.1% → 0.2% |   2.4ms → 4.9ms |       1 |   2.4ms → 4.9ms | `Composer\Factory::createConfig`                          | `./src/Composer/Factory.php:165`                               |
|  +3589.2% |  +2.33ms | <0.1% → 0.1% |   0.1ms → 2.4ms |       1 |   0.1ms → 2.4ms | `Composer\Package\Version\VersionGuesser->guessVersion`   | `./src/Composer/Package/Version/VersionGuesser.php:66`         |
|   +761.6% |  +1.96ms | <0.1% → 0.1% |   0.3ms → 2.2ms |       1 |   0.3ms → 2.2ms | `Composer\Command\RemoveCommand->configure`               | `./src/Composer/Command/RemoveCommand.php:42`                  |

###### Standard library

|    Change |    Delta |            % |            Time |   Calls |           Mean | Function                | Location                     |
| --------: | -------: | -----------: | --------------: | ------: | -------------: | ----------------------- | ---------------------------- |
|    +75.7% | +10.09ms |  0.4% → 1.1% | 13.3ms → 23.4ms |      41 |  0.3ms → 0.6ms | `php_strip_whitespace`  | `<unknown>`                  |
|    +59.1% |  +6.15ms |  0.3% → 0.8% | 10.4ms → 16.6ms |       9 |  1.2ms → 1.8ms | `file_put_contents`     | `<unknown>`                  |
|   +408.9% |  +4.71ms | <0.1% → 0.3% |   1.2ms → 5.9ms |   1 → 3 |  1.2ms → 2.0ms | `usleep`                | `<unknown>`                  |
|   +176.0% |  +3.46ms |  0.1% → 0.3% |   2.0ms → 5.4ms |      13 |  0.2ms → 0.4ms | `file_get_contents`     | `<unknown>`                  |
|   +379.6% |  +2.70ms | <0.1% → 0.2% |   0.7ms → 3.4ms |     273 | 2.6µs → 12.5µs | `preg_replace_callback` | `<unknown>`                  |
|  +1061.6% |  +0.98ms |        <0.1% |   0.1ms → 1.1ms |       7 | 13.2µs → 0.2ms | `rewind`                | `FilterIterator`             |
|   +581.6% |  +0.56ms |        <0.1% |   0.1ms → 0.7ms |      48 | 2.0µs → 13.6µs | `str_replace`           | `<unknown>`                  |
|   +108.4% |  +0.26ms |        <0.1% |   0.2ms → 0.5ms |       4 |          0.1ms | `__construct`           | `RecursiveDirectoryIterator` |
|   +568.2% |  +0.26ms |        <0.1% |  45.0µs → 0.3ms |     293 |  0.2µs → 1.0µs | `current`               | `IteratorIterator`           |
|    +64.2% |  +0.21ms |        <0.1% |   0.3ms → 0.5ms |   1,108 |  0.3µs → 0.5µs | `strpos`                | `<unknown>`                  |
| +12492.7% |  +0.05ms |        <0.1% |   0.4µs → 0.1ms |       4 | 0.1µs → 12.9µs | `getSubPath`            | `RecursiveDirectoryIterator` |
|    +32.5% | +44.71µs |        <0.1% |   0.1ms → 0.2ms | 68 → 36 |  2.0µs → 5.1µs | `filter_var`            | `<unknown>`                  |
|   +222.7% | +42.66µs |        <0.1% |  19.2µs → 0.1ms |     126 |  0.2µs → 0.5µs | `key`                   | `IteratorIterator`           |
|    +29.4% | +31.62µs |        <0.1% |           0.1ms |      44 |  2.4µs → 3.2µs | `next`                  | `DirectoryIterator`          |
|    +11.9% | +18.95µs |        <0.1% |           0.2ms |     450 |          0.4µs | `strrpos`               | `<unknown>`                  |
|     +8.5% | +13.28µs |        <0.1% |           0.2ms |      86 |  1.8µs → 2.0µs | `var_export`            | `<unknown>`                  |
|     +3.7% |  +7.31µs |        <0.1% |           0.2ms | 26 → 34 |  7.5µs → 6.0µs | `proc_get_status`       | `<unknown>`                  |
|     +8.3% |  +6.55µs |        <0.1% |           0.1ms |      42 |  1.9µs → 2.0µs | `pathinfo`              | `<unknown>`                  |
|       new |  +6.41µs | 0.0% → <0.1% |     0ms → 6.4µs |   0 → 2 |    0ms → 3.2µs | `bin2hex`               | `<unknown>`                  |
|    +49.6% |  +5.83µs |        <0.1% | 11.8µs → 17.6µs |       3 |  3.9µs → 5.9µs | `getChildren`           | `RecursiveDirectoryIterator` |

##### Improvements

Functions with the largest decrease in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |            % |              Time |         Calls |            Mean | Function                                                 | Location                                                                                 |
| -----: | --------: | -----------: | ----------------: | ------------: | --------------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -55.6% | -224.49ms | 11.3% → 8.3% | 404.1ms → 179.6ms |           229 |   1.8ms → 0.8ms | `(anonymous)`                                            | `./vendor/composer/ClassLoader.php:575`                                                  |
| -85.8% | -169.33ms |  5.5% → 1.3% |  197.4ms → 28.1ms | 1,056 → 1,061 |  0.2ms → 26.5µs | `JsonSchema\SchemaStorage->expandRefs`                   | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`                 |
| -96.7% | -147.04ms |  4.3% → 0.2% |   152.1ms → 5.1ms |            39 |   3.9ms → 0.1ms | `Composer\Util\Filesystem->findShortestPath`             | `./src/Composer/Util/Filesystem.php:442 → 466`                                           |
| -99.8% | -129.04ms | 3.6% → <0.1% |   129.3ms → 0.2ms |             1 | 129.3ms → 0.2ms | `Composer\Command\ConfigCommand->configure`              | `./src/Composer/Command/ConfigCommand.php:84`                                            |
| -92.5% | -102.99ms |  3.1% → 0.4% |   111.3ms → 8.3ms |            10 |  11.1ms → 0.8ms | `proc_open`                                              | `<unknown>`                                                                              |
| -91.7% |  -55.56ms |  1.7% → 0.2% |    60.6ms → 5.0ms |            40 |   1.5ms → 0.1ms | `Composer\Autoload\AutoloadGenerator->getPathCode`       | `./src/Composer/Autoload/AutoloadGenerator.php:735`                                      |
| -63.0% |  -51.13ms |  2.3% → 1.4% |   81.2ms → 30.1ms |           230 |   0.4ms → 0.1ms | `Composer\Autoload\ClassLoader->findFile`                | `./vendor/composer/ClassLoader.php:442`                                                  |
| -99.1% |  -43.04ms | 1.2% → <0.1% |    43.4ms → 0.4ms |             1 |  43.4ms → 0.4ms | `Composer\Command\DumpAutoloadCommand->execute`          | `./src/Composer/Command/DumpAutoloadCommand.php:57`                                      |
| -95.2% |  -42.32ms |  1.2% → 0.1% |    44.4ms → 2.1ms |            45 |  1.0ms → 47.1µs | `JsonSchema\Constraints\Constraint->checkUndefined`      | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`       |
| -34.5% |  -36.65ms |  3.0% → 3.2% |  106.3ms → 69.6ms |            18 |   5.9ms → 3.9ms | `stream_get_contents`                                    | `<unknown>`                                                                              |
| -83.9% |  -36.50ms |  1.2% → 0.3% |    43.5ms → 7.0ms |           243 |  0.2ms → 28.8µs | `file_exists`                                            | `<unknown>`                                                                              |
| -95.9% |  -34.87ms |  1.0% → 0.1% |    36.4ms → 1.5ms |           238 |   0.2ms → 6.3µs | `Composer\Pcre\Preg::isMatch`                            | `./vendor/composer/pcre/src/Preg.php:289`                                                |
| -84.8% |  -32.49ms |  1.1% → 0.3% |    38.3ms → 5.8ms |           173 |  0.2ms → 33.6µs | `Composer\Util\Filesystem->normalizePath`                | `./src/Composer/Util/Filesystem.php:574 → 599`                                           |
| -89.9% |  -31.77ms |  1.0% → 0.2% |    35.4ms → 3.6ms |             1 |  35.4ms → 3.6ms | `Composer\Autoload\AutoloadGenerator->dump`              | `./src/Composer/Autoload/AutoloadGenerator.php:176`                                      |
| -94.5% |  -25.17ms |  0.7% → 0.1% |    26.6ms → 1.5ms |            31 |  0.9ms → 47.5µs | `array_map`                                              | `<unknown>`                                                                              |
| -33.2% |  -22.77ms |  1.9% → 2.1% |   68.6ms → 45.9ms |         1,869 | 36.7µs → 24.5µs | `Composer\ClassMapGenerator\PhpFileCleaner->match`       | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`                       |
| -11.6% |  -21.60ms |  5.2% → 7.6% | 185.6ms → 164.0ms |         2,322 |           0.1ms | `Composer\Pcre\Preg::match`                              | `./vendor/composer/pcre/src/Preg.php:29`                                                 |
| -45.1% |  -21.42ms |  1.3% → 1.2% |   47.5ms → 26.1ms |            34 |   1.4ms → 0.8ms | `Symfony\Component\Console\Command\Command->__construct` | `./vendor/symfony/console/Command/Command.php:99`                                        |
| -98.1% |  -21.29ms | 0.6% → <0.1% |    21.7ms → 0.4ms |           100 |   0.2ms → 4.0µs | `JsonSchema\Constraints\ObjectConstraint->getProperty`   | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php:159` |
| -98.4% |  -19.70ms | 0.6% → <0.1% |    20.0ms → 0.3ms |             7 |  2.9ms → 45.2µs | `Composer\Util\Filesystem->findShortestPathCode`         | `./src/Composer/Util/Filesystem.php:493 → 518`                                           |

###### Third-party

| Change |     Delta |            % |              Time |         Calls |            Mean | Function                                                                 | Location                                                                                 |
| -----: | --------: | -----------: | ----------------: | ------------: | --------------: | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| -55.6% | -224.49ms | 11.3% → 8.3% | 404.1ms → 179.6ms |           229 |   1.8ms → 0.8ms | `(anonymous)`                                                            | `./vendor/composer/ClassLoader.php:575`                                                  |
| -85.8% | -169.33ms |  5.5% → 1.3% |  197.4ms → 28.1ms | 1,056 → 1,061 |  0.2ms → 26.5µs | `JsonSchema\SchemaStorage->expandRefs`                                   | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`                 |
| -63.0% |  -51.13ms |  2.3% → 1.4% |   81.2ms → 30.1ms |           230 |   0.4ms → 0.1ms | `Composer\Autoload\ClassLoader->findFile`                                | `./vendor/composer/ClassLoader.php:442`                                                  |
| -95.2% |  -42.32ms |  1.2% → 0.1% |    44.4ms → 2.1ms |            45 |  1.0ms → 47.1µs | `JsonSchema\Constraints\Constraint->checkUndefined`                      | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`       |
| -95.9% |  -34.87ms |  1.0% → 0.1% |    36.4ms → 1.5ms |           238 |   0.2ms → 6.3µs | `Composer\Pcre\Preg::isMatch`                                            | `./vendor/composer/pcre/src/Preg.php:289`                                                |
| -33.2% |  -22.77ms |  1.9% → 2.1% |   68.6ms → 45.9ms |         1,869 | 36.7µs → 24.5µs | `Composer\ClassMapGenerator\PhpFileCleaner->match`                       | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`                       |
| -11.6% |  -21.60ms |  5.2% → 7.6% | 185.6ms → 164.0ms |         2,322 |           0.1ms | `Composer\Pcre\Preg::match`                                              | `./vendor/composer/pcre/src/Preg.php:29`                                                 |
| -45.1% |  -21.42ms |  1.3% → 1.2% |   47.5ms → 26.1ms |            34 |   1.4ms → 0.8ms | `Symfony\Component\Console\Command\Command->__construct`                 | `./vendor/symfony/console/Command/Command.php:99`                                        |
| -98.1% |  -21.29ms | 0.6% → <0.1% |    21.7ms → 0.4ms |           100 |   0.2ms → 4.0µs | `JsonSchema\Constraints\ObjectConstraint->getProperty`                   | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php:159` |
| -12.5% |  -16.98ms |  3.8% → 5.5% | 135.5ms → 118.6ms |         2,084 |           0.1ms | `Composer\Pcre\Preg::matchStrictGroups`                                  | `./vendor/composer/pcre/src/Preg.php:52`                                                 |
| -99.7% |  -16.40ms | 0.5% → <0.1% |    16.5ms → 0.1ms |      150 → 54 |   0.1ms → 1.0µs | `Symfony\Component\Console\Formatter\OutputFormatter->applyCurrentStyle` | `./vendor/symfony/console/Formatter/OutputFormatter.php:241`                             |
| -99.5% |  -16.22ms | 0.5% → <0.1% |    16.3ms → 0.1ms |            16 |   1.0ms → 5.5µs | `Symfony\Component\Process\Process->readPipesForOutput`                  | `./vendor/symfony/process/Process.php:1402`                                              |
| -99.5% |  -15.50ms | 0.4% → <0.1% |    15.6ms → 0.1ms |             2 |  7.8ms → 41.5µs | `JsonSchema\Constraints\ObjectConstraint->validateElement`               | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/ObjectConstraint.php:93`  |
| -99.8% |  -15.48ms | 0.4% → <0.1% |   15.5ms → 29.9µs |             1 | 15.5ms → 29.9µs | `Symfony\Component\Console\Application->doRunCommand`                    | `./vendor/symfony/console/Application.php:990`                                           |
| -53.5% |  -14.95ms |  0.8% → 0.6% |   28.0ms → 13.0ms |       50 → 18 |   0.6ms → 0.7ms | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap`     | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`                             |
| -87.7% |  -14.33ms |  0.5% → 0.1% |    16.3ms → 2.0ms |       40 → 47 |  0.4ms → 42.7µs | `Symfony\Component\Process\Process->readPipes`                           | `./vendor/symfony/process/Process.php:1437`                                              |
| -14.6% |  -13.36ms |  2.6% → 3.6% |   91.6ms → 78.2ms |            41 |   2.2ms → 1.9ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`                  | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`                         |
| -99.3% |  -10.40ms | 0.3% → <0.1% |    10.5ms → 0.1ms |           178 |   0.1ms → 0.4µs | `Symfony\Component\Console\Command\Command->getAliases`                  | `./vendor/symfony/console/Command/Command.php:631`                                       |
| -99.2% |   -8.93ms | 0.3% → <0.1% |     9.0ms → 0.1ms |      100 → 36 |   0.1ms → 2.1µs | `Symfony\Component\Console\Color->unset`                                 | `./vendor/symfony/console/Color.php:94`                                                  |
| -42.9% |   -8.92ms |  0.6% → 0.5% |   20.8ms → 11.8ms |      100 → 36 |   0.2ms → 0.3ms | `Symfony\Component\Console\Color->apply`                                 | `./vendor/symfony/console/Color.php:70`                                                  |

###### Ours

| Change |     Delta |            % |            Time |   Calls |            Mean | Function                                                   | Location                                                       |
| -----: | --------: | -----------: | --------------: | ------: | --------------: | ---------------------------------------------------------- | -------------------------------------------------------------- |
| -96.7% | -147.04ms |  4.3% → 0.2% | 152.1ms → 5.1ms |      39 |   3.9ms → 0.1ms | `Composer\Util\Filesystem->findShortestPath`               | `./src/Composer/Util/Filesystem.php:442 → 466`                 |
| -99.8% | -129.04ms | 3.6% → <0.1% | 129.3ms → 0.2ms |       1 | 129.3ms → 0.2ms | `Composer\Command\ConfigCommand->configure`                | `./src/Composer/Command/ConfigCommand.php:84`                  |
| -91.7% |  -55.56ms |  1.7% → 0.2% |  60.6ms → 5.0ms |      40 |   1.5ms → 0.1ms | `Composer\Autoload\AutoloadGenerator->getPathCode`         | `./src/Composer/Autoload/AutoloadGenerator.php:735`            |
| -99.1% |  -43.04ms | 1.2% → <0.1% |  43.4ms → 0.4ms |       1 |  43.4ms → 0.4ms | `Composer\Command\DumpAutoloadCommand->execute`            | `./src/Composer/Command/DumpAutoloadCommand.php:57`            |
| -84.8% |  -32.49ms |  1.1% → 0.3% |  38.3ms → 5.8ms |     173 |  0.2ms → 33.6µs | `Composer\Util\Filesystem->normalizePath`                  | `./src/Composer/Util/Filesystem.php:574 → 599`                 |
| -89.9% |  -31.77ms |  1.0% → 0.2% |  35.4ms → 3.6ms |       1 |  35.4ms → 3.6ms | `Composer\Autoload\AutoloadGenerator->dump`                | `./src/Composer/Autoload/AutoloadGenerator.php:176`            |
| -98.4% |  -19.70ms | 0.6% → <0.1% |  20.0ms → 0.3ms |       7 |  2.9ms → 45.2µs | `Composer\Util\Filesystem->findShortestPathCode`           | `./src/Composer/Util/Filesystem.php:493 → 518`                 |
| -98.9% |  -17.92ms | 0.5% → <0.1% |  18.1ms → 0.2ms |      64 |   0.3ms → 3.1µs | `Composer\Config->setSourceOfConfigValue`                  | `./src/Composer/Config.php:487`                                |
| -99.8% |  -17.81ms | 0.5% → <0.1% | 17.8ms → 40.6µs |       2 |  8.9ms → 20.3µs | `Composer\Util\Filesystem->safeCopy`                       | `./src/Composer/Util/Filesystem.php:904 → 928`                 |
| -79.0% |  -16.48ms |  0.6% → 0.2% |  20.9ms → 4.4ms |      50 |   0.4ms → 0.1ms | `Composer\Config->get`                                     | `./src/Composer/Config.php:279`                                |
| -99.9% |  -16.21ms | 0.5% → <0.1% | 16.2ms → 19.4µs |       5 |   3.2ms → 3.9µs | `Composer\EventDispatcher\EventDispatcher->pushEvent`      | `./src/Composer/EventDispatcher/EventDispatcher.php:624 → 622` |
| -99.6% |  -15.48ms | 0.4% → <0.1% |  15.5ms → 0.1ms |       2 |  7.8ms → 28.3µs | `Composer\EventDispatcher\EventDispatcher->dispatchScript` | `./src/Composer/EventDispatcher/EventDispatcher.php:127`       |
| -99.9% |  -14.49ms | 0.4% → <0.1% | 14.5ms → 11.7µs |       1 | 14.5ms → 11.7µs | `include`                                                  | `./src/Composer/Package/CompletePackage.php:1`                 |
| -91.7% |  -12.41ms |  0.4% → 0.1% |  13.5ms → 1.1ms |       2 |   6.8ms → 0.6ms | `Composer\Factory->createComposer`                         | `./src/Composer/Factory.php:284 → 281`                         |
| -99.8% |  -11.35ms | 0.3% → <0.1% | 11.4ms → 17.3µs |       1 | 11.4ms → 17.3µs | `Composer\Package\Locker->__construct`                     | `./src/Composer/Package/Locker.php:65`                         |
| -96.7% |  -11.28ms | 0.3% → <0.1% |  11.7ms → 0.4ms |       1 |  11.7ms → 0.4ms | `Composer\Console\Application->__construct`                | `./src/Composer/Console/Application.php:91`                    |
| -89.1% |  -10.96ms |  0.3% → 0.1% |  12.3ms → 1.3ms |       8 |   1.5ms → 0.2ms | `Composer\Util\ProcessExecutor->doExecute`                 | `./src/Composer/Util/ProcessExecutor.php:167`                  |
| -99.2% |  -10.38ms | 0.3% → <0.1% |  10.5ms → 0.1ms | 54 → 22 |   0.2ms → 3.7µs | `Composer\IO\ConsoleIO->writeError`                        | `./src/Composer/IO/ConsoleIO.php:129`                          |
| -97.3% |  -10.17ms | 0.3% → <0.1% |  10.5ms → 0.3ms |       1 |  10.5ms → 0.3ms | `Composer\Factory::createOutput`                           | `./src/Composer/Factory.php:262 → 259`                         |
| -98.0% |   -9.33ms | 0.3% → <0.1% |   9.5ms → 0.2ms |       1 |   9.5ms → 0.2ms | `include`                                                  | `./src/Composer/Downloader/GitDownloader.php:1`                |

###### Standard library

| Change |     Delta |            % |             Time |         Calls |           Mean | Function              | Location         |
| -----: | --------: | -----------: | ---------------: | ------------: | -------------: | --------------------- | ---------------- |
| -92.5% | -102.99ms |  3.1% → 0.4% |  111.3ms → 8.3ms |            10 | 11.1ms → 0.8ms | `proc_open`           | `<unknown>`      |
| -34.5% |  -36.65ms |  3.0% → 3.2% | 106.3ms → 69.6ms |            18 |  5.9ms → 3.9ms | `stream_get_contents` | `<unknown>`      |
| -83.9% |  -36.50ms |  1.2% → 0.3% |   43.5ms → 7.0ms |           243 | 0.2ms → 28.8µs | `file_exists`         | `<unknown>`      |
| -94.5% |  -25.17ms |  0.7% → 0.1% |   26.6ms → 1.5ms |            31 | 0.9ms → 47.5µs | `array_map`           | `<unknown>`      |
| -74.4% |  -18.83ms |  0.7% → 0.3% |   25.3ms → 6.5ms |             1 | 25.3ms → 6.5ms | `openssl_x509_parse`  | `<unknown>`      |
| -88.0% |  -14.22ms |  0.5% → 0.1% |   16.2ms → 1.9ms |     132 → 100 | 0.1ms → 19.4µs | `preg_match_all`      | `<unknown>`      |
| -45.8% |  -13.44ms |  0.8% → 0.7% |  29.4ms → 15.9ms |         2,504 | 11.7µs → 6.4µs | `preg_match`          | `<unknown>`      |
| -92.4% |   -9.16ms | 0.3% → <0.1% |    9.9ms → 0.8ms |       35 → 37 | 0.3ms → 20.4µs | `stream_select`       | `<unknown>`      |
| -13.1% |   -6.26ms |  1.3% → 1.9% |  47.8ms → 41.5ms |           167 |  0.3ms → 0.2ms | `next`                | `FilterIterator` |
| -37.2% |   -4.99ms |         0.4% |   13.4ms → 8.4ms |            92 |          0.1ms | `array_filter`        | `<unknown>`      |
| -43.6% |   -4.08ms |  0.3% → 0.2% |    9.4ms → 5.3ms |       61 → 28 |          0.2ms | `fwrite`              | `<unknown>`      |
| -92.8% |   -3.52ms | 0.1% → <0.1% |    3.8ms → 0.3ms |            20 | 0.2ms → 13.8µs | `fopen`               | `<unknown>`      |
| -88.9% |   -2.91ms | 0.1% → <0.1% |    3.3ms → 0.4ms |       22 → 24 | 0.1ms → 15.1µs | `is_dir`              | `<unknown>`      |
| -99.9% |   -2.86ms | 0.1% → <0.1% |    2.9ms → 3.0µs |             1 |  2.9ms → 3.0µs | `exit`                | `<unknown>`      |
| -92.0% |   -2.78ms | 0.1% → <0.1% |    3.0ms → 0.2ms |            89 | 33.9µs → 2.7µs | `preg_split`          | `<unknown>`      |
| -85.2% |   -2.03ms | 0.1% → <0.1% |    2.4ms → 0.4ms |     785 → 753 |  3.0µs → 0.5µs | `strtr`               | `<unknown>`      |
| -99.3% |   -1.87ms | 0.1% → <0.1% |   1.9ms → 12.4µs |             4 |  0.5ms → 3.1µs | `php_uname`           | `<unknown>`      |
| -84.1% |   -1.83ms | 0.1% → <0.1% |    2.2ms → 0.3ms |            15 | 0.1ms → 23.0µs | `is_file`             | `<unknown>`      |
| -75.4% |   -1.64ms | 0.1% → <0.1% |    2.2ms → 0.5ms | 2,861 → 2,765 |  0.8µs → 0.2µs | `substr`              | `<unknown>`      |
| -68.3% |   -1.28ms | 0.1% → <0.1% |    1.9ms → 0.6ms |             4 |  0.5ms → 0.1ms | `mkdir`               | `<unknown>`      |

#### Total time

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in wall time spent within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |             % |              Time | Calls |              Mean | Function                                                         | Location                                                              |
| -------: | --------: | ------------: | ----------------: | ----: | ----------------: | ---------------------------------------------------------------- | --------------------------------------------------------------------- |
|   +16.2% | +132.49ms | 23.0% → 44.0% | 818.2ms → 950.7ms |     1 | 818.2ms → 950.7ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`        | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|   +16.5% |  +92.56ms | 15.8% → 30.3% | 561.9ms → 654.5ms |    41 |   13.7ms → 16.0ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`               | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`     |
|   +13.6% |  +92.48ms | 19.1% → 35.8% | 681.4ms → 773.8ms |    41 |   16.6ms → 18.9ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`          | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`      |
|  +137.3% |  +73.55ms |   1.5% → 5.9% |  53.6ms → 127.1ms |     1 |  53.6ms → 127.1ms | `Composer\Factory::createConfig`                                 | `./src/Composer/Factory.php:165`                                      |
|  +155.6% |  +69.80ms |   1.3% → 5.3% |  44.8ms → 114.6ms |    67 |     0.7ms → 1.7ms | `Symfony\Component\Console\Input\InputDefinition->setDefinition` | `./vendor/symfony/console/Input/InputDefinition.php:50`               |
|   +13.9% |  +63.55ms | 12.9% → 24.2% | 458.6ms → 522.2ms | 1,869 |     0.2ms → 0.3ms | `Composer\ClassMapGenerator\PhpFileCleaner->match`               | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`    |
|  +125.3% |  +60.00ms |   1.3% → 5.0% |  47.9ms → 107.9ms |    68 |     0.7ms → 1.6ms | `Symfony\Component\Console\Input\InputDefinition->setOptions`    | `./vendor/symfony/console/Input/InputDefinition.php:206`              |
|   +93.1% |  +49.18ms |   1.5% → 4.7% |  52.8ms → 102.0ms |    69 |     0.8ms → 1.5ms | `Symfony\Component\Console\Input\InputDefinition->addOptions`    | `./vendor/symfony/console/Input/InputDefinition.php:219`              |
|  +119.0% |  +49.02ms |   1.2% → 4.2% |   41.2ms → 90.2ms |    30 |     1.4ms → 3.0ms | `Symfony\Component\Console\Command\Command->setDefinition`       | `./vendor/symfony/console/Command/Command.php:384`                    |
|  +151.3% |  +37.05ms |   0.7% → 2.8% |   24.5ms → 61.5ms |     5 |    4.9ms → 12.3ms | `Composer\EventDispatcher\EventDispatcher->doDispatch`           | `./src/Composer/EventDispatcher/EventDispatcher.php:179`              |
|  +151.8% |  +36.88ms |   0.7% → 2.8% |   24.3ms → 61.2ms |     3 |    8.1ms → 20.4ms | `Composer\EventDispatcher\EventDispatcher->dispatch`             | `./src/Composer/EventDispatcher/EventDispatcher.php:106`              |
|  +147.0% |  +36.73ms |   0.7% → 2.9% |   25.0ms → 61.7ms |     1 |   25.0ms → 61.7ms | `Symfony\Component\Console\Terminal->getHeight`                  | `./vendor/symfony/console/Terminal.php:44`                            |
|  +515.6% |  +35.32ms |   0.2% → 2.0% |    6.9ms → 42.2ms |     2 |    3.4ms → 21.1ms | `Composer\Factory::useXdg`                                       | `./src/Composer/Factory.php:681 → 703`                                |
|    +7.0% |  +31.89ms | 12.8% → 22.6% | 455.8ms → 487.7ms | 2,084 |             0.2ms | `Composer\Pcre\Preg::isMatchStrictGroups`                        | `./vendor/composer/pcre/src/Preg.php:304`                             |
|   +35.6% |  +29.74ms |   2.3% → 5.2% |  83.5ms → 113.2ms |   213 |     0.4ms → 0.5ms | `Composer\Console\Input\InputOption->__construct`                | `./src/Composer/Console/Input/InputOption.php:46`                     |
| +6483.4% |  +29.38ms |  <0.1% → 1.4% |    0.5ms → 29.8ms |     1 |    0.5ms → 29.8ms | `Composer\Command\BumpCommand->configure`                        | `./src/Composer/Command/BumpCommand.php:41`                           |
|  +185.7% |  +27.02ms |   0.4% → 1.9% |   14.6ms → 41.6ms |     1 |   14.6ms → 41.6ms | `Composer\Factory::getHomeDir`                                   | `./src/Composer/Factory.php:58`                                       |
|  +373.6% |  +23.23ms |   0.2% → 1.4% |    6.2ms → 29.4ms |    37 |     0.2ms → 0.8ms | `Symfony\Component\Console\Input\InputDefinition->__construct`   | `./vendor/symfony/console/Input/InputDefinition.php:42`               |
|   +72.3% |  +21.81ms |   0.8% → 2.4% |   30.2ms → 52.0ms |    50 |     0.6ms → 1.0ms | `Composer\Config->get`                                           | `./src/Composer/Config.php:279`                                       |
|   +52.7% |  +21.71ms |   1.2% → 2.9% |   41.2ms → 62.9ms |    15 |     2.7ms → 4.2ms | `Composer\Util\Silencer::call`                                   | `./src/Composer/Util/Silencer.php:63`                                 |

###### Third-party

|   Change |     Delta |             % |              Time | Calls |              Mean | Function                                                                   | Location                                                              |
| -------: | --------: | ------------: | ----------------: | ----: | ----------------: | -------------------------------------------------------------------------- | --------------------------------------------------------------------- |
|   +16.2% | +132.49ms | 23.0% → 44.0% | 818.2ms → 950.7ms |     1 | 818.2ms → 950.7ms | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`                  | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|   +16.5% |  +92.56ms | 15.8% → 30.3% | 561.9ms → 654.5ms |    41 |   13.7ms → 16.0ms | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                         | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`     |
|   +13.6% |  +92.48ms | 19.1% → 35.8% | 681.4ms → 773.8ms |    41 |   16.6ms → 18.9ms | `Composer\ClassMapGenerator\PhpFileParser::findClasses`                    | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`      |
|  +155.6% |  +69.80ms |   1.3% → 5.3% |  44.8ms → 114.6ms |    67 |     0.7ms → 1.7ms | `Symfony\Component\Console\Input\InputDefinition->setDefinition`           | `./vendor/symfony/console/Input/InputDefinition.php:50`               |
|   +13.9% |  +63.55ms | 12.9% → 24.2% | 458.6ms → 522.2ms | 1,869 |     0.2ms → 0.3ms | `Composer\ClassMapGenerator\PhpFileCleaner->match`                         | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`    |
|  +125.3% |  +60.00ms |   1.3% → 5.0% |  47.9ms → 107.9ms |    68 |     0.7ms → 1.6ms | `Symfony\Component\Console\Input\InputDefinition->setOptions`              | `./vendor/symfony/console/Input/InputDefinition.php:206`              |
|   +93.1% |  +49.18ms |   1.5% → 4.7% |  52.8ms → 102.0ms |    69 |     0.8ms → 1.5ms | `Symfony\Component\Console\Input\InputDefinition->addOptions`              | `./vendor/symfony/console/Input/InputDefinition.php:219`              |
|  +119.0% |  +49.02ms |   1.2% → 4.2% |   41.2ms → 90.2ms |    30 |     1.4ms → 3.0ms | `Symfony\Component\Console\Command\Command->setDefinition`                 | `./vendor/symfony/console/Command/Command.php:384`                    |
|  +147.0% |  +36.73ms |   0.7% → 2.9% |   25.0ms → 61.7ms |     1 |   25.0ms → 61.7ms | `Symfony\Component\Console\Terminal->getHeight`                            | `./vendor/symfony/console/Terminal.php:44`                            |
|    +7.0% |  +31.89ms | 12.8% → 22.6% | 455.8ms → 487.7ms | 2,084 |             0.2ms | `Composer\Pcre\Preg::isMatchStrictGroups`                                  | `./vendor/composer/pcre/src/Preg.php:304`                             |
|  +373.6% |  +23.23ms |   0.2% → 1.4% |    6.2ms → 29.4ms |    37 |     0.2ms → 0.8ms | `Symfony\Component\Console\Input\InputDefinition->__construct`             | `./vendor/symfony/console/Input/InputDefinition.php:42`               |
| +1582.7% |  +21.01ms |  <0.1% → 1.0% |    1.3ms → 22.3ms |    44 |    30.2µs → 0.5ms | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current`    | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`  |
|  +120.5% |  +18.45ms |   0.4% → 1.6% |   15.3ms → 33.8ms |     3 |    5.1ms → 11.3ms | `Symfony\Component\Console\Application->getDefinition`                     | `./vendor/symfony/console/Application.php:343`                        |
|  +107.4% |  +16.03ms |   0.4% → 1.4% |   14.9ms → 31.0ms |     1 |   14.9ms → 31.0ms | `Symfony\Component\Console\Application->getDefaultInputDefinition`         | `./vendor/symfony/console/Application.php:1097`                       |
| +2308.7% |  +12.99ms |  <0.1% → 0.6% |    0.6ms → 13.6ms |    41 |    13.7µs → 0.3ms | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`         | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`      |
|  +228.6% |  +12.62ms |   0.2% → 0.8% |    5.5ms → 18.1ms |    34 |     0.2ms → 0.5ms | `Symfony\Component\Console\Application->add`                               | `./vendor/symfony/console/Application.php:523`                        |
| +2818.3% |  +11.70ms |  <0.1% → 0.6% |    0.4ms → 12.1ms |    82 |     5.1µs → 0.1ms | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator->isAccepted` | `./vendor/symfony/finder/Iterator/MultiplePcreFilterIterator.php:56`  |
|   +51.6% |  +10.27ms |   0.6% → 1.4% |   19.9ms → 30.2ms |     1 |   19.9ms → 30.2ms | `Symfony\Component\Console\Application->getDefaultCommands`                | `./vendor/symfony/console/Application.php:1115`                       |
|  +264.1% |  +10.13ms |   0.1% → 0.6% |    3.8ms → 14.0ms |     1 |    3.8ms → 14.0ms | `Symfony\Component\Console\Command\HelpCommand->configure`                 | `./vendor/symfony/console/Command/HelpCommand.php:35`                 |
|  +129.5% |   +5.86ms |   0.1% → 0.5% |    4.5ms → 10.4ms |    41 |     0.1ms → 0.3ms | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath`              | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |

###### Ours

|    Change |    Delta |            % |             Time | Calls |             Mean | Function                                                  | Location                                                       |
| --------: | -------: | -----------: | ---------------: | ----: | ---------------: | --------------------------------------------------------- | -------------------------------------------------------------- |
|   +137.3% | +73.55ms |  1.5% → 5.9% | 53.6ms → 127.1ms |     1 | 53.6ms → 127.1ms | `Composer\Factory::createConfig`                          | `./src/Composer/Factory.php:165`                               |
|   +151.3% | +37.05ms |  0.7% → 2.8% |  24.5ms → 61.5ms |     5 |   4.9ms → 12.3ms | `Composer\EventDispatcher\EventDispatcher->doDispatch`    | `./src/Composer/EventDispatcher/EventDispatcher.php:179`       |
|   +151.8% | +36.88ms |  0.7% → 2.8% |  24.3ms → 61.2ms |     3 |   8.1ms → 20.4ms | `Composer\EventDispatcher\EventDispatcher->dispatch`      | `./src/Composer/EventDispatcher/EventDispatcher.php:106`       |
|   +515.6% | +35.32ms |  0.2% → 2.0% |   6.9ms → 42.2ms |     2 |   3.4ms → 21.1ms | `Composer\Factory::useXdg`                                | `./src/Composer/Factory.php:681 → 703`                         |
|    +35.6% | +29.74ms |  2.3% → 5.2% | 83.5ms → 113.2ms |   213 |    0.4ms → 0.5ms | `Composer\Console\Input\InputOption->__construct`         | `./src/Composer/Console/Input/InputOption.php:46`              |
|  +6483.4% | +29.38ms | <0.1% → 1.4% |   0.5ms → 29.8ms |     1 |   0.5ms → 29.8ms | `Composer\Command\BumpCommand->configure`                 | `./src/Composer/Command/BumpCommand.php:41`                    |
|   +185.7% | +27.02ms |  0.4% → 1.9% |  14.6ms → 41.6ms |     1 |  14.6ms → 41.6ms | `Composer\Factory::getHomeDir`                            | `./src/Composer/Factory.php:58`                                |
|    +72.3% | +21.81ms |  0.8% → 2.4% |  30.2ms → 52.0ms |    50 |    0.6ms → 1.0ms | `Composer\Config->get`                                    | `./src/Composer/Config.php:279`                                |
|    +52.7% | +21.71ms |  1.2% → 2.9% |  41.2ms → 62.9ms |    15 |    2.7ms → 4.2ms | `Composer\Util\Silencer::call`                            | `./src/Composer/Util/Silencer.php:63`                          |
|  +3371.0% | +21.29ms | <0.1% → 1.0% |   0.6ms → 21.9ms |     9 |    0.1ms → 2.4ms | `Composer\Json\JsonFile->__construct`                     | `./src/Composer/Json/JsonFile.php:64`                          |
|    +86.2% | +21.11ms |  0.7% → 2.1% |  24.5ms → 45.6ms |     1 |  24.5ms → 45.6ms | `Composer\Command\InstallCommand->configure`              | `./src/Composer/Command/InstallCommand.php:38`                 |
|  +9323.3% | +21.00ms | <0.1% → 1.0% |   0.2ms → 21.2ms |     5 |   45.1µs → 4.2ms | `Composer\EventDispatcher\EventDispatcher->getListeners`  | `./src/Composer/EventDispatcher/EventDispatcher.php:535 → 533` |
|   +304.2% | +20.00ms |  0.2% → 1.2% |   6.6ms → 26.6ms |     1 |   6.6ms → 26.6ms | `Composer\Factory::getCacheDir`                           | `./src/Composer/Factory.php:99`                                |
|   +120.6% | +18.46ms |  0.4% → 1.6% |  15.3ms → 33.8ms |     1 |  15.3ms → 33.8ms | `Composer\Console\Application->getDefaultInputDefinition` | `./src/Composer/Console/Application.php:656 → 652`             |
|  +1493.0% | +18.06ms | <0.1% → 0.9% |   1.2ms → 19.3ms |    23 |    0.1ms → 0.8ms | `Composer\Config->getComposerEnv`                         | `./src/Composer/Config.php:561 → 560`                          |
|   +334.0% | +18.00ms |  0.2% → 1.1% |   5.4ms → 23.4ms |    25 |    0.2ms → 0.9ms | `Composer\Util\Platform::expandPath`                      | `./src/Composer/Util/Platform.php:96 → 97`                     |
| +32965.9% | +16.54ms | <0.1% → 0.8% |   0.1ms → 16.6ms |     1 |   0.1ms → 16.6ms | `Composer\Installer\PluginInstaller->__construct`         | `./src/Composer/Installer/PluginInstaller.php:33`              |
|  +4436.3% | +16.27ms | <0.1% → 0.8% |   0.4ms → 16.6ms |     2 |    0.2ms → 8.3ms | `Composer\Installer\LibraryInstaller->__construct`        | `./src/Composer/Installer/LibraryInstaller.php:56`             |
|    +76.8% | +14.87ms |  0.5% → 1.6% |  19.4ms → 34.2ms |     1 |  19.4ms → 34.2ms | `Composer\Factory->createDefaultInstallers`               | `./src/Composer/Factory.php:582`                               |
|  +1209.8% | +14.48ms | <0.1% → 0.7% |   1.2ms → 15.7ms |     1 |   1.2ms → 15.7ms | `Composer\Command\ReinstallCommand->configure`            | `./src/Composer/Command/ReinstallCommand.php:37`               |

###### Standard library

|    Change |    Delta |            % |            Time |   Calls |           Mean | Function                | Location                     |
| --------: | -------: | -----------: | --------------: | ------: | -------------: | ----------------------- | ---------------------------- |
|    +27.8% | +17.97ms |  1.8% → 3.8% | 64.7ms → 82.6ms |     167 |  0.4ms → 0.5ms | `next`                  | `FilterIterator`             |
|  +1558.6% | +12.62ms | <0.1% → 0.6% |  0.8ms → 13.4ms |       7 |  0.1ms → 1.9ms | `rewind`                | `FilterIterator`             |
|    +75.7% | +10.09ms |  0.4% → 1.1% | 13.3ms → 23.4ms |      41 |  0.3ms → 0.6ms | `php_strip_whitespace`  | `<unknown>`                  |
|    +59.1% |  +6.15ms |  0.3% → 0.8% | 10.4ms → 16.6ms |       9 |  1.2ms → 1.8ms | `file_put_contents`     | `<unknown>`                  |
|   +408.9% |  +4.71ms | <0.1% → 0.3% |   1.2ms → 5.9ms |   1 → 3 |  1.2ms → 2.0ms | `usleep`                | `<unknown>`                  |
|   +173.5% |  +3.45ms |  0.1% → 0.3% |   2.0ms → 5.4ms |      13 |  0.2ms → 0.4ms | `file_get_contents`     | `<unknown>`                  |
|   +379.6% |  +2.70ms | <0.1% → 0.2% |   0.7ms → 3.4ms |     273 | 2.6µs → 12.5µs | `preg_replace_callback` | `<unknown>`                  |
|   +581.6% |  +0.56ms |        <0.1% |   0.1ms → 0.7ms |      48 | 2.0µs → 13.6µs | `str_replace`           | `<unknown>`                  |
|   +151.1% |  +0.29ms |        <0.1% |   0.2ms → 0.5ms |       3 |  0.1ms → 0.2ms | `getChildren`           | `RecursiveDirectoryIterator` |
|   +108.4% |  +0.26ms |        <0.1% |   0.2ms → 0.5ms |       4 |          0.1ms | `__construct`           | `RecursiveDirectoryIterator` |
|   +568.2% |  +0.26ms |        <0.1% |  45.0µs → 0.3ms |     293 |  0.2µs → 1.0µs | `current`               | `IteratorIterator`           |
|    +64.2% |  +0.21ms |        <0.1% |   0.3ms → 0.5ms |   1,108 |  0.3µs → 0.5µs | `strpos`                | `<unknown>`                  |
| +12492.7% |  +0.05ms |        <0.1% |   0.4µs → 0.1ms |       4 | 0.1µs → 12.9µs | `getSubPath`            | `RecursiveDirectoryIterator` |
|    +32.5% | +44.71µs |        <0.1% |   0.1ms → 0.2ms | 68 → 36 |  2.0µs → 5.1µs | `filter_var`            | `<unknown>`                  |
|   +222.7% | +42.66µs |        <0.1% |  19.2µs → 0.1ms |     126 |  0.2µs → 0.5µs | `key`                   | `IteratorIterator`           |
|    +29.4% | +31.62µs |        <0.1% |           0.1ms |      44 |  2.4µs → 3.2µs | `next`                  | `DirectoryIterator`          |
|    +11.9% | +18.95µs |        <0.1% |           0.2ms |     450 |          0.4µs | `strrpos`               | `<unknown>`                  |
|     +8.5% | +13.28µs |        <0.1% |           0.2ms |      86 |  1.8µs → 2.0µs | `var_export`            | `<unknown>`                  |
|     +3.7% |  +7.31µs |        <0.1% |           0.2ms | 26 → 34 |  7.5µs → 6.0µs | `proc_get_status`       | `<unknown>`                  |
|     +8.3% |  +6.55µs |        <0.1% |           0.1ms |      42 |  1.9µs → 2.0µs | `pathinfo`              | `<unknown>`                  |

##### Improvements

Functions with the largest decrease in wall time spent within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time | Calls |              Mean | Function                                              | Location                                                                                |
| -----: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------------------------------------------- | --------------------------------------------------------------------------------------- |
| -39.4% |   -1.404s |        100.0% |     3.56s → 2.16s |     — |                 — | `{main}`                                              | `./bin/composer:1`                                                                      |
| -38.3% |   -1.322s | 96.8% → 98.5% |     3.45s → 2.13s |     1 |     3.45s → 2.13s | `Composer\Console\Application->run`                   | `./src/Composer/Console/Application.php:142`                                            |
| -38.3% |   -1.306s | 95.5% → 97.2% |     3.41s → 2.10s |     1 |     3.41s → 2.10s | `Symfony\Component\Console\Application->run`          | `./vendor/symfony/console/Application.php:137`                                          |
| -37.8% |   -1.229s | 91.2% → 93.5% |     3.25s → 2.02s |     1 |     3.25s → 2.02s | `Composer\Console\Application->doRun`                 | `./src/Composer/Console/Application.php:151`                                            |
| -40.9% |   -1.095s | 75.1% → 73.3% |     2.68s → 1.58s |     1 |     2.68s → 1.58s | `Symfony\Component\Console\Application->doRun`        | `./vendor/symfony/console/Application.php:220`                                          |
| -41.4% |   -1.093s | 74.0% → 71.5% |     2.64s → 1.55s |     1 |     2.64s → 1.55s | `Symfony\Component\Console\Application->doRunCommand` | `./vendor/symfony/console/Application.php:990`                                          |
| -41.1% |   -1.077s | 73.6% → 71.5% |     2.62s → 1.55s |     1 |     2.62s → 1.55s | `Symfony\Component\Console\Command\Command->run`      | `./vendor/symfony/console/Command/Command.php:250`                                      |
| -65.1% | -759.34ms | 32.7% → 18.8% |   1.17s → 406.9ms |     2 | 583.1ms → 203.5ms | `Composer\Factory->createComposer`                    | `./src/Composer/Factory.php:284 → 281`                                                  |
| -63.6% | -750.69ms | 33.1% → 19.9% |   1.18s → 428.9ms |     1 |   1.18s → 428.9ms | `Composer\Command\BaseCommand->tryComposer`           | `./src/Composer/Command/BaseCommand.php:122`                                            |
| -63.6% | -750.68ms | 33.1% → 19.9% |   1.18s → 428.9ms |     1 |   1.18s → 428.9ms | `Composer\Console\Application->getComposer`           | `./src/Composer/Console/Application.php:539 → 535`                                      |
| -63.6% | -750.65ms | 33.1% → 19.8% |   1.18s → 428.8ms |     1 |   1.18s → 428.8ms | `Composer\Factory::create`                            | `./src/Composer/Factory.php:617`                                                        |
| -57.4% | -682.89ms | 33.4% → 23.5% |   1.19s → 507.3ms |     1 |   1.19s → 507.3ms | `Composer\Command\BaseCommand->initialize`            | `./src/Composer/Command/BaseCommand.php:221`                                            |
| -59.5% | -411.03ms | 19.4% → 13.0% | 691.0ms → 280.0ms |   230 |     3.0ms → 1.2ms | `Composer\Autoload\ClassLoader->loadClass`            | `./vendor/composer/ClassLoader.php:423`                                                 |
| -82.1% | -382.27ms |  13.1% → 3.9% |  465.9ms → 83.6ms |     1 |  465.9ms → 83.6ms | `Composer\Json\JsonFile->validateSchema`              | `./src/Composer/Json/JsonFile.php:201`                                                  |
| -27.1% | -381.23ms | 39.4% → 47.4% |     1.41s → 1.02s |     1 |     1.41s → 1.02s | `Composer\Command\DumpAutoloadCommand->execute`       | `./src/Composer/Command/DumpAutoloadCommand.php:57`                                     |
| -81.9% | -378.53ms |  13.0% → 3.9% |  462.1ms → 83.5ms |     1 |  462.1ms → 83.5ms | `Composer\Json\JsonFile::validateJsonSchema`          | `./src/Composer/Json/JsonFile.php:227`                                                  |
| -93.1% | -342.44ms |  10.3% → 1.2% |  367.9ms → 25.4ms |    40 |     9.2ms → 0.6ms | `Composer\Autoload\AutoloadGenerator->getPathCode`    | `./src/Composer/Autoload/AutoloadGenerator.php:735`                                     |
| -81.7% | -342.38ms |  11.8% → 3.5% |  419.0ms → 76.6ms |     1 |  419.0ms → 76.6ms | `JsonSchema\Validator->check`                         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                    |
| -81.7% | -341.24ms |  11.7% → 3.5% |  417.9ms → 76.6ms |     1 |  417.9ms → 76.6ms | `JsonSchema\Validator->validate`                      | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`                    |
| -82.0% | -340.78ms |  11.7% → 3.5% |  415.4ms → 74.6ms |     1 |  415.4ms → 74.6ms | `JsonSchema\Constraints\SchemaConstraint->check`      | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |

###### Third-party

| Change |     Delta |             % |              Time |         Calls |              Mean | Function                                              | Location                                                                                |
| -----: | --------: | ------------: | ----------------: | ------------: | ----------------: | ----------------------------------------------------- | --------------------------------------------------------------------------------------- |
| -38.3% |   -1.306s | 95.5% → 97.2% |     3.41s → 2.10s |             1 |     3.41s → 2.10s | `Symfony\Component\Console\Application->run`          | `./vendor/symfony/console/Application.php:137`                                          |
| -40.9% |   -1.095s | 75.1% → 73.3% |     2.68s → 1.58s |             1 |     2.68s → 1.58s | `Symfony\Component\Console\Application->doRun`        | `./vendor/symfony/console/Application.php:220`                                          |
| -41.4% |   -1.093s | 74.0% → 71.5% |     2.64s → 1.55s |             1 |     2.64s → 1.55s | `Symfony\Component\Console\Application->doRunCommand` | `./vendor/symfony/console/Application.php:990`                                          |
| -41.1% |   -1.077s | 73.6% → 71.5% |     2.62s → 1.55s |             1 |     2.62s → 1.55s | `Symfony\Component\Console\Command\Command->run`      | `./vendor/symfony/console/Command/Command.php:250`                                      |
| -59.5% | -411.03ms | 19.4% → 13.0% | 691.0ms → 280.0ms |           230 |     3.0ms → 1.2ms | `Composer\Autoload\ClassLoader->loadClass`            | `./vendor/composer/ClassLoader.php:423`                                                 |
| -81.7% | -342.38ms |  11.8% → 3.5% |  419.0ms → 76.6ms |             1 |  419.0ms → 76.6ms | `JsonSchema\Validator->check`                         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                    |
| -81.7% | -341.24ms |  11.7% → 3.5% |  417.9ms → 76.6ms |             1 |  417.9ms → 76.6ms | `JsonSchema\Validator->validate`                      | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`                    |
| -82.0% | -340.78ms |  11.7% → 3.5% |  415.4ms → 74.6ms |             1 |  415.4ms → 74.6ms | `JsonSchema\Constraints\SchemaConstraint->check`      | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
| -82.0% | -338.78ms |  11.6% → 3.5% |  413.4ms → 74.6ms |            45 |     9.2ms → 1.7ms | `JsonSchema\Constraints\Constraint->checkUndefined`   | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`      |
| -61.8% | -291.83ms |  13.2% → 8.3% | 471.9ms → 180.0ms |           229 |     2.1ms → 0.8ms | `(anonymous)`                                         | `./vendor/composer/ClassLoader.php:575`                                                 |
| -84.6% | -203.74ms |   6.8% → 1.7% |  240.7ms → 37.0ms |            53 |     4.5ms → 0.7ms | `JsonSchema\SchemaStorage->resolveRefSchema`          | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`               |
| -84.9% | -203.08ms |   6.7% → 1.7% |  239.3ms → 36.2ms |             5 |    47.9ms → 7.2ms | `JsonSchema\SchemaStorage->resolveRef`                | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:124`               |
| -84.9% | -202.51ms |   6.7% → 1.7% |  238.5ms → 36.0ms |             6 |    39.8ms → 6.0ms | `JsonSchema\SchemaStorage->getSchema`                 | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112`               |
| -84.5% | -202.51ms |   6.7% → 1.7% |  239.8ms → 37.3ms |             2 |  119.9ms → 18.6ms | `JsonSchema\SchemaStorage->addSchema`                 | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`                |
| -85.5% | -202.20ms |   6.6% → 1.6% |  236.4ms → 34.2ms | 1,056 → 1,061 |    0.2ms → 32.2µs | `JsonSchema\SchemaStorage->expandRefs`                | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`                |
| -77.5% | -107.89ms |   3.9% → 1.4% |  139.2ms → 31.3ms |             8 |    17.4ms → 3.9ms | `Symfony\Component\Process\Process->run`              | `./vendor/symfony/process/Process.php:251`                                              |
| -90.3% | -102.05ms |   3.2% → 0.5% |  113.0ms → 10.9ms |             1 |  113.0ms → 10.9ms | `Symfony\Component\Console\Terminal->getWidth`        | `./vendor/symfony/console/Terminal.php:25`                                              |
| -86.4% |  -96.06ms |   3.1% → 0.7% |  111.2ms → 15.2ms |             8 |    13.9ms → 1.9ms | `Symfony\Component\Process\Process->start`            | `./vendor/symfony/process/Process.php:298`                                              |
| -59.7% |  -94.48ms |   4.4% → 3.0% |  158.2ms → 63.7ms |           230 |     0.7ms → 0.3ms | `Composer\Autoload\ClassLoader->findFile`             | `./vendor/composer/ClassLoader.php:442`                                                 |
| -18.9% |  -92.86ms | 13.8% → 18.4% | 491.3ms → 398.5ms |             3 | 163.8ms → 132.8ms | `Symfony\Component\Console\Application->find`         | `./vendor/symfony/console/Application.php:671`                                          |

###### Ours

| Change |     Delta |             % |             Time | Calls |              Mean | Function                                                | Location                                                 |
| -----: | --------: | ------------: | ---------------: | ----: | ----------------: | ------------------------------------------------------- | -------------------------------------------------------- |
| -39.4% |   -1.404s |        100.0% |    3.56s → 2.16s |     — |                 — | `{main}`                                                | `./bin/composer:1`                                       |
| -38.3% |   -1.322s | 96.8% → 98.5% |    3.45s → 2.13s |     1 |     3.45s → 2.13s | `Composer\Console\Application->run`                     | `./src/Composer/Console/Application.php:142`             |
| -37.8% |   -1.229s | 91.2% → 93.5% |    3.25s → 2.02s |     1 |     3.25s → 2.02s | `Composer\Console\Application->doRun`                   | `./src/Composer/Console/Application.php:151`             |
| -65.1% | -759.34ms | 32.7% → 18.8% |  1.17s → 406.9ms |     2 | 583.1ms → 203.5ms | `Composer\Factory->createComposer`                      | `./src/Composer/Factory.php:284 → 281`                   |
| -63.6% | -750.69ms | 33.1% → 19.9% |  1.18s → 428.9ms |     1 |   1.18s → 428.9ms | `Composer\Command\BaseCommand->tryComposer`             | `./src/Composer/Command/BaseCommand.php:122`             |
| -63.6% | -750.68ms | 33.1% → 19.9% |  1.18s → 428.9ms |     1 |   1.18s → 428.9ms | `Composer\Console\Application->getComposer`             | `./src/Composer/Console/Application.php:539 → 535`       |
| -63.6% | -750.65ms | 33.1% → 19.8% |  1.18s → 428.8ms |     1 |   1.18s → 428.8ms | `Composer\Factory::create`                              | `./src/Composer/Factory.php:617`                         |
| -57.4% | -682.89ms | 33.4% → 23.5% |  1.19s → 507.3ms |     1 |   1.19s → 507.3ms | `Composer\Command\BaseCommand->initialize`              | `./src/Composer/Command/BaseCommand.php:221`             |
| -82.1% | -382.27ms |  13.1% → 3.9% | 465.9ms → 83.6ms |     1 |  465.9ms → 83.6ms | `Composer\Json\JsonFile->validateSchema`                | `./src/Composer/Json/JsonFile.php:201`                   |
| -27.1% | -381.23ms | 39.4% → 47.4% |    1.41s → 1.02s |     1 |     1.41s → 1.02s | `Composer\Command\DumpAutoloadCommand->execute`         | `./src/Composer/Command/DumpAutoloadCommand.php:57`      |
| -81.9% | -378.53ms |  13.0% → 3.9% | 462.1ms → 83.5ms |     1 |  462.1ms → 83.5ms | `Composer\Json\JsonFile::validateJsonSchema`            | `./src/Composer/Json/JsonFile.php:227`                   |
| -93.1% | -342.44ms |  10.3% → 1.2% | 367.9ms → 25.4ms |    40 |     9.2ms → 0.6ms | `Composer\Autoload\AutoloadGenerator->getPathCode`      | `./src/Composer/Autoload/AutoloadGenerator.php:735`      |
| -24.6% | -332.38ms | 37.8% → 47.1% |    1.35s → 1.02s |     1 |     1.35s → 1.02s | `Composer\Autoload\AutoloadGenerator->dump`             | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
| -93.8% | -209.96ms |   6.3% → 0.6% | 223.9ms → 13.9ms |    39 |     5.7ms → 0.4ms | `Composer\Util\Filesystem->findShortestPath`            | `./src/Composer/Util/Filesystem.php:442 → 466`           |
| -75.4% | -205.15ms |   7.6% → 3.1% | 272.1ms → 67.0ms |     1 |  272.1ms → 67.0ms | `Composer\Package\Loader\RootPackageLoader->load`       | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
| -77.9% | -167.90ms |   6.0% → 2.2% | 215.7ms → 47.8ms |     1 |  215.7ms → 47.8ms | `Composer\Package\Version\VersionGuesser->guessVersion` | `./src/Composer/Package/Version/VersionGuesser.php:66`   |
| -79.6% | -162.06ms |   5.7% → 1.9% | 203.7ms → 41.6ms |     8 |    25.5ms → 5.2ms | `Composer\Util\ProcessExecutor->execute`                | `./src/Composer/Util/ProcessExecutor.php:80`             |
| -79.6% | -161.83ms |   5.7% → 1.9% | 203.4ms → 41.6ms |     8 |    25.4ms → 5.2ms | `Composer\Util\ProcessExecutor->doExecute`              | `./src/Composer/Util/ProcessExecutor.php:167`            |
| -86.5% | -150.47ms |   4.9% → 1.1% | 174.0ms → 23.5ms |     1 |  174.0ms → 23.5ms | `Composer\Command\ConfigCommand->configure`             | `./src/Composer/Command/ConfigCommand.php:84`            |
| -79.0% | -150.02ms |   5.3% → 1.8% | 190.0ms → 39.9ms |     8 |    23.7ms → 5.0ms | `Composer\Util\ProcessExecutor->runProcess`             | `./src/Composer/Util/ProcessExecutor.php:110`            |

###### Standard library

| Change |     Delta |            % |             Time |         Calls |           Mean | Function              | Location    |
| -----: | --------: | -----------: | ---------------: | ------------: | -------------: | --------------------- | ----------- |
| -92.5% | -102.99ms |  3.1% → 0.4% |  111.3ms → 8.3ms |            10 | 11.1ms → 0.8ms | `proc_open`           | `<unknown>` |
| -34.5% |  -36.65ms |  3.0% → 3.2% | 106.3ms → 69.6ms |            18 |  5.9ms → 3.9ms | `stream_get_contents` | `<unknown>` |
| -83.9% |  -36.50ms |  1.2% → 0.3% |   43.5ms → 7.0ms |           243 | 0.2ms → 28.8µs | `file_exists`         | `<unknown>` |
| -88.1% |  -32.10ms |  1.0% → 0.2% |   36.4ms → 4.3ms |            31 |  1.2ms → 0.1ms | `array_map`           | `<unknown>` |
| -74.4% |  -18.83ms |  0.7% → 0.3% |   25.3ms → 6.5ms |             1 | 25.3ms → 6.5ms | `openssl_x509_parse`  | `<unknown>` |
| -88.0% |  -14.22ms |  0.5% → 0.1% |   16.2ms → 1.9ms |     132 → 100 | 0.1ms → 19.4µs | `preg_match_all`      | `<unknown>` |
| -45.8% |  -13.44ms |  0.8% → 0.7% |  29.4ms → 15.9ms |         2,504 | 11.7µs → 6.4µs | `preg_match`          | `<unknown>` |
| -92.4% |   -9.16ms | 0.3% → <0.1% |    9.9ms → 0.8ms |       35 → 37 | 0.3ms → 20.4µs | `stream_select`       | `<unknown>` |
| -37.1% |   -4.99ms |         0.4% |   13.4ms → 8.5ms |            92 |          0.1ms | `array_filter`        | `<unknown>` |
| -43.6% |   -4.08ms |  0.3% → 0.2% |    9.4ms → 5.3ms |       61 → 28 |          0.2ms | `fwrite`              | `<unknown>` |
| -92.8% |   -3.52ms | 0.1% → <0.1% |    3.8ms → 0.3ms |            20 | 0.2ms → 13.8µs | `fopen`               | `<unknown>` |
| -88.9% |   -2.91ms | 0.1% → <0.1% |    3.3ms → 0.4ms |       22 → 24 | 0.1ms → 15.1µs | `is_dir`              | `<unknown>` |
| -99.9% |   -2.86ms | 0.1% → <0.1% |    2.9ms → 3.0µs |             1 |  2.9ms → 3.0µs | `exit`                | `<unknown>` |
| -92.0% |   -2.78ms | 0.1% → <0.1% |    3.0ms → 0.2ms |            89 | 33.9µs → 2.7µs | `preg_split`          | `<unknown>` |
| -85.2% |   -2.03ms | 0.1% → <0.1% |    2.4ms → 0.4ms |     785 → 753 |  3.0µs → 0.5µs | `strtr`               | `<unknown>` |
| -99.3% |   -1.87ms | 0.1% → <0.1% |   1.9ms → 12.4µs |             4 |  0.5ms → 3.1µs | `php_uname`           | `<unknown>` |
| -84.1% |   -1.83ms | 0.1% → <0.1% |    2.2ms → 0.3ms |            15 | 0.1ms → 23.0µs | `is_file`             | `<unknown>` |
| -75.4% |   -1.64ms | 0.1% → <0.1% |    2.2ms → 0.5ms | 2,861 → 2,765 |  0.8µs → 0.2µs | `substr`              | `<unknown>` |
| -68.3% |   -1.28ms | 0.1% → <0.1% |    1.9ms → 0.6ms |             4 |  0.5ms → 0.1ms | `mkdir`               | `<unknown>` |
| -91.7% |   -1.16ms |        <0.1% |    1.3ms → 0.1ms |           408 |  3.1µs → 0.3µs | `str_starts_with`     | `<unknown>` |

##### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`)

| Change |     Delta |      % |              Time | Calls | Caller                                      | Location                                            |
| -----: | --------: | -----: | ----------------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| +16.2% | +132.49ms | 100.0% | 818.2ms → 950.7ms |     1 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |

###### `Composer\ClassMapGenerator\PhpFileCleaner->clean` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`)

| Change |    Delta |      % |              Time | Calls | Caller                                                  | Location                                                         |
| -----: | -------: | -----: | ----------------: | ----: | ------------------------------------------------------- | ---------------------------------------------------------------- |
| +16.5% | +92.56ms | 100.0% | 561.9ms → 654.5ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29` |

###### `Composer\ClassMapGenerator\PhpFileParser::findClasses` (`./vendor/composer/class-map-generator/src/PhpFileParser.php:29`)

| Change |    Delta |      % |              Time | Calls | Caller                                                    | Location                                                              |
| -----: | -------: | -----: | ----------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| +13.6% | +92.48ms | 100.0% | 681.4ms → 773.8ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `Composer\Factory::createConfig` (`./src/Composer/Factory.php:165`)

|  Change |    Delta |      % |             Time | Calls | Caller                             | Location                               |
| ------: | -------: | -----: | ---------------: | ----: | ---------------------------------- | -------------------------------------- |
| +137.3% | +73.55ms | 100.0% | 53.6ms → 127.1ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Symfony\Component\Console\Input\InputDefinition->setDefinition` (`./vendor/symfony/console/Input/InputDefinition.php:50`)

|  Change |    Delta |             % |            Time | Calls | Caller                                                         | Location                                                |
| ------: | -------: | ------------: | --------------: | ----: | -------------------------------------------------------------- | ------------------------------------------------------- |
| +119.2% | +48.95ms | 91.6% → 78.5% | 41.1ms → 90.0ms |    30 | `Symfony\Component\Console\Command\Command->setDefinition`     | `./vendor/symfony/console/Command/Command.php:384`      |
| +551.4% | +20.85ms |  8.4% → 21.5% |  3.8ms → 24.6ms |    37 | `Symfony\Component\Console\Input\InputDefinition->__construct` | `./vendor/symfony/console/Input/InputDefinition.php:42` |

###### `Composer\ClassMapGenerator\PhpFileCleaner->match` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`)

| Change |    Delta |      % |              Time | Calls | Caller                                             | Location                                                          |
| -----: | -------: | -----: | ----------------: | ----: | -------------------------------------------------- | ----------------------------------------------------------------- |
| +13.9% | +63.55ms | 100.0% | 458.6ms → 522.2ms | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->clean` | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |

###### `Symfony\Component\Console\Input\InputDefinition->setOptions` (`./vendor/symfony/console/Input/InputDefinition.php:206`)

|  Change |    Delta |             % |             Time | Calls | Caller                                                                  | Location                                                |
| ------: | -------: | ------------: | ---------------: | ----: | ----------------------------------------------------------------------- | ------------------------------------------------------- |
| +155.4% | +64.78ms | 87.0% → 98.7% | 41.7ms → 106.5ms |    67 | `Symfony\Component\Console\Input\InputDefinition->setDefinition`        | `./vendor/symfony/console/Input/InputDefinition.php:50` |
|  -77.0% |  -4.78ms |  13.0% → 1.3% |    6.2ms → 1.4ms |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359`      |

###### `Symfony\Component\Console\Input\InputDefinition->addOptions` (`./vendor/symfony/console/Input/InputDefinition.php:219`)

|  Change |    Delta |             % |            Time | Calls | Caller                                                                  | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------------- |
| +108.2% | +51.61ms | 90.3% → 97.4% | 47.7ms → 99.3ms |    68 | `Symfony\Component\Console\Input\InputDefinition->setOptions`           | `./vendor/symfony/console/Input/InputDefinition.php:206` |
|  -47.5% |  -2.43ms |   9.7% → 2.6% |   5.1ms → 2.7ms |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359`       |

###### `Symfony\Component\Console\Command\Command->setDefinition` (`./vendor/symfony/console/Command/Command.php:384`)

|    Change |    Delta |             % |           Time | Calls | Caller                                             | Location                                             |
| --------: | -------: | ------------: | -------------: | ----: | -------------------------------------------------- | ---------------------------------------------------- |
| +21444.7% | +27.37ms |  0.3% → 30.5% | 0.1ms → 27.5ms |     1 | `Composer\Command\BumpCommand->configure`          | `./src/Composer/Command/BumpCommand.php:41`          |
|   +311.4% |  +9.96ms |  7.8% → 14.6% | 3.2ms → 13.2ms |     1 | `Composer\Command\CreateProjectCommand->configure` | `./src/Composer/Command/CreateProjectCommand.php:68` |
|  +7284.0% |  +6.17ms |   0.2% → 6.9% |  0.1ms → 6.3ms |     1 | `Composer\Command\ArchiveCommand->configure`       | `./src/Composer/Command/ArchiveCommand.php:50`       |
|   +139.7% |  +4.90ms |   8.5% → 9.3% |  3.5ms → 8.4ms |     1 | `Composer\Command\UpdateCommand->configure`        | `./src/Composer/Command/UpdateCommand.php:45`        |
|    +59.3% |  +4.88ms | 20.0% → 14.5% | 8.2ms → 13.1ms |     1 | `Composer\Command\InitCommand->configure`          | `./src/Composer/Command/InitCommand.php:51`          |

###### `Composer\EventDispatcher\EventDispatcher->doDispatch` (`./src/Composer/EventDispatcher/EventDispatcher.php:179`)

|  Change |    Delta |             % |            Time | Calls | Caller                                                     | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------------------------------------------- | -------------------------------------------------------- |
| +152.2% | +36.90ms | 99.0% → 99.4% | 24.2ms → 61.1ms |     3 | `Composer\EventDispatcher\EventDispatcher->dispatch`       | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |
|  +62.7% |  +0.15ms |   1.0% → 0.6% |   0.2ms → 0.4ms |     2 | `Composer\EventDispatcher\EventDispatcher->dispatchScript` | `./src/Composer/EventDispatcher/EventDispatcher.php:127` |

###### `Composer\EventDispatcher\EventDispatcher->dispatch` (`./src/Composer/EventDispatcher/EventDispatcher.php:106`)

|    Change |    Delta |            % |           Time | Calls | Caller                                          | Location                                            |
| --------: | -------: | -----------: | -------------: | ----: | ----------------------------------------------- | --------------------------------------------------- |
| +25627.5% | +56.88ms | 0.9% → 93.3% | 0.2ms → 57.1ms |     1 | `Composer\Command\BaseCommand->initialize`      | `./src/Composer/Command/BaseCommand.php:221`        |
|    -82.2% | -17.55ms | 87.8% → 6.2% | 21.3ms → 3.8ms |     1 | `Composer\Factory->createComposer`              | `./src/Composer/Factory.php:284 → 281`              |
|    -89.9% |  -2.46ms | 11.3% → 0.5% |  2.7ms → 0.3ms |     1 | `Composer\Command\DumpAutoloadCommand->execute` | `./src/Composer/Command/DumpAutoloadCommand.php:57` |

###### `Symfony\Component\Console\Terminal->getHeight` (`./vendor/symfony/console/Terminal.php:44`)

|  Change |    Delta |      % |            Time | Calls | Caller                                       | Location                                       |
| ------: | -------: | -----: | --------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| +147.0% | +36.73ms | 100.0% | 25.0ms → 61.7ms |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `Composer\Factory::useXdg` (`./src/Composer/Factory.php:703`)

|   Change |    Delta |             % |           Time | Calls | Caller                          | Location                        |
| -------: | -------: | ------------: | -------------: | ----: | ------------------------------- | ------------------------------- |
| +3731.3% | +29.89ms | 11.7% → 72.8% | 0.8ms → 30.7ms |     1 | `Composer\Factory::getHomeDir`  | `./src/Composer/Factory.php:58` |
|   +89.7% |  +5.43ms | 88.3% → 27.2% | 6.0ms → 11.5ms |     1 | `Composer\Factory::getCacheDir` | `./src/Composer/Factory.php:99` |

###### `Composer\Pcre\Preg::isMatchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:304`)

|  Change |    Delta |             % |              Time | Calls | Caller                                                        | Location                                                              |
| ------: | -------: | ------------: | ----------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
|  +22.1% | +86.33ms | 85.6% → 97.7% | 390.0ms → 476.3ms | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->match`            | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`    |
|  -90.3% | -53.78ms |  13.1% → 1.2% |    59.6ms → 5.8ms |   173 | `Composer\Util\Filesystem->normalizePath`                     | `./src/Composer/Util/Filesystem.php:574 → 599`                        |
|  -98.8% |  -4.85ms |  1.1% → <0.1% |     4.9ms → 0.1ms |     1 | `Composer\Json\JsonFile::detectIndenting`                     | `./src/Composer/Json/JsonFile.php:380`                                |
| +311.7% |  +4.21ms |   0.3% → 1.1% |     1.3ms → 5.6ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |

###### `Composer\Console\Input\InputOption->__construct` (`./src/Composer/Console/Input/InputOption.php:46`)

|   Change |    Delta |             % |            Time | Calls | Caller                                             | Location                                             |
| -------: | -------: | ------------: | --------------: | ----: | -------------------------------------------------- | ---------------------------------------------------- |
|  +114.0% | +18.34ms | 19.3% → 30.4% | 16.1ms → 34.4ms |    20 | `Composer\Command\InstallCommand->configure`       | `./src/Composer/Command/InstallCommand.php:38`       |
| +1746.5% | +13.19ms |  0.9% → 12.3% |  0.8ms → 13.9ms |    11 | `Composer\Command\ReinstallCommand->configure`     | `./src/Composer/Command/ReinstallCommand.php:37`     |
|   -61.9% | -13.03ms |  25.2% → 7.1% |  21.1ms → 8.0ms |    11 | `Composer\Command\InitCommand->configure`          | `./src/Composer/Command/InitCommand.php:51`          |
|   -93.5% |  -8.66ms |  11.1% → 0.5% |   9.3ms → 0.6ms |     3 | `Composer\Command\DependsCommand->configure`       | `./src/Composer/Command/DependsCommand.php:30`       |
| +2054.2% |  +6.21ms |   0.4% → 5.8% |   0.3ms → 6.5ms |    21 | `Composer\Command\CreateProjectCommand->configure` | `./src/Composer/Command/CreateProjectCommand.php:68` |

###### `Composer\Command\BumpCommand->configure` (`./src/Composer/Command/BumpCommand.php:41`)

|   Change |    Delta |      % |           Time | Calls | Caller                                                   | Location                                          |
| -------: | -------: | -----: | -------------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
| +6483.4% | +29.38ms | 100.0% | 0.5ms → 29.8ms |     1 | `Symfony\Component\Console\Command\Command->__construct` | `./vendor/symfony/console/Command/Command.php:99` |

###### `Composer\Factory::getHomeDir` (`./src/Composer/Factory.php:58`)

|  Change |    Delta |      % |            Time | Calls | Caller                           | Location                         |
| ------: | -------: | -----: | --------------: | ----: | -------------------------------- | -------------------------------- |
| +185.7% | +27.02ms | 100.0% | 14.6ms → 41.6ms |     1 | `Composer\Factory::createConfig` | `./src/Composer/Factory.php:165` |

###### `Symfony\Component\Console\Input\InputDefinition->__construct` (`./vendor/symfony/console/Input/InputDefinition.php:42`)

|  Change |    Delta |             % |            Time | Calls | Caller                                                                  | Location                                           |
| ------: | -------: | ------------: | --------------: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------- |
| +594.5% | +20.74ms | 56.1% → 82.3% |  3.5ms → 24.2ms |     1 | `Symfony\Component\Console\Application->getDefaultInputDefinition`      | `./vendor/symfony/console/Application.php:1097`    |
|  +85.5% |  +2.05ms | 38.6% → 15.1% |   2.4ms → 4.5ms |     1 | `Symfony\Component\Console\Input\Input->__construct`                    | `./vendor/symfony/console/Input/Input.php:36`      |
| +139.8% |  +0.44ms |   5.1% → 2.6% |   0.3ms → 0.8ms |    34 | `Symfony\Component\Console\Command\Command->__construct`                | `./vendor/symfony/console/Command/Command.php:99`  |
|   -1.0% |  -0.13µs |  0.2% → <0.1% | 12.7µs → 12.6µs |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359` |

###### `Composer\Config->get` (`./src/Composer/Config.php:279`)

|    Change |    Delta |            % |           Time | Calls | Caller                                                | Location                                               |
| --------: | -------: | -----------: | -------------: | ----: | ----------------------------------------------------- | ------------------------------------------------------ |
| +16643.5% | +16.49ms | 0.3% → 31.9% | 0.1ms → 16.6ms |     2 | `Composer\Installer\LibraryInstaller->__construct`    | `./src/Composer/Installer/LibraryInstaller.php:56`     |
|    -77.6% | -14.30ms | 61.1% → 7.9% | 18.4ms → 4.1ms |     8 | `Composer\Autoload\AutoloadGenerator->dump`           | `./src/Composer/Autoload/AutoloadGenerator.php:176`    |
|   +788.8% | +12.95ms | 5.4% → 28.1% | 1.6ms → 14.6ms |     6 | `Composer\Factory::createConfig`                      | `./src/Composer/Factory.php:165`                       |
|   +576.5% |  +6.13ms | 3.5% → 13.8% |  1.1ms → 7.2ms |     6 | `Composer\Factory->createComposer`                    | `./src/Composer/Factory.php:284 → 281`                 |
|   +586.5% |  +4.61ms | 2.6% → 10.4% |  0.8ms → 5.4ms |     2 | `Composer\Repository\ComposerRepository->__construct` | `./src/Composer/Repository/ComposerRepository.php:138` |

###### `Composer\Util\Silencer::call` (`./src/Composer/Util/Silencer.php:63`)

|   Change |    Delta |             % |           Time | Calls | Caller                                                | Location                                       |
| -------: | -------: | ------------: | -------------: | ----: | ----------------------------------------------------- | ---------------------------------------------- |
|  +345.1% | +23.32ms | 16.4% → 47.8% | 6.8ms → 30.1ms |     2 | `Composer\Factory::useXdg`                            | `./src/Composer/Factory.php:681 → 703`         |
|   -83.6% | -19.90ms |  57.8% → 6.2% | 23.8ms → 3.9ms |     6 | `Composer\Util\Filesystem->filePutContentsIfModified` | `./src/Composer/Util/Filesystem.php:891 → 915` |
| +1080.5% |  +9.93ms |  2.2% → 17.2% | 0.9ms → 10.8ms |     1 | `Composer\Factory::getHomeDir`                        | `./src/Composer/Factory.php:58`                |
|   +65.3% |  +4.97ms | 18.5% → 20.0% | 7.6ms → 12.6ms |     4 | `Composer\Factory::createConfig`                      | `./src/Composer/Factory.php:165`               |
|  +182.1% |  +3.53ms |   4.7% → 8.7% |  1.9ms → 5.5ms |     1 | `Composer\Console\Application->doRun`                 | `./src/Composer/Console/Application.php:151`   |

###### `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` (`./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`)

|   Change |    Delta |             % |           Time | Calls | Caller   | Location         |
| -------: | -------: | ------------: | -------------: | ----: | -------- | ---------------- |
| +3133.8% | +21.44ms | 51.5% → 99.0% | 0.7ms → 22.1ms |    40 | `next`   | `FilterIterator` |
|   -67.0% |  -0.43ms |  48.5% → 0.9% |  0.6ms → 0.2ms |     4 | `rewind` | `FilterIterator` |

###### `Symfony\Component\Console\Application->getDefinition` (`./vendor/symfony/console/Application.php:343`)

|  Change |    Delta |      % |            Time | Calls | Caller                                                                  | Location                                           |
| ------: | -------: | -----: | --------------: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------- |
| +120.5% | +18.45ms | 100.0% | 15.3ms → 33.8ms |     1 | `Symfony\Component\Console\Application->doRun`                          | `./vendor/symfony/console/Application.php:220`     |
|  -23.0% |  -0.71µs |  <0.1% |   3.1µs → 2.4µs |     2 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359` |

###### `Symfony\Component\Console\Application->getDefaultInputDefinition` (`./vendor/symfony/console/Application.php:1097`)

|  Change |    Delta |      % |            Time | Calls | Caller                                                    | Location                                           |
| ------: | -------: | -----: | --------------: | ----: | --------------------------------------------------------- | -------------------------------------------------- |
| +107.4% | +16.03ms | 100.0% | 14.9ms → 31.0ms |     1 | `Composer\Console\Application->getDefaultInputDefinition` | `./src/Composer/Console/Application.php:656 → 652` |

###### `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept` (`./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`)

|   Change |    Delta |             % |            Time | Calls | Caller   | Location         |
| -------: | -------: | ------------: | --------------: | ----: | -------- | ---------------- |
| +2395.2% | +12.97ms | 96.2% → 99.7% |  0.5ms → 13.5ms |    40 | `next`   | `FilterIterator` |
|  +110.2% | +23.42µs |   3.8% → 0.3% | 21.3µs → 44.7µs |     1 | `rewind` | `FilterIterator` |

###### `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator->isAccepted` (`./vendor/symfony/finder/Iterator/MultiplePcreFilterIterator.php:56`)

|   Change |    Delta |             % |           Time | Calls | Caller                                                             | Location                                                         |
| -------: | -------: | ------------: | -------------: | ----: | ------------------------------------------------------------------ | ---------------------------------------------------------------- |
| +8829.3% | +11.72ms | 32.0% → 97.8% | 0.1ms → 11.9ms |    41 | `Symfony\Component\Finder\Iterator\PathFilterIterator->accept`     | `./vendor/symfony/finder/Iterator/PathFilterIterator.php:30`     |
|    -6.6% | -18.60µs |  68.0% → 2.2% |          0.3ms |    41 | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept` | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31` |

###### `Symfony\Component\Console\Application->getDefaultCommands` (`./vendor/symfony/console/Application.php:1115`)

| Change |    Delta |      % |            Time | Calls | Caller                                             | Location                                           |
| -----: | -------: | -----: | --------------: | ----: | -------------------------------------------------- | -------------------------------------------------- |
| +51.6% | +10.27ms | 100.0% | 19.9ms → 30.2ms |     1 | `Composer\Console\Application->getDefaultCommands` | `./src/Composer/Console/Application.php:598 → 594` |

###### `Symfony\Component\Console\Command\HelpCommand->configure` (`./vendor/symfony/console/Command/HelpCommand.php:35`)

|  Change |    Delta |      % |           Time | Calls | Caller                                                   | Location                                          |
| ------: | -------: | -----: | -------------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
| +264.1% | +10.13ms | 100.0% | 3.8ms → 14.0ms |     1 | `Symfony\Component\Console\Command\Command->__construct` | `./vendor/symfony/console/Command/Command.php:99` |

###### `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286`)

|  Change |   Delta |      % |           Time | Calls | Caller                                                    | Location                                                              |
| ------: | ------: | -----: | -------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| +129.5% | +5.86ms | 100.0% | 4.5ms → 10.4ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `Composer\Json\JsonFile->__construct` (`./src/Composer/Json/JsonFile.php:64`)

|    Change |    Delta |             % |            Time | Calls | Caller                                      | Location                                            |
| --------: | -------: | ------------: | --------------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| +55240.0% | +15.72ms |  4.5% → 71.9% | 28.5µs → 15.7ms |     2 | `Composer\Factory::createConfig`            | `./src/Composer/Factory.php:165`                    |
|   +965.3% |  +5.57ms | 91.4% → 28.1% |   0.6ms → 6.2ms |     5 | `Composer\Factory->createComposer`          | `./src/Composer/Factory.php:284 → 281`              |
|    -60.1% |  -6.84µs |  1.8% → <0.1% |  11.4µs → 4.5µs |     1 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |
|    -12.6% |  -1.79µs |   2.3% → 0.1% | 14.2µs → 12.4µs |     1 | `Composer\Factory->addLocalRepository`      | `./src/Composer/Factory.php:472`                    |

###### `Composer\Command\InstallCommand->configure` (`./src/Composer/Command/InstallCommand.php:38`)

| Change |    Delta |      % |            Time | Calls | Caller                                                   | Location                                          |
| -----: | -------: | -----: | --------------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
| +86.2% | +21.11ms | 100.0% | 24.5ms → 45.6ms |     1 | `Symfony\Component\Console\Command\Command->__construct` | `./vendor/symfony/console/Command/Command.php:99` |

###### `Composer\EventDispatcher\EventDispatcher->getListeners` (`./src/Composer/EventDispatcher/EventDispatcher.php:533`)

|   Change |    Delta |      % |           Time | Calls | Caller                                                 | Location                                                 |
| -------: | -------: | -----: | -------------: | ----: | ------------------------------------------------------ | -------------------------------------------------------- |
| +9327.1% | +21.00ms | 100.0% | 0.2ms → 21.2ms |     5 | `Composer\EventDispatcher\EventDispatcher->doDispatch` | `./src/Composer/EventDispatcher/EventDispatcher.php:179` |

###### `Composer\Factory::getCacheDir` (`./src/Composer/Factory.php:99`)

|  Change |    Delta |      % |           Time | Calls | Caller                           | Location                         |
| ------: | -------: | -----: | -------------: | ----: | -------------------------------- | -------------------------------- |
| +304.2% | +20.00ms | 100.0% | 6.6ms → 26.6ms |     1 | `Composer\Factory::createConfig` | `./src/Composer/Factory.php:165` |

###### `Composer\Console\Application->getDefaultInputDefinition` (`./src/Composer/Console/Application.php:652`)

|  Change |    Delta |      % |            Time | Calls | Caller                                                 | Location                                       |
| ------: | -------: | -----: | --------------: | ----: | ------------------------------------------------------ | ---------------------------------------------- |
| +120.6% | +18.46ms | 100.0% | 15.3ms → 33.8ms |     1 | `Symfony\Component\Console\Application->getDefinition` | `./vendor/symfony/console/Application.php:343` |

###### `Composer\Config->getComposerEnv` (`./src/Composer/Config.php:560`)

|   Change |    Delta |      % |           Time | Calls | Caller                 | Location                        |
| -------: | -------: | -----: | -------------: | ----: | ---------------------- | ------------------------------- |
| +1493.0% | +18.06ms | 100.0% | 1.2ms → 19.3ms |    23 | `Composer\Config->get` | `./src/Composer/Config.php:279` |

###### `Composer\Installer\PluginInstaller->__construct` (`./src/Composer/Installer/PluginInstaller.php:33`)

|    Change |    Delta |      % |           Time | Calls | Caller                                      | Location                         |
| --------: | -------: | -----: | -------------: | ----: | ------------------------------------------- | -------------------------------- |
| +32959.3% | +16.54ms | 100.0% | 0.1ms → 16.6ms |     1 | `Composer\Factory->createDefaultInstallers` | `./src/Composer/Factory.php:582` |

###### `Composer\Installer\LibraryInstaller->__construct` (`./src/Composer/Installer/LibraryInstaller.php:56`)

|    Change |    Delta |             % |            Time | Calls | Caller                                            | Location                                          |
| --------: | -------: | ------------: | --------------: | ----: | ------------------------------------------------- | ------------------------------------------------- |
| +35441.8% | +16.51ms | 12.7% → 99.5% | 46.6µs → 16.6ms |     1 | `Composer\Installer\PluginInstaller->__construct` | `./src/Composer/Installer/PluginInstaller.php:33` |
|    -74.4% |  -0.24ms |  87.3% → 0.5% |   0.3ms → 0.1ms |     1 | `Composer\Factory->createDefaultInstallers`       | `./src/Composer/Factory.php:582`                  |

###### `Composer\Factory->createDefaultInstallers` (`./src/Composer/Factory.php:582`)

| Change |    Delta |      % |            Time | Calls | Caller                             | Location                               |
| -----: | -------: | -----: | --------------: | ----: | ---------------------------------- | -------------------------------------- |
| +76.8% | +14.87ms | 100.0% | 19.4ms → 34.2ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Command\ReinstallCommand->configure` (`./src/Composer/Command/ReinstallCommand.php:37`)

|   Change |    Delta |      % |           Time | Calls | Caller                                                   | Location                                          |
| -------: | -------: | -----: | -------------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
| +1209.7% | +14.48ms | 100.0% | 1.2ms → 15.7ms |     1 | `Symfony\Component\Console\Command\Command->__construct` | `./vendor/symfony/console/Command/Command.php:99` |

###### `next` (`FilterIterator`)

| Change |    Delta |      % |            Time | Calls | Caller                                                    | Location                                                              |
| -----: | -------: | -----: | --------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| +27.8% | +17.97ms | 100.0% | 64.7ms → 82.6ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |

###### `rewind` (`FilterIterator`)

|   Change |    Delta |             % |           Time | Calls | Caller                                                    | Location                                                              |
| -------: | -------: | ------------: | -------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| +1668.2% | +12.53ms | 92.7% → 98.8% | 0.8ms → 13.3ms |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
|  +162.5% |  +0.10ms |   7.3% → 1.2% |  0.1ms → 0.2ms |     3 | `next`                                                    | `FilterIterator`                                                      |

###### `php_strip_whitespace` (`<unknown>`)

| Change |    Delta |      % |            Time | Calls | Caller                                                  | Location                                                         |
| -----: | -------: | -----: | --------------: | ----: | ------------------------------------------------------- | ---------------------------------------------------------------- |
| +75.7% | +10.09ms | 100.0% | 13.3ms → 23.4ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29` |

###### `file_put_contents` (`<unknown>`)

|  Change |   Delta |             % |           Time | Calls | Caller                                                | Location                                           |
| ------: | ------: | ------------: | -------------: | ----: | ----------------------------------------------------- | -------------------------------------------------- |
| +106.2% | +8.29ms | 75.0% → 97.2% | 7.8ms → 16.1ms |     6 | `Composer\Util\Filesystem->filePutContentsIfModified` | `./src/Composer/Util/Filesystem.php:891 → 915`     |
|  -83.3% | -1.47ms |  17.0% → 1.8% |  1.8ms → 0.3ms |     2 | `Composer\Util\Silencer::call`                        | `./src/Composer/Util/Silencer.php:63`              |
|  -79.9% | -0.67ms |   8.0% → 1.0% |  0.8ms → 0.2ms |     1 | `Composer\Console\Application::{closure}`             | `./src/Composer/Console/Application.php:353 → 349` |

###### `usleep` (`<unknown>`)

|  Change |   Delta |      % |          Time | Calls | Caller                                    | Location                                   |
| ------: | ------: | -----: | ------------: | ----: | ----------------------------------------- | ------------------------------------------ |
| +408.9% | +4.71ms | 100.0% | 1.2ms → 5.9ms | 1 → 3 | `Symfony\Component\Process\Process->wait` | `./vendor/symfony/process/Process.php:416` |

###### `file_get_contents` (`<unknown>`)

|  Change |    Delta |             % |            Time | Calls | Caller                                       | Location                                           |
| ------: | -------: | ------------: | --------------: | ----: | -------------------------------------------- | -------------------------------------------------- |
| +301.4% |  +3.80ms | 63.4% → 93.1% |   1.3ms → 5.1ms |     1 | `Composer\CaBundle\CaBundle::validateCaFile` | `./vendor/composer/ca-bundle/src/CaBundle.php:161` |
|  -44.5% |  -0.16ms |  18.5% → 3.8% |   0.4ms → 0.2ms |     6 | `Composer\Util\Silencer::call`               | `./src/Composer/Util/Silencer.php:63`              |
|  -76.7% |  -0.09ms |   5.7% → 0.5% |  0.1ms → 26.3µs |     1 | `Composer\Json\JsonFile->read`               | `./src/Composer/Json/JsonFile.php:95`              |
|  -69.1% |  -0.07ms |   5.2% → 0.6% |  0.1ms → 31.8µs |     1 | `Composer\Console\Application->doRun`        | `./src/Composer/Console/Application.php:151`       |
|  -60.2% | -19.75µs |   1.7% → 0.2% | 32.8µs → 13.1µs |     1 | `Composer\Factory->createComposer`           | `./src/Composer/Factory.php:284 → 281`             |

###### `preg_replace_callback` (`<unknown>`)

| Change |   Delta |            % |          Time | Calls | Caller                                                   | Location                                    |
| -----: | ------: | -----------: | ------------: | ----: | -------------------------------------------------------- | ------------------------------------------- |
| -62.7% | -0.11ms | 24.6% → 1.9% | 0.2ms → 0.1ms |     7 | `Symfony\Component\Process\Process->replacePlaceholders` | `./vendor/symfony/process/Process.php:1648` |

###### `str_replace` (`<unknown>`)

|  Change |   Delta |             % |          Time | Calls | Caller                                                  | Location                                                                                |
| ------: | ------: | ------------: | ------------: | ----: | ------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| +616.9% | +0.56ms | 94.1% → 99.0% | 0.1ms → 0.6ms |    40 | `Composer\ClassMapGenerator\PhpFileParser::findClasses` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`                        |
|  +80.5% | +1.49µs |   1.9% → 0.5% | 1.9µs → 3.3µs |     6 | `Symfony\Component\Process\Process->escapeArgument`     | `./vendor/symfony/process/Process.php:1629`                                             |
|  -54.7% | -1.46µs |   2.8% → 0.2% | 2.7µs → 1.2µs |     1 | `Composer\Autoload\AutoloadGenerator->dump`             | `./src/Composer/Autoload/AutoloadGenerator.php:176`                                     |
|  +69.4% | +0.75µs |   1.1% → 0.3% | 1.1µs → 1.8µs |     1 | `JsonSchema\Constraints\StringConstraint->check`        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/StringConstraint.php:25` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|  Change |   Delta |      % |          Time | Calls | Caller                                                                      | Location                                                              |
| ------: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| +151.1% | +0.29ms | 100.0% | 0.2ms → 0.5ms |     3 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->getChildren` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:111` |

###### `__construct` (`RecursiveDirectoryIterator`)

|  Change |   Delta |      % |          Time | Calls | Caller                                                                      | Location                                                             |
| ------: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| +108.4% | +0.26ms | 100.0% | 0.2ms → 0.5ms |     4 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->__construct` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:42` |

###### `current` (`IteratorIterator`)

|     Change |   Delta |            % |            Time | Calls | Caller                                                             | Location                                                         |
| ---------: | ------: | -----------: | --------------: | ----: | ------------------------------------------------------------------ | ---------------------------------------------------------------- |
| +105036.0% | +0.26ms | 0.6% → 87.5% |   0.3µs → 0.3ms |     3 | `rewind`                                                           | `FilterIterator`                                                 |
|     -16.7% | -3.72µs | 49.6% → 6.2% | 22.3µs → 18.6µs |   123 | `next`                                                             | `FilterIterator`                                                 |
|     -29.7% | -1.78µs | 13.3% → 1.4% |   6.0µs → 4.2µs |    41 | `Symfony\Component\Finder\Iterator\PathFilterIterator->accept`     | `./vendor/symfony/finder/Iterator/PathFilterIterator.php:30`     |
|     -19.3% | -1.27µs | 14.7% → 1.8% |   6.6µs → 5.3µs |    44 | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator->accept` | `./vendor/symfony/finder/Iterator/FileTypeFilterIterator.php:45` |
|     -16.2% | -0.91µs | 12.5% → 1.6% |   5.6µs → 4.7µs |    41 | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept` | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31` |

###### `strpos` (`<unknown>`)

|  Change |    Delta |             % |            Time | Calls | Caller                                                         | Location                                                              |
| ------: | -------: | ------------: | --------------: | ----: | -------------------------------------------------------------- | --------------------------------------------------------------------- |
| +332.8% |  +0.18ms | 16.7% → 44.1% |   0.1ms → 0.2ms |   210 | `Composer\Util\Filesystem->isAbsolutePath`                     | `./src/Composer/Util/Filesystem.php:542 → 567`                        |
| +217.6% |  +0.09ms | 13.0% → 25.2% |  43.0µs → 0.1ms |    82 | `Composer\ClassMapGenerator\ClassMapGenerator::isAbsolutePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:272` |
|  -32.9% | -32.41µs | 29.9% → 12.2% |           0.1ms |   346 | `Composer\Util\Filesystem->normalizePath`                      | `./src/Composer/Util/Filesystem.php:574 → 599`                        |
|  -31.2% | -16.40µs |  15.9% → 6.7% |  0.1ms → 36.1µs |   218 | `Composer\Util\Filesystem->findShortestPath`                   | `./src/Composer/Util/Filesystem.php:442 → 466`                        |
|  -28.1% |  -7.48µs |   8.1% → 3.5% | 26.6µs → 19.1µs |    80 | `Composer\Autoload\AutoloadGenerator->getPathCode`             | `./src/Composer/Autoload/AutoloadGenerator.php:735`                   |

###### `getSubPath` (`RecursiveDirectoryIterator`)

|    Change |   Delta |      % |          Time | Calls | Caller                                                                  | Location                                                             |
| --------: | ------: | -----: | ------------: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------------------------- |
| +12492.7% | +0.05ms | 100.0% | 0.4µs → 0.1ms |     4 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62` |

###### `filter_var` (`<unknown>`)

| Change |    Delta |             % |  Time |   Calls | Caller                                | Location                                                                   |
| -----: | -------: | ------------: | ----: | ------: | ------------------------------------- | -------------------------------------------------------------------------- |
| +41.7% | +28.89µs | 50.4% → 53.9% | 0.1ms | 49 → 17 | `Composer\Util\ErrorHandler::handle`  | `./src/Composer/Util/ErrorHandler.php:38`                                  |
| +23.2% | +15.82µs | 49.6% → 46.1% | 0.1ms |      19 | `JsonSchema\Uri\UriResolver->resolve` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriResolver.php:77` |

###### `key` (`IteratorIterator`)

|  Change |    Delta |             % |           Time | Calls | Caller   | Location         |
| ------: | -------: | ------------: | -------------: | ----: | -------- | ---------------- |
| +223.8% | +42.32µs | 98.7% → 99.0% | 18.9µs → 0.1ms |   123 | `next`   | `FilterIterator` |
| +136.0% |  +0.34µs |   1.3% → 1.0% |  0.3µs → 0.6µs |     3 | `rewind` | `FilterIterator` |

###### `next` (`DirectoryIterator`)

| Change |    Delta |      % |  Time | Calls | Caller                                                               | Location                                                              |
| -----: | -------: | -----: | ----: | ----: | -------------------------------------------------------------------- | --------------------------------------------------------------------- |
| +29.4% | +31.62µs | 100.0% | 0.1ms |    44 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->next` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:134` |

###### `strrpos` (`<unknown>`)

| Change |    Delta |      % |  Time | Calls | Caller                                                 | Location                                |
| -----: | -------: | -----: | ----: | ----: | ------------------------------------------------------ | --------------------------------------- |
| +11.9% | +18.95µs | 100.0% | 0.2ms |   450 | `Composer\Autoload\ClassLoader->findFileWithExtension` | `./vendor/composer/ClassLoader.php:492` |

###### `var_export` (`<unknown>`)

| Change |    Delta |             % |            Time | Calls | Caller                                               | Location                                             |
| -----: | -------: | ------------: | --------------: | ----: | ---------------------------------------------------- | ---------------------------------------------------- |
| +40.3% | +36.69µs | 58.6% → 75.7% |           0.1ms |    40 | `Composer\Autoload\AutoloadGenerator->getPathCode`   | `./src/Composer/Autoload/AutoloadGenerator.php:735`  |
| -90.1% | -17.79µs |  12.7% → 1.2% |  19.8µs → 2.0µs |     1 | `Composer\Util\Filesystem->findShortestPathCode`     | `./src/Composer/Util/Filesystem.php:493 → 518`       |
| -26.4% |  -7.62µs | 18.6% → 12.6% | 28.9µs → 21.3µs |    40 | `Composer\Autoload\AutoloadGenerator->dump`          | `./src/Composer/Autoload/AutoloadGenerator.php:176`  |
| +12.8% |  +2.00µs | 10.1% → 10.5% | 15.7µs → 17.7µs |     5 | `Composer\Autoload\AutoloadGenerator->getStaticFile` | `./src/Composer/Autoload/AutoloadGenerator.php:1120` |

###### `proc_get_status` (`<unknown>`)

| Change |   Delta |      % |  Time |   Calls | Caller                                            | Location                                    |
| -----: | ------: | -----: | ----: | ------: | ------------------------------------------------- | ------------------------------------------- |
|  +3.7% | +7.31µs | 100.0% | 0.2ms | 26 → 34 | `Symfony\Component\Process\Process->updateStatus` | `./vendor/symfony/process/Process.php:1340` |

###### `pathinfo` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Caller                                                    | Location                                                              |
| -----: | ------: | ------------: | ------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
|  +7.9% | +6.17µs | 98.7% → 98.3% |         0.1ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
| +36.5% | +0.38µs |   1.3% → 1.7% | 1.0µs → 1.4µs |     1 | `Composer\Factory::getLockFile`                           | `./src/Composer/Factory.php:244 → 241`                                |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

| Change |   Delta |      % |          Time | Calls | Caller   | Location           |
| -----: | ------: | -----: | ------------: | ----: | -------- | ------------------ |
| -38.3% | -1.322s | 100.0% | 3.45s → 2.13s |     1 | `{main}` | `./bin/composer:1` |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

| Change |   Delta |      % |          Time | Calls | Caller                              | Location                                     |
| -----: | ------: | -----: | ------------: | ----: | ----------------------------------- | -------------------------------------------- |
| -38.3% | -1.306s | 100.0% | 3.41s → 2.10s |     1 | `Composer\Console\Application->run` | `./src/Composer/Console/Application.php:142` |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

| Change |   Delta |      % |          Time | Calls | Caller                                       | Location                                       |
| -----: | ------: | -----: | ------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| -37.8% | -1.229s | 100.0% | 3.25s → 2.02s |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

| Change |   Delta |      % |          Time | Calls | Caller                                | Location                                     |
| -----: | ------: | -----: | ------------: | ----: | ------------------------------------- | -------------------------------------------- |
| -40.9% | -1.095s | 100.0% | 2.68s → 1.58s |     1 | `Composer\Console\Application->doRun` | `./src/Composer/Console/Application.php:151` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

| Change |   Delta |      % |          Time | Calls | Caller                                         | Location                                       |
| -----: | ------: | -----: | ------------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| -41.4% | -1.093s | 100.0% | 2.64s → 1.55s |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

| Change |   Delta |      % |          Time | Calls | Caller                                                | Location                                       |
| -----: | ------: | -----: | ------------: | ----: | ----------------------------------------------------- | ---------------------------------------------- |
| -41.1% | -1.077s | 100.0% | 2.62s → 1.55s |     1 | `Symfony\Component\Console\Application->doRunCommand` | `./vendor/symfony/console/Application.php:990` |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:281`)

| Change |     Delta |      % |            Time | Calls | Caller                     | Location                         |
| -----: | --------: | -----: | --------------: | ----: | -------------------------- | -------------------------------- |
| -65.1% | -759.34ms | 100.0% | 1.17s → 406.9ms |     1 | `Composer\Factory::create` | `./src/Composer/Factory.php:617` |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

| Change |     Delta |      % |            Time | Calls | Caller                                     | Location                                     |
| -----: | --------: | -----: | --------------: | ----: | ------------------------------------------ | -------------------------------------------- |
| -63.6% | -750.69ms | 100.0% | 1.18s → 428.9ms |     1 | `Composer\Command\BaseCommand->initialize` | `./src/Composer/Command/BaseCommand.php:221` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:535`)

| Change |     Delta |      % |            Time | Calls | Caller                                      | Location                                     |
| -----: | --------: | -----: | --------------: | ----: | ------------------------------------------- | -------------------------------------------- |
| -63.6% | -750.68ms | 100.0% | 1.18s → 428.9ms |     1 | `Composer\Command\BaseCommand->tryComposer` | `./src/Composer/Command/BaseCommand.php:122` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

| Change |     Delta |      % |            Time | Calls | Caller                                      | Location                                           |
| -----: | --------: | -----: | --------------: | ----: | ------------------------------------------- | -------------------------------------------------- |
| -63.6% | -750.65ms | 100.0% | 1.18s → 428.8ms |     1 | `Composer\Console\Application->getComposer` | `./src/Composer/Console/Application.php:539 → 535` |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

| Change |     Delta |      % |            Time | Calls | Caller                                           | Location                                           |
| -----: | --------: | -----: | --------------: | ----: | ------------------------------------------------ | -------------------------------------------------- |
| -57.4% | -682.89ms | 100.0% | 1.19s → 507.3ms |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

| Change |     Delta |            % |            Time | Calls | Caller                                                                                      | Location                                                                                  |
| -----: | --------: | -----------: | --------------: | ----: | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| -95.3% | -137.00ms | 20.8% → 2.4% | 143.8ms → 6.8ms |    13 | `Composer\Factory->createDownloadManager`                                                   | `./src/Composer/Factory.php:506`                                                          |
| -85.3% |  -46.76ms |  7.9% → 2.9% |  54.8ms → 8.1ms |     4 | `Composer\Console\Application->__construct`                                                 | `./src/Composer/Console/Application.php:91`                                               |
| -93.3% |  -43.01ms |  6.7% → 1.1% |  46.1ms → 3.1ms |     8 | `JsonSchema\Constraints\Factory->createInstanceFor`                                         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188`           |
| -55.8% |  -29.44ms |  7.6% → 8.3% | 52.7ms → 23.3ms |     5 | `Composer\Console\Application->doRun`                                                       | `./src/Composer/Console/Application.php:151`                                              |
| -99.5% |  -23.55ms | 3.4% → <0.1% |  23.7ms → 0.1ms |     1 | `Composer\Filter\PlatformRequirementFilter\PlatformRequirementFilterFactory::ignoreNothing` | `./src/Composer/Filter/PlatformRequirementFilter/PlatformRequirementFilterFactory.php:43` |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

| Change |     Delta |      % |             Time | Calls | Caller                             | Location                               |
| -----: | --------: | -----: | ---------------: | ----: | ---------------------------------- | -------------------------------------- |
| -82.1% | -382.27ms | 100.0% | 465.9ms → 83.6ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Command\DumpAutoloadCommand->execute` (`./src/Composer/Command/DumpAutoloadCommand.php:57`)

| Change |     Delta |      % |          Time | Calls | Caller                                           | Location                                           |
| -----: | --------: | -----: | ------------: | ----: | ------------------------------------------------ | -------------------------------------------------- |
| -27.1% | -381.23ms | 100.0% | 1.41s → 1.02s |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

| Change |     Delta |      % |             Time | Calls | Caller                                   | Location                               |
| -----: | --------: | -----: | ---------------: | ----: | ---------------------------------------- | -------------------------------------- |
| -81.9% | -378.53ms | 100.0% | 462.1ms → 83.5ms |     1 | `Composer\Json\JsonFile->validateSchema` | `./src/Composer/Json/JsonFile.php:201` |

###### `Composer\Autoload\AutoloadGenerator->getPathCode` (`./src/Composer/Autoload/AutoloadGenerator.php:735`)

| Change |     Delta |      % |             Time | Calls | Caller                                      | Location                                            |
| -----: | --------: | -----: | ---------------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| -93.1% | -342.44ms | 100.0% | 367.9ms → 25.4ms |    40 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |

###### `JsonSchema\Validator->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`)

| Change |     Delta |      % |             Time | Calls | Caller                                       | Location                               |
| -----: | --------: | -----: | ---------------: | ----: | -------------------------------------------- | -------------------------------------- |
| -81.7% | -342.38ms | 100.0% | 419.0ms → 76.6ms |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227` |

###### `JsonSchema\Validator->validate` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`)

| Change |     Delta |      % |             Time | Calls | Caller                        | Location                                                             |
| -----: | --------: | -----: | ---------------: | ----: | ----------------------------- | -------------------------------------------------------------------- |
| -81.7% | -341.24ms | 100.0% | 417.9ms → 76.6ms |     1 | `JsonSchema\Validator->check` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76` |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

| Change |     Delta |      % |             Time | Calls | Caller                           | Location                                                             |
| -----: | --------: | -----: | ---------------: | ----: | -------------------------------- | -------------------------------------------------------------------- |
| -82.0% | -340.78ms | 100.0% | 415.4ms → 74.6ms |     1 | `JsonSchema\Validator->validate` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39` |

###### `JsonSchema\Constraints\Constraint->checkUndefined` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`)

| Change |     Delta |      % |             Time | Calls | Caller                                           | Location                                                                                |
| -----: | --------: | -----: | ---------------: | ----: | ------------------------------------------------ | --------------------------------------------------------------------------------------- |
| -82.0% | -338.78ms | 100.0% | 413.4ms → 74.6ms |     1 | `JsonSchema\Constraints\SchemaConstraint->check` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |

###### `JsonSchema\SchemaStorage->resolveRefSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`)

| Change |     Delta |      % |             Time | Calls | Caller                                              | Location                                                                           |
| -----: | --------: | -----: | ---------------: | ----: | --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -84.6% | -203.74ms | 100.0% | 240.7ms → 37.0ms |    45 | `JsonSchema\Constraints\Constraint->checkUndefined` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119` |

###### `JsonSchema\SchemaStorage->getSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112`)

| Change |     Delta |      % |             Time | Calls | Caller                                 | Location                                                                  |
| -----: | --------: | -----: | ---------------: | ----: | -------------------------------------- | ------------------------------------------------------------------------- |
| -84.9% | -202.51ms | 100.0% | 238.5ms → 36.0ms |     5 | `JsonSchema\SchemaStorage->resolveRef` | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:124` |
|  +5.0% |   +0.13µs |  <0.1% |    2.6µs → 2.7µs |     1 | `JsonSchema\Validator->validate`       | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`      |

###### `JsonSchema\SchemaStorage->addSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`)

| Change |     Delta |             % |             Time | Calls | Caller                                | Location                                                                  |
| -----: | --------: | ------------: | ---------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------- |
| -84.9% | -202.51ms | 99.5% → 96.6% | 238.5ms → 36.0ms |     1 | `JsonSchema\SchemaStorage->getSchema` | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112` |
|  +0.2% |   +2.75µs |   0.5% → 3.4% |            1.3ms |     1 | `JsonSchema\Validator->validate`      | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`      |

###### `JsonSchema\SchemaStorage->expandRefs` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`)

| Change |     Delta |      % |             Time | Calls | Caller                                | Location                                                                 |
| -----: | --------: | -----: | ---------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------ |
| -85.5% | -202.20ms | 100.0% | 236.4ms → 34.2ms |     2 | `JsonSchema\SchemaStorage->addSchema` | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46` |

###### `Symfony\Component\Process\Process->run` (`./vendor/symfony/process/Process.php:251`)

| Change |     Delta |      % |             Time | Calls | Caller                                      | Location                                      |
| -----: | --------: | -----: | ---------------: | ----: | ------------------------------------------- | --------------------------------------------- |
| -77.5% | -107.89ms | 100.0% | 139.2ms → 31.3ms |     8 | `Composer\Util\ProcessExecutor->runProcess` | `./src/Composer/Util/ProcessExecutor.php:110` |

###### `Symfony\Component\Console\Terminal->getWidth` (`./vendor/symfony/console/Terminal.php:25`)

| Change |     Delta |      % |             Time | Calls | Caller                                       | Location                                       |
| -----: | --------: | -----: | ---------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| -90.3% | -102.06ms | 100.0% | 113.0ms → 10.9ms |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `Symfony\Component\Process\Process->start` (`./vendor/symfony/process/Process.php:298`)

| Change |    Delta |      % |             Time | Calls | Caller                                   | Location                                   |
| -----: | -------: | -----: | ---------------: | ----: | ---------------------------------------- | ------------------------------------------ |
| -86.4% | -96.06ms | 100.0% | 111.2ms → 15.2ms |     8 | `Symfony\Component\Process\Process->run` | `./vendor/symfony/process/Process.php:251` |

###### `Composer\Autoload\ClassLoader->findFile` (`./vendor/composer/ClassLoader.php:442`)

| Change |    Delta |      % |             Time | Calls | Caller                                     | Location                                |
| -----: | -------: | -----: | ---------------: | ----: | ------------------------------------------ | --------------------------------------- |
| -59.7% | -94.48ms | 100.0% | 158.2ms → 63.7ms |   230 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

| Change |    Delta |             % |              Time | Calls | Caller                                         | Location                                       |
| -----: | -------: | ------------: | ----------------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
| -18.0% | -86.99ms | 98.6% → 99.8% | 484.6ms → 397.6ms |     2 | `Composer\Console\Application->doRun`          | `./src/Composer/Console/Application.php:151`   |
| -86.9% |  -5.87ms |   1.4% → 0.2% |     6.7ms → 0.9ms |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

| Change |     Delta |      % |          Time | Calls | Caller                                          | Location                                            |
| -----: | --------: | -----: | ------------: | ----: | ----------------------------------------------- | --------------------------------------------------- |
| -24.6% | -332.38ms | 100.0% | 1.35s → 1.02s |     1 | `Composer\Command\DumpAutoloadCommand->execute` | `./src/Composer/Command/DumpAutoloadCommand.php:57` |

###### `Composer\Util\Filesystem->findShortestPath` (`./src/Composer/Util/Filesystem.php:466`)

| Change |     Delta |      % |             Time | Calls | Caller                                             | Location                                            |
| -----: | --------: | -----: | ---------------: | ----: | -------------------------------------------------- | --------------------------------------------------- |
| -93.8% | -209.96ms | 100.0% | 223.9ms → 13.9ms |    39 | `Composer\Autoload\AutoloadGenerator->getPathCode` | `./src/Composer/Autoload/AutoloadGenerator.php:735` |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

| Change |     Delta |      % |             Time | Calls | Caller                             | Location                               |
| -----: | --------: | -----: | ---------------: | ----: | ---------------------------------- | -------------------------------------- |
| -75.4% | -205.15ms | 100.0% | 272.1ms → 67.0ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Package\Version\VersionGuesser->guessVersion` (`./src/Composer/Package/Version/VersionGuesser.php:66`)

| Change |     Delta |      % |             Time | Calls | Caller                                            | Location                                                 |
| -----: | --------: | -----: | ---------------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| -77.9% | -167.90ms | 100.0% | 215.7ms → 47.8ms |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |

###### `Composer\Util\ProcessExecutor->execute` (`./src/Composer/Util/ProcessExecutor.php:80`)

| Change |    Delta |             % |            Time | Calls | Caller                                                        | Location                                                |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------------------------------------------- | ------------------------------------------------------- |
| -92.3% | -80.09ms | 42.6% → 16.0% |  86.7ms → 6.6ms |     2 | `Composer\Package\Version\VersionGuesser->guessFossilVersion` | `./src/Composer/Package/Version/VersionGuesser.php:359` |
| -55.3% | -23.25ms | 20.6% → 45.0% | 42.0ms → 18.8ms |     2 | `Composer\Package\Version\VersionGuesser->guessGitVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:128` |
| -87.2% | -22.16ms |  12.5% → 7.8% |  25.4ms → 3.3ms |     1 | `Composer\Util\Git::getVersion`                               | `./src/Composer/Util/Git.php:481 → 486`                 |
| -85.7% | -20.61ms |  11.8% → 8.2% |  24.0ms → 3.4ms |     1 | `Composer\Package\Version\VersionGuesser->guessSvnVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:388` |
| -83.1% | -17.80ms |  10.5% → 8.7% |  21.4ms → 3.6ms |     1 | `Composer\Package\Version\VersionGuesser->versionFromGitTags` | `./src/Composer/Package/Version/VersionGuesser.php:209` |

###### `Composer\Util\ProcessExecutor->doExecute` (`./src/Composer/Util/ProcessExecutor.php:167`)

| Change |     Delta |      % |             Time | Calls | Caller                                   | Location                                     |
| -----: | --------: | -----: | ---------------: | ----: | ---------------------------------------- | -------------------------------------------- |
| -79.6% | -161.83ms | 100.0% | 203.4ms → 41.6ms |     8 | `Composer\Util\ProcessExecutor->execute` | `./src/Composer/Util/ProcessExecutor.php:80` |

###### `Composer\Command\ConfigCommand->configure` (`./src/Composer/Command/ConfigCommand.php:84`)

| Change |     Delta |      % |             Time | Calls | Caller                                                   | Location                                          |
| -----: | --------: | -----: | ---------------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
| -86.5% | -150.47ms | 100.0% | 174.0ms → 23.5ms |     1 | `Symfony\Component\Console\Command\Command->__construct` | `./vendor/symfony/console/Command/Command.php:99` |

###### `Composer\Util\ProcessExecutor->runProcess` (`./src/Composer/Util/ProcessExecutor.php:110`)

| Change |     Delta |      % |             Time | Calls | Caller                                     | Location                                      |
| -----: | --------: | -----: | ---------------: | ----: | ------------------------------------------ | --------------------------------------------- |
| -79.0% | -150.02ms | 100.0% | 190.0ms → 39.9ms |     8 | `Composer\Util\ProcessExecutor->doExecute` | `./src/Composer/Util/ProcessExecutor.php:167` |

###### `proc_open` (`<unknown>`)

| Change |    Delta |             % |           Time | Calls | Caller                                                | Location                                    |
| -----: | -------: | ------------: | -------------: | ----: | ----------------------------------------------------- | ------------------------------------------- |
| -93.1% | -74.51ms | 71.9% → 66.5% | 80.0ms → 5.5ms |     8 | `Symfony\Component\Process\Process->start`            | `./vendor/symfony/process/Process.php:298`  |
| -91.1% | -28.49ms | 28.1% → 33.5% | 31.3ms → 2.8ms |     2 | `Symfony\Component\Console\Terminal::readFromProcess` | `./vendor/symfony/console/Terminal.php:148` |

###### `stream_get_contents` (`<unknown>`)

| Change |    Delta |      % |             Time | Calls | Caller                                                | Location                                    |
| -----: | -------: | -----: | ---------------: | ----: | ----------------------------------------------------- | ------------------------------------------- |
| -34.5% | -36.66ms | 100.0% | 106.2ms → 69.6ms |     2 | `Symfony\Component\Console\Terminal::readFromProcess` | `./vendor/symfony/console/Terminal.php:148` |
| +27.7% |  +1.42µs |  <0.1% |    5.1µs → 6.6µs |     8 | `Symfony\Component\Process\Process->getErrorOutput`   | `./vendor/symfony/process/Process.php:696`  |
|  +3.8% |  +0.63µs |  <0.1% |  16.4µs → 17.0µs |     8 | `Symfony\Component\Process\Process->getOutput`        | `./vendor/symfony/process/Process.php:580`  |

###### `file_exists` (`<unknown>`)

|  Change |    Delta |             % |            Time | Calls | Caller                                                 | Location                                            |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------------------------------ | --------------------------------------------------- |
|  -84.6% | -36.58ms | 99.4% → 95.2% |  43.3ms → 6.7ms |   229 | `Composer\Autoload\ClassLoader->findFileWithExtension` | `./vendor/composer/ClassLoader.php:492`             |
| +221.6% |  +0.16ms |   0.2% → 3.3% |   0.1ms → 0.2ms |     3 | `Composer\Autoload\AutoloadGenerator->dump`            | `./src/Composer/Autoload/AutoloadGenerator.php:176` |
|  -94.9% |  -0.07ms |   0.2% → 0.1% |   0.1ms → 3.6µs |     1 | `Composer\Console\Application::{closure}`              | `./src/Composer/Console/Application.php:353 → 349`  |
|  +90.0% | +16.62µs |  <0.1% → 0.5% | 18.5µs → 35.1µs |     2 | `Composer\Util\Filesystem->safeCopy`                   | `./src/Composer/Util/Filesystem.php:904 → 928`      |
|  -49.7% | -11.58µs |   0.1% → 0.2% | 23.3µs → 11.7µs |     1 | `Composer\Factory->createComposer`                     | `./src/Composer/Factory.php:284 → 281`              |

###### `array_map` (`<unknown>`)

|  Change |    Delta |             % |            Time | Calls | Caller                                                     | Location                                                                      |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------------------------- |
|  -99.1% | -26.24ms |  72.7% → 5.3% |  26.5ms → 0.2ms |    19 | `JsonSchema\Entity\JsonPointer->encodePropertyPaths`       | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:71` |
|  -59.1% |  -5.88ms | 27.3% → 93.9% |   9.9ms → 4.1ms |     9 | `Seld\Signal\SignalHandler::create`                        | `./vendor/seld/signal-handler/src/SignalHandler.php:361`                      |
| +120.7% | +16.50µs |  <0.1% → 0.7% | 13.7µs → 30.2µs |     1 | `Symfony\Component\Process\Process->start`                 | `./vendor/symfony/process/Process.php:298`                                    |
|  -44.6% |  -2.96µs |  <0.1% → 0.1% |   6.6µs → 3.7µs |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`  | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`         |
|  +94.8% |  +0.55µs |         <0.1% |   0.6µs → 1.1µs |     1 | `Composer\Autoload\AutoloadGenerator->getIncludeFilesFile` | `./src/Composer/Autoload/AutoloadGenerator.php:690`                           |

###### `openssl_x509_parse` (`<unknown>`)

| Change |    Delta |      % |           Time | Calls | Caller                                       | Location                                           |
| -----: | -------: | -----: | -------------: | ----: | -------------------------------------------- | -------------------------------------------------- |
| -74.4% | -18.83ms | 100.0% | 25.3ms → 6.5ms |     1 | `Composer\CaBundle\CaBundle::validateCaFile` | `./vendor/composer/ca-bundle/src/CaBundle.php:161` |

###### `preg_match_all` (`<unknown>`)

| Change |    Delta |            % |           Time |   Calls | Caller                                                               | Location                                                     |
| -----: | -------: | -----------: | -------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| -99.1% | -14.90ms | 93.0% → 6.7% | 15.0ms → 0.1ms | 50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |
| +60.0% |  +0.68ms | 7.0% → 93.3% |  1.1ms → 1.8ms |      82 | `Composer\Pcre\Preg::matchAll`                                       | `./vendor/composer/pcre/src/Preg.php:88`                     |

###### `preg_match` (`<unknown>`)

|   Change |    Delta |             % |           Time | Calls | Caller                                                                     | Location                                                                   |
| -------: | -------: | ------------: | -------------: | ----: | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
|   -88.3% | -21.99ms | 84.8% → 18.3% | 24.9ms → 2.9ms | 2,322 | `Composer\Pcre\Preg::pregMatch`                                            | `./vendor/composer/pcre/src/Preg.php:427`                                  |
| +7133.7% | +11.73ms |  0.6% → 74.7% | 0.2ms → 11.9ms |    82 | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator->isAccepted` | `./vendor/symfony/finder/Iterator/MultiplePcreFilterIterator.php:56`       |
|   -92.0% |  -2.89ms |  10.7% → 1.6% |  3.1ms → 0.3ms |    48 | `Symfony\Component\Console\Command\Command->validateName`                  | `./vendor/symfony/console/Command/Command.php:704`                         |
|   -93.0% |  -0.50ms |   1.8% → 0.2% | 0.5ms → 37.7µs |     1 | `Symfony\Component\Finder\Finder->normalizeDir`                            | `./vendor/symfony/finder/Finder.php:792`                                   |
|  +221.6% |  +0.37ms |   0.6% → 3.3% |  0.2ms → 0.5ms |    40 | `JsonSchema\Uri\UriResolver->parse`                                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriResolver.php:29` |

###### `stream_select` (`<unknown>`)

| Change |    Delta |             % |           Time |   Calls | Caller                                                    | Location                                              |
| -----: | -------: | ------------: | -------------: | ------: | --------------------------------------------------------- | ----------------------------------------------------- |
| -92.7% |  -9.14ms | 99.4% → 95.2% |  9.9ms → 0.7ms | 27 → 29 | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102`    |
| -35.2% | -19.70µs |   0.6% → 4.8% | 0.1ms → 36.3µs |       8 | `Symfony\Component\Process\Pipes\AbstractPipes->write`    | `./vendor/symfony/process/Pipes/AbstractPipes.php:93` |

###### `array_filter` (`<unknown>`)

|  Change |    Delta |             % |           Time | Calls | Caller                                                     | Location                                                          |
| ------: | -------: | ------------: | -------------: | ----: | ---------------------------------------------------------- | ----------------------------------------------------------------- |
|  -37.2% |  -4.99ms | 99.8% → 99.7% | 13.4ms → 8.4ms |    89 | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62`               |
| +192.0% | +10.33µs |  <0.1% → 0.2% | 5.4µs → 15.7µs |     1 | `Composer\ClassMapGenerator\PhpFileParser::getExtraTypes`  | `./vendor/composer/class-map-generator/src/PhpFileParser.php:111` |
|  -36.7% |  -5.08µs |          0.1% | 13.8µs → 8.8µs |     1 | `Symfony\Component\Console\Input\Input->validate`          | `./vendor/symfony/console/Input/Input.php:66`                     |
|  -72.7% |  -0.88µs |         <0.1% |  1.2µs → 0.3µs |     1 | `Composer\Autoload\AutoloadGenerator->filterPackageMap`    | `./src/Composer/Autoload/AutoloadGenerator.php:1322 → 1325`       |

###### `fwrite` (`<unknown>`)

| Change |   Delta |     % |          Time |   Calls | Caller                                                   | Location                                              |
| -----: | ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------------------------------------------------- |
| -43.7% | -4.08ms | 99.9% | 9.3ms → 5.3ms | 50 → 18 | `Symfony\Component\Console\Output\StreamOutput->doWrite` | `./vendor/symfony/console/Output/StreamOutput.php:67` |
|  -3.5% | -0.28µs |  0.1% | 8.0µs → 7.8µs | 11 → 10 | `Symfony\Component\Process\Process->addErrorOutput`      | `./vendor/symfony/process/Process.php:966`            |

###### `fopen` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Caller                                                | Location                                       |
| -----: | ------: | ------------: | ------------: | ----: | ----------------------------------------------------- | ---------------------------------------------- |
| -98.5% | -3.44ms | 91.9% → 19.1% | 3.5ms → 0.1ms |    16 | `Symfony\Component\Process\Process->resetProcessData` | `./vendor/symfony/process/Process.php:1486`    |
| -27.5% | -0.08ms |  8.1% → 80.9% | 0.3ms → 0.2ms |     4 | `Composer\Util\Filesystem->safeCopy`                  | `./src/Composer/Util/Filesystem.php:904 → 928` |

###### `is_dir` (`<unknown>`)

| Change |    Delta |             % |           Time | Calls | Caller                                               | Location                                           |
| -----: | -------: | ------------: | -------------: | ----: | ---------------------------------------------------- | -------------------------------------------------- |
| -96.3% |  -2.63ms | 83.4% → 27.8% |  2.7ms → 0.1ms |     8 | `Symfony\Component\Process\Process->start`           | `./vendor/symfony/process/Process.php:298`         |
| -44.1% |  -0.14ms |  9.8% → 49.5% |  0.3ms → 0.2ms |     3 | `Composer\Util\Silencer::call`                       | `./src/Composer/Util/Silencer.php:63`              |
| -97.9% |  -0.09ms |   2.8% → 0.5% |  0.1ms → 1.9µs |     1 | `Composer\CaBundle\CaBundle::isDir`                  | `./vendor/composer/ca-bundle/src/CaBundle.php:276` |
| -74.7% | -49.83µs |   2.0% → 4.7% | 0.1ms → 16.9µs |     2 | `Composer\Util\StreamContextFactory::getTlsDefaults` | `./src/Composer/Util/StreamContextFactory.php:138` |
|    new | +29.29µs |   0.0% → 8.1% |   0ms → 29.3µs | 0 → 2 | `Composer\Factory::getComposerFile`                  | `./src/Composer/Factory.php:224`                   |

###### `exit` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                       | Location                                       |
| -----: | ------: | -----: | ------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| -99.9% | -2.86ms | 100.0% | 2.9ms → 3.0µs |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `preg_split` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                     | Location                                            |
| -----: | ------: | -----: | ------------: | ----: | ---------------------------------------------------------- | --------------------------------------------------- |
| -92.0% | -2.78ms | 100.0% | 3.0ms → 0.2ms |    89 | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62` |

###### `strtr` (`<unknown>`)

| Change |    Delta |            % |            Time |   Calls | Caller                                                               | Location                                                                      |
| -----: | -------: | -----------: | --------------: | ------: | -------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| -99.0% |  -1.91ms | 80.9% → 5.6% |  1.9ms → 19.8µs | 50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`                  |
| -27.6% |  -0.06ms | 9.6% → 47.1% |           0.2ms |     231 | `Composer\Autoload\ClassLoader->findFileWithExtension`               | `./vendor/composer/ClassLoader.php:492`                                       |
| -56.0% | -24.81µs |  1.9% → 5.5% | 44.3µs → 19.5µs |     140 | `Composer\Util\Filesystem->findShortestPath`                         | `./src/Composer/Util/Filesystem.php:442 → 466`                                |
| -39.1% | -12.77µs |  1.4% → 5.6% | 32.7µs → 19.9µs |      45 | `JsonSchema\Entity\JsonPointer->decodePath`                          | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:84` |
| -42.4% |  -8.54µs |  0.8% → 3.3% | 20.1µs → 11.6µs |      36 | `JsonSchema\Entity\JsonPointer->encodePath`                          | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:94` |

###### `php_uname` (`<unknown>`)

| Change |   Delta |             % |           Time | Calls | Caller                                                           | Location                                                |
| -----: | ------: | ------------: | -------------: | ----: | ---------------------------------------------------------------- | ------------------------------------------------------- |
| -99.8% | -1.87ms | 99.2% → 30.0% |  1.9ms → 3.7µs |     2 | `Composer\Console\Application->doRun`                            | `./src/Composer/Console/Application.php:151`            |
| -39.4% | -5.63µs |  0.8% → 70.0% | 14.3µs → 8.7µs |     2 | `Symfony\Component\Console\Output\ConsoleOutput->isRunningOS400` | `./vendor/symfony/console/Output/ConsoleOutput.php:136` |

###### `is_file` (`<unknown>`)

| Change |    Delta |             % |            Time | Calls | Caller                                                    | Location                                                              |
| -----: | -------: | ------------: | --------------: | ----: | --------------------------------------------------------- | --------------------------------------------------------------------- |
| -99.8% |  -1.60ms |  73.8% → 0.8% |   1.6ms → 2.6µs |     1 | `Composer\Util\Filesystem::isReadable`                    | `./src/Composer/Util/Filesystem.php:670 → 694`                        |
| -58.3% |  -0.13ms | 10.6% → 27.8% |   0.2ms → 0.1ms |     9 | `Composer\Json\JsonFile->exists`                          | `./src/Composer/Json/JsonFile.php:83`                                 |
| -37.3% |  -0.10ms | 11.9% → 46.8% |   0.3ms → 0.2ms |     2 | `Composer\CaBundle\CaBundle::isFile`                      | `./vendor/composer/ca-bundle/src/CaBundle.php:261`                    |
| +88.3% | +21.12µs |  1.1% → 13.0% | 23.9µs → 45.0µs |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
| -96.5% | -14.92µs |   0.7% → 0.2% |  15.5µs → 0.5µs |     1 | `Composer\Console\Application->doRun`                     | `./src/Composer/Console/Application.php:151`                          |

###### `substr` (`<unknown>`)

| Change |    Delta |             % |            Time |    Calls | Caller                                                               | Location                                                          |
| -----: | -------: | ------------: | --------------: | -------: | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| -82.6% |  -1.54ms | 85.8% → 60.6% |   1.9ms → 0.3ms |    1,640 | `Composer\ClassMapGenerator\PhpFileCleaner->clean`                   | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |
| -82.5% |  -0.06ms |   3.2% → 2.2% |  0.1ms → 12.0µs | 150 → 54 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`      |
| -12.5% | -15.84µs |  5.8% → 20.7% |           0.1ms |      678 | `Composer\Autoload\ClassLoader->findFileWithExtension`               | `./vendor/composer/ClassLoader.php:492`                           |
| -45.5% | -10.31µs |   1.0% → 2.3% | 22.6µs → 12.3µs |       78 | `Composer\Util\Filesystem->findShortestPath`                         | `./src/Composer/Util/Filesystem.php:442 → 466`                    |
| -30.6% | -10.20µs |   1.5% → 4.3% | 33.4µs → 23.2µs |      134 | `Composer\Util\Filesystem->normalizePath`                            | `./src/Composer/Util/Filesystem.php:574 → 599`                    |

###### `mkdir` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Caller                                            | Location                                       |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------------------------------- | ---------------------------------------------- |
| -69.6% | -1.10ms | 84.1% → 80.8% | 1.6ms → 0.5ms |     2 | `Composer\Util\Silencer::call`                    | `./src/Composer/Util/Silencer.php:63`          |
| -61.7% | -0.18ms | 15.9% → 19.2% | 0.3ms → 0.1ms |     2 | `Composer\Util\Filesystem->ensureDirectoryExists` | `./src/Composer/Util/Filesystem.php:246 → 247` |

###### `str_starts_with` (`<unknown>`)

| Change |   Delta |             % |            Time | Calls | Caller                                                          | Location                                               |
| -----: | ------: | ------------: | --------------: | ----: | --------------------------------------------------------------- | ------------------------------------------------------ |
| -93.1% | -1.16ms | 98.3% → 81.0% |   1.2ms → 0.1ms |   263 | `Symfony\Component\Console\Input\InputOption->__construct`      | `./vendor/symfony/console/Input/InputOption.php:62`    |
| -10.3% | -1.78µs |  1.4% → 14.7% | 17.3µs → 15.5µs |   112 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304`     |
| +43.9% | +0.75µs |   0.1% → 2.3% |   1.7µs → 2.5µs |    20 | `Symfony\Component\Console\Input\ArgvInput->getParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:329`     |
| -66.7% | -0.42µs |  <0.1% → 0.2% |   0.6µs → 0.2µs |     1 | `Composer\Repository\ComposerRepository->__construct`           | `./src/Composer/Repository/ComposerRepository.php:138` |
| -26.2% | -0.37µs |   0.1% → 1.0% |   1.4µs → 1.0µs |     7 | `Composer\Util\Filesystem->findShortestPathCode`                | `./src/Composer/Util/Filesystem.php:493 → 518`         |

##### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104`)

|   Change |    Delta |             % |              Time | Calls | Callee                                                        | Location                                                              |
| -------: | -------: | ------------: | ----------------: | ----: | ------------------------------------------------------------- | --------------------------------------------------------------------- |
|   +13.6% | +92.48ms | 83.3% → 81.4% | 681.4ms → 773.8ms |    41 | `Composer\ClassMapGenerator\PhpFileParser::findClasses`       | `./vendor/composer/class-map-generator/src/PhpFileParser.php:29`      |
|   -91.3% | -18.51ms |   2.5% → 0.2% |    20.3ms → 1.8ms |     1 | `Symfony\Component\Finder\Finder->getIterator`                | `./vendor/symfony/finder/Finder.php:611`                              |
|   +27.8% | +17.97ms |   7.9% → 8.7% |   64.7ms → 82.6ms |    41 | `next`                                                        | `FilterIterator`                                                      |
| +1668.2% | +12.53ms |   0.1% → 1.4% |    0.8ms → 13.3ms |     1 | `rewind`                                                      | `FilterIterator`                                                      |
|  +129.5% |  +5.86ms |   0.6% → 1.1% |    4.5ms → 10.4ms |    41 | `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286` |

###### `Composer\ClassMapGenerator\PhpFileCleaner->clean` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73`)

|  Change |    Delta |             % |              Time | Calls | Callee                                                  | Location                                                           |
| ------: | -------: | ------------: | ----------------: | ----: | ------------------------------------------------------- | ------------------------------------------------------------------ |
|  +13.9% | +63.55ms | 81.6% → 79.8% | 458.6ms → 522.2ms | 1,869 | `Composer\ClassMapGenerator\PhpFileCleaner->match`      | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244` |
| +838.4% |  +5.11ms |   0.1% → 0.9% |     0.6ms → 5.7ms |    39 | `Composer\Pcre\Preg::isMatch`                           | `./vendor/composer/pcre/src/Preg.php:289`                          |
|  -82.6% |  -1.54ms |  0.3% → <0.1% |     1.9ms → 0.3ms | 1,640 | `substr`                                                | `<unknown>`                                                        |
|  -90.6% |  -0.06ms |         <0.1% |     0.1ms → 6.3µs |     2 | `Composer\ClassMapGenerator\PhpFileCleaner->skipString` | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:156` |
|   +9.2% | +17.40µs |         <0.1% |             0.2ms |    41 | `Composer\ClassMapGenerator\PhpFileCleaner->skipToPhp`  | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:144` |

###### `Composer\ClassMapGenerator\PhpFileParser::findClasses` (`./vendor/composer/class-map-generator/src/PhpFileParser.php:29`)

|  Change |    Delta |             % |              Time | Calls | Callee                                             | Location                                                          |
| ------: | -------: | ------------: | ----------------: | ----: | -------------------------------------------------- | ----------------------------------------------------------------- |
|  +16.5% | +92.56ms | 82.5% → 84.6% | 561.9ms → 654.5ms |    41 | `Composer\ClassMapGenerator\PhpFileCleaner->clean` | `./vendor/composer/class-map-generator/src/PhpFileCleaner.php:73` |
|  +75.7% | +10.09ms |   2.0% → 3.0% |   13.3ms → 23.4ms |    41 | `php_strip_whitespace`                             | `<unknown>`                                                       |
| +160.8% |  +4.22ms |   0.4% → 0.9% |     2.6ms → 6.8ms |    41 | `Composer\Pcre\Preg::matchAllStrictGroups`         | `./vendor/composer/pcre/src/Preg.php:112`                         |
|  -16.7% |  -1.91ms |   1.7% → 1.2% |    11.4ms → 9.5ms |    41 | `Composer\Pcre\Preg::matchAll`                     | `./vendor/composer/pcre/src/Preg.php:88`                          |
| +616.9% |  +0.56ms |  <0.1% → 0.1% |     0.1ms → 0.6ms |    40 | `str_replace`                                      | `<unknown>`                                                       |

###### `Composer\Factory::createConfig` (`./src/Composer/Factory.php:165`)

|    Change |    Delta |             % |            Time | Calls | Callee                                | Location                              |
| --------: | -------: | ------------: | --------------: | ----: | ------------------------------------- | ------------------------------------- |
|   +185.7% | +27.02ms | 27.2% → 32.7% | 14.6ms → 41.6ms |     1 | `Composer\Factory::getHomeDir`        | `./src/Composer/Factory.php:58`       |
|   +304.2% | +20.00ms | 12.3% → 20.9% |  6.6ms → 26.6ms |     1 | `Composer\Factory::getCacheDir`       | `./src/Composer/Factory.php:99`       |
| +55240.0% | +15.72ms |  0.1% → 12.4% | 28.5µs → 15.7ms |     2 | `Composer\Json\JsonFile->__construct` | `./src/Composer/Json/JsonFile.php:64` |
|   +788.8% | +12.95ms |  3.1% → 11.5% |  1.6ms → 14.6ms |     6 | `Composer\Config->get`                | `./src/Composer/Config.php:279`       |
|    -46.3% |  -8.92ms |  36.0% → 8.1% | 19.3ms → 10.3ms |     1 | `Composer\Config->__construct`        | `./src/Composer/Config.php:122`       |

###### `Symfony\Component\Console\Input\InputDefinition->setDefinition` (`./vendor/symfony/console/Input/InputDefinition.php:50`)

|  Change |    Delta |             % |             Time | Calls | Callee                                                          | Location                                                 |
| ------: | -------: | ------------: | ---------------: | ----: | --------------------------------------------------------------- | -------------------------------------------------------- |
| +155.4% | +64.78ms | 93.0% → 92.9% | 41.7ms → 106.5ms |    67 | `Symfony\Component\Console\Input\InputDefinition->setOptions`   | `./vendor/symfony/console/Input/InputDefinition.php:206` |
| +247.6% |  +5.47ms |   4.9% → 6.7% |    2.2ms → 7.7ms |    67 | `Symfony\Component\Console\Input\InputDefinition->setArguments` | `./vendor/symfony/console/Input/InputDefinition.php:71`  |

###### `Composer\ClassMapGenerator\PhpFileCleaner->match` (`./vendor/composer/class-map-generator/src/PhpFileCleaner.php:244`)

| Change |    Delta |             % |              Time | Calls | Callee                                    | Location                                  |
| -----: | -------: | ------------: | ----------------: | ----: | ----------------------------------------- | ----------------------------------------- |
| +22.1% | +86.33ms | 85.0% → 91.2% | 390.0ms → 476.3ms | 1,869 | `Composer\Pcre\Preg::isMatchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:304` |

###### `Symfony\Component\Console\Input\InputDefinition->setOptions` (`./vendor/symfony/console/Input/InputDefinition.php:206`)

|  Change |    Delta |             % |            Time | Calls | Callee                                                        | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------------------------------------- | -------------------------------------------------------- |
| +108.2% | +51.61ms | 99.6% → 92.1% | 47.7ms → 99.3ms |    68 | `Symfony\Component\Console\Input\InputDefinition->addOptions` | `./vendor/symfony/console/Input/InputDefinition.php:219` |

###### `Symfony\Component\Console\Input\InputDefinition->addOptions` (`./vendor/symfony/console/Input/InputDefinition.php:219`)

| Change |    Delta |             % |            Time | Calls | Callee                                                       | Location                                                 |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------------------------------------------ | -------------------------------------------------------- |
| +77.2% | +11.86ms | 29.1% → 26.7% | 15.4ms → 27.2ms |   274 | `Symfony\Component\Console\Input\InputDefinition->addOption` | `./vendor/symfony/console/Input/InputDefinition.php:229` |

###### `Symfony\Component\Console\Command\Command->setDefinition` (`./vendor/symfony/console/Command/Command.php:384`)

|  Change |    Delta |             % |            Time | Calls | Callee                                                           | Location                                                |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------------------------------------------------- | ------------------------------------------------------- |
| +119.2% | +48.95ms | 99.7% → 99.8% | 41.1ms → 90.0ms |    30 | `Symfony\Component\Console\Input\InputDefinition->setDefinition` | `./vendor/symfony/console/Input/InputDefinition.php:50` |

###### `Composer\EventDispatcher\EventDispatcher->doDispatch` (`./src/Composer/EventDispatcher/EventDispatcher.php:179`)

|   Change |    Delta |             % |            Time | Calls | Callee                                                            | Location                                                       |
| -------: | -------: | ------------: | --------------: | ----: | ----------------------------------------------------------------- | -------------------------------------------------------------- |
| +9327.1% | +21.00ms |  0.9% → 34.5% |  0.2ms → 21.2ms |     5 | `Composer\EventDispatcher\EventDispatcher->getListeners`          | `./src/Composer/EventDispatcher/EventDispatcher.php:535 → 533` |
|   -99.8% | -16.21ms | 66.3% → <0.1% | 16.2ms → 24.4µs |     5 | `Composer\EventDispatcher\EventDispatcher->pushEvent`             | `./src/Composer/EventDispatcher/EventDispatcher.php:624 → 622` |
|   -98.4% |  -7.50ms |  31.1% → 0.2% |   7.6ms → 0.1ms |    15 | `Composer\EventDispatcher\EventDispatcher->getCallbackIdentifier` | `./src/Composer/EventDispatcher/EventDispatcher.php:667 → 665` |
|   -53.2% | -32.75µs |  0.3% → <0.1% |  0.1ms → 28.8µs |     5 | `Composer\Util\Platform::getEnv`                                  | `./src/Composer/Util/Platform.php:62 → 64`                     |
|   -58.0% |  -7.32µs |  0.1% → <0.1% |  12.6µs → 5.3µs |     5 | `Composer\EventDispatcher\EventDispatcher->popEvent`              | `./src/Composer/EventDispatcher/EventDispatcher.php:637 → 635` |

###### `Composer\EventDispatcher\EventDispatcher->dispatch` (`./src/Composer/EventDispatcher/EventDispatcher.php:106`)

|  Change |    Delta |             % |            Time | Calls | Callee                                                 | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------------------------------ | -------------------------------------------------------- |
| +152.2% | +36.90ms | 99.8% → 99.9% | 24.2ms → 61.1ms |     3 | `Composer\EventDispatcher\EventDispatcher->doDispatch` | `./src/Composer/EventDispatcher/EventDispatcher.php:179` |

###### `Symfony\Component\Console\Terminal->getHeight` (`./vendor/symfony/console/Terminal.php:44`)

|  Change |    Delta |              % |            Time | Calls | Callee                                               | Location                                   |
| ------: | -------: | -------------: | --------------: | ----: | ---------------------------------------------------- | ------------------------------------------ |
| +147.2% | +36.73ms | 99.9% → 100.0% | 25.0ms → 61.7ms |     1 | `Symfony\Component\Console\Terminal::initDimensions` | `./vendor/symfony/console/Terminal.php:75` |
|  -82.9% |  -2.42µs |          <0.1% |   2.9µs → 0.5µs |     1 | `getenv`                                             | `<unknown>`                                |

###### `Composer\Factory::useXdg` (`./src/Composer/Factory.php:703`)

|  Change |    Delta |             % |            Time | Calls | Callee                         | Location                              |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------ | ------------------------------------- |
| +345.1% | +23.32ms | 98.6% → 71.3% |  6.8ms → 30.1ms |     2 | `Composer\Util\Silencer::call` | `./src/Composer/Util/Silencer.php:63` |
|  -22.8% |  -4.54µs |  0.3% → <0.1% | 19.9µs → 15.3µs |    68 | `strpos`                       | `<unknown>`                           |
|  -61.0% |  -3.33µs |  0.1% → <0.1% |   5.5µs → 2.1µs |     2 | `array_keys`                   | `<unknown>`                           |

###### `Composer\Pcre\Preg::isMatchStrictGroups` (`./vendor/composer/pcre/src/Preg.php:304`)

| Change |    Delta |             % |              Time | Calls | Callee                                  | Location                                 |
| -----: | -------: | ------------: | ----------------: | ----: | --------------------------------------- | ---------------------------------------- |
| -12.6% | -43.45ms | 75.8% → 61.9% | 345.4ms → 301.9ms | 2,084 | `Composer\Pcre\Preg::matchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:52` |

###### `Composer\Console\Input\InputOption->__construct` (`./src/Composer/Console/Input/InputOption.php:46`)

| Change |    Delta |             % |            Time | Calls | Callee                                                     | Location                                             |
| -----: | -------: | ------------: | --------------: | ----: | ---------------------------------------------------------- | ---------------------------------------------------- |
| +23.1% | +14.08ms | 73.0% → 66.3% | 61.0ms → 75.1ms |   213 | `Symfony\Component\Console\Input\InputOption->__construct` | `./vendor/symfony/console/Input/InputOption.php:62`  |
| -90.3% |  -7.18ms |   9.5% → 0.7% |   7.9ms → 0.8ms |    22 | `Symfony\Component\Console\Input\InputOption->acceptValue` | `./vendor/symfony/console/Input/InputOption.php:135` |

###### `Composer\Command\BumpCommand->configure` (`./src/Composer/Command/BumpCommand.php:41`)

|    Change |    Delta |             % |           Time | Calls | Callee                                                     | Location                                            |
| --------: | -------: | ------------: | -------------: | ----: | ---------------------------------------------------------- | --------------------------------------------------- |
| +21444.7% | +27.37ms | 28.2% → 92.2% | 0.1ms → 27.5ms |     1 | `Symfony\Component\Console\Command\Command->setDefinition` | `./vendor/symfony/console/Command/Command.php:384`  |
|  +1025.5% |  +2.09ms |  45.0% → 7.7% |  0.2ms → 2.3ms |     3 | `Composer\Console\Input\InputOption->__construct`          | `./src/Composer/Console/Input/InputOption.php:46`   |
|    -57.6% |  -8.25µs |  3.2% → <0.1% | 14.3µs → 6.1µs |     1 | `Composer\Console\Input\InputArgument->__construct`        | `./src/Composer/Console/Input/InputArgument.php:47` |
|    -17.8% |  -1.50µs |  1.9% → <0.1% |  8.4µs → 6.9µs |     1 | `Symfony\Component\Console\Command\Command->setName`       | `./vendor/symfony/console/Command/Command.php:479`  |
|   +342.4% |  +1.13µs |  0.1% → <0.1% |  0.3µs → 1.5µs |     1 | `Symfony\Component\Console\Command\Command->setHelp`       | `./vendor/symfony/console/Command/Command.php:563`  |

###### `Composer\Factory::getHomeDir` (`./src/Composer/Factory.php:58`)

|   Change |    Delta |             % |           Time | Calls | Callee                              | Location                                     |
| -------: | -------: | ------------: | -------------: | ----: | ----------------------------------- | -------------------------------------------- |
| +3731.3% | +29.89ms |  5.5% → 73.8% | 0.8ms → 30.7ms |     1 | `Composer\Factory::useXdg`          | `./src/Composer/Factory.php:681 → 703`       |
| +1080.5% |  +9.93ms |  6.3% → 26.1% | 0.9ms → 10.8ms |     1 | `Composer\Util\Silencer::call`      | `./src/Composer/Util/Silencer.php:63`        |
|   -99.9% |  -5.23ms | 36.0% → <0.1% |  5.2ms → 7.4µs |     1 | `Composer\Factory::getUserDir`      | `./src/Composer/Factory.php:699 → 721`       |
|   -93.3% |  -0.11ms |  0.8% → <0.1% |  0.1ms → 7.8µs |     1 | `Composer\Util\Platform::getEnv`    | `./src/Composer/Util/Platform.php:62 → 64`   |
|   -34.9% |  -0.29µs |         <0.1% |  0.8µs → 0.5µs |     1 | `Composer\Util\Platform::isWindows` | `./src/Composer/Util/Platform.php:169 → 170` |

###### `Symfony\Component\Console\Input\InputDefinition->__construct` (`./vendor/symfony/console/Input/InputDefinition.php:42`)

|  Change |    Delta |             % |           Time | Calls | Callee                                                           | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | ---------------------------------------------------------------- | ------------------------------------------------------- |
| +551.4% | +20.85ms | 60.8% → 83.6% | 3.8ms → 24.6ms |    37 | `Symfony\Component\Console\Input\InputDefinition->setDefinition` | `./vendor/symfony/console/Input/InputDefinition.php:50` |

###### `Composer\Config->get` (`./src/Composer/Config.php:279`)

|   Change |    Delta |            % |           Time | Calls | Callee                            | Location                              |
| -------: | -------: | -----------: | -------------: | ----: | --------------------------------- | ------------------------------------- |
| +1493.0% | +18.06ms | 4.0% → 37.1% | 1.2ms → 19.3ms |    23 | `Composer\Config->getComposerEnv` | `./src/Composer/Config.php:561 → 560` |
|  +593.0% |  +3.56ms |  2.0% → 8.0% |  0.6ms → 4.2ms |    16 | `Composer\Config->realpath`       | `./src/Composer/Config.php:542 → 541` |
|   -60.1% | -13.41µs | 0.1% → <0.1% | 22.3µs → 8.9µs |    22 | `strtoupper`                      | `<unknown>`                           |
|   -33.0% |  -4.02µs |        <0.1% | 12.2µs → 8.2µs |    25 | `rtrim`                           | `<unknown>`                           |
|   -36.7% |  -3.05µs |        <0.1% |  8.3µs → 5.3µs |    18 | `substr`                          | `<unknown>`                           |

###### `Composer\Util\Silencer::call` (`./src/Composer/Util/Silencer.php:63`)

| Change |   Delta |             % |            Time | Calls | Callee                                    | Location                                           |
| -----: | ------: | ------------: | --------------: | ----: | ----------------------------------------- | -------------------------------------------------- |
| +21.3% | +7.58ms | 86.3% → 68.6% | 35.6ms → 43.2ms |    15 | `Composer\Util\Silencer::suppress`        | `./src/Composer/Util/Silencer.php:33`              |
| -83.3% | -1.47ms |   4.3% → 0.5% |   1.8ms → 0.3ms |     2 | `file_put_contents`                       | `<unknown>`                                        |
| -69.6% | -1.10ms |   3.8% → 0.8% |   1.6ms → 0.5ms |     2 | `mkdir`                                   | `<unknown>`                                        |
| -75.3% | -0.83ms |   2.7% → 0.4% |   1.1ms → 0.3ms |     1 | `Composer\Console\Application::{closure}` | `./src/Composer/Console/Application.php:353 → 349` |
| -44.5% | -0.16ms |   0.9% → 0.3% |   0.4ms → 0.2ms |     6 | `file_get_contents`                       | `<unknown>`                                        |

###### `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` (`./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`)

|    Change |    Delta |            % |            Time | Calls | Callee                                              | Location                                     |
| --------: | -------: | -----------: | --------------: | ----: | --------------------------------------------------- | -------------------------------------------- |
|    -82.7% |  -0.50ms | 45.3% → 0.5% |   0.6ms → 0.1ms |     1 | `Composer\Autoload\ClassLoader->loadClass`          | `./vendor/composer/ClassLoader.php:423`      |
| +12492.7% |  +0.05ms | <0.1% → 0.2% |   0.4µs → 0.1ms |     4 | `getSubPath`                                        | `RecursiveDirectoryIterator`                 |
|     -6.1% | -12.45µs | 15.5% → 0.9% |           0.2ms |    44 | `Symfony\Component\Finder\SplFileInfo->__construct` | `./vendor/symfony/finder/SplFileInfo.php:29` |
|    -13.6% |  -2.43µs |  1.3% → 0.1% | 17.8µs → 15.4µs |    44 | `getFilename`                                       | `DirectoryIterator`                          |

###### `Symfony\Component\Console\Application->getDefinition` (`./vendor/symfony/console/Application.php:343`)

|  Change |    Delta |              % |            Time | Calls | Callee                                                    | Location                                           |
| ------: | -------: | -------------: | --------------: | ----: | --------------------------------------------------------- | -------------------------------------------------- |
| +120.6% | +18.46ms | 99.9% → 100.0% | 15.3ms → 33.8ms |     1 | `Composer\Console\Application->getDefaultInputDefinition` | `./src/Composer/Console/Application.php:656 → 652` |

###### `Symfony\Component\Console\Application->getDefaultInputDefinition` (`./vendor/symfony/console/Application.php:1097`)

|  Change |    Delta |             % |           Time | Calls | Callee                                                         | Location                                                |
| ------: | -------: | ------------: | -------------: | ----: | -------------------------------------------------------------- | ------------------------------------------------------- |
| +594.5% | +20.74ms | 23.4% → 78.3% | 3.5ms → 24.2ms |     1 | `Symfony\Component\Console\Input\InputDefinition->__construct` | `./vendor/symfony/console/Input/InputDefinition.php:42` |
|  -41.3% |  -4.69ms | 76.2% → 21.6% | 11.4ms → 6.7ms |     6 | `Symfony\Component\Console\Input\InputOption->__construct`     | `./vendor/symfony/console/Input/InputOption.php:62`     |
|  -51.2% |  -8.08µs |  0.1% → <0.1% | 15.8µs → 7.7µs |     1 | `Symfony\Component\Console\Input\InputArgument->__construct`   | `./vendor/symfony/console/Input/InputArgument.php:41`   |

###### `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept` (`./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`)

| Change |    Delta |            % |            Time | Calls | Callee                                                                     | Location                                                             |
| -----: | -------: | -----------: | --------------: | ----: | -------------------------------------------------------------------------- | -------------------------------------------------------------------- |
|  -6.6% | -18.60µs | 50.2% → 1.9% |           0.3ms |    41 | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator->isAccepted` | `./vendor/symfony/finder/Iterator/MultiplePcreFilterIterator.php:56` |
| -11.4% |  -1.41µs |  2.2% → 0.1% | 12.4µs → 11.0µs |    41 | `getFilename`                                                              | `SplFileInfo`                                                        |
| -16.2% |  -0.91µs | 1.0% → <0.1% |   5.6µs → 4.7µs |    41 | `current`                                                                  | `IteratorIterator`                                                   |

###### `Symfony\Component\Console\Application->add` (`./vendor/symfony/console/Application.php:523`)

|  Change |    Delta |             % |            Time | Calls | Callee                                                      | Location                                           |
| ------: | -------: | ------------: | --------------: | ----: | ----------------------------------------------------------- | -------------------------------------------------- |
| +142.1% |  +3.65ms | 46.5% → 34.2% |   2.6ms → 6.2ms |    34 | `Symfony\Component\Console\Command\Command->setApplication` | `./vendor/symfony/console/Command/Command.php:135` |
| +227.3% |  +0.17ms |          1.3% |   0.1ms → 0.2ms |    34 | `Symfony\Component\Console\Command\Command->getDefinition`  | `./vendor/symfony/console/Command/Command.php:402` |
| +122.0% | +12.16µs |   0.2% → 0.1% | 10.0µs → 22.1µs |    68 | `Symfony\Component\Console\Command\Command->getName`        | `./vendor/symfony/console/Command/Command.php:508` |
| +221.8% | +11.40µs |          0.1% |  5.1µs → 16.5µs |    34 | `Symfony\Component\Console\Command\Command->getAliases`     | `./vendor/symfony/console/Command/Command.php:631` |
|  +63.5% |  +4.03µs |          0.1% |  6.3µs → 10.4µs |    34 | `Symfony\Component\Console\Command\Command->isEnabled`      | `./vendor/symfony/console/Command/Command.php:180` |

###### `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator->isAccepted` (`./vendor/symfony/finder/Iterator/MultiplePcreFilterIterator.php:56`)

|   Change |    Delta |             % |           Time | Calls | Callee       | Location    |
| -------: | -------: | ------------: | -------------: | ----: | ------------ | ----------- |
| +7133.7% | +11.73ms | 39.6% → 98.2% | 0.2ms → 11.9ms |    82 | `preg_match` | `<unknown>` |

###### `Symfony\Component\Console\Application->getDefaultCommands` (`./vendor/symfony/console/Application.php:1115`)

|  Change |   Delta |             % |           Time | Calls | Callee                                                           | Location                                                  |
| ------: | ------: | ------------: | -------------: | ----: | ---------------------------------------------------------------- | --------------------------------------------------------- |
| +133.5% | +8.60ms | 32.4% → 49.9% | 6.4ms → 15.1ms |     3 | `Symfony\Component\Console\Command\Command->__construct`         | `./vendor/symfony/console/Command/Command.php:99`         |
| +177.8% | +8.00ms | 22.6% → 41.4% | 4.5ms → 12.5ms |     4 | `Composer\Autoload\ClassLoader->loadClass`                       | `./vendor/composer/ClassLoader.php:423`                   |
|  -72.2% | -6.43ms |  44.7% → 8.2% |  8.9ms → 2.5ms |     1 | `Symfony\Component\Console\Command\CompleteCommand->__construct` | `./vendor/symfony/console/Command/CompleteCommand.php:41` |

###### `Symfony\Component\Console\Command\HelpCommand->configure` (`./vendor/symfony/console/Command/HelpCommand.php:35`)

|  Change |    Delta |             % |            Time | Calls | Callee                                                       | Location                                              |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------------------------------------ | ----------------------------------------------------- |
| +426.5% |  +6.81ms | 41.6% → 60.1% |   1.6ms → 8.4ms |     2 | `Composer\Autoload\ClassLoader->loadClass`                   | `./vendor/composer/ClassLoader.php:423`               |
|  -83.4% |  -0.76ms |  23.8% → 1.1% |   0.9ms → 0.2ms |     1 | `Symfony\Component\Console\Command\Command->setName`         | `./vendor/symfony/console/Command/Command.php:479`    |
|  -91.5% |  -0.70ms |  19.9% → 0.5% |   0.8ms → 0.1ms |     1 | `Symfony\Component\Console\Command\Command->setDefinition`   | `./vendor/symfony/console/Command/Command.php:384`    |
|  -34.6% | -19.09µs |   1.4% → 0.3% |  0.1ms → 36.1µs |     2 | `Symfony\Component\Console\Input\InputOption->__construct`   | `./vendor/symfony/console/Input/InputOption.php:62`   |
| +120.3% | +12.38µs |   0.3% → 0.2% | 10.3µs → 22.7µs |     1 | `Symfony\Component\Console\Input\InputArgument->__construct` | `./vendor/symfony/console/Input/InputArgument.php:41` |

###### `Composer\ClassMapGenerator\ClassMapGenerator::normalizePath` (`./vendor/composer/class-map-generator/src/ClassMapGenerator.php:286`)

|  Change |   Delta |             % |            Time | Calls | Callee                                    | Location                                  |
| ------: | ------: | ------------: | --------------: | ----: | ----------------------------------------- | ----------------------------------------- |
| +311.7% | +4.21ms | 29.8% → 53.5% |   1.3ms → 5.6ms |    41 | `Composer\Pcre\Preg::isMatchStrictGroups` | `./vendor/composer/pcre/src/Preg.php:304` |
| +996.9% | +2.96ms |  6.6% → 31.3% |   0.3ms → 3.3ms |    41 | `Composer\Pcre\Preg::replaceCallback`     | `./vendor/composer/pcre/src/Preg.php:177` |
|   +4.3% | +1.90µs |   1.0% → 0.4% | 43.8µs → 45.7µs |    41 | `explode`                                 | `<unknown>`                               |
|   -7.7% | -1.82µs |   0.5% → 0.2% | 23.5µs → 21.7µs |    82 | `strpos`                                  | `<unknown>`                               |
|   -6.3% | -1.10µs |   0.4% → 0.2% | 17.5µs → 16.4µs |    41 | `strtr`                                   | `<unknown>`                               |

###### `Composer\Json\JsonFile->__construct` (`./src/Composer/Json/JsonFile.php:64`)

|    Change |    Delta |             % |           Time | Calls | Callee                                     | Location                                  |
| --------: | -------: | ------------: | -------------: | ----: | ------------------------------------------ | ----------------------------------------- |
| +10108.2% | +16.03ms | 25.1% → 73.9% | 0.2ms → 16.2ms |     9 | `Composer\Pcre\Preg::isMatch`              | `./vendor/composer/pcre/src/Preg.php:289` |
|   +937.8% |  +4.13ms | 69.7% → 20.8% |  0.4ms → 4.6ms |     1 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423`   |

###### `Composer\Command\InstallCommand->configure` (`./src/Composer/Command/InstallCommand.php:38`)

|  Change |    Delta |             % |            Time | Calls | Callee                                                     | Location                                            |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------------------------------------------- | --------------------------------------------------- |
| +114.0% | +18.34ms | 65.7% → 75.5% | 16.1ms → 34.4ms |    20 | `Composer\Console\Input\InputOption->__construct`          | `./src/Composer/Console/Input/InputOption.php:46`   |
|  -99.1% |  -2.16ms |  8.9% → <0.1% |  2.2ms → 19.9µs |     1 | `Symfony\Component\Console\Command\Command->setAliases`    | `./vendor/symfony/console/Command/Command.php:612`  |
| +395.7% |  +1.53ms |   1.6% → 4.2% |   0.4ms → 1.9ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                 | `./vendor/composer/ClassLoader.php:423`             |
|  -11.2% |  -0.65ms | 23.5% → 11.2% |   5.7ms → 5.1ms |     1 | `Symfony\Component\Console\Command\Command->setDefinition` | `./vendor/symfony/console/Command/Command.php:384`  |
|  +78.1% |  +5.21µs |         <0.1% |  6.7µs → 11.9µs |     1 | `Composer\Console\Input\InputArgument->__construct`        | `./src/Composer/Console/Input/InputArgument.php:47` |

###### `Composer\EventDispatcher\EventDispatcher->getListeners` (`./src/Composer/EventDispatcher/EventDispatcher.php:533`)

| Change |    Delta |            % |           Time | Calls | Callee                                                         | Location                                                       |
| -----: | -------: | -----------: | -------------: | ----: | -------------------------------------------------------------- | -------------------------------------------------------------- |
| -47.1% | -32.69µs | 30.8% → 0.2% | 0.1ms → 36.7µs |     5 | `Composer\EventDispatcher\EventDispatcher->getScriptListeners` | `./src/Composer/EventDispatcher/EventDispatcher.php:566 → 564` |
| -45.1% |  -2.50µs | 2.5% → <0.1% |  5.5µs → 3.0µs |     5 | `krsort`                                                       | `<unknown>`                                                    |
| -43.8% |  -1.83µs | 1.9% → <0.1% |  4.2µs → 2.4µs |    10 | `array_merge`                                                  | `<unknown>`                                                    |
| -25.0% |  -1.53µs | 2.7% → <0.1% |  6.1µs → 4.6µs |    30 | `Composer\EventDispatcher\Event->getName`                      | `./src/Composer/EventDispatcher/Event.php:61`                  |

###### `Composer\Factory::getCacheDir` (`./src/Composer/Factory.php:99`)

| Change |   Delta |             % |           Time | Calls | Callee                              | Location                                     |
| -----: | ------: | ------------: | -------------: | ----: | ----------------------------------- | -------------------------------------------- |
| +89.7% | +5.43ms | 92.0% → 43.2% | 6.0ms → 11.5ms |     1 | `Composer\Factory::useXdg`          | `./src/Composer/Factory.php:681 → 703`       |
| -33.8% | -4.83µs |  0.2% → <0.1% | 14.3µs → 9.5µs |     2 | `Composer\Util\Platform::getEnv`    | `./src/Composer/Util/Platform.php:62 → 64`   |
| -42.1% | -4.66µs |  0.2% → <0.1% | 11.1µs → 6.4µs |     1 | `Composer\Factory::getUserDir`      | `./src/Composer/Factory.php:699 → 721`       |
| -48.7% | -2.50µs |  0.1% → <0.1% |  5.1µs → 2.6µs |     1 | `is_dir`                            | `<unknown>`                                  |
| -38.7% | -0.29µs |         <0.1% |  0.8µs → 0.5µs |     1 | `Composer\Util\Platform::isWindows` | `./src/Composer/Util/Platform.php:169 → 170` |

###### `Composer\Console\Application->getDefaultInputDefinition` (`./src/Composer/Console/Application.php:652`)

|  Change |    Delta |             % |            Time | Calls | Callee                                                             | Location                                                 |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------------------------------------------ | -------------------------------------------------------- |
| +107.4% | +16.03ms | 97.5% → 91.7% | 14.9ms → 31.0ms |     1 | `Symfony\Component\Console\Application->getDefaultInputDefinition` | `./vendor/symfony/console/Application.php:1097`          |
|  -64.9% |  -0.17ms |   1.7% → 0.3% |   0.3ms → 0.1ms |     5 | `Symfony\Component\Console\Input\InputOption->__construct`         | `./vendor/symfony/console/Input/InputOption.php:62`      |
|  +25.1% |  +7.95µs |   0.2% → 0.1% | 31.7µs → 39.7µs |     5 | `Symfony\Component\Console\Input\InputDefinition->addOption`       | `./vendor/symfony/console/Input/InputDefinition.php:229` |

###### `Composer\Config->getComposerEnv` (`./src/Composer/Config.php:560`)

|   Change |    Delta |             % |           Time | Calls | Callee                           | Location                                   |
| -------: | -------: | ------------: | -------------: | ----: | -------------------------------- | ------------------------------------------ |
| +6866.3% | +13.81ms | 16.6% → 72.7% | 0.2ms → 14.0ms |    23 | `Composer\Util\Platform::getEnv` | `./src/Composer/Util/Platform.php:62 → 64` |

###### `Composer\Util\Platform::expandPath` (`./src/Composer/Util/Platform.php:97`)

| Change |   Delta |            % |          Time | Calls | Callee                        | Location                                  |
| -----: | ------: | -----------: | ------------: | ----: | ----------------------------- | ----------------------------------------- |
| -91.9% | -4.58ms | 92.4% → 1.7% | 5.0ms → 0.4ms |    25 | `Composer\Pcre\Preg::isMatch` | `./vendor/composer/pcre/src/Preg.php:289` |

###### `Composer\Installer\PluginInstaller->__construct` (`./src/Composer/Installer/PluginInstaller.php:33`)

|    Change |    Delta |             % |            Time | Calls | Callee                                             | Location                                           |
| --------: | -------: | ------------: | --------------: | ----: | -------------------------------------------------- | -------------------------------------------------- |
| +35441.8% | +16.51ms | 92.9% → 99.8% | 46.6µs → 16.6ms |     1 | `Composer\Installer\LibraryInstaller->__construct` | `./src/Composer/Installer/LibraryInstaller.php:56` |

###### `Composer\Installer\LibraryInstaller->__construct` (`./src/Composer/Installer/LibraryInstaller.php:56`)

|    Change |    Delta |             % |           Time | Calls | Callee                                  | Location                          |
| --------: | -------: | ------------: | -------------: | ----: | --------------------------------------- | --------------------------------- |
| +16643.5% | +16.49ms | 27.0% → 99.7% | 0.1ms → 16.6ms |     2 | `Composer\Config->get`                  | `./src/Composer/Config.php:279`   |
|    -18.6% |  -0.24µs |  0.4% → <0.1% |  1.3µs → 1.1µs |     2 | `Composer\Composer->getDownloadManager` | `./src/Composer/Composer.php:125` |
|    +10.5% |  +0.04µs |  0.1% → <0.1% |          0.4µs |     2 | `rtrim`                                 | `<unknown>`                       |

###### `Composer\Factory->createDefaultInstallers` (`./src/Composer/Factory.php:582`)

|    Change |    Delta |             % |            Time | Calls | Callee                                             | Location                                           |
| --------: | -------: | ------------: | --------------: | ----: | -------------------------------------------------- | -------------------------------------------------- |
| +32959.3% | +16.54ms |  0.3% → 48.5% |  0.1ms → 16.6ms |     1 | `Composer\Installer\PluginInstaller->__construct`  | `./src/Composer/Installer/PluginInstaller.php:33`  |
|    -99.9% |  -3.83ms | 19.8% → <0.1% |   3.8ms → 2.3µs |     1 | `Composer\Installer\BinaryInstaller->__construct`  | `./src/Composer/Installer/BinaryInstaller.php:46`  |
|    -95.5% |  -3.11ms |  16.8% → 0.4% |   3.3ms → 0.1ms |     3 | `Composer\Config->get`                             | `./src/Composer/Config.php:279`                    |
|    +14.8% |  +1.74ms | 60.7% → 39.4% | 11.8ms → 13.5ms |     4 | `Composer\Autoload\ClassLoader->loadClass`         | `./vendor/composer/ClassLoader.php:423`            |
|    -74.4% |  -0.24ms |   1.7% → 0.2% |   0.3ms → 0.1ms |     1 | `Composer\Installer\LibraryInstaller->__construct` | `./src/Composer/Installer/LibraryInstaller.php:56` |

###### `Composer\Command\ReinstallCommand->configure` (`./src/Composer/Command/ReinstallCommand.php:37`)

|   Change |    Delta |             % |           Time | Calls | Callee                                                       | Location                                            |
| -------: | -------: | ------------: | -------------: | ----: | ------------------------------------------------------------ | --------------------------------------------------- |
| +1746.5% | +13.19ms | 63.1% → 88.9% | 0.8ms → 13.9ms |    11 | `Composer\Console\Input\InputOption->__construct`            | `./src/Composer/Console/Input/InputOption.php:46`   |
|  +349.8% |  +1.14ms |  27.3% → 9.4% |  0.3ms → 1.5ms |     1 | `Symfony\Component\Console\Command\Command->setDefinition`   | `./vendor/symfony/console/Command/Command.php:384`  |
|   -60.7% |  -3.21µs |  0.4% → <0.1% |  5.3µs → 2.1µs |     1 | `Symfony\Component\Console\Command\Command->setName`         | `./vendor/symfony/console/Command/Command.php:479`  |
|   +40.1% |  +2.79µs |   0.6% → 0.1% |  7.0µs → 9.8µs |     1 | `Composer\Console\Input\InputArgument->__construct`          | `./src/Composer/Console/Input/InputArgument.php:47` |
|   +26.4% |  +0.55µs |  0.2% → <0.1% |  2.1µs → 2.6µs |     1 | `Composer\Command\ReinstallCommand->suggestInstalledPackage` | `./src/Composer/Command/CompletionTrait.php:63`     |

###### `next` (`FilterIterator`)

|   Change |    Delta |            % |           Time | Calls | Callee                                                                          | Location                                                                 |
| -------: | -------: | -----------: | -------------: | ----: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| +3133.8% | +21.44ms | 1.1% → 26.8% | 0.7ms → 22.1ms |    40 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current`         | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62`     |
| +2395.2% | +12.97ms | 0.8% → 16.4% | 0.5ms → 13.5ms |    40 | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`              | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`         |
|   -93.2% |  -6.87ms | 11.4% → 0.6% |  7.4ms → 0.5ms |    40 | `Symfony\Component\Finder\Iterator\PathFilterIterator->accept`                  | `./vendor/symfony/finder/Iterator/PathFilterIterator.php:30`             |
|   -65.5% |  -3.87ms |  9.1% → 2.5% |  5.9ms → 2.0ms |    43 | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator->hasChildren` | `./vendor/symfony/finder/Iterator/ExcludeDirectoryFilterIterator.php:80` |
|  +215.3% |  +0.51ms |  0.4% → 0.9% |  0.2ms → 0.7ms |     3 | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator->getChildren` | `./vendor/symfony/finder/Iterator/ExcludeDirectoryFilterIterator.php:89` |

###### `rewind` (`FilterIterator`)

|     Change |    Delta |            % |            Time | Calls | Callee                                                                  | Location                                                             |
| ---------: | -------: | -----------: | --------------: | ----: | ----------------------------------------------------------------------- | -------------------------------------------------------------------- |
|  +67541.9% | +11.74ms | 2.1% → 87.5% | 17.4µs → 11.8ms |     1 | `Symfony\Component\Finder\Iterator\PathFilterIterator->accept`          | `./vendor/symfony/finder/Iterator/PathFilterIterator.php:30`         |
|     -67.0% |  -0.43ms | 79.4% → 1.6% |   0.6ms → 0.2ms |     4 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->current` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:62` |
| +105036.0% |  +0.26ms | <0.1% → 2.0% |   0.3µs → 0.3ms |     3 | `current`                                                               | `IteratorIterator`                                                   |
|    +439.2% | +46.29µs |  1.3% → 0.4% |  10.5µs → 0.1ms |     1 | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator->accept`      | `./vendor/symfony/finder/Iterator/FileTypeFilterIterator.php:45`     |
|    +110.2% | +23.42µs |  2.6% → 0.3% | 21.3µs → 44.7µs |     1 | `Symfony\Component\Finder\Iterator\FilenameFilterIterator->accept`      | `./vendor/symfony/finder/Iterator/FilenameFilterIterator.php:31`     |

###### `file_get_contents` (`<unknown>`)

| Change |   Delta |           % |            Time | Calls | Callee                               | Location                                  |
| -----: | ------: | ----------: | --------------: | ----: | ------------------------------------ | ----------------------------------------- |
| -43.0% | -9.75µs | 1.1% → 0.2% | 22.7µs → 12.9µs |     6 | `Composer\Util\ErrorHandler::handle` | `./src/Composer/Util/ErrorHandler.php:38` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|  Change |   Delta |             % |          Time | Calls | Callee                                                                      | Location                                                             |
| ------: | ------: | ------------: | ------------: | ----: | --------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| +157.7% | +0.28ms | 93.9% → 96.4% | 0.2ms → 0.5ms |     3 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator->__construct` | `./vendor/symfony/finder/Iterator/RecursiveDirectoryIterator.php:42` |

###### `{main}` (`./bin/composer:1`)

| Change |    Delta |             % |            Time | Calls | Callee                                        | Location                                                     |
| -----: | -------: | ------------: | --------------: | ----: | --------------------------------------------- | ------------------------------------------------------------ |
| -38.3% |  -1.322s | 96.8% → 98.5% |   3.45s → 2.13s |     1 | `Composer\Console\Application->run`           | `./src/Composer/Console/Application.php:142`                 |
| -82.3% | -55.18ms |   1.9% → 0.5% | 67.0ms → 11.9ms |     1 | `Composer\Console\Application->__construct`   | `./src/Composer/Console/Application.php:91`                  |
| -49.2% | -12.39ms |   0.7% → 0.6% | 25.2ms → 12.8ms |     4 | `Composer\Autoload\ClassLoader->loadClass`    | `./vendor/composer/ClassLoader.php:423`                      |
| -49.9% |  -6.31ms |   0.4% → 0.3% |  12.7ms → 6.4ms |     1 | `require`                                     | `./src/bootstrap.php:1`                                      |
| -97.9% |  -5.64ms |  0.2% → <0.1% |   5.8ms → 0.1ms |     1 | `Composer\XdebugHandler\XdebugHandler->check` | `./vendor/composer/xdebug-handler/src/XdebugHandler.php:138` |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

| Change |    Delta |           % |            Time | Calls | Callee                                       | Location                                       |
| -----: | -------: | ----------: | --------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| -38.3% |  -1.306s |       98.7% |   3.41s → 2.10s |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |
| -32.1% | -12.99ms | 1.2% → 1.3% | 40.4ms → 27.4ms |     1 | `Composer\Factory::createOutput`             | `./src/Composer/Factory.php:262 → 259`         |
| -40.8% |  -0.43ms |       <0.1% |   1.1ms → 0.6ms |     1 | `Composer\Autoload\ClassLoader->loadClass`   | `./vendor/composer/ClassLoader.php:423`        |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

|  Change |     Delta |             % |             Time | Calls | Callee                                          | Location                                     |
| ------: | --------: | ------------: | ---------------: | ----: | ----------------------------------------------- | -------------------------------------------- |
|  -37.8% |   -1.229s | 95.4% → 96.2% |    3.25s → 2.02s |     1 | `Composer\Console\Application->doRun`           | `./src/Composer/Console/Application.php:151` |
|  -90.3% | -102.06ms |   3.3% → 0.5% | 113.0ms → 10.9ms |     1 | `Symfony\Component\Console\Terminal->getWidth`  | `./vendor/symfony/console/Terminal.php:25`   |
| +147.0% |  +36.73ms |   0.7% → 2.9% |  25.0ms → 61.7ms |     1 | `Symfony\Component\Console\Terminal->getHeight` | `./vendor/symfony/console/Terminal.php:44`   |
|  -81.0% |   -9.05ms |   0.3% → 0.1% |   11.2ms → 2.1ms |     1 | `Composer\Autoload\ClassLoader->loadClass`      | `./vendor/composer/ClassLoader.php:423`      |
|  -99.9% |   -2.86ms |  0.1% → <0.1% |    2.9ms → 3.0µs |     1 | `exit`                                          | `<unknown>`                                  |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

|  Change |    Delta |             % |              Time | Calls | Callee                                         | Location                                       |
| ------: | -------: | ------------: | ----------------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
|  -40.9% |  -1.095s | 82.4% → 78.4% |     2.68s → 1.58s |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |
|  -18.0% | -86.99ms | 14.9% → 19.7% | 484.6ms → 397.6ms |     2 | `Symfony\Component\Console\Application->find`  | `./vendor/symfony/console/Application.php:671` |
|  -55.8% | -29.44ms |   1.6% → 1.2% |   52.7ms → 23.3ms |     5 | `Composer\Autoload\ClassLoader->loadClass`     | `./vendor/composer/ClassLoader.php:423`        |
|  -77.4% | -19.07ms |   0.8% → 0.3% |    24.6ms → 5.6ms |     2 | `Composer\IO\ConsoleIO->writeError`            | `./src/Composer/IO/ConsoleIO.php:129`          |
| +182.1% |  +3.53ms |   0.1% → 0.3% |     1.9ms → 5.5ms |     1 | `Composer\Util\Silencer::call`                 | `./src/Composer/Util/Silencer.php:63`          |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

|  Change |    Delta |             % |            Time | Calls | Callee                                                          | Location                                           |
| ------: | -------: | ------------: | --------------: | ----: | --------------------------------------------------------------- | -------------------------------------------------- |
|  -41.4% |  -1.093s | 98.5% → 97.6% |   2.64s → 1.55s |     1 | `Symfony\Component\Console\Application->doRunCommand`           | `./vendor/symfony/console/Application.php:990`     |
| +120.5% | +18.45ms |   0.6% → 2.1% | 15.3ms → 33.8ms |     1 | `Symfony\Component\Console\Application->getDefinition`          | `./vendor/symfony/console/Application.php:343`     |
|  -78.3% |  -8.22ms |   0.4% → 0.1% |  10.5ms → 2.3ms |     1 | `Symfony\Component\Console\Input\Input->bind`                   | `./vendor/symfony/console/Input/Input.php:49`      |
|  -86.9% |  -5.87ms |   0.3% → 0.1% |   6.7ms → 0.9ms |     1 | `Symfony\Component\Console\Application->find`                   | `./vendor/symfony/console/Application.php:671`     |
|  -28.3% |  -6.46µs |         <0.1% | 22.8µs → 16.4µs |     2 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

| Change |   Delta |              % |            Time | Calls | Callee                                                    | Location                                            |
| -----: | ------: | -------------: | --------------: | ----: | --------------------------------------------------------- | --------------------------------------------------- |
| -41.1% | -1.077s | 99.4% → 100.0% |   2.62s → 1.55s |     1 | `Symfony\Component\Console\Command\Command->run`          | `./vendor/symfony/console/Command/Command.php:250`  |
| -39.8% | -8.75µs |          <0.1% | 22.0µs → 13.2µs |     1 | `Symfony\Component\Console\Helper\HelperSet->getIterator` | `./vendor/symfony/console/Helper/HelperSet.php:104` |
| -52.4% | -1.42µs |          <0.1% |   2.7µs → 1.3µs |     1 | `Symfony\Component\Console\Command\Command->getHelperSet` | `./vendor/symfony/console/Command/Command.php:157`  |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

|    Change |     Delta |             % |            Time | Calls | Callee                                                                  | Location                                            |
| --------: | --------: | ------------: | --------------: | ----: | ----------------------------------------------------------------------- | --------------------------------------------------- |
|    -57.4% | -682.89ms | 45.4% → 32.8% | 1.19s → 507.3ms |     1 | `Composer\Command\BaseCommand->initialize`                              | `./src/Composer/Command/BaseCommand.php:221`        |
|    -27.1% | -381.23ms | 53.6% → 66.3% |   1.41s → 1.02s |     1 | `Composer\Command\DumpAutoloadCommand->execute`                         | `./src/Composer/Command/DumpAutoloadCommand.php:57` |
|    -70.5% |  -10.53ms |   0.6% → 0.3% |  14.9ms → 4.4ms |     1 | `Symfony\Component\Console\Command\Command->mergeApplicationDefinition` | `./vendor/symfony/console/Command/Command.php:359`  |
| +29869.4% |   +2.80ms |  <0.1% → 0.2% |   9.4µs → 2.8ms |     1 | `Symfony\Component\Console\Input\Input->hasArgument`                    | `./vendor/symfony/console/Input/Input.php:131`      |
|   +547.5% |   +0.47ms |         <0.1% |   0.1ms → 0.6ms |     1 | `Symfony\Component\Console\Input\Input->bind`                           | `./vendor/symfony/console/Input/Input.php:49`       |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:281`)

|  Change |     Delta |             % |             Time | Calls | Callee                                             | Location                                                 |
| ------: | --------: | ------------: | ---------------: | ----: | -------------------------------------------------- | -------------------------------------------------------- |
|  -82.1% | -382.27ms | 39.9% → 20.5% | 465.9ms → 83.6ms |     1 | `Composer\Json\JsonFile->validateSchema`           | `./src/Composer/Json/JsonFile.php:201`                   |
|  -75.4% | -205.15ms | 23.3% → 16.5% | 272.1ms → 67.0ms |     1 | `Composer\Package\Loader\RootPackageLoader->load`  | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
|  -95.2% | -148.18ms |  13.3% → 1.8% |  155.6ms → 7.4ms |     1 | `Composer\Factory->createDownloadManager`          | `./src/Composer/Factory.php:506`                         |
| +137.3% |  +73.55ms |  4.6% → 31.2% | 53.6ms → 127.1ms |     1 | `Composer\Factory::createConfig`                   | `./src/Composer/Factory.php:165`                         |
|  -99.1% |  -41.81ms |   3.6% → 0.1% |   42.2ms → 0.4ms |     1 | `Composer\Autoload\AutoloadGenerator->__construct` | `./src/Composer/Autoload/AutoloadGenerator.php:89`       |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

| Change |     Delta |      % |            Time | Calls | Callee                                                      | Location                                           |
| -----: | --------: | -----: | --------------: | ----: | ----------------------------------------------------------- | -------------------------------------------------- |
| -63.6% | -750.68ms | 100.0% | 1.18s → 428.9ms |     1 | `Composer\Console\Application->getComposer`                 | `./src/Composer/Console/Application.php:539 → 535` |
| -48.0% |   -0.12µs |  <0.1% |   0.3µs → 0.1µs |     1 | `Symfony\Component\Console\Command\Command->getApplication` | `./vendor/symfony/console/Command/Command.php:167` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:535`)

| Change |     Delta |      % |            Time | Calls | Callee                                             | Location                                     |
| -----: | --------: | -----: | --------------: | ----: | -------------------------------------------------- | -------------------------------------------- |
| -63.6% | -750.65ms | 100.0% | 1.18s → 428.8ms |     1 | `Composer\Factory::create`                         | `./src/Composer/Factory.php:617`             |
|  -6.9% |   -0.13µs |  <0.1% |   1.9µs → 1.8µs |     1 | `Composer\Util\Platform::isInputCompletionProcess` | `./src/Composer/Util/Platform.php:228 → 266` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

| Change |     Delta |             % |            Time | Calls | Callee                             | Location                               |
| -----: | --------: | ------------: | --------------: | ----: | ---------------------------------- | -------------------------------------- |
| -65.1% | -759.34ms | 98.9% → 94.9% | 1.17s → 406.9ms |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

|    Change |     Delta |             % |            Time | Calls | Callee                                                          | Location                                                 |
| --------: | --------: | ------------: | --------------: | ----: | --------------------------------------------------------------- | -------------------------------------------------------- |
|    -63.6% | -750.69ms | 99.1% → 84.5% | 1.18s → 428.9ms |     1 | `Composer\Command\BaseCommand->tryComposer`                     | `./src/Composer/Command/BaseCommand.php:122`             |
| +25627.5% |  +56.88ms | <0.1% → 11.3% |  0.2ms → 57.1ms |     1 | `Composer\EventDispatcher\EventDispatcher->dispatch`            | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |
|    -99.0% |   -3.82ms |  0.3% → <0.1% |  3.9ms → 39.0µs |     4 | `Symfony\Component\Console\Input\Input->getOption`              | `./vendor/symfony/console/Input/Input.php:147`           |
|    -59.3% |   -0.31ms |         <0.1% |   0.5ms → 0.2ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                      | `./vendor/composer/ClassLoader.php:423`                  |
|    +54.0% |  +10.92µs |         <0.1% | 20.2µs → 31.1µs |     3 | `Symfony\Component\Console\Input\ArgvInput->hasParameterOption` | `./vendor/symfony/console/Input/ArgvInput.php:304`       |

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

| Change |    Delta |             % |             Time | Calls | Callee                                    | Location                                |
| -----: | -------: | ------------: | ---------------: | ----: | ----------------------------------------- | --------------------------------------- |
| -59.7% | -94.48ms | 22.9% → 22.8% | 158.2ms → 63.7ms |   230 | `Composer\Autoload\ClassLoader->findFile` | `./vendor/composer/ClassLoader.php:442` |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

| Change |     Delta |              % |             Time | Calls | Callee                                       | Location                                       |
| -----: | --------: | -------------: | ---------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| -81.9% | -378.53ms | 99.2% → 100.0% | 462.1ms → 83.5ms |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227`         |
| -41.2% |   -3.71µs |          <0.1% |    9.0µs → 5.3µs |     1 | `json_decode`                                | `<unknown>`                                    |
| +24.9% |   +3.00µs |          <0.1% |  12.0µs → 15.0µs |     1 | `file_get_contents`                          | `<unknown>`                                    |
|  -6.9% |   -0.21µs |          <0.1% |    3.0µs → 2.8µs |     1 | `Composer\Util\Filesystem::isReadable`       | `./src/Composer/Util/Filesystem.php:670 → 694` |

###### `Composer\Command\DumpAutoloadCommand->execute` (`./src/Composer/Command/DumpAutoloadCommand.php:57`)

|  Change |     Delta |             % |          Time | Calls | Callee                                                       | Location                                                 |
| ------: | --------: | ------------: | ------------: | ----: | ------------------------------------------------------------ | -------------------------------------------------------- |
|  -24.6% | -332.38ms | 96.0% → 99.3% | 1.35s → 1.02s |     1 | `Composer\Autoload\AutoloadGenerator->dump`                  | `./src/Composer/Autoload/AutoloadGenerator.php:176`      |
|  -35.6% |   -3.34ms |   0.7% → 0.6% | 9.4ms → 6.0ms |     2 | `Composer\IO\ConsoleIO->write`                               | `./src/Composer/IO/ConsoleIO.php:121`                    |
|  -89.9% |   -2.46ms |  0.2% → <0.1% | 2.7ms → 0.3ms |     1 | `Composer\EventDispatcher\EventDispatcher->dispatch`         | `./src/Composer/EventDispatcher/EventDispatcher.php:106` |
| +120.1% |   +0.12ms |         <0.1% | 0.1ms → 0.2ms |     1 | `Composer\Command\BaseCommand->getPlatformRequirementFilter` | `./src/Composer/Command/BaseCommand.php:373`             |
|  -35.8% |   -0.09ms |         <0.1% | 0.3ms → 0.2ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                   | `./vendor/composer/ClassLoader.php:423`                  |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

| Change |     Delta |             % |             Time | Calls | Callee                                               | Location                                                                               |
| -----: | --------: | ------------: | ---------------: | ----: | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| -81.7% | -342.38ms | 90.7% → 91.7% | 419.0ms → 76.6ms |     1 | `JsonSchema\Validator->check`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`                   |
| -80.4% |  -26.66ms |   7.2% → 7.8% |   33.2ms → 6.5ms |     1 | `JsonSchema\Constraints\BaseConstraint->__construct` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:41`  |
| -96.0% |   -8.54ms |   1.9% → 0.4% |    8.9ms → 0.4ms |     1 | `Composer\Autoload\ClassLoader->loadClass`           | `./vendor/composer/ClassLoader.php:423`                                                |
| -72.8% |   -6.92µs |         <0.1% |    9.5µs → 2.6µs |     1 | `JsonSchema\Constraints\BaseConstraint->isValid`     | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:103` |
| -59.4% |   -1.04µs |         <0.1% |    1.8µs → 0.7µs |     1 | `strpos`                                             | `<unknown>`                                                                            |

###### `Composer\Autoload\AutoloadGenerator->getPathCode` (`./src/Composer/Autoload/AutoloadGenerator.php:735`)

| Change |     Delta |             % |             Time | Calls | Callee                                       | Location                                       |
| -----: | --------: | ------------: | ---------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
| -93.8% | -209.96ms | 60.9% → 54.8% | 223.9ms → 13.9ms |    39 | `Composer\Util\Filesystem->findShortestPath` | `./src/Composer/Util/Filesystem.php:442 → 466` |
| -92.4% |  -72.51ms | 21.3% → 23.5% |   78.5ms → 6.0ms |    79 | `Composer\Util\Filesystem->normalizePath`    | `./src/Composer/Util/Filesystem.php:574 → 599` |
| -92.6% |   -4.44ms |   1.3% → 1.4% |    4.8ms → 0.4ms |    79 | `Composer\Util\Filesystem->isAbsolutePath`   | `./src/Composer/Util/Filesystem.php:542 → 567` |
| +40.3% |  +36.69µs |  <0.1% → 0.5% |            0.1ms |    40 | `var_export`                                 | `<unknown>`                                    |
| -28.1% |   -7.48µs |  <0.1% → 0.1% |  26.6µs → 19.1µs |    80 | `strpos`                                     | `<unknown>`                                    |

###### `JsonSchema\Validator->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76`)

| Change |     Delta |              % |             Time | Calls | Callee                           | Location                                                             |
| -----: | --------: | -------------: | ---------------: | ----: | -------------------------------- | -------------------------------------------------------------------- |
| -81.7% | -341.24ms | 99.7% → 100.0% | 417.9ms → 76.6ms |     1 | `JsonSchema\Validator->validate` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39` |

###### `JsonSchema\Validator->validate` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39`)

| Change |     Delta |             % |             Time | Calls | Callee                                              | Location                                                                                |
| -----: | --------: | ------------: | ---------------: | ----: | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| -82.0% | -340.78ms | 99.4% → 97.3% | 415.4ms → 74.6ms |     1 | `JsonSchema\Constraints\SchemaConstraint->check`    | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
| -32.9% |   -0.35ms |   0.3% → 0.9% |    1.1ms → 0.7ms |     1 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188`         |
| -92.5% |   -5.21µs |         <0.1% |    5.6µs → 0.4µs |     1 | `JsonSchema\Constraints\Factory->setConfig`         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:93`          |
| -94.8% |   -3.12µs |         <0.1% |    3.3µs → 0.2µs |     1 | `JsonSchema\Constraints\BaseConstraint->getErrors`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:81`   |
|  +0.2% |   +2.75µs |   0.3% → 1.6% |            1.3ms |     1 | `JsonSchema\SchemaStorage->addSchema`               | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`                |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

| Change |     Delta |              % |             Time | Calls | Callee                                              | Location                                                                           |
| -----: | --------: | -------------: | ---------------: | ----: | --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| -82.0% | -338.78ms | 99.5% → 100.0% | 413.4ms → 74.6ms |     1 | `JsonSchema\Constraints\Constraint->checkUndefined` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119` |
| +31.0% |   +0.09µs |          <0.1% |    0.3µs → 0.4µs |     1 | `JsonSchema\Constraints\Factory->getConfig`         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:125`    |
| +32.0% |   +0.08µs |          <0.1% |            0.3µs |     1 | `is_array`                                          | `<unknown>`                                                                        |

###### `JsonSchema\Constraints\Constraint->checkUndefined` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`)

| Change |     Delta |             % |             Time | Calls | Callee                                              | Location                                                                              |
| -----: | --------: | ------------: | ---------------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------------- |
| -84.6% | -203.74ms | 58.2% → 49.6% | 240.7ms → 37.0ms |    45 | `JsonSchema\SchemaStorage->resolveRefSchema`        | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`             |
| -68.0% |   -1.45ms |   0.5% → 0.9% |    2.1ms → 0.7ms |    45 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188`       |
| -62.0% |  -25.01µs |         <0.1% |  40.4µs → 15.4µs |    45 | `JsonSchema\Constraints\BaseConstraint->getErrors`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:81` |
| -52.8% |   -8.22µs |         <0.1% |   15.6µs → 7.3µs |    45 | `JsonSchema\Constraints\BaseConstraint->addErrors`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/BaseConstraint.php:68` |
| -19.9% |   -1.74µs |         <0.1% |    8.7µs → 7.0µs |    45 | `JsonSchema\Constraints\Factory->getSchemaStorage`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:142`       |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|  Change |    Delta |            % |           Time |  Calls | Callee                               | Location                                                                                  |
| ------: | -------: | -----------: | -------------: | -----: | ------------------------------------ | ----------------------------------------------------------------------------------------- |
| removed | -67.11ms | 14.2% → 0.0% |   67.1ms → 0ms | 32 → 0 | `Composer\Util\ErrorHandler::handle` | `./src/Composer/Util/ErrorHandler.php:38`                                                 |
|  -99.0% |  -0.12ms |        <0.1% |  0.1ms → 1.2µs |      1 | `include`                            | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/UndefinedConstraint.php:1` |
|  -77.1% | -30.50µs |        <0.1% | 39.5µs → 9.0µs |      1 | `include`                            | `./src/Composer/Command/ShowCommand.php:1`                                                |
|  -97.6% | -25.16µs |        <0.1% | 25.8µs → 0.6µs |      1 | `include`                            | `./src/Composer/Downloader/DownloadManager.php:1`                                         |
|  -88.8% | -18.46µs |        <0.1% | 20.8µs → 2.3µs |      1 | `include`                            | `./vendor/composer/xdebug-handler/src/XdebugHandler.php:1`                                |

###### `JsonSchema\SchemaStorage->resolveRefSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`)

| Change |   Delta |            % |            Time | Calls | Callee            | Location    |
| -----: | ------: | -----------: | --------------: | ----: | ----------------- | ----------- |
|  +5.9% | +1.21µs | <0.1% → 0.1% | 20.4µs → 21.6µs |    53 | `property_exists` | `<unknown>` |
|  +7.6% | +0.43µs |        <0.1% |   5.6µs → 6.1µs |    10 | `get_object_vars` | `<unknown>` |
|  -5.0% | -0.26µs |        <0.1% |   5.2µs → 4.9µs |    53 | `is_object`       | `<unknown>` |
| -20.0% | -0.10µs |        <0.1% |   0.5µs → 0.4µs |     5 | `is_string`       | `<unknown>` |

###### `JsonSchema\SchemaStorage->resolveRef` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:124`)

| Change |     Delta |             % |             Time | Calls | Callee                                       | Location                                                                       |
| -----: | --------: | ------------: | ---------------: | ----: | -------------------------------------------- | ------------------------------------------------------------------------------ |
| -84.9% | -202.51ms | 99.7% → 99.5% | 238.5ms → 36.0ms |     5 | `JsonSchema\SchemaStorage->getSchema`        | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112`      |
| -70.5% |   -0.25ms |   0.1% → 0.3% |    0.4ms → 0.1ms |     5 | `JsonSchema\Entity\JsonPointer->__construct` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:37`  |
| -15.7% |   -0.60µs |         <0.1% |    3.8µs → 3.2µs |     8 | `property_exists`                            | `<unknown>`                                                                    |
| +42.0% |   +0.29µs |         <0.1% |    0.7µs → 1.0µs |     5 | `JsonSchema\Entity\JsonPointer->getFilename` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:102` |
| +29.6% |   +0.21µs |         <0.1% |    0.7µs → 0.9µs |     5 | `strlen`                                     | `<unknown>`                                                                    |

###### `JsonSchema\SchemaStorage->getSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112`)

| Change |     Delta |      % |             Time | Calls | Callee                                | Location                                                                 |
| -----: | --------: | -----: | ---------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------ |
| -84.9% | -202.51ms | 100.0% | 238.5ms → 36.0ms |     1 | `JsonSchema\SchemaStorage->addSchema` | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46` |
|  +8.1% |   +0.17µs |  <0.1% |    2.1µs → 2.3µs |     6 | `array_key_exists`                    | `<unknown>`                                                              |

###### `JsonSchema\SchemaStorage->addSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`)

| Change |     Delta |             % |             Time | Calls | Callee                                  | Location                                                                     |
| -----: | --------: | ------------: | ---------------: | ----: | --------------------------------------- | ---------------------------------------------------------------------------- |
| -85.5% | -202.20ms | 98.6% → 91.6% | 236.4ms → 34.2ms |     2 | `JsonSchema\SchemaStorage->expandRefs`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`     |
| -36.7% |   -1.24ms |   1.4% → 5.7% |    3.4ms → 2.1ms |     1 | `JsonSchema\Uri\UriRetriever->retrieve` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php:164` |
| -14.2% |   -0.38µs |         <0.1% |    2.7µs → 2.3µs |     2 | `property_exists`                       | `<unknown>`                                                                  |
| +45.9% |   +0.17µs |         <0.1% |    0.4µs → 0.5µs |     2 | `is_array`                              | `<unknown>`                                                                  |
| +28.6% |   +0.12µs |         <0.1% |    0.4µs → 0.5µs |     2 | `is_null`                               | `<unknown>`                                                                  |

###### `JsonSchema\SchemaStorage->expandRefs` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`)

| Change |    Delta |            % |           Time |         Calls | Callee                                       | Location                                                                       |
| -----: | -------: | -----------: | -------------: | ------------: | -------------------------------------------- | ------------------------------------------------------------------------------ |
| -97.5% | -26.30ms | 11.4% → 2.0% | 27.0ms → 0.7ms |            19 | `JsonSchema\Entity\JsonPointer->__toString`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:139` |
| -84.9% |  -6.19ms |  3.1% → 3.2% |  7.3ms → 1.1ms |            19 | `JsonSchema\Entity\JsonPointer->__construct` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:37`  |
| -74.6% |  -0.31ms |  0.2% → 0.3% |  0.4ms → 0.1ms | 1,056 → 1,061 | `is_object`                                  | `<unknown>`                                                                    |
| +48.3% |  +0.12ms |  0.1% → 1.1% |  0.3ms → 0.4ms |     702 → 704 | `property_exists`                            | `<unknown>`                                                                    |
| -35.2% |  -0.10ms |  0.1% → 0.5% |  0.3ms → 0.2ms |             1 | `Composer\Autoload\ClassLoader->loadClass`   | `./vendor/composer/ClassLoader.php:423`                                        |

###### `Symfony\Component\Process\Process->run` (`./vendor/symfony/process/Process.php:251`)

| Change |    Delta |             % |             Time | Calls | Callee                                     | Location                                   |
| -----: | -------: | ------------: | ---------------: | ----: | ------------------------------------------ | ------------------------------------------ |
| -86.4% | -96.06ms | 79.9% → 48.4% | 111.2ms → 15.2ms |     8 | `Symfony\Component\Process\Process->start` | `./vendor/symfony/process/Process.php:298` |
| -45.6% | -12.60ms | 19.8% → 48.0% |  27.6ms → 15.0ms |     8 | `Symfony\Component\Process\Process->wait`  | `./vendor/symfony/process/Process.php:416` |

###### `Symfony\Component\Console\Terminal->getWidth` (`./vendor/symfony/console/Terminal.php:25`)

| Change |     Delta |              % |             Time | Calls | Callee                                               | Location                                   |
| -----: | --------: | -------------: | ---------------: | ----: | ---------------------------------------------------- | ------------------------------------------ |
| -90.4% | -102.06ms | 100.0% → 99.9% | 113.0ms → 10.9ms |     1 | `Symfony\Component\Console\Terminal::initDimensions` | `./vendor/symfony/console/Terminal.php:75` |
| +27.2% |   +0.25µs |          <0.1% |    0.9µs → 1.2µs |     1 | `getenv`                                             | `<unknown>`                                |

###### `Symfony\Component\Process\Process->start` (`./vendor/symfony/process/Process.php:298`)

|  Change |    Delta |             % |           Time | Calls | Callee                                                | Location                                    |
| ------: | -------: | ------------: | -------------: | ----: | ----------------------------------------------------- | ------------------------------------------- |
|  -93.1% | -74.51ms | 71.9% → 36.4% | 80.0ms → 5.5ms |     8 | `proc_open`                                           | `<unknown>`                                 |
|  -95.4% | -12.15ms |  11.5% → 3.9% | 12.7ms → 0.6ms |     8 | `Symfony\Component\Process\Process->updateStatus`     | `./vendor/symfony/process/Process.php:1340` |
| +297.8% |  +3.69ms |  1.1% → 32.5% |  1.2ms → 4.9ms |     8 | `Symfony\Component\Process\Process->getDescriptors`   | `./vendor/symfony/process/Process.php:1290` |
|  -96.7% |  -3.41ms |   3.2% → 0.8% |  3.5ms → 0.1ms |     8 | `Symfony\Component\Process\Process->resetProcessData` | `./vendor/symfony/process/Process.php:1486` |
|  -96.3% |  -2.63ms |   2.5% → 0.7% |  2.7ms → 0.1ms |     8 | `is_dir`                                              | `<unknown>`                                 |

###### `Composer\Autoload\ClassLoader->findFile` (`./vendor/composer/ClassLoader.php:442`)

| Change |    Delta |             % |            Time | Calls | Callee                                                 | Location                                |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------------------------------------ | --------------------------------------- |
| -56.3% | -43.35ms | 48.7% → 52.8% | 77.0ms → 33.7ms |   230 | `Composer\Autoload\ClassLoader->findFileWithExtension` | `./vendor/composer/ClassLoader.php:492` |
| +94.8% |  +0.55µs |         <0.1% |   0.6µs → 1.1µs |     1 | `defined`                                              | `<unknown>`                             |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

| Change |    Delta |             % |              Time | Calls | Callee                                                  | Location                                           |
| -----: | -------: | ------------: | ----------------: | ----: | ------------------------------------------------------- | -------------------------------------------------- |
| -17.6% | -83.49ms | 96.3% → 97.8% | 473.2ms → 389.7ms |     3 | `Symfony\Component\Console\Application->init`           | `./vendor/symfony/console/Application.php:1290`    |
| -99.4% | -10.41ms |  2.1% → <0.1% |    10.5ms → 0.1ms |   144 | `Symfony\Component\Console\Command\Command->getAliases` | `./vendor/symfony/console/Command/Command.php:631` |
| -89.2% |  -5.98ms |   1.4% → 0.2% |     6.7ms → 0.7ms |   105 | `Symfony\Component\Console\Application->has`            | `./vendor/symfony/console/Application.php:592`     |
| +20.2% |  +3.91µs |         <0.1% |   19.3µs → 23.3µs |     3 | `Symfony\Component\Console\Application->get`            | `./vendor/symfony/console/Application.php:560`     |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

| Change |     Delta |             % |              Time | Calls | Callee                                                     | Location                                                              |
| -----: | --------: | ------------: | ----------------: | ----: | ---------------------------------------------------------- | --------------------------------------------------------------------- |
| -93.1% | -342.44ms |  27.3% → 2.5% |  367.9ms → 25.4ms |    40 | `Composer\Autoload\AutoloadGenerator->getPathCode`         | `./src/Composer/Autoload/AutoloadGenerator.php:735`                   |
| +16.2% | +132.49ms | 60.6% → 93.5% | 818.2ms → 950.7ms |     1 | `Composer\ClassMapGenerator\ClassMapGenerator->scanPaths`  | `./vendor/composer/class-map-generator/src/ClassMapGenerator.php:104` |
| -98.5% |  -32.23ms |  2.4% → <0.1% |    32.7ms → 0.5ms |     3 | `Composer\Util\Filesystem->findShortestPathCode`           | `./src/Composer/Util/Filesystem.php:493 → 518`                        |
| -97.8% |  -17.99ms |  1.4% → <0.1% |    18.4ms → 0.4ms |     2 | `Composer\Util\Filesystem->safeCopy`                       | `./src/Composer/Util/Filesystem.php:904 → 928`                        |
| -94.4% |  -15.16ms |   1.2% → 0.1% |    16.1ms → 0.9ms |     2 | `Composer\EventDispatcher\EventDispatcher->dispatchScript` | `./src/Composer/EventDispatcher/EventDispatcher.php:127`              |

###### `Composer\Util\Filesystem->findShortestPath` (`./src/Composer/Util/Filesystem.php:466`)

| Change |    Delta |             % |            Time | Calls | Callee                                     | Location                                       |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------------------------ | ---------------------------------------------- |
| -93.2% | -38.90ms | 18.6% → 20.3% |  41.7ms → 2.8ms |   140 | `Composer\Pcre\Preg::isMatch`              | `./vendor/composer/pcre/src/Preg.php:289`      |
| -78.1% | -20.85ms | 11.9% → 41.9% |  26.7ms → 5.8ms |    78 | `Composer\Util\Filesystem->normalizePath`  | `./src/Composer/Util/Filesystem.php:574 → 599` |
| -98.1% |  -3.02ms |   1.4% → 0.4% |   3.1ms → 0.1ms |    78 | `Composer\Util\Filesystem->isAbsolutePath` | `./src/Composer/Util/Filesystem.php:542 → 567` |
| -67.5% |  -0.08ms |   0.1% → 0.3% |  0.1ms → 40.4µs |   218 | `dirname`                                  | `<unknown>`                                    |
| -56.0% | -24.81µs |  <0.1% → 0.1% | 44.3µs → 19.5µs |   140 | `strtr`                                    | `<unknown>`                                    |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

| Change |     Delta |             % |             Time | Calls | Callee                                                                 | Location                                                      |
| -----: | --------: | ------------: | ---------------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| -77.9% | -167.90ms | 79.3% → 71.3% | 215.7ms → 47.8ms |     1 | `Composer\Package\Version\VersionGuesser->guessVersion`                | `./src/Composer/Package/Version/VersionGuesser.php:66`        |
| -87.0% |  -18.65ms |   7.9% → 4.2% |   21.5ms → 2.8ms |     1 | `Composer\Package\Loader\ArrayLoader->load`                            | `./src/Composer/Package/Loader/ArrayLoader.php:49`            |
| -92.9% |  -17.32ms |   6.9% → 2.0% |   18.6ms → 1.3ms |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./src/Composer/Package/Loader/ValidatingArrayLoader.php:459` |
| +94.0% |   +6.26ms |  2.4% → 19.3% |   6.7ms → 12.9ms |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./src/Composer/Repository/RepositoryFactory.php:80`          |
| -97.5% |   -4.84ms |   1.8% → 0.2% |    5.0ms → 0.1ms |     1 | `Composer\IO\BaseIO->warning`                                          | `./src/Composer/IO/BaseIO.php:199 → 214`                      |

###### `Composer\Package\Version\VersionGuesser->guessVersion` (`./src/Composer/Package/Version/VersionGuesser.php:66`)

| Change |    Delta |             % |            Time | Calls | Callee                                                        | Location                                                |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------------------------------------------- | ------------------------------------------------------- |
| -92.3% | -80.10ms | 40.2% → 13.9% |  86.8ms → 6.7ms |     1 | `Composer\Package\Version\VersionGuesser->guessFossilVersion` | `./src/Composer/Package/Version/VersionGuesser.php:359` |
| -71.1% | -70.51ms | 46.0% → 60.1% | 99.2ms → 28.7ms |     1 | `Composer\Package\Version\VersionGuesser->guessGitVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:128` |
| -84.1% | -21.47ms |  11.8% → 8.5% |  25.5ms → 4.1ms |     1 | `Composer\Package\Version\VersionGuesser->guessSvnVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:388` |
| +45.3% |  +1.86ms |  1.9% → 12.5% |   4.1ms → 6.0ms |     1 | `Composer\Package\Version\VersionGuesser->guessHgVersion`     | `./src/Composer/Package/Version/VersionGuesser.php:229` |
| -34.2% |  -0.54µs |         <0.1% |   1.6µs → 1.0µs |     1 | `Composer\Util\Platform::isInputCompletionProcess`            | `./src/Composer/Util/Platform.php:228 → 266`            |

###### `Composer\Util\ProcessExecutor->execute` (`./src/Composer/Util/ProcessExecutor.php:80`)

|  Change |     Delta |     % |             Time | Calls | Callee                                     | Location                                      |
| ------: | --------: | ----: | ---------------: | ----: | ------------------------------------------ | --------------------------------------------- |
|  -79.6% | -161.83ms | 99.8% | 203.4ms → 41.6ms |     8 | `Composer\Util\ProcessExecutor->doExecute` | `./src/Composer/Util/ProcessExecutor.php:167` |
| +136.4% |   +1.76µs | <0.1% |    1.3µs → 3.1µs |     8 | `func_num_args`                            | `<unknown>`                                   |

###### `Composer\Util\ProcessExecutor->doExecute` (`./src/Composer/Util/ProcessExecutor.php:167`)

| Change |     Delta |             % |             Time | Calls | Callee                                                  | Location                                                 |
| -----: | --------: | ------------: | ---------------: | ----: | ------------------------------------------------------- | -------------------------------------------------------- |
| -79.0% | -150.02ms | 93.4% → 96.1% | 190.0ms → 39.9ms |     8 | `Composer\Util\ProcessExecutor->runProcess`             | `./src/Composer/Util/ProcessExecutor.php:110`            |
| -91.2% |   -0.83ms |   0.4% → 0.2% |    0.9ms → 0.1ms |     8 | `Symfony\Component\Process\Process->__destruct`         | `./vendor/symfony/process/Process.php:214`               |
| -24.8% |  -10.92µs |  <0.1% → 0.1% |  44.1µs → 33.2µs |     8 | `Seld\Signal\SignalHandler->__destruct`                 | `./vendor/seld/signal-handler/src/SignalHandler.php:348` |
|  -6.6% |   -7.09µs |   0.1% → 0.2% |            0.1ms |     8 | `Composer\Util\ProcessExecutor->requiresGitDirEnv`      | `./src/Composer/Util/ProcessExecutor.php:540 → 538`      |
| -26.9% |   -6.66µs |         <0.1% |  24.8µs → 18.1µs |     8 | `Symfony\Component\Process\Pipes\UnixPipes->__destruct` | `./vendor/symfony/process/Pipes/UnixPipes.php:48`        |

###### `Composer\Command\ConfigCommand->configure` (`./src/Composer/Command/ConfigCommand.php:84`)

|  Change |    Delta |             % |            Time | Calls | Callee                                                      | Location                                            |
| ------: | -------: | ------------: | --------------: | ----: | ----------------------------------------------------------- | --------------------------------------------------- |
|  -46.9% | -19.02ms | 23.3% → 91.4% | 40.5ms → 21.5ms |    11 | `Symfony\Component\Console\Input\InputOption->__construct`  | `./vendor/symfony/console/Input/InputOption.php:62` |
|  -78.1% |  -3.03ms |   2.2% → 3.6% |   3.9ms → 0.8ms |     1 | `Symfony\Component\Console\Command\Command->setDefinition`  | `./vendor/symfony/console/Command/Command.php:384`  |
| +267.7% |  +0.65ms |   0.1% → 3.8% |   0.2ms → 0.9ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                  | `./vendor/composer/ClassLoader.php:423`             |
|  -99.7% |  -0.05ms |         <0.1% |   0.1ms → 0.2µs |     1 | `Symfony\Component\Console\Command\Command->setDescription` | `./vendor/symfony/console/Command/Command.php:541`  |
|  +85.5% | +11.79µs |  <0.1% → 0.1% | 13.8µs → 25.6µs |     2 | `Composer\Console\Input\InputArgument->__construct`         | `./src/Composer/Console/Input/InputArgument.php:47` |

###### `Composer\Util\ProcessExecutor->runProcess` (`./src/Composer/Util/ProcessExecutor.php:110`)

| Change |     Delta |             % |             Time | Calls | Callee                                                    | Location                                                 |
| -----: | --------: | ------------: | ---------------: | ----: | --------------------------------------------------------- | -------------------------------------------------------- |
| -77.5% | -107.89ms | 73.3% → 78.4% | 139.2ms → 31.3ms |     8 | `Symfony\Component\Process\Process->run`                  | `./vendor/symfony/process/Process.php:251`               |
| -99.3% |  -16.27ms |   8.6% → 0.3% |   16.4ms → 0.1ms |     8 | `Symfony\Component\Process\Process->getOutput`            | `./vendor/symfony/process/Process.php:580`               |
| -74.7% |   -7.77ms |   5.5% → 6.6% |   10.4ms → 2.6ms |     1 | `Composer\Autoload\ClassLoader->loadClass`                | `./vendor/composer/ClassLoader.php:423`                  |
| -63.2% |   -6.75ms |   5.6% → 9.8% |   10.7ms → 3.9ms |     8 | `Seld\Signal\SignalHandler::create`                       | `./vendor/seld/signal-handler/src/SignalHandler.php:361` |
| -88.1% |   -2.23ms |   1.3% → 0.8% |    2.5ms → 0.3ms |     7 | `Symfony\Component\Process\Process::fromShellCommandline` | `./vendor/symfony/process/Process.php:193`               |

###### `array_map` (`<unknown>`)

| Change |    Delta |             % |           Time | Calls | Callee                                              | Location                                                                      |
| -----: | -------: | ------------: | -------------: | ----: | --------------------------------------------------- | ----------------------------------------------------------------------------- |
| -71.1% |  -6.90ms | 26.6% → 64.8% |  9.7ms → 2.8ms |    27 | `Seld\Signal\SignalHandler::{closure}`              | `./vendor/seld/signal-handler/src/SignalHandler.php:366`                      |
| -51.7% | -40.67µs |   0.2% → 0.9% | 0.1ms → 37.9µs |    36 | `JsonSchema\Entity\JsonPointer->encodePath`         | `./vendor/justinrainbow/json-schema/src/JsonSchema/Entity/JsonPointer.php:94` |
| +97.3% |  +7.50µs |  <0.1% → 0.4% | 7.7µs → 15.2µs |     6 | `Symfony\Component\Process\Process->escapeArgument` | `./vendor/symfony/process/Process.php:1629`                                   |
| -29.3% |  -0.17µs |         <0.1% |  0.6µs → 0.4µs |     3 | `preg_quote`                                        | `<unknown>`                                                                   |

###### `array_filter` (`<unknown>`)

|  Change |   Delta |           % |            Time | Calls | Callee                                                | Location                                                          |
| ------: | ------: | ----------: | --------------: | ----: | ----------------------------------------------------- | ----------------------------------------------------------------- |
|  -64.0% | -1.92µs |       <0.1% |   3.0µs → 1.1µs |     1 | `Symfony\Component\Console\Input\Input->{closure}`    | `./vendor/symfony/console/Input/Input.php:71`                     |
| +180.4% | +0.83µs |       <0.1% |   0.5µs → 1.3µs |     2 | `Composer\ClassMapGenerator\PhpFileParser::{closure}` | `./vendor/composer/class-map-generator/src/PhpFileParser.php:121` |
|   -1.0% | -0.22µs | 0.2% → 0.3% | 21.4µs → 21.2µs |    97 | `strlen`                                              | `<unknown>`                                                       |

## Memory growth

### Hottest functions

#### Self memory growth

##### Regressions

Functions with the largest increase in memory growth within the function body, excluding callees. Categories account for at least 1.0% of self memory growth on the base or the current side.

|    Change |       Delta |            % |       Memory growth |         Calls |                Mean | Function                                                  | Location                                                                 |
| --------: | ----------: | -----------: | ------------------: | ------------: | ------------------: | --------------------------------------------------------- | ------------------------------------------------------------------------ |
| +27306.7% |     +64 KiB | <0.1% → 0.5% |    240 B → 64.2 KiB |             1 |    240 B → 64.2 KiB | `include`                                                 | `./vendor/symfony/console/Exception/ExceptionInterface.php:1`            |
|       new | +63.031 KiB |  0.0% → 0.5% |        0 B → 63 KiB |            34 |      0 B → 1.85 KiB | `Symfony\Component\Console\Command\Command->__construct`  | `./vendor/symfony/console/Command/Command.php:99`                        |
|    +30.8% |  +7.812 KiB |  0.2% → 0.3% | 25.4 KiB → 33.2 KiB |       26 → 34 |             1,000 B | `proc_get_status`                                         | `<unknown>`                                                              |
|    +13.6% |  +3.843 KiB |         0.2% | 28.3 KiB → 32.1 KiB |       40 → 47 |       724 B → 700 B | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102`                       |
|   +775.8% |      +2 KiB |        <0.1% |    264 B → 2.26 KiB |             1 |    264 B → 2.26 KiB | `Composer\Package\Loader\ArrayLoader->createObject`       | `./src/Composer/Package/Loader/ArrayLoader.php:109`                      |
|     +0.3% |      +816 B |         1.8% |   240 KiB → 241 KiB |             5 |   48 KiB → 48.2 KiB | `json_decode`                                             | `<unknown>`                                                              |
|     +0.6% |      +504 B |         0.6% | 83.9 KiB → 84.4 KiB | 1,056 → 1,061 |     81.3 B → 81.4 B | `JsonSchema\SchemaStorage->expandRefs`                    | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83` |
|    +38.8% |      +320 B |        <0.1% |    824 B → 1.12 KiB |             1 |    824 B → 1.12 KiB | `include`                                                 | `./src/Composer/Package/BasePackage.php:1`                               |
|     +3.5% |      +320 B |         0.1% | 8.84 KiB → 9.16 KiB |             1 | 8.84 KiB → 9.16 KiB | `include`                                                 | `./src/Composer/Package/CompletePackage.php:1`                           |
|    +35.3% |      +240 B |        <0.1% |       680 B → 920 B |       23 → 24 |     29.6 B → 38.3 B | `Symfony\Component\Process\Process->checkTimeout`         | `./vendor/symfony/process/Process.php:1196`                              |
|    +50.9% |      +216 B |        <0.1% |       424 B → 640 B |           273 |     1.55 B → 2.34 B | `preg_replace_callback`                                   | `<unknown>`                                                              |
|   +180.0% |      +144 B |        <0.1% |        80 B → 224 B |             2 |        40 B → 112 B | `Composer\Factory::getComposerFile`                       | `./src/Composer/Factory.php:239 → 224`                                   |
|     +2.0% |      +128 B |        <0.1% | 6.41 KiB → 6.53 KiB |       55 → 56 |               119 B | `Composer\Util\Platform::getEnv`                          | `./src/Composer/Util/Platform.php:62 → 64`                               |
|       new |      +128 B | 0.0% → <0.1% |         0 B → 128 B |         0 → 2 |          0 B → 64 B | `hash`                                                    | `<unknown>`                                                              |
|    +31.3% |      +120 B |        <0.1% |       384 B → 504 B |             8 |         48 B → 63 B | `Symfony\Component\Process\Process->start`                | `./vendor/symfony/process/Process.php:298`                               |
|    +60.0% |      +120 B |        <0.1% |       200 B → 320 B |       53 → 58 |     3.77 B → 5.52 B | `Symfony\Component\Process\Process->updateStatus`         | `./vendor/symfony/process/Process.php:1340`                              |
|       new |      +112 B | 0.0% → <0.1% |         0 B → 112 B |         0 → 2 |          0 B → 56 B | `bin2hex`                                                 | `<unknown>`                                                              |
|       new |       +80 B | 0.0% → <0.1% |          0 B → 80 B |         0 → 2 |          0 B → 40 B | `random_bytes`                                            | `<unknown>`                                                              |
|     +5.0% |       +80 B |        <0.1% | 1.57 KiB → 1.65 KiB |             1 | 1.57 KiB → 1.65 KiB | `require`                                                 | `./vendor/symfony/polyfill-mbstring/bootstrap80.php:1`                   |
|     +5.7% |       +40 B |        <0.1% |       704 B → 744 B |             5 |       141 B → 149 B | `Composer\Autoload\AutoloadGenerator->parseAutoloadsType` | `./src/Composer/Autoload/AutoloadGenerator.php:1218`                     |

###### Third-party

|    Change |       Delta |            % |       Memory growth |         Calls |                Mean | Function                                                  | Location                                                                 |
| --------: | ----------: | -----------: | ------------------: | ------------: | ------------------: | --------------------------------------------------------- | ------------------------------------------------------------------------ |
| +27306.7% |     +64 KiB | <0.1% → 0.5% |    240 B → 64.2 KiB |             1 |    240 B → 64.2 KiB | `include`                                                 | `./vendor/symfony/console/Exception/ExceptionInterface.php:1`            |
|       new | +63.031 KiB |  0.0% → 0.5% |        0 B → 63 KiB |            34 |      0 B → 1.85 KiB | `Symfony\Component\Console\Command\Command->__construct`  | `./vendor/symfony/console/Command/Command.php:99`                        |
|    +13.6% |  +3.843 KiB |         0.2% | 28.3 KiB → 32.1 KiB |       40 → 47 |       724 B → 700 B | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102`                       |
|     +0.6% |      +504 B |         0.6% | 83.9 KiB → 84.4 KiB | 1,056 → 1,061 |     81.3 B → 81.4 B | `JsonSchema\SchemaStorage->expandRefs`                    | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83` |
|    +35.3% |      +240 B |        <0.1% |       680 B → 920 B |       23 → 24 |     29.6 B → 38.3 B | `Symfony\Component\Process\Process->checkTimeout`         | `./vendor/symfony/process/Process.php:1196`                              |
|    +31.3% |      +120 B |        <0.1% |       384 B → 504 B |             8 |         48 B → 63 B | `Symfony\Component\Process\Process->start`                | `./vendor/symfony/process/Process.php:298`                               |
|    +60.0% |      +120 B |        <0.1% |       200 B → 320 B |       53 → 58 |     3.77 B → 5.52 B | `Symfony\Component\Process\Process->updateStatus`         | `./vendor/symfony/process/Process.php:1340`                              |
|     +5.0% |       +80 B |        <0.1% | 1.57 KiB → 1.65 KiB |             1 | 1.57 KiB → 1.65 KiB | `require`                                                 | `./vendor/symfony/polyfill-mbstring/bootstrap80.php:1`                   |

###### Standard library

| Change |      Delta |            % |       Memory growth |   Calls |              Mean | Function                | Location    |
| -----: | ---------: | -----------: | ------------------: | ------: | ----------------: | ----------------------- | ----------- |
| +30.8% | +7.812 KiB |  0.2% → 0.3% | 25.4 KiB → 33.2 KiB | 26 → 34 |           1,000 B | `proc_get_status`       | `<unknown>` |
|  +0.3% |     +816 B |         1.8% |   240 KiB → 241 KiB |       5 | 48 KiB → 48.2 KiB | `json_decode`           | `<unknown>` |
| +50.9% |     +216 B |        <0.1% |       424 B → 640 B |     273 |   1.55 B → 2.34 B | `preg_replace_callback` | `<unknown>` |
|    new |     +128 B | 0.0% → <0.1% |         0 B → 128 B |   0 → 2 |        0 B → 64 B | `hash`                  | `<unknown>` |
|    new |     +112 B | 0.0% → <0.1% |         0 B → 112 B |   0 → 2 |        0 B → 56 B | `bin2hex`               | `<unknown>` |
|    new |      +80 B | 0.0% → <0.1% |          0 B → 80 B |   0 → 2 |        0 B → 40 B | `random_bytes`          | `<unknown>` |

###### Ours

|  Change |  Delta |     % |       Memory growth |   Calls |                Mean | Function                                                  | Location                                             |
| ------: | -----: | ----: | ------------------: | ------: | ------------------: | --------------------------------------------------------- | ---------------------------------------------------- |
| +775.8% | +2 KiB | <0.1% |    264 B → 2.26 KiB |       1 |    264 B → 2.26 KiB | `Composer\Package\Loader\ArrayLoader->createObject`       | `./src/Composer/Package/Loader/ArrayLoader.php:109`  |
|  +38.8% | +320 B | <0.1% |    824 B → 1.12 KiB |       1 |    824 B → 1.12 KiB | `include`                                                 | `./src/Composer/Package/BasePackage.php:1`           |
|   +3.5% | +320 B |  0.1% | 8.84 KiB → 9.16 KiB |       1 | 8.84 KiB → 9.16 KiB | `include`                                                 | `./src/Composer/Package/CompletePackage.php:1`       |
| +180.0% | +144 B | <0.1% |        80 B → 224 B |       2 |        40 B → 112 B | `Composer\Factory::getComposerFile`                       | `./src/Composer/Factory.php:239 → 224`               |
|   +2.0% | +128 B | <0.1% | 6.41 KiB → 6.53 KiB | 55 → 56 |               119 B | `Composer\Util\Platform::getEnv`                          | `./src/Composer/Util/Platform.php:62 → 64`           |
|   +5.7% |  +40 B | <0.1% |       704 B → 744 B |       5 |       141 B → 149 B | `Composer\Autoload\AutoloadGenerator->parseAutoloadsType` | `./src/Composer/Autoload/AutoloadGenerator.php:1218` |
|   +7.4% |  +16 B | <0.1% |       216 B → 232 B |       1 |       216 B → 232 B | `Composer\Console\Application::{closure}`                 | `./src/Composer/Console/Application.php:353 → 349`   |

##### Improvements

Functions with the largest decrease in memory growth within the function body, excluding callees. Categories account for at least 1.0% of self memory growth on the base or the current side.

|  Change |       Delta |             % |       Memory growth |         Calls |                Mean | Function                                                                 | Location                                                              |
| ------: | ----------: | ------------: | ------------------: | ------------: | ------------------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------- |
|  -39.0% |  -82.25 KiB |   1.6% → 1.0% |   211 KiB → 129 KiB |     132 → 100 |  1.6 KiB → 1.29 KiB | `preg_match_all`                                                         | `<unknown>`                                                           |
| removed | -63.789 KiB |   0.5% → 0.0% |      63.8 KiB → 0 B |             4 |      15.9 KiB → 0 B | `Symfony\Component\Console\Input\ArgvInput->parseToken`                  | `./vendor/symfony/console/Input/ArgvInput.php:75`                     |
|   -0.5% | -43.398 KiB | 67.2% → 67.9% |  8.7 MiB → 8.66 MiB |           229 | 38.9 KiB → 38.7 KiB | `(anonymous)`                                                            | `./vendor/composer/ClassLoader.php:575`                               |
|  -55.3% |     -40 KiB |   0.5% → 0.2% | 72.4 KiB → 32.4 KiB |      207 → 79 |       358 B → 420 B | `sprintf`                                                                | `<unknown>`                                                           |
|  -64.0% |  -17.75 KiB |   0.2% → 0.1% | 27.7 KiB → 9.98 KiB |       50 → 18 |               568 B | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap`     | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`          |
|  -63.6% |     -15 KiB |   0.2% → 0.1% | 23.6 KiB → 8.59 KiB |      100 → 36 |       242 B → 244 B | `Symfony\Component\Console\Color->set`                                   | `./vendor/symfony/console/Color.php:75`                               |
|  -63.9% |     -15 KiB |   0.2% → 0.1% | 23.5 KiB → 8.47 KiB |      100 → 36 |       240 B → 241 B | `Symfony\Component\Console\Color->unset`                                 | `./vendor/symfony/console/Color.php:94`                               |
|  -77.9% |     -14 KiB |  0.1% → <0.1% |   18 KiB → 3.96 KiB |       55 → 23 |       334 B → 176 B | `Composer\Util\ErrorHandler::handle`                                     | `./src/Composer/Util/ErrorHandler.php:38`                             |
|  -78.4% | -13.875 KiB |  0.1% → <0.1% | 17.7 KiB → 3.81 KiB |       50 → 18 |       362 B → 217 B | `Symfony\Component\Console\Output\StreamOutput->doWrite`                 | `./vendor/symfony/console/Output/StreamOutput.php:67`                 |
|   -8.6% | -11.937 KiB |          1.0% |   139 KiB → 127 KiB | 2,861 → 2,765 |     49.8 B → 47.1 B | `substr`                                                                 | `<unknown>`                                                           |
|  -64.0% |   -6.75 KiB |  0.1% → <0.1% |  10.5 KiB → 3.8 KiB |       50 → 18 |               216 B | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->push`    | `./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:46` |
|  -62.7% |   -6.75 KiB |  0.1% → <0.1% | 10.8 KiB → 4.01 KiB |       51 → 19 |               216 B | `array_reverse`                                                          | `<unknown>`                                                           |
|  -17.5% |      -5 KiB |          0.2% | 28.6 KiB → 23.6 KiB |     583 → 423 |     50.3 B → 57.2 B | `implode`                                                                | `<unknown>`                                                           |
|  -64.0% |      -3 KiB |         <0.1% | 4.69 KiB → 1.69 KiB |      150 → 54 |                32 B | `Symfony\Component\Console\Formatter\OutputFormatter->applyCurrentStyle` | `./vendor/symfony/console/Formatter/OutputFormatter.php:241`          |
|  -69.6% |    -2.5 KiB |         <0.1% | 3.59 KiB → 1.09 KiB |       46 → 14 |                80 B | `Composer\IO\ConsoleIO->isVerbose`                                       | `./src/Composer/IO/ConsoleIO.php:97`                                  |
|  -58.9% |      -2 KiB |         <0.1% |   3.4 KiB → 1.4 KiB |             1 |   3.4 KiB → 1.4 KiB | `Composer\Command\InitCommand->configure`                                | `./src/Composer/Command/InitCommand.php:51`                           |
|  -50.8% |      -512 B |         <0.1% |     1,008 B → 496 B |             8 |        126 B → 62 B | `Symfony\Component\Process\Process->wait`                                | `./vendor/symfony/process/Process.php:416`                            |
| removed |      -256 B |  <0.1% → 0.0% |         256 B → 0 B |         4 → 0 |          64 B → 0 B | `md5`                                                                    | `<unknown>`                                                           |
|   -9.1% |      -136 B |         <0.1% | 1.46 KiB → 1.33 KiB |       11 → 10 |               136 B | `Symfony\Component\Process\Process->addErrorOutput`                      | `./vendor/symfony/process/Process.php:966`                            |
|   -9.1% |       -80 B |         <0.1% |       880 B → 800 B |       11 → 10 |                80 B | `Composer\Util\ProcessExecutor->{closure}`                               | `./src/Composer/Util/ProcessExecutor.php:126`                         |

###### Third-party

|  Change |       Delta |             % |       Memory growth |    Calls |                Mean | Function                                                                 | Location                                                              |
| ------: | ----------: | ------------: | ------------------: | -------: | ------------------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| removed | -63.789 KiB |   0.5% → 0.0% |      63.8 KiB → 0 B |        4 |      15.9 KiB → 0 B | `Symfony\Component\Console\Input\ArgvInput->parseToken`                  | `./vendor/symfony/console/Input/ArgvInput.php:75`                     |
|   -0.5% | -43.398 KiB | 67.2% → 67.9% |  8.7 MiB → 8.66 MiB |      229 | 38.9 KiB → 38.7 KiB | `(anonymous)`                                                            | `./vendor/composer/ClassLoader.php:575`                               |
|  -64.0% |  -17.75 KiB |   0.2% → 0.1% | 27.7 KiB → 9.98 KiB |  50 → 18 |               568 B | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap`     | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`          |
|  -63.6% |     -15 KiB |   0.2% → 0.1% | 23.6 KiB → 8.59 KiB | 100 → 36 |       242 B → 244 B | `Symfony\Component\Console\Color->set`                                   | `./vendor/symfony/console/Color.php:75`                               |
|  -63.9% |     -15 KiB |   0.2% → 0.1% | 23.5 KiB → 8.47 KiB | 100 → 36 |       240 B → 241 B | `Symfony\Component\Console\Color->unset`                                 | `./vendor/symfony/console/Color.php:94`                               |
|  -78.4% | -13.875 KiB |  0.1% → <0.1% | 17.7 KiB → 3.81 KiB |  50 → 18 |       362 B → 217 B | `Symfony\Component\Console\Output\StreamOutput->doWrite`                 | `./vendor/symfony/console/Output/StreamOutput.php:67`                 |
|  -64.0% |   -6.75 KiB |  0.1% → <0.1% |  10.5 KiB → 3.8 KiB |  50 → 18 |               216 B | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->push`    | `./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:46` |
|  -64.0% |      -3 KiB |         <0.1% | 4.69 KiB → 1.69 KiB | 150 → 54 |                32 B | `Symfony\Component\Console\Formatter\OutputFormatter->applyCurrentStyle` | `./vendor/symfony/console/Formatter/OutputFormatter.php:241`          |
|  -50.8% |      -512 B |         <0.1% |     1,008 B → 496 B |        8 |        126 B → 62 B | `Symfony\Component\Process\Process->wait`                                | `./vendor/symfony/process/Process.php:416`                            |
|   -9.1% |      -136 B |         <0.1% | 1.46 KiB → 1.33 KiB |  11 → 10 |               136 B | `Symfony\Component\Process\Process->addErrorOutput`                      | `./vendor/symfony/process/Process.php:966`                            |
|   -1.8% |       -64 B |         <0.1% |  3.56 KiB → 3.5 KiB |  50 → 18 |        73 B → 199 B | `Symfony\Component\Console\Output\Output->write`                         | `./vendor/symfony/console/Output/Output.php:138`                      |
|   -9.1% |       -24 B |         <0.1% |       264 B → 240 B |  11 → 10 |                24 B | `Symfony\Component\Process\Process->{closure}`                           | `./vendor/symfony/process/Process.php:1324`                           |

###### Standard library

|  Change |       Delta |            % |       Memory growth |         Calls |                Mean | Function         | Location    |
| ------: | ----------: | -----------: | ------------------: | ------------: | ------------------: | ---------------- | ----------- |
|  -39.0% |  -82.25 KiB |  1.6% → 1.0% |   211 KiB → 129 KiB |     132 → 100 |  1.6 KiB → 1.29 KiB | `preg_match_all` | `<unknown>` |
|  -55.3% |     -40 KiB |  0.5% → 0.2% | 72.4 KiB → 32.4 KiB |      207 → 79 |       358 B → 420 B | `sprintf`        | `<unknown>` |
|   -8.6% | -11.937 KiB |         1.0% |   139 KiB → 127 KiB | 2,861 → 2,765 |     49.8 B → 47.1 B | `substr`         | `<unknown>` |
|  -62.7% |   -6.75 KiB | 0.1% → <0.1% | 10.8 KiB → 4.01 KiB |       51 → 19 |               216 B | `array_reverse`  | `<unknown>` |
|  -17.5% |      -5 KiB |         0.2% | 28.6 KiB → 23.6 KiB |     583 → 423 |     50.3 B → 57.2 B | `implode`        | `<unknown>` |
| removed |      -256 B | <0.1% → 0.0% |         256 B → 0 B |         4 → 0 |          64 B → 0 B | `md5`            | `<unknown>` |
|   -0.1% |       -72 B |         1.0% |             129 KiB |       30 → 28 | 4.31 KiB → 4.61 KiB | `fread`          | `<unknown>` |
| removed |       -56 B | <0.1% → 0.0% |          56 B → 0 B |       45 → 49 |        1.24 B → 0 B | `microtime`      | `<unknown>` |
|   -3.7% |       -56 B |        <0.1% | 1.48 KiB → 1.42 KiB |       35 → 37 |     43.2 B → 39.4 B | `stream_select`  | `<unknown>` |
| removed |       -56 B | <0.1% → 0.0% |          56 B → 0 B |         1 → 0 |          56 B → 0 B | `uniqid`         | `<unknown>` |

###### Ours

| Change |    Delta |            % |       Memory growth |   Calls |              Mean | Function                                              | Location                                            |
| -----: | -------: | -----------: | ------------------: | ------: | ----------------: | ----------------------------------------------------- | --------------------------------------------------- |
| -77.9% |  -14 KiB | 0.1% → <0.1% |   18 KiB → 3.96 KiB | 55 → 23 |     334 B → 176 B | `Composer\Util\ErrorHandler::handle`                  | `./src/Composer/Util/ErrorHandler.php:38`           |
| -69.6% | -2.5 KiB |        <0.1% | 3.59 KiB → 1.09 KiB | 46 → 14 |              80 B | `Composer\IO\ConsoleIO->isVerbose`                    | `./src/Composer/IO/ConsoleIO.php:97`                |
| -58.9% |   -2 KiB |        <0.1% |   3.4 KiB → 1.4 KiB |       1 | 3.4 KiB → 1.4 KiB | `Composer\Command\InitCommand->configure`             | `./src/Composer/Command/InitCommand.php:51`         |
|  -9.1% |    -80 B |        <0.1% |       880 B → 800 B | 11 → 10 |              80 B | `Composer\Util\ProcessExecutor->{closure}`            | `./src/Composer/Util/ProcessExecutor.php:126`       |
| -16.7% |    -40 B |        <0.1% |       240 B → 200 B |       1 |     240 B → 200 B | `Composer\Autoload\AutoloadGenerator->parseAutoloads` | `./src/Composer/Autoload/AutoloadGenerator.php:560` |

#### Total memory growth

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in memory growth within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self memory growth on the base or the current side.

|    Change |       Delta |             % |       Memory growth | Calls |                Mean | Function                                                     | Location                                                                                |
| --------: | ----------: | ------------: | ------------------: | ----: | ------------------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
|    +61.1% |  +75.25 KiB |   0.9% → 1.5% |   123 KiB → 198 KiB |     1 |   123 KiB → 198 KiB | `Composer\Package\Loader\ArrayLoader->createObject`          | `./src/Composer/Package/Loader/ArrayLoader.php:109`                                     |
|    +61.0% |  +75.25 KiB |   0.9% → 1.5% |   123 KiB → 199 KiB |     1 |   123 KiB → 199 KiB | `Composer\Package\Loader\ArrayLoader->load`                  | `./src/Composer/Package/Loader/ArrayLoader.php:49`                                      |
|    +11.9% | +64.953 KiB |   4.1% → 4.7% |   547 KiB → 612 KiB |    45 | 12.2 KiB → 13.6 KiB | `JsonSchema\Constraints\Constraint->checkUndefined`          | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`      |
|    +11.9% | +64.953 KiB |   4.1% → 4.7% |   547 KiB → 612 KiB |     1 |   547 KiB → 612 KiB | `JsonSchema\Constraints\SchemaConstraint->check`             | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
|   +700.2% |     +64 KiB |   0.1% → 0.6% | 9.14 KiB → 73.1 KiB |     2 | 4.57 KiB → 36.6 KiB | `Symfony\Component\Console\Input\ArgvInput->addLongOption`   | `./vendor/symfony/console/Input/ArgvInput.php:216`                                      |
|   +694.2% |     +64 KiB |   0.1% → 0.6% | 9.22 KiB → 73.2 KiB |     2 | 4.61 KiB → 36.6 KiB | `Symfony\Component\Console\Input\ArgvInput->parseLongOption` | `./vendor/symfony/console/Input/ArgvInput.php:139`                                      |
| +27306.7% |     +64 KiB |  <0.1% → 0.5% |    240 B → 64.2 KiB |     1 |    240 B → 64.2 KiB | `include`                                                    | `./vendor/symfony/console/Exception/ExceptionInterface.php:1`                           |
|    +14.0% | +52.265 KiB |   2.8% → 3.3% |   374 KiB → 426 KiB |    34 |   11 KiB → 12.5 KiB | `Symfony\Component\Console\Command\Command->__construct`     | `./vendor/symfony/console/Command/Command.php:99`                                       |
|     +0.2% | +17.929 KiB | 73.6% → 74.8% | 9.53 MiB → 9.55 MiB |     — |                   — | `{main}`                                                     | `./bin/composer:1`                                                                      |
|     +0.2% | +16.789 KiB | 68.6% → 69.8% | 8.89 MiB → 8.91 MiB |   230 | 39.6 KiB → 39.7 KiB | `Composer\Autoload\ClassLoader->loadClass`                   | `./vendor/composer/ClassLoader.php:423`                                                 |
|     +0.3% | +16.109 KiB | 37.8% → 38.5% |  4.9 MiB → 4.92 MiB |     2 | 2.45 MiB → 2.46 MiB | `Composer\Factory->createComposer`                           | `./src/Composer/Factory.php:284 → 281`                                                  |
|     +0.3% | +16.039 KiB | 37.7% → 38.4% | 4.88 MiB → 4.89 MiB |     1 | 4.88 MiB → 4.89 MiB | `Composer\Factory::create`                                   | `./src/Composer/Factory.php:617`                                                        |
|     +0.3% | +15.976 KiB | 37.7% → 38.4% |  4.88 MiB → 4.9 MiB |     1 |  4.88 MiB → 4.9 MiB | `Composer\Command\BaseCommand->initialize`                   | `./src/Composer/Command/BaseCommand.php:221`                                            |
|     +0.3% | +15.976 KiB | 37.6% → 38.3% | 4.87 MiB → 4.89 MiB |     1 | 4.87 MiB → 4.89 MiB | `Composer\Command\BaseCommand->tryComposer`                  | `./src/Composer/Command/BaseCommand.php:122`                                            |
|     +0.3% | +15.976 KiB | 37.6% → 38.3% | 4.87 MiB → 4.89 MiB |     1 | 4.87 MiB → 4.89 MiB | `Composer\Console\Application->getComposer`                  | `./src/Composer/Console/Application.php:539 → 535`                                      |
|     +0.3% | +15.976 KiB | 40.7% → 41.5% | 5.27 MiB → 5.29 MiB |     1 | 5.27 MiB → 5.29 MiB | `Symfony\Component\Console\Application->doRun`               | `./vendor/symfony/console/Application.php:220`                                          |
|     +0.3% | +15.976 KiB | 40.1% → 40.8% | 5.19 MiB → 5.21 MiB |     1 | 5.19 MiB → 5.21 MiB | `Symfony\Component\Console\Application->doRunCommand`        | `./vendor/symfony/console/Application.php:990`                                          |
|     +0.3% | +15.976 KiB | 40.2% → 40.9% | 5.21 MiB → 5.22 MiB |     1 | 5.21 MiB → 5.22 MiB | `Symfony\Component\Console\Command\Command->run`             | `./vendor/symfony/console/Command/Command.php:250`                                      |
|     +1.2% | +15.757 KiB |  9.7% → 10.0% | 1.26 MiB → 1.27 MiB |     1 | 1.26 MiB → 1.27 MiB | `Composer\Package\Loader\RootPackageLoader->load`            | `./src/Composer/Package/Loader/RootPackageLoader.php:74`                                |
|     +0.2% | +14.164 KiB | 67.9% → 69.0% | 8.79 MiB → 8.81 MiB |   229 | 39.3 KiB → 39.4 KiB | `(anonymous)`                                                | `./vendor/composer/ClassLoader.php:575`                                                 |

###### Third-party

|    Change |       Delta |             % |       Memory growth |   Calls |                Mean | Function                                                     | Location                                                                                |
| --------: | ----------: | ------------: | ------------------: | ------: | ------------------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
|    +11.9% | +64.953 KiB |   4.1% → 4.7% |   547 KiB → 612 KiB |      45 | 12.2 KiB → 13.6 KiB | `JsonSchema\Constraints\Constraint->checkUndefined`          | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`      |
|    +11.9% | +64.953 KiB |   4.1% → 4.7% |   547 KiB → 612 KiB |       1 |   547 KiB → 612 KiB | `JsonSchema\Constraints\SchemaConstraint->check`             | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |
|   +700.2% |     +64 KiB |   0.1% → 0.6% | 9.14 KiB → 73.1 KiB |       2 | 4.57 KiB → 36.6 KiB | `Symfony\Component\Console\Input\ArgvInput->addLongOption`   | `./vendor/symfony/console/Input/ArgvInput.php:216`                                      |
|   +694.2% |     +64 KiB |   0.1% → 0.6% | 9.22 KiB → 73.2 KiB |       2 | 4.61 KiB → 36.6 KiB | `Symfony\Component\Console\Input\ArgvInput->parseLongOption` | `./vendor/symfony/console/Input/ArgvInput.php:139`                                      |
| +27306.7% |     +64 KiB |  <0.1% → 0.5% |    240 B → 64.2 KiB |       1 |    240 B → 64.2 KiB | `include`                                                    | `./vendor/symfony/console/Exception/ExceptionInterface.php:1`                           |
|    +14.0% | +52.265 KiB |   2.8% → 3.3% |   374 KiB → 426 KiB |      34 |   11 KiB → 12.5 KiB | `Symfony\Component\Console\Command\Command->__construct`     | `./vendor/symfony/console/Command/Command.php:99`                                       |
|     +0.2% | +16.789 KiB | 68.6% → 69.8% | 8.89 MiB → 8.91 MiB |     230 | 39.6 KiB → 39.7 KiB | `Composer\Autoload\ClassLoader->loadClass`                   | `./vendor/composer/ClassLoader.php:423`                                                 |
|     +0.3% | +15.976 KiB | 40.7% → 41.5% | 5.27 MiB → 5.29 MiB |       1 | 5.27 MiB → 5.29 MiB | `Symfony\Component\Console\Application->doRun`               | `./vendor/symfony/console/Application.php:220`                                          |
|     +0.3% | +15.976 KiB | 40.1% → 40.8% | 5.19 MiB → 5.21 MiB |       1 | 5.19 MiB → 5.21 MiB | `Symfony\Component\Console\Application->doRunCommand`        | `./vendor/symfony/console/Application.php:990`                                          |
|     +0.3% | +15.976 KiB | 40.2% → 40.9% | 5.21 MiB → 5.22 MiB |       1 | 5.21 MiB → 5.22 MiB | `Symfony\Component\Console\Command\Command->run`             | `./vendor/symfony/console/Command/Command.php:250`                                      |
|     +0.2% | +14.164 KiB | 67.9% → 69.0% | 8.79 MiB → 8.81 MiB |     229 | 39.3 KiB → 39.4 KiB | `(anonymous)`                                                | `./vendor/composer/ClassLoader.php:575`                                                 |
|     +0.1% | +10.406 KiB | 63.7% → 64.8% | 8.25 MiB → 8.26 MiB |       1 | 8.25 MiB → 8.26 MiB | `Symfony\Component\Console\Application->run`                 | `./vendor/symfony/console/Application.php:137`                                          |
|     +7.1% |  +8.593 KiB |   0.9% → 1.0% |   120 KiB → 129 KiB |       8 |   15 KiB → 16.1 KiB | `Symfony\Component\Process\Process->run`                     | `./vendor/symfony/process/Process.php:251`                                              |
|    +31.0% |   +8.32 KiB |   0.2% → 0.3% | 26.8 KiB → 35.2 KiB | 53 → 58 |       518 B → 621 B | `Symfony\Component\Process\Process->updateStatus`            | `./vendor/symfony/process/Process.php:1340`                                             |
|     +2.3% |  +3.718 KiB |   1.2% → 1.3% |   160 KiB → 164 KiB | 40 → 47 | 3.99 KiB → 3.48 KiB | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite`    | `./vendor/symfony/process/Pipes/UnixPipes.php:102`                                      |
|     +1.8% |  +2.296 KiB |          1.0% |   128 KiB → 130 KiB |       8 |   16 KiB → 16.2 KiB | `Symfony\Component\Process\Process->start`                   | `./vendor/symfony/process/Process.php:298`                                              |
|     +5.1% |  +1.695 KiB |          0.3% | 33.4 KiB → 35.1 KiB | 40 → 47 |       854 B → 764 B | `Symfony\Component\Process\Process->readPipes`               | `./vendor/symfony/process/Process.php:1437`                                             |
|     +0.3% |      +976 B |          2.7% |   353 KiB → 354 KiB |       2 |             177 KiB | `JsonSchema\SchemaStorage->addSchema`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`                |
|     +0.3% |      +976 B |          2.6% |   338 KiB → 339 KiB |       6 | 56.4 KiB → 56.5 KiB | `JsonSchema\SchemaStorage->getSchema`                        | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112`               |
|     +0.3% |      +976 B |          2.6% |   343 KiB → 344 KiB |       5 | 68.5 KiB → 68.7 KiB | `JsonSchema\SchemaStorage->resolveRef`                       | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:124`               |

###### Standard library

| Change |      Delta |            % |       Memory growth |   Calls |              Mean | Function                | Location    |
| -----: | ---------: | -----------: | ------------------: | ------: | ----------------: | ----------------------- | ----------- |
| +30.8% | +7.812 KiB |  0.2% → 0.3% | 25.4 KiB → 33.2 KiB | 26 → 34 |           1,000 B | `proc_get_status`       | `<unknown>` |
|  +0.3% |     +816 B |         1.8% |   240 KiB → 241 KiB |       5 | 48 KiB → 48.2 KiB | `json_decode`           | `<unknown>` |
| +50.9% |     +216 B |        <0.1% |       424 B → 640 B |     273 |   1.55 B → 2.34 B | `preg_replace_callback` | `<unknown>` |
|    new |     +128 B | 0.0% → <0.1% |         0 B → 128 B |   0 → 2 |        0 B → 64 B | `hash`                  | `<unknown>` |
|    new |     +112 B | 0.0% → <0.1% |         0 B → 112 B |   0 → 2 |        0 B → 56 B | `bin2hex`               | `<unknown>` |
|    new |      +80 B | 0.0% → <0.1% |          0 B → 80 B |   0 → 2 |        0 B → 40 B | `random_bytes`          | `<unknown>` |

###### Ours

| Change |       Delta |             % |       Memory growth | Calls |                Mean | Function                                                               | Location                                                      |
| -----: | ----------: | ------------: | ------------------: | ----: | ------------------: | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| +61.1% |  +75.25 KiB |   0.9% → 1.5% |   123 KiB → 198 KiB |     1 |   123 KiB → 198 KiB | `Composer\Package\Loader\ArrayLoader->createObject`                    | `./src/Composer/Package/Loader/ArrayLoader.php:109`           |
| +61.0% |  +75.25 KiB |   0.9% → 1.5% |   123 KiB → 199 KiB |     1 |   123 KiB → 199 KiB | `Composer\Package\Loader\ArrayLoader->load`                            | `./src/Composer/Package/Loader/ArrayLoader.php:49`            |
|  +0.2% | +17.929 KiB | 73.6% → 74.8% | 9.53 MiB → 9.55 MiB |     — |                   — | `{main}`                                                               | `./bin/composer:1`                                            |
|  +0.3% | +16.109 KiB | 37.8% → 38.5% |  4.9 MiB → 4.92 MiB |     2 | 2.45 MiB → 2.46 MiB | `Composer\Factory->createComposer`                                     | `./src/Composer/Factory.php:284 → 281`                        |
|  +0.3% | +16.039 KiB | 37.7% → 38.4% | 4.88 MiB → 4.89 MiB |     1 | 4.88 MiB → 4.89 MiB | `Composer\Factory::create`                                             | `./src/Composer/Factory.php:617`                              |
|  +0.3% | +15.976 KiB | 37.7% → 38.4% |  4.88 MiB → 4.9 MiB |     1 |  4.88 MiB → 4.9 MiB | `Composer\Command\BaseCommand->initialize`                             | `./src/Composer/Command/BaseCommand.php:221`                  |
|  +0.3% | +15.976 KiB | 37.6% → 38.3% | 4.87 MiB → 4.89 MiB |     1 | 4.87 MiB → 4.89 MiB | `Composer\Command\BaseCommand->tryComposer`                            | `./src/Composer/Command/BaseCommand.php:122`                  |
|  +0.3% | +15.976 KiB | 37.6% → 38.3% | 4.87 MiB → 4.89 MiB |     1 | 4.87 MiB → 4.89 MiB | `Composer\Console\Application->getComposer`                            | `./src/Composer/Console/Application.php:539 → 535`            |
|  +1.2% | +15.757 KiB |  9.7% → 10.0% | 1.26 MiB → 1.27 MiB |     1 | 1.26 MiB → 1.27 MiB | `Composer\Package\Loader\RootPackageLoader->load`                      | `./src/Composer/Package/Loader/RootPackageLoader.php:74`      |
|  +0.2% | +14.125 KiB | 65.7% → 66.9% | 8.52 MiB → 8.53 MiB |     1 | 8.52 MiB → 8.53 MiB | `Composer\Console\Application->run`                                    | `./src/Composer/Console/Application.php:142`                  |
|  +0.1% | +10.476 KiB | 62.5% → 63.5% |  8.09 MiB → 8.1 MiB |     1 |  8.09 MiB → 8.1 MiB | `Composer\Console\Application->doRun`                                  | `./src/Composer/Console/Application.php:151`                  |
|  +1.8% |  +4.187 KiB |          1.8% |   233 KiB → 237 KiB |     1 |   233 KiB → 237 KiB | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./src/Composer/Package/Loader/ValidatingArrayLoader.php:459` |
|  +0.2% |  +1.187 KiB |   5.0% → 5.1% |   662 KiB → 663 KiB |     1 |   662 KiB → 663 KiB | `Composer\Util\HttpDownloader->__construct`                            | `./src/Composer/Util/HttpDownloader.php:69`                   |
|  +0.1% |  +1.078 KiB |   6.0% → 6.1% |   797 KiB → 798 KiB |     1 |   797 KiB → 798 KiB | `Composer\Factory::createHttpDownloader`                               | `./src/Composer/Factory.php:639`                              |
|  +0.1% |      +840 B |   4.8% → 4.9% |   633 KiB → 634 KiB |     1 |   633 KiB → 634 KiB | `Composer\Factory->createDownloadManager`                              | `./src/Composer/Factory.php:506`                              |
|  +0.1% |      +784 B |   5.9% → 6.0% |   777 KiB → 778 KiB |     1 |   777 KiB → 778 KiB | `Composer\Json\JsonFile->validateSchema`                               | `./src/Composer/Json/JsonFile.php:201`                        |
|  +0.1% |      +784 B |   5.8% → 5.9% |             776 KiB |     1 |             776 KiB | `Composer\Json\JsonFile::validateJsonSchema`                           | `./src/Composer/Json/JsonFile.php:227`                        |
|  +1.2% |      +600 B |          0.4% | 47.6 KiB → 48.1 KiB |     9 | 5.28 KiB → 5.35 KiB | `Composer\Json\JsonFile->__construct`                                  | `./src/Composer/Json/JsonFile.php:64`                         |
|  +0.6% |      +416 B |          0.5% | 70.7 KiB → 71.1 KiB |     1 | 70.7 KiB → 71.1 KiB | `Composer\Repository\ComposerRepository->__construct`                  | `./src/Composer/Repository/ComposerRepository.php:138`        |
|  +0.1% |      +416 B |          3.2% |             421 KiB |     1 |             421 KiB | `Composer\Repository\RepositoryFactory::createRepos`                   | `./src/Composer/Repository/RepositoryFactory.php:152`         |

##### Improvements

Functions with the largest decrease in memory growth within the function and its callees, excluding recursive calls. Categories account for at least 1.0% of self memory growth on the base or the current side.

| Change |        Delta |             % |       Memory growth |         Calls |                Mean | Function                                                             | Location                                                              |
| -----: | -----------: | ------------: | ------------------: | ------------: | ------------------: | -------------------------------------------------------------------- | --------------------------------------------------------------------- |
| -65.3% | -123.437 KiB |   1.4% → 0.5% |  189 KiB → 65.6 KiB |       50 → 18 | 3.78 KiB → 3.64 KiB | `Symfony\Component\Console\Formatter\OutputFormatter->format`        | `./vendor/symfony/console/Formatter/OutputFormatter.php:135`          |
| -65.3% | -123.437 KiB |   1.4% → 0.5% |  189 KiB → 65.6 KiB |       50 → 18 | 3.78 KiB → 3.64 KiB | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`          |
| -39.0% |   -82.25 KiB |   1.6% → 1.0% |   211 KiB → 129 KiB |     132 → 100 |  1.6 KiB → 1.29 KiB | `preg_match_all`                                                     | `<unknown>`                                                           |
| -64.0% |      -75 KiB |   0.9% → 0.3% |  117 KiB → 42.2 KiB |      100 → 36 |            1.17 KiB | `Symfony\Component\Console\Color->apply`                             | `./vendor/symfony/console/Color.php:70`                               |
| -16.0% |  -64.007 KiB |   3.0% → 2.6% |   401 KiB → 337 KiB |             1 |   401 KiB → 337 KiB | `Composer\Package\Version\VersionGuesser->guessVersion`              | `./src/Composer/Package/Version/VersionGuesser.php:66`                |
| -65.7% |      -64 KiB |   0.7% → 0.3% | 97.4 KiB → 33.4 KiB |             1 | 97.4 KiB → 33.4 KiB | `Composer\Package\Version\VersionGuesser->guessSvnVersion`           | `./src/Composer/Package/Version/VersionGuesser.php:388`               |
| -55.3% |      -40 KiB |   0.5% → 0.2% | 72.4 KiB → 32.4 KiB |      207 → 79 |       358 B → 420 B | `sprintf`                                                            | `<unknown>`                                                           |
| -64.0% |    -37.5 KiB |   0.4% → 0.2% | 58.6 KiB → 21.1 KiB |      100 → 36 |               600 B | `Symfony\Component\Console\Color->set`                               | `./vendor/symfony/console/Color.php:75`                               |
| -64.0% |    -37.5 KiB |   0.4% → 0.2% | 58.6 KiB → 21.1 KiB |      100 → 36 |               600 B | `Symfony\Component\Console\Color->unset`                             | `./vendor/symfony/console/Color.php:94`                               |
| -70.8% |  -28.875 KiB |   0.3% → 0.1% | 40.8 KiB → 11.9 KiB |       50 → 18 |       835 B → 678 B | `Symfony\Component\Console\Output\Output->write`                     | `./vendor/symfony/console/Output/Output.php:138`                      |
| -69.3% |  -27.937 KiB |   0.3% → 0.1% | 40.3 KiB → 12.4 KiB |       56 → 24 |       737 B → 528 B | `Composer\IO\ConsoleIO->doWrite`                                     | `./src/Composer/IO/ConsoleIO.php:153`                                 |
| -76.4% |    -16.5 KiB |  0.2% → <0.1% | 21.6 KiB → 5.11 KiB |       55 → 23 |       402 B → 227 B | `Composer\Util\ErrorHandler::handle`                                 | `./src/Composer/Util/ErrorHandler.php:38`                             |
| -78.4% |  -13.875 KiB |  0.1% → <0.1% | 17.7 KiB → 3.81 KiB |       50 → 18 |       362 B → 217 B | `Symfony\Component\Console\Output\StreamOutput->doWrite`             | `./vendor/symfony/console/Output/StreamOutput.php:67`                 |
| -63.6% |   -13.75 KiB |   0.2% → 0.1% | 21.6 KiB → 7.86 KiB |       50 → 18 |       443 B → 447 B | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->pop` | `./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:58` |
|  -8.6% |  -11.937 KiB |          1.0% |   139 KiB → 127 KiB | 2,861 → 2,765 |     49.8 B → 47.1 B | `substr`                                                             | `<unknown>`                                                           |
| -64.0% |      -11 KiB |  0.1% → <0.1% | 17.2 KiB → 6.19 KiB |      100 → 36 |               176 B | `Symfony\Component\Console\Formatter\OutputFormatterStyle->apply`    | `./vendor/symfony/console/Formatter/OutputFormatterStyle.php:95`      |
|  -8.7% |  -10.804 KiB |          0.9% |   124 KiB → 114 KiB |             1 |   124 KiB → 114 KiB | `Composer\Command\InitCommand->configure`                            | `./src/Composer/Command/InitCommand.php:51`                           |
|  -0.4% |  -10.375 KiB | 19.2% → 19.4% | 2.48 MiB → 2.47 MiB |             1 | 2.48 MiB → 2.47 MiB | `Composer\Console\Application->getDefaultCommands`                   | `./src/Composer/Console/Application.php:598 → 594`                    |
|  -0.4% |  -10.375 KiB | 19.6% → 19.8% | 2.53 MiB → 2.52 MiB |             3 |   865 KiB → 862 KiB | `Symfony\Component\Console\Application->find`                        | `./vendor/symfony/console/Application.php:671`                        |
|  -0.4% |  -10.375 KiB | 19.4% → 19.7% | 2.52 MiB → 2.51 MiB |           148 |            17.4 KiB | `Symfony\Component\Console\Application->init`                        | `./vendor/symfony/console/Application.php:1290`                       |

###### Third-party

| Change |        Delta |             % |       Memory growth |    Calls |                Mean | Function                                                                 | Location                                                              |
| -----: | -----------: | ------------: | ------------------: | -------: | ------------------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| -65.3% | -123.437 KiB |   1.4% → 0.5% |  189 KiB → 65.6 KiB |  50 → 18 | 3.78 KiB → 3.64 KiB | `Symfony\Component\Console\Formatter\OutputFormatter->format`            | `./vendor/symfony/console/Formatter/OutputFormatter.php:135`          |
| -65.3% | -123.437 KiB |   1.4% → 0.5% |  189 KiB → 65.6 KiB |  50 → 18 | 3.78 KiB → 3.64 KiB | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap`     | `./vendor/symfony/console/Formatter/OutputFormatter.php:143`          |
| -64.0% |      -75 KiB |   0.9% → 0.3% |  117 KiB → 42.2 KiB | 100 → 36 |            1.17 KiB | `Symfony\Component\Console\Color->apply`                                 | `./vendor/symfony/console/Color.php:70`                               |
| -64.0% |    -37.5 KiB |   0.4% → 0.2% | 58.6 KiB → 21.1 KiB | 100 → 36 |               600 B | `Symfony\Component\Console\Color->set`                                   | `./vendor/symfony/console/Color.php:75`                               |
| -64.0% |    -37.5 KiB |   0.4% → 0.2% | 58.6 KiB → 21.1 KiB | 100 → 36 |               600 B | `Symfony\Component\Console\Color->unset`                                 | `./vendor/symfony/console/Color.php:94`                               |
| -70.8% |  -28.875 KiB |   0.3% → 0.1% | 40.8 KiB → 11.9 KiB |  50 → 18 |       835 B → 678 B | `Symfony\Component\Console\Output\Output->write`                         | `./vendor/symfony/console/Output/Output.php:138`                      |
| -78.4% |  -13.875 KiB |  0.1% → <0.1% | 17.7 KiB → 3.81 KiB |  50 → 18 |       362 B → 217 B | `Symfony\Component\Console\Output\StreamOutput->doWrite`                 | `./vendor/symfony/console/Output/StreamOutput.php:67`                 |
| -63.6% |   -13.75 KiB |   0.2% → 0.1% | 21.6 KiB → 7.86 KiB |  50 → 18 |       443 B → 447 B | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->pop`     | `./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:58` |
| -64.0% |      -11 KiB |  0.1% → <0.1% | 17.2 KiB → 6.19 KiB | 100 → 36 |               176 B | `Symfony\Component\Console\Formatter\OutputFormatterStyle->apply`        | `./vendor/symfony/console/Formatter/OutputFormatterStyle.php:95`      |
|  -0.4% |  -10.375 KiB | 19.6% → 19.8% | 2.53 MiB → 2.52 MiB |        3 |   865 KiB → 862 KiB | `Symfony\Component\Console\Application->find`                            | `./vendor/symfony/console/Application.php:671`                        |
|  -0.4% |  -10.375 KiB | 19.4% → 19.7% | 2.52 MiB → 2.51 MiB |      148 |            17.4 KiB | `Symfony\Component\Console\Application->init`                            | `./vendor/symfony/console/Application.php:1290`                       |
| -64.0% |    -6.75 KiB |  0.1% → <0.1% |  10.5 KiB → 3.8 KiB |  50 → 18 |               216 B | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->push`    | `./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:46` |
| -64.0% |       -3 KiB |         <0.1% | 4.69 KiB → 1.69 KiB | 150 → 54 |                32 B | `Symfony\Component\Console\Formatter\OutputFormatter->applyCurrentStyle` | `./vendor/symfony/console/Formatter/OutputFormatter.php:241`          |
|  -2.6% |       -560 B |          0.2% | 21.4 KiB → 20.9 KiB |        8 | 2.67 KiB → 2.61 KiB | `Symfony\Component\Process\Process->wait`                                | `./vendor/symfony/process/Process.php:416`                            |
|  -7.8% |       -240 B |         <0.1% | 2.99 KiB → 2.76 KiB |  11 → 10 |       279 B → 282 B | `Symfony\Component\Process\Process->{closure}`                           | `./vendor/symfony/process/Process.php:1324`                           |
|  -7.1% |       -136 B |         <0.1% | 1.88 KiB → 1.74 KiB |  11 → 10 |       175 B → 178 B | `Symfony\Component\Process\Process->addErrorOutput`                      | `./vendor/symfony/process/Process.php:966`                            |

###### Standard library

|  Change |       Delta |            % |       Memory growth |         Calls |                Mean | Function         | Location    |
| ------: | ----------: | -----------: | ------------------: | ------------: | ------------------: | ---------------- | ----------- |
|  -39.0% |  -82.25 KiB |  1.6% → 1.0% |   211 KiB → 129 KiB |     132 → 100 |  1.6 KiB → 1.29 KiB | `preg_match_all` | `<unknown>` |
|  -55.3% |     -40 KiB |  0.5% → 0.2% | 72.4 KiB → 32.4 KiB |      207 → 79 |       358 B → 420 B | `sprintf`        | `<unknown>` |
|   -8.6% | -11.937 KiB |         1.0% |   139 KiB → 127 KiB | 2,861 → 2,765 |     49.8 B → 47.1 B | `substr`         | `<unknown>` |
|  -62.7% |   -6.75 KiB | 0.1% → <0.1% | 10.8 KiB → 4.01 KiB |       51 → 19 |               216 B | `array_reverse`  | `<unknown>` |
|  -17.5% |      -5 KiB |         0.2% | 28.6 KiB → 23.6 KiB |     583 → 423 |     50.3 B → 57.2 B | `implode`        | `<unknown>` |
| removed |      -256 B | <0.1% → 0.0% |         256 B → 0 B |         4 → 0 |          64 B → 0 B | `md5`            | `<unknown>` |
|   -0.1% |       -72 B |         1.0% |             129 KiB |       30 → 28 | 4.31 KiB → 4.61 KiB | `fread`          | `<unknown>` |
| removed |       -56 B | <0.1% → 0.0% |          56 B → 0 B |       45 → 49 |        1.24 B → 0 B | `microtime`      | `<unknown>` |
|   -3.7% |       -56 B |        <0.1% | 1.48 KiB → 1.42 KiB |       35 → 37 |     43.2 B → 39.4 B | `stream_select`  | `<unknown>` |
| removed |       -56 B | <0.1% → 0.0% |          56 B → 0 B |         1 → 0 |          56 B → 0 B | `uniqid`         | `<unknown>` |

###### Ours

| Change |       Delta |             % |       Memory growth |   Calls |                Mean | Function                                                   | Location                                                |
| -----: | ----------: | ------------: | ------------------: | ------: | ------------------: | ---------------------------------------------------------- | ------------------------------------------------------- |
| -16.0% | -64.007 KiB |   3.0% → 2.6% |   401 KiB → 337 KiB |       1 |   401 KiB → 337 KiB | `Composer\Package\Version\VersionGuesser->guessVersion`    | `./src/Composer/Package/Version/VersionGuesser.php:66`  |
| -65.7% |     -64 KiB |   0.7% → 0.3% | 97.4 KiB → 33.4 KiB |       1 | 97.4 KiB → 33.4 KiB | `Composer\Package\Version\VersionGuesser->guessSvnVersion` | `./src/Composer/Package/Version/VersionGuesser.php:388` |
| -69.3% | -27.937 KiB |   0.3% → 0.1% | 40.3 KiB → 12.4 KiB | 56 → 24 |       737 B → 528 B | `Composer\IO\ConsoleIO->doWrite`                           | `./src/Composer/IO/ConsoleIO.php:153`                   |
| -76.4% |   -16.5 KiB |  0.2% → <0.1% | 21.6 KiB → 5.11 KiB | 55 → 23 |       402 B → 227 B | `Composer\Util\ErrorHandler::handle`                       | `./src/Composer/Util/ErrorHandler.php:38`               |
|  -8.7% | -10.804 KiB |          0.9% |   124 KiB → 114 KiB |       1 |   124 KiB → 114 KiB | `Composer\Command\InitCommand->configure`                  | `./src/Composer/Command/InitCommand.php:51`             |
|  -0.4% | -10.375 KiB | 19.2% → 19.4% | 2.48 MiB → 2.47 MiB |       1 | 2.48 MiB → 2.47 MiB | `Composer\Console\Application->getDefaultCommands`         | `./src/Composer/Console/Application.php:598 → 594`      |
| -69.6% |    -2.5 KiB |         <0.1% | 3.59 KiB → 1.09 KiB | 46 → 14 |                80 B | `Composer\IO\ConsoleIO->isVerbose`                         | `./src/Composer/IO/ConsoleIO.php:97`                    |
|  -0.8% |      -568 B |          0.5% |   68 KiB → 67.4 KiB |       1 |   68 KiB → 67.4 KiB | `Composer\IO\BaseIO->loadConfiguration`                    | `./src/Composer/IO/BaseIO.php:116`                      |
|  -9.1% |       -80 B |         <0.1% |       880 B → 800 B | 11 → 10 |                80 B | `Composer\Util\ProcessExecutor->{closure}`                 | `./src/Composer/Util/ProcessExecutor.php:126`           |
|  -3.9% |       -24 B |         <0.1% |       616 B → 592 B |       1 |       616 B → 592 B | `Composer\Console\Application::{closure}`                  | `./src/Composer/Console/Application.php:353 → 349`      |
|    ~0% |        -8 B |          3.5% |             458 KiB |       1 |             458 KiB | `Composer\Autoload\AutoloadGenerator->dump`                | `./src/Composer/Autoload/AutoloadGenerator.php:176`     |
|    ~0% |        -8 B |          2.3% |             304 KiB |       1 |             304 KiB | `Composer\Package\Version\VersionGuesser->guessGitVersion` | `./src/Composer/Package/Version/VersionGuesser.php:128` |

##### Callers

Callers with the largest change in contribution to each function's total memory growth. Inlining can make caller attribution imprecise.

###### `Composer\Package\Loader\ArrayLoader->createObject` (`./src/Composer/Package/Loader/ArrayLoader.php:109`)

| Change |      Delta |      % |     Memory growth | Calls | Caller                                      | Location                                           |
| -----: | ---------: | -----: | ----------------: | ----: | ------------------------------------------- | -------------------------------------------------- |
| +61.1% | +75.25 KiB | 100.0% | 123 KiB → 198 KiB |     1 | `Composer\Package\Loader\ArrayLoader->load` | `./src/Composer/Package/Loader/ArrayLoader.php:49` |

###### `Composer\Package\Loader\ArrayLoader->load` (`./src/Composer/Package/Loader/ArrayLoader.php:49`)

| Change |       Delta |     % |     Memory growth | Calls | Caller                                            | Location                                                 |
| -----: | ----------: | ----: | ----------------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| +61.1% | +75.171 KiB | 99.7% | 123 KiB → 198 KiB |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |

###### `JsonSchema\Constraints\Constraint->checkUndefined` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`)

| Change |       Delta |      % |     Memory growth | Calls | Caller                                           | Location                                                                                |
| -----: | ----------: | -----: | ----------------: | ----: | ------------------------------------------------ | --------------------------------------------------------------------------------------- |
| +11.9% | +64.953 KiB | 100.0% | 547 KiB → 612 KiB |     1 | `JsonSchema\Constraints\SchemaConstraint->check` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31` |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

| Change |       Delta |     % |     Memory growth | Calls | Caller                           | Location                                                             |
| -----: | ----------: | ----: | ----------------: | ----: | -------------------------------- | -------------------------------------------------------------------- |
| +11.9% | +64.953 KiB | 99.9% | 547 KiB → 612 KiB |     1 | `JsonSchema\Validator->validate` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:39` |

###### `Symfony\Component\Console\Input\ArgvInput->addLongOption` (`./vendor/symfony/console/Input/ArgvInput.php:216`)

|  Change |   Delta |      % |       Memory growth | Calls | Caller                                                       | Location                                           |
| ------: | ------: | -----: | ------------------: | ----: | ------------------------------------------------------------ | -------------------------------------------------- |
| +700.2% | +64 KiB | 100.0% | 9.14 KiB → 73.1 KiB |     2 | `Symfony\Component\Console\Input\ArgvInput->parseLongOption` | `./vendor/symfony/console/Input/ArgvInput.php:139` |

###### `Symfony\Component\Console\Input\ArgvInput->parseLongOption` (`./vendor/symfony/console/Input/ArgvInput.php:139`)

|  Change |   Delta |             % |       Memory growth | Calls | Caller                                                  | Location                                          |
| ------: | ------: | ------------: | ------------------: | ----: | ------------------------------------------------------- | ------------------------------------------------- |
| +750.9% | +64 KiB | 92.5% → 99.1% | 8.52 KiB → 72.5 KiB |     2 | `Symfony\Component\Console\Input\ArgvInput->parseToken` | `./vendor/symfony/console/Input/ArgvInput.php:75` |

###### `include` (`./vendor/symfony/console/Exception/ExceptionInterface.php:1`)

|    Change |   Delta |      % |    Memory growth | Calls | Caller        | Location                                |
| --------: | ------: | -----: | ---------------: | ----: | ------------- | --------------------------------------- |
| +27306.7% | +64 KiB | 100.0% | 240 B → 64.2 KiB |     1 | `(anonymous)` | `./vendor/composer/ClassLoader.php:575` |

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

| Change |       Delta |             % |     Memory growth | Calls | Caller                                             | Location                                           |
| -----: | ----------: | ------------: | ----------------: | ----: | -------------------------------------------------- | -------------------------------------------------- |
| +18.1% | +53.312 KiB | 78.7% → 81.6% | 294 KiB → 348 KiB |    30 | `Composer\Console\Application->getDefaultCommands` | `./src/Composer/Console/Application.php:598 → 594` |

###### `Composer\Autoload\ClassLoader->loadClass` (`./vendor/composer/ClassLoader.php:423`)

|   Change |       Delta |             % |       Memory growth | Calls | Caller                                                     | Location                                                |
| -------: | ----------: | ------------: | ------------------: | ----: | ---------------------------------------------------------- | ------------------------------------------------------- |
|   +60.0% |  +73.25 KiB |   1.3% → 2.1% |   122 KiB → 195 KiB | 1 → 2 | `Composer\Package\Loader\ArrayLoader->createObject`        | `./src/Composer/Package/Loader/ArrayLoader.php:109`     |
|   -65.8% |     -64 KiB |   1.1% → 0.4% | 97.3 KiB → 33.3 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessSvnVersion` | `./src/Composer/Package/Version/VersionGuesser.php:388` |
| +2685.9% |     +64 KiB |  <0.1% → 0.7% | 2.38 KiB → 66.4 KiB |     1 | `Symfony\Component\Console\Input\ArgvInput->addLongOption` | `./vendor/symfony/console/Input/ArgvInput.php:216`      |
|    -3.2% | -63.687 KiB | 22.1% → 21.3% |  1.96 MiB → 1.9 MiB |    31 | `Composer\Console\Application->getDefaultCommands`         | `./src/Composer/Console/Application.php:598 → 594`      |
|    -7.5% |  -8.804 KiB |   1.3% → 1.2% |   118 KiB → 109 KiB | 2 → 1 | `Composer\Command\InitCommand->configure`                  | `./src/Composer/Command/InitCommand.php:51`             |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:281`)

| Change |       Delta |     % |       Memory growth | Calls | Caller                     | Location                         |
| -----: | ----------: | ----: | ------------------: | ----: | -------------------------- | -------------------------------- |
|  +0.3% | +16.039 KiB | 99.5% | 4.88 MiB → 4.89 MiB |     1 | `Composer\Factory::create` | `./src/Composer/Factory.php:617` |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

| Change |       Delta |     % |       Memory growth | Calls | Caller                                      | Location                                           |
| -----: | ----------: | ----: | ------------------: | ----: | ------------------------------------------- | -------------------------------------------------- |
|  +0.3% | +15.976 KiB | 99.9% | 4.87 MiB → 4.89 MiB |     1 | `Composer\Console\Application->getComposer` | `./src/Composer/Console/Application.php:539 → 535` |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

| Change |       Delta |      % |       Memory growth | Calls | Caller                                           | Location                                           |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------------ | -------------------------------------------------- |
|  +0.3% | +15.976 KiB | 100.0% | 4.88 MiB → 4.89 MiB |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

| Change |       Delta |      % |       Memory growth | Calls | Caller                                     | Location                                     |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +0.3% | +15.976 KiB | 100.0% | 4.87 MiB → 4.89 MiB |     1 | `Composer\Command\BaseCommand->initialize` | `./src/Composer/Command/BaseCommand.php:221` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:535`)

| Change |       Delta |      % |       Memory growth | Calls | Caller                                      | Location                                     |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------- | -------------------------------------------- |
|  +0.3% | +15.976 KiB | 100.0% | 4.87 MiB → 4.89 MiB |     1 | `Composer\Command\BaseCommand->tryComposer` | `./src/Composer/Command/BaseCommand.php:122` |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

| Change |       Delta |     % |       Memory growth | Calls | Caller                                | Location                                     |
| -----: | ----------: | ----: | ------------------: | ----: | ------------------------------------- | -------------------------------------------- |
|  +0.3% | +15.976 KiB | 99.9% | 5.27 MiB → 5.28 MiB |     1 | `Composer\Console\Application->doRun` | `./src/Composer/Console/Application.php:151` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

| Change |       Delta |      % |       Memory growth | Calls | Caller                                         | Location                                       |
| -----: | ----------: | -----: | ------------------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
|  +0.3% | +15.976 KiB | 100.0% | 5.19 MiB → 5.21 MiB |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

| Change |       Delta |     % |       Memory growth | Calls | Caller                                                | Location                                       |
| -----: | ----------: | ----: | ------------------: | ----: | ----------------------------------------------------- | ---------------------------------------------- |
|  +0.3% | +15.976 KiB | 99.7% | 5.19 MiB → 5.21 MiB |     1 | `Symfony\Component\Console\Application->doRunCommand` | `./vendor/symfony/console/Application.php:990` |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

| Change |       Delta |     % |       Memory growth | Calls | Caller                             | Location                               |
| -----: | ----------: | ----: | ------------------: | ----: | ---------------------------------- | -------------------------------------- |
|  +1.2% | +15.757 KiB | 99.9% | 1.25 MiB → 1.27 MiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

| Change |       Delta |     % |       Memory growth | Calls | Caller                              | Location                                     |
| -----: | ----------: | ----: | ------------------: | ----: | ----------------------------------- | -------------------------------------------- |
|  +0.1% | +10.406 KiB | 99.9% | 8.25 MiB → 8.26 MiB |     1 | `Composer\Console\Application->run` | `./src/Composer/Console/Application.php:142` |

###### `Symfony\Component\Process\Process->updateStatus` (`./vendor/symfony/process/Process.php:1340`)

| Change |      Delta |             % |      Memory growth |   Calls | Caller                                         | Location                                   |
| -----: | ---------: | ------------: | -----------------: | ------: | ---------------------------------------------- | ------------------------------------------ |
| +60.0% | +2.062 KiB | 12.8% → 15.6% | 3.44 KiB → 5.5 KiB |       8 | `Symfony\Component\Process\Process->start`     | `./vendor/symfony/process/Process.php:298` |
| +42.9% |     +360 B |   3.1% → 3.3% |   840 B → 1.17 KiB | 13 → 18 | `Symfony\Component\Process\Process->isRunning` | `./vendor/symfony/process/Process.php:863` |
| +20.0% |     +120 B |   2.2% → 2.0% |      600 B → 720 B |       8 | `Symfony\Component\Process\Process->wait`      | `./vendor/symfony/process/Process.php:416` |

###### `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` (`./vendor/symfony/process/Pipes/UnixPipes.php:102`)

| Change |      Delta |             % |       Memory growth |   Calls | Caller                                         | Location                                    |
| -----: | ---------: | ------------: | ------------------: | ------: | ---------------------------------------------- | ------------------------------------------- |
|  +6.4% | +1.929 KiB | 19.0% → 19.8% | 30.4 KiB → 32.3 KiB | 40 → 47 | `Symfony\Component\Process\Process->readPipes` | `./vendor/symfony/process/Process.php:1437` |

###### `Symfony\Component\Process\Process->start` (`./vendor/symfony/process/Process.php:298`)

| Change |       Delta |             % |     Memory growth | Calls | Caller                                   | Location                                   |
| -----: | ----------: | ------------: | ----------------: | ----: | ---------------------------------------- | ------------------------------------------ |
|  +8.5% | +10.046 KiB | 93.1% → 99.2% | 119 KiB → 129 KiB |     8 | `Symfony\Component\Process\Process->run` | `./vendor/symfony/process/Process.php:251` |

###### `Symfony\Component\Process\Process->readPipes` (`./vendor/symfony/process/Process.php:1437`)

| Change |  Delta |             % |       Memory growth |   Calls | Caller                                            | Location                                    |
| -----: | -----: | ------------: | ------------------: | ------: | ------------------------------------------------- | ------------------------------------------- |
|  -2.8% | -528 B | 54.5% → 50.4% | 18.2 KiB → 17.7 KiB | 14 → 13 | `Symfony\Component\Process\Process->wait`         | `./vendor/symfony/process/Process.php:416`  |
| +31.3% | +400 B |   3.7% → 4.7% | 1.25 KiB → 1.64 KiB | 26 → 34 | `Symfony\Component\Process\Process->updateStatus` | `./vendor/symfony/process/Process.php:1340` |

###### `JsonSchema\SchemaStorage->addSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`)

| Change |  Delta |     % |     Memory growth | Calls | Caller                                | Location                                                                  |
| -----: | -----: | ----: | ----------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------- |
|  +0.3% | +976 B | 95.7% | 338 KiB → 339 KiB |     1 | `JsonSchema\SchemaStorage->getSchema` | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112` |

###### `JsonSchema\SchemaStorage->getSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112`)

| Change |  Delta |     % |     Memory growth | Calls | Caller                                 | Location                                                                  |
| -----: | -----: | ----: | ----------------: | ----: | -------------------------------------- | ------------------------------------------------------------------------- |
|  +0.3% | +976 B | 99.9% | 338 KiB → 339 KiB |     5 | `JsonSchema\SchemaStorage->resolveRef` | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:124` |

###### `proc_get_status` (`<unknown>`)

| Change |      Delta |      % |       Memory growth |   Calls | Caller                                            | Location                                    |
| -----: | ---------: | -----: | ------------------: | ------: | ------------------------------------------------- | ------------------------------------------- |
| +30.8% | +7.812 KiB | 100.0% | 25.4 KiB → 33.2 KiB | 26 → 34 | `Symfony\Component\Process\Process->updateStatus` | `./vendor/symfony/process/Process.php:1340` |

###### `json_decode` (`<unknown>`)

| Change |  Delta |     % |     Memory growth | Calls | Caller                                    | Location                                                                     |
| -----: | -----: | ----: | ----------------: | ----: | ----------------------------------------- | ---------------------------------------------------------------------------- |
|  +0.3% | +816 B | 97.8% | 235 KiB → 236 KiB |     1 | `JsonSchema\Uri\UriRetriever->loadSchema` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php:201` |

###### `hash` (`<unknown>`)

| Change | Delta |            % | Memory growth | Calls | Caller                                    | Location                               |
| -----: | ----: | -----------: | ------------: | ----: | ----------------------------------------- | -------------------------------------- |
|    new | +64 B | 0.0% → 50.0% |    0 B → 64 B | 0 → 1 | `Composer\Package\Locker->__construct`    | `./src/Composer/Package/Locker.php:65` |
|    new | +64 B | 0.0% → 50.0% |    0 B → 64 B | 0 → 1 | `Composer\Package\Locker::getContentHash` | `./src/Composer/Package/Locker.php:81` |

###### `bin2hex` (`<unknown>`)

| Change | Delta |            % | Memory growth | Calls | Caller                                      | Location                                            |
| -----: | ----: | -----------: | ------------: | ----: | ------------------------------------------- | --------------------------------------------------- |
|    new | +64 B | 0.0% → 57.1% |    0 B → 64 B | 0 → 1 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |
|    new | +48 B | 0.0% → 42.9% |    0 B → 48 B | 0 → 1 | `Composer\Console\Application::{closure}`   | `./src/Composer/Console/Application.php:349`        |

###### `random_bytes` (`<unknown>`)

| Change | Delta |            % | Memory growth | Calls | Caller                                      | Location                                            |
| -----: | ----: | -----------: | ------------: | ----: | ------------------------------------------- | --------------------------------------------------- |
|    new | +48 B | 0.0% → 60.0% |    0 B → 48 B | 0 → 1 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |
|    new | +32 B | 0.0% → 40.0% |    0 B → 32 B | 0 → 1 | `Composer\Console\Application::{closure}`   | `./src/Composer/Console/Application.php:349`        |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

| Change |       Delta |      % |       Memory growth | Calls | Caller   | Location           |
| -----: | ----------: | -----: | ------------------: | ----: | -------- | ------------------ |
|  +0.2% | +14.125 KiB | 100.0% | 8.52 MiB → 8.53 MiB |     1 | `{main}` | `./bin/composer:1` |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

| Change |       Delta |     % |       Memory growth | Calls | Caller                                       | Location                                       |
| -----: | ----------: | ----: | ------------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
|  +0.1% | +10.406 KiB | 99.7% | 8.07 MiB → 8.08 MiB |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |

###### `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` (`./src/Composer/Package/Loader/ValidatingArrayLoader.php:459`)

| Change |      Delta |     % |     Memory growth | Calls | Caller                                            | Location                                                 |
| -----: | ---------: | ----: | ----------------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
|  +1.8% | +4.187 KiB | 99.8% | 232 KiB → 236 KiB |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |

###### `Composer\Util\HttpDownloader->__construct` (`./src/Composer/Util/HttpDownloader.php:69`)

| Change |      Delta |     % |     Memory growth | Calls | Caller                                   | Location                         |
| -----: | ---------: | ----: | ----------------: | ----: | ---------------------------------------- | -------------------------------- |
|  +0.2% | +1.187 KiB | 99.9% | 661 KiB → 662 KiB |     1 | `Composer\Factory::createHttpDownloader` | `./src/Composer/Factory.php:639` |

###### `Composer\Factory::createHttpDownloader` (`./src/Composer/Factory.php:639`)

| Change |      Delta |     % |     Memory growth | Calls | Caller                             | Location                               |
| -----: | ---------: | ----: | ----------------: | ----: | ---------------------------------- | -------------------------------------- |
|  +0.1% | +1.078 KiB | 99.9% | 796 KiB → 797 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Factory->createDownloadManager` (`./src/Composer/Factory.php:506`)

| Change |  Delta |      % |     Memory growth | Calls | Caller                             | Location                               |
| -----: | -----: | -----: | ----------------: | ----: | ---------------------------------- | -------------------------------------- |
|  +0.1% | +840 B | 100.0% | 633 KiB → 634 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

| Change |  Delta |      % |     Memory growth | Calls | Caller                             | Location                               |
| -----: | -----: | -----: | ----------------: | ----: | ---------------------------------- | -------------------------------------- |
|  +0.1% | +784 B | 100.0% | 777 KiB → 778 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

| Change |  Delta |      % | Memory growth | Calls | Caller                                   | Location                               |
| -----: | -----: | -----: | ------------: | ----: | ---------------------------------------- | -------------------------------------- |
|  +0.1% | +784 B | 100.0% |       776 KiB |     1 | `Composer\Json\JsonFile->validateSchema` | `./src/Composer/Json/JsonFile.php:201` |

###### `Composer\Json\JsonFile->__construct` (`./src/Composer/Json/JsonFile.php:64`)

| Change |  Delta |     % |       Memory growth | Calls | Caller                             | Location                               |
| -----: | -----: | ----: | ------------------: | ----: | ---------------------------------- | -------------------------------------- |
|  +1.3% | +600 B | 97.5% | 46.4 KiB → 46.9 KiB |     5 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Repository\ComposerRepository->__construct` (`./src/Composer/Repository/ComposerRepository.php:138`)

| Change |  Delta |     % |       Memory growth | Calls | Caller                                                    | Location                                              |
| -----: | -----: | ----: | ------------------: | ----: | --------------------------------------------------------- | ----------------------------------------------------- |
|  +0.6% | +416 B | 99.4% | 70.3 KiB → 70.7 KiB |     1 | `Composer\Repository\RepositoryManager->createRepository` | `./src/Composer/Repository/RepositoryManager.php:124` |

###### `Composer\Repository\RepositoryFactory::createRepos` (`./src/Composer/Repository/RepositoryFactory.php:152`)

| Change |  Delta |      % | Memory growth | Calls | Caller                                                | Location                                             |
| -----: | -----: | -----: | ------------: | ----: | ----------------------------------------------------- | ---------------------------------------------------- |
|  +0.1% | +416 B | 100.0% |       421 KiB |     1 | `Composer\Repository\RepositoryFactory::defaultRepos` | `./src/Composer/Repository/RepositoryFactory.php:80` |

###### `Symfony\Component\Console\Formatter\OutputFormatter->format` (`./vendor/symfony/console/Formatter/OutputFormatter.php:135`)

| Change |       Delta |            % |      Memory growth |   Calls | Caller                                           | Location                                         |
| -----: | ----------: | -----------: | -----------------: | ------: | ------------------------------------------------ | ------------------------------------------------ |
| -76.4% | -14.937 KiB | 10.3% → 7.0% | 19.5 KiB → 4.6 KiB | 50 → 18 | `Symfony\Component\Console\Output\Output->write` | `./vendor/symfony/console/Output/Output.php:138` |

###### `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` (`./vendor/symfony/console/Formatter/OutputFormatter.php:143`)

| Change |        Delta |      % |      Memory growth |   Calls | Caller                                                        | Location                                                     |
| -----: | -----------: | -----: | -----------------: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------ |
| -65.3% | -123.437 KiB | 100.0% | 189 KiB → 65.6 KiB | 50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatter->format` | `./vendor/symfony/console/Formatter/OutputFormatter.php:135` |

###### `preg_match_all` (`<unknown>`)

| Change |      Delta |             % |      Memory growth |   Calls | Caller                                                               | Location                                                     |
| -----: | ---------: | ------------: | -----------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| -63.9% | -82.25 KiB | 61.0% → 36.0% | 129 KiB → 46.4 KiB | 50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |

###### `Symfony\Component\Console\Color->apply` (`./vendor/symfony/console/Color.php:70`)

| Change |   Delta |     % |       Memory growth |    Calls | Caller                                                            | Location                                                         |
| -----: | ------: | ----: | ------------------: | -------: | ----------------------------------------------------------------- | ---------------------------------------------------------------- |
| -64.0% | -11 KiB | 14.7% | 17.2 KiB → 6.19 KiB | 100 → 36 | `Symfony\Component\Console\Formatter\OutputFormatterStyle->apply` | `./vendor/symfony/console/Formatter/OutputFormatterStyle.php:95` |

###### `Composer\Package\Version\VersionGuesser->guessVersion` (`./src/Composer/Package/Version/VersionGuesser.php:66`)

| Change |       Delta |             % |     Memory growth | Calls | Caller                                            | Location                                                 |
| -----: | ----------: | ------------: | ----------------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
| -16.0% | -64.007 KiB | 99.7% → 99.6% | 400 KiB → 336 KiB |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |

###### `Composer\Package\Version\VersionGuesser->guessSvnVersion` (`./src/Composer/Package/Version/VersionGuesser.php:388`)

| Change |   Delta |             % |       Memory growth | Calls | Caller                                                  | Location                                               |
| -----: | ------: | ------------: | ------------------: | ----: | ------------------------------------------------------- | ------------------------------------------------------ |
| -65.9% | -64 KiB | 99.7% → 99.3% | 97.2 KiB → 33.2 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessVersion` | `./src/Composer/Package/Version/VersionGuesser.php:66` |

###### `sprintf` (`<unknown>`)

| Change |   Delta |             % |       Memory growth |    Calls | Caller                                   | Location                                |
| -----: | ------: | ------------: | ------------------: | -------: | ---------------------------------------- | --------------------------------------- |
| -64.0% | -20 KiB | 43.2% → 34.7% | 31.3 KiB → 11.3 KiB | 100 → 36 | `Symfony\Component\Console\Color->set`   | `./vendor/symfony/console/Color.php:75` |
| -64.0% | -20 KiB | 43.2% → 34.7% | 31.3 KiB → 11.3 KiB | 100 → 36 | `Symfony\Component\Console\Color->unset` | `./vendor/symfony/console/Color.php:94` |

###### `Symfony\Component\Console\Color->set` (`./vendor/symfony/console/Color.php:75`)

| Change |     Delta |      % |       Memory growth |    Calls | Caller                                   | Location                                |
| -----: | --------: | -----: | ------------------: | -------: | ---------------------------------------- | --------------------------------------- |
| -64.0% | -37.5 KiB | 100.0% | 58.6 KiB → 21.1 KiB | 100 → 36 | `Symfony\Component\Console\Color->apply` | `./vendor/symfony/console/Color.php:70` |

###### `Symfony\Component\Console\Color->unset` (`./vendor/symfony/console/Color.php:94`)

| Change |     Delta |      % |       Memory growth |    Calls | Caller                                   | Location                                |
| -----: | --------: | -----: | ------------------: | -------: | ---------------------------------------- | --------------------------------------- |
| -64.0% | -37.5 KiB | 100.0% | 58.6 KiB → 21.1 KiB | 100 → 36 | `Symfony\Component\Console\Color->apply` | `./vendor/symfony/console/Color.php:70` |

###### `Symfony\Component\Console\Output\Output->write` (`./vendor/symfony/console/Output/Output.php:138`)

| Change |       Delta |              % |       Memory growth |   Calls | Caller                           | Location                              |
| -----: | ----------: | -------------: | ------------------: | ------: | -------------------------------- | ------------------------------------- |
| -70.1% | -27.937 KiB | 97.7% → 100.0% | 39.9 KiB → 11.9 KiB | 50 → 18 | `Composer\IO\ConsoleIO->doWrite` | `./src/Composer/IO/ConsoleIO.php:153` |

###### `Composer\Util\ErrorHandler::handle` (`./src/Composer/Util/ErrorHandler.php:38`)

|  Change |      Delta |             % |       Memory growth |  Calls | Caller                             | Location                                |
| ------: | ---------: | ------------: | ------------------: | -----: | ---------------------------------- | --------------------------------------- |
| removed | -6.437 KiB |  29.8% → 0.0% |      6.44 KiB → 0 B | 32 → 0 | `(anonymous)`                      | `./vendor/composer/ClassLoader.php:575` |
|   +6.8% |     +192 B | 12.8% → 58.0% | 2.77 KiB → 2.96 KiB |     15 | `Composer\Util\Silencer::suppress` | `./src/Composer/Util/Silencer.php:33`   |

###### `Symfony\Component\Console\Output\StreamOutput->doWrite` (`./vendor/symfony/console/Output/StreamOutput.php:67`)

| Change |       Delta |      % |       Memory growth |   Calls | Caller                                           | Location                                         |
| -----: | ----------: | -----: | ------------------: | ------: | ------------------------------------------------ | ------------------------------------------------ |
| -78.4% | -13.875 KiB | 100.0% | 17.7 KiB → 3.81 KiB | 50 → 18 | `Symfony\Component\Console\Output\Output->write` | `./vendor/symfony/console/Output/Output.php:138` |

###### `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->pop` (`./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:58`)

| Change |     Delta |             % |      Memory growth |   Calls | Caller                                                               | Location                                                     |
| -----: | --------: | ------------: | -----------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| -64.0% | -1.75 KiB | 12.7% → 12.5% | 2.73 KiB → 1,008 B | 50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |

###### `substr` (`<unknown>`)

| Change |       Delta |            % |      Memory growth |    Calls | Caller                                                               | Location                                                     |
| -----: | ----------: | -----------: | -----------------: | -------: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| -81.5% | -11.937 KiB | 10.5% → 2.1% | 14.6 KiB → 2.7 KiB | 150 → 54 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |

###### `Symfony\Component\Console\Formatter\OutputFormatterStyle->apply` (`./vendor/symfony/console/Formatter/OutputFormatterStyle.php:95`)

| Change |  Delta |             % |       Memory growth |    Calls | Caller                                                               | Location                                                              |
| -----: | -----: | ------------: | ------------------: | -------: | -------------------------------------------------------------------- | --------------------------------------------------------------------- |
| -63.3% | -7 KiB | 64.4% → 65.7% | 11.1 KiB → 4.06 KiB | 100 → 36 | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->pop` | `./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:58` |

###### `Composer\Command\InitCommand->configure` (`./src/Composer/Command/InitCommand.php:51`)

| Change |       Delta |      % |     Memory growth | Calls | Caller                                                   | Location                                          |
| -----: | ----------: | -----: | ----------------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
|  -8.7% | -10.804 KiB | 100.0% | 124 KiB → 114 KiB |     1 | `Symfony\Component\Console\Command\Command->__construct` | `./vendor/symfony/console/Command/Command.php:99` |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:594`)

| Change |       Delta |     % |       Memory growth | Calls | Caller                                        | Location                                        |
| -----: | ----------: | ----: | ------------------: | ----: | --------------------------------------------- | ----------------------------------------------- |
|  -0.4% | -10.375 KiB | 99.6% | 2.47 MiB → 2.46 MiB |     1 | `Symfony\Component\Console\Application->init` | `./vendor/symfony/console/Application.php:1290` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

| Change |       Delta |     % |       Memory growth | Calls | Caller                                | Location                                     |
| -----: | ----------: | ----: | ------------------: | ----: | ------------------------------------- | -------------------------------------------- |
|  -0.4% | -10.375 KiB | 99.7% | 2.53 MiB → 2.52 MiB |     2 | `Composer\Console\Application->doRun` | `./src/Composer/Console/Application.php:151` |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

| Change |       Delta |      % |       Memory growth | Calls | Caller                                        | Location                                       |
| -----: | ----------: | -----: | ------------------: | ----: | --------------------------------------------- | ---------------------------------------------- |
|  -0.4% | -10.375 KiB | 100.0% | 2.52 MiB → 2.51 MiB |     3 | `Symfony\Component\Console\Application->find` | `./vendor/symfony/console/Application.php:671` |

###### `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->push` (`./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:46`)

| Change |     Delta |      % |      Memory growth |   Calls | Caller                                                               | Location                                                     |
| -----: | --------: | -----: | -----------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| -64.0% | -6.75 KiB | 100.0% | 10.5 KiB → 3.8 KiB | 50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |

###### `Symfony\Component\Console\Formatter\OutputFormatter->applyCurrentStyle` (`./vendor/symfony/console/Formatter/OutputFormatter.php:241`)

| Change |  Delta |      % |       Memory growth |    Calls | Caller                                                               | Location                                                     |
| -----: | -----: | -----: | ------------------: | -------: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| -64.0% | -3 KiB | 100.0% | 4.69 KiB → 1.69 KiB | 150 → 54 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |

###### `Symfony\Component\Process\Process->wait` (`./vendor/symfony/process/Process.php:416`)

|  Change |      Delta |           % |  Memory growth | Calls | Caller                                   | Location                                   |
| ------: | ---------: | ----------: | -------------: | ----: | ---------------------------------------- | ------------------------------------------ |
| removed | -1.453 KiB | 6.8% → 0.0% | 1.45 KiB → 0 B |     8 | `Symfony\Component\Process\Process->run` | `./vendor/symfony/process/Process.php:251` |

###### `Symfony\Component\Process\Process->{closure}` (`./vendor/symfony/process/Process.php:1324`)

| Change |  Delta |      % |       Memory growth |   Calls | Caller                                         | Location                                    |
| -----: | -----: | -----: | ------------------: | ------: | ---------------------------------------------- | ------------------------------------------- |
|  -7.8% | -240 B | 100.0% | 2.99 KiB → 2.76 KiB | 11 → 10 | `Symfony\Component\Process\Process->readPipes` | `./vendor/symfony/process/Process.php:1437` |

###### `Symfony\Component\Process\Process->addErrorOutput` (`./vendor/symfony/process/Process.php:966`)

| Change |  Delta |      % |       Memory growth |   Calls | Caller                                         | Location                                    |
| -----: | -----: | -----: | ------------------: | ------: | ---------------------------------------------- | ------------------------------------------- |
|  -7.1% | -136 B | 100.0% | 1.88 KiB → 1.74 KiB | 11 → 10 | `Symfony\Component\Process\Process->{closure}` | `./vendor/symfony/process/Process.php:1324` |

###### `array_reverse` (`<unknown>`)

| Change |     Delta |             % |      Memory growth |   Calls | Caller                                                               | Location                                                              |
| -----: | --------: | ------------: | -----------------: | ------: | -------------------------------------------------------------------- | --------------------------------------------------------------------- |
| -64.0% | -6.75 KiB | 98.0% → 94.7% | 10.5 KiB → 3.8 KiB | 50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->pop` | `./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:58` |

###### `implode` (`<unknown>`)

| Change |    Delta |            % |       Memory growth |    Calls | Caller                                   | Location                                |
| -----: | -------: | -----------: | ------------------: | -------: | ---------------------------------------- | --------------------------------------- |
| -66.7% | -2.5 KiB | 13.1% → 5.3% | 3.75 KiB → 1.25 KiB | 100 → 36 | `Symfony\Component\Console\Color->set`   | `./vendor/symfony/console/Color.php:75` |
| -64.5% | -2.5 KiB | 13.5% → 5.8% | 3.88 KiB → 1.38 KiB | 100 → 36 | `Symfony\Component\Console\Color->unset` | `./vendor/symfony/console/Color.php:94` |

###### `md5` (`<unknown>`)

|  Change | Delta |            % | Memory growth | Calls | Caller                                      | Location                                            |
| ------: | ----: | -----------: | ------------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| removed | -64 B | 25.0% → 0.0% |    64 B → 0 B | 1 → 0 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |
| removed | -64 B | 25.0% → 0.0% |    64 B → 0 B | 1 → 0 | `Composer\Console\Application::{closure}`   | `./src/Composer/Console/Application.php:353`        |
| removed | -64 B | 25.0% → 0.0% |    64 B → 0 B | 1 → 0 | `Composer\Package\Locker->__construct`      | `./src/Composer/Package/Locker.php:65`              |
| removed | -64 B | 25.0% → 0.0% |    64 B → 0 B | 1 → 0 | `Composer\Package\Locker::getContentHash`   | `./src/Composer/Package/Locker.php:81`              |

###### `fread` (`<unknown>`)

| Change | Delta |      % | Memory growth |   Calls | Caller                                                    | Location                                           |
| -----: | ----: | -----: | ------------: | ------: | --------------------------------------------------------- | -------------------------------------------------- |
|  -0.1% | -72 B | 100.0% |       129 KiB | 30 → 28 | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102` |

###### `microtime` (`<unknown>`)

|  Change | Delta |             % | Memory growth | Calls | Caller                                    | Location                                     |
| ------: | ----: | ------------: | ------------: | ----: | ----------------------------------------- | -------------------------------------------- |
| removed | -56 B | 100.0% → 0.0% |    56 B → 0 B | 1 → 0 | `Composer\Console\Application::{closure}` | `./src/Composer/Console/Application.php:353` |

###### `stream_select` (`<unknown>`)

| Change | Delta |             % | Memory growth |   Calls | Caller                                                    | Location                                           |
| -----: | ----: | ------------: | ------------: | ------: | --------------------------------------------------------- | -------------------------------------------------- |
|  -9.1% | -56 B | 40.7% → 38.5% | 616 B → 560 B | 27 → 29 | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102` |

###### `uniqid` (`<unknown>`)

|  Change | Delta |             % | Memory growth | Calls | Caller                                      | Location                                            |
| ------: | ----: | ------------: | ------------: | ----: | ------------------------------------------- | --------------------------------------------------- |
| removed | -56 B | 100.0% → 0.0% |    56 B → 0 B | 1 → 0 | `Composer\Autoload\AutoloadGenerator->dump` | `./src/Composer/Autoload/AutoloadGenerator.php:176` |

###### `Composer\IO\ConsoleIO->isVerbose` (`./src/Composer/IO/ConsoleIO.php:97`)

| Change |    Delta |      % |       Memory growth |   Calls | Caller                               | Location                                  |
| -----: | -------: | -----: | ------------------: | ------: | ------------------------------------ | ----------------------------------------- |
| -69.6% | -2.5 KiB | 100.0% | 3.59 KiB → 1.09 KiB | 46 → 14 | `Composer\Util\ErrorHandler::handle` | `./src/Composer/Util/ErrorHandler.php:38` |

###### `Composer\IO\BaseIO->loadConfiguration` (`./src/Composer/IO/BaseIO.php:116`)

| Change |  Delta |     % |     Memory growth | Calls | Caller                             | Location                               |
| -----: | -----: | ----: | ----------------: | ----: | ---------------------------------- | -------------------------------------- |
|  -0.8% | -568 B | 99.5% | 67.6 KiB → 67 KiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Util\ProcessExecutor->{closure}` (`./src/Composer/Util/ProcessExecutor.php:126`)

| Change | Delta |      % | Memory growth |   Calls | Caller                                         | Location                                    |
| -----: | ----: | -----: | ------------: | ------: | ---------------------------------------------- | ------------------------------------------- |
|  -9.1% | -80 B | 100.0% | 880 B → 800 B | 11 → 10 | `Symfony\Component\Process\Process->{closure}` | `./vendor/symfony/process/Process.php:1324` |

###### `Composer\Console\Application::{closure}` (`./src/Composer/Console/Application.php:349`)

| Change | Delta |      % | Memory growth | Calls | Caller                         | Location                              |
| -----: | ----: | -----: | ------------: | ----: | ------------------------------ | ------------------------------------- |
|  -3.9% | -24 B | 100.0% | 616 B → 592 B |     1 | `Composer\Util\Silencer::call` | `./src/Composer/Util/Silencer.php:63` |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

| Change | Delta |     % | Memory growth | Calls | Caller                                          | Location                                            |
| -----: | ----: | ----: | ------------: | ----: | ----------------------------------------------- | --------------------------------------------------- |
|    ~0% |  +8 B | 76.2% |       349 KiB |     1 | `Composer\Command\DumpAutoloadCommand->execute` | `./src/Composer/Command/DumpAutoloadCommand.php:57` |

###### `Composer\Package\Version\VersionGuesser->guessGitVersion` (`./src/Composer/Package/Version/VersionGuesser.php:128`)

| Change | Delta |     % | Memory growth | Calls | Caller                                                  | Location                                               |
| -----: | ----: | ----: | ------------: | ----: | ------------------------------------------------------- | ------------------------------------------------------ |
|    ~0% |  -8 B | 99.9% |       303 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessVersion` | `./src/Composer/Package/Version/VersionGuesser.php:66` |

##### Callees

Callees with the largest change in contribution to each function's total memory growth. Inlining can make callee attribution imprecise.

###### `Composer\Package\Loader\ArrayLoader->createObject` (`./src/Composer/Package/Loader/ArrayLoader.php:109`)

| Change |      Delta |             % |     Memory growth | Calls | Callee                                     | Location                                |
| -----: | ---------: | ------------: | ----------------: | ----: | ------------------------------------------ | --------------------------------------- |
| +60.0% | +73.25 KiB | 99.1% → 98.4% | 122 KiB → 195 KiB | 1 → 2 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Package\Loader\ArrayLoader->load` (`./src/Composer/Package/Loader/ArrayLoader.php:49`)

| Change |      Delta |             % |     Memory growth | Calls | Callee                                              | Location                                            |
| -----: | ---------: | ------------: | ----------------: | ----: | --------------------------------------------------- | --------------------------------------------------- |
| +61.1% | +75.25 KiB | 99.8% → 99.9% | 123 KiB → 198 KiB |     1 | `Composer\Package\Loader\ArrayLoader->createObject` | `./src/Composer/Package/Loader/ArrayLoader.php:109` |

###### `JsonSchema\Constraints\Constraint->checkUndefined` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119`)

|  Change |   Delta |             % |      Memory growth | Calls | Callee                                              | Location                                                                        |
| ------: | ------: | ------------: | -----------------: | ----: | --------------------------------------------------- | ------------------------------------------------------------------------------- |
| +104.6% | +64 KiB | 11.2% → 20.5% | 61.2 KiB → 125 KiB |    45 | `JsonSchema\Constraints\Factory->createInstanceFor` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Factory.php:188` |
|   +0.3% |  +976 B | 63.0% → 56.5% |  345 KiB → 346 KiB |    45 | `JsonSchema\SchemaStorage->resolveRefSchema`        | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:159`       |

###### `JsonSchema\Constraints\SchemaConstraint->check` (`./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/SchemaConstraint.php:31`)

| Change |       Delta |      % |     Memory growth | Calls | Callee                                              | Location                                                                           |
| -----: | ----------: | -----: | ----------------: | ----: | --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| +11.9% | +64.953 KiB | 100.0% | 547 KiB → 612 KiB |     1 | `JsonSchema\Constraints\Constraint->checkUndefined` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Constraints/Constraint.php:119` |

###### `Symfony\Component\Console\Input\ArgvInput->addLongOption` (`./vendor/symfony/console/Input/ArgvInput.php:216`)

|   Change |   Delta |             % |       Memory growth | Calls | Callee                                     | Location                                |
| -------: | ------: | ------------: | ------------------: | ----: | ------------------------------------------ | --------------------------------------- |
| +2685.9% | +64 KiB | 26.1% → 90.8% | 2.38 KiB → 66.4 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Symfony\Component\Console\Input\ArgvInput->parseLongOption` (`./vendor/symfony/console/Input/ArgvInput.php:139`)

|  Change |   Delta |             % |       Memory growth | Calls | Callee                                                     | Location                                           |
| ------: | ------: | ------------: | ------------------: | ----: | ---------------------------------------------------------- | -------------------------------------------------- |
| +700.2% | +64 KiB | 99.2% → 99.9% | 9.14 KiB → 73.1 KiB |     2 | `Symfony\Component\Console\Input\ArgvInput->addLongOption` | `./vendor/symfony/console/Input/ArgvInput.php:216` |

###### `Symfony\Component\Console\Command\Command->__construct` (`./vendor/symfony/console/Command/Command.php:99`)

| Change |       Delta |             % |     Memory growth | Calls | Callee                                       | Location                                       |
| -----: | ----------: | ------------: | ----------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
|  -8.7% | -10.804 KiB | 33.3% → 26.7% | 124 KiB → 114 KiB |     1 | `Composer\Command\InitCommand->configure`    | `./src/Composer/Command/InitCommand.php:51`    |
|  +0.1% |       +40 B | 16.9% → 14.8% |          63.2 KiB |     1 | `Composer\Command\InstallCommand->configure` | `./src/Composer/Command/InstallCommand.php:38` |

###### `{main}` (`./bin/composer:1`)

| Change |       Delta |     % |       Memory growth | Calls | Callee                                     | Location                                     |
| -----: | ----------: | ----: | ------------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +0.2% | +14.125 KiB | 89.3% | 8.52 MiB → 8.53 MiB |     1 | `Composer\Console\Application->run`        | `./src/Composer/Console/Application.php:142` |
|  +0.8% |  +3.804 KiB |  5.2% |   506 KiB → 510 KiB |     4 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423`      |

###### `Composer\Factory->createComposer` (`./src/Composer/Factory.php:281`)

| Change |       Delta |             % |       Memory growth | Calls | Callee                                            | Location                                                 |
| -----: | ----------: | ------------: | ------------------: | ----: | ------------------------------------------------- | -------------------------------------------------------- |
|  +1.2% | +15.757 KiB | 25.6% → 25.8% | 1.25 MiB → 1.27 MiB |     1 | `Composer\Package\Loader\RootPackageLoader->load` | `./src/Composer/Package/Loader/RootPackageLoader.php:74` |
|  -0.4% |  -3.109 KiB | 14.1% → 14.0% |   707 KiB → 704 KiB |    11 | `Composer\Autoload\ClassLoader->loadClass`        | `./vendor/composer/ClassLoader.php:423`                  |
|  +0.1% |  +1.078 KiB | 15.9% → 15.8% |   796 KiB → 797 KiB |     1 | `Composer\Factory::createHttpDownloader`          | `./src/Composer/Factory.php:639`                         |
|  +0.1% |      +840 B |         12.6% |   633 KiB → 634 KiB |     1 | `Composer\Factory->createDownloadManager`         | `./src/Composer/Factory.php:506`                         |
|  +0.1% |      +784 B | 15.5% → 15.4% |   777 KiB → 778 KiB |     1 | `Composer\Json\JsonFile->validateSchema`          | `./src/Composer/Json/JsonFile.php:201`                   |

###### `Composer\Factory::create` (`./src/Composer/Factory.php:617`)

| Change |       Delta |      % |       Memory growth | Calls | Callee                             | Location                               |
| -----: | ----------: | -----: | ------------------: | ----: | ---------------------------------- | -------------------------------------- |
|  +0.3% | +16.039 KiB | 100.0% | 4.88 MiB → 4.89 MiB |     1 | `Composer\Factory->createComposer` | `./src/Composer/Factory.php:284 → 281` |

###### `Composer\Command\BaseCommand->initialize` (`./src/Composer/Command/BaseCommand.php:221`)

| Change |       Delta |     % |       Memory growth | Calls | Callee                                      | Location                                     |
| -----: | ----------: | ----: | ------------------: | ----: | ------------------------------------------- | -------------------------------------------- |
|  +0.3% | +15.976 KiB | 99.8% | 4.87 MiB → 4.89 MiB |     1 | `Composer\Command\BaseCommand->tryComposer` | `./src/Composer/Command/BaseCommand.php:122` |

###### `Composer\Command\BaseCommand->tryComposer` (`./src/Composer/Command/BaseCommand.php:122`)

| Change |       Delta |      % |       Memory growth | Calls | Callee                                      | Location                                           |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------- | -------------------------------------------------- |
|  +0.3% | +15.976 KiB | 100.0% | 4.87 MiB → 4.89 MiB |     1 | `Composer\Console\Application->getComposer` | `./src/Composer/Console/Application.php:539 → 535` |

###### `Composer\Console\Application->getComposer` (`./src/Composer/Console/Application.php:535`)

| Change |       Delta |      % |       Memory growth | Calls | Callee                     | Location                         |
| -----: | ----------: | -----: | ------------------: | ----: | -------------------------- | -------------------------------- |
|  +0.3% | +15.976 KiB | 100.0% | 4.87 MiB → 4.89 MiB |     1 | `Composer\Factory::create` | `./src/Composer/Factory.php:617` |

###### `Symfony\Component\Console\Application->doRun` (`./vendor/symfony/console/Application.php:220`)

| Change |       Delta |     % |       Memory growth | Calls | Callee                                                | Location                                       |
| -----: | ----------: | ----: | ------------------: | ----: | ----------------------------------------------------- | ---------------------------------------------- |
|  +0.3% | +15.976 KiB | 98.4% | 5.19 MiB → 5.21 MiB |     1 | `Symfony\Component\Console\Application->doRunCommand` | `./vendor/symfony/console/Application.php:990` |

###### `Symfony\Component\Console\Application->doRunCommand` (`./vendor/symfony/console/Application.php:990`)

| Change |       Delta |      % |       Memory growth | Calls | Callee                                           | Location                                           |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------------ | -------------------------------------------------- |
|  +0.3% | +15.976 KiB | 100.0% | 5.19 MiB → 5.21 MiB |     1 | `Symfony\Component\Console\Command\Command->run` | `./vendor/symfony/console/Command/Command.php:250` |

###### `Symfony\Component\Console\Command\Command->run` (`./vendor/symfony/console/Command/Command.php:250`)

| Change |       Delta |     % |       Memory growth | Calls | Callee                                     | Location                                     |
| -----: | ----------: | ----: | ------------------: | ----: | ------------------------------------------ | -------------------------------------------- |
|  +0.3% | +15.976 KiB | 93.7% | 4.88 MiB → 4.89 MiB |     1 | `Composer\Command\BaseCommand->initialize` | `./src/Composer/Command/BaseCommand.php:221` |

###### `Composer\Package\Loader\RootPackageLoader->load` (`./src/Composer/Package/Loader/RootPackageLoader.php:74`)

| Change |       Delta |             % |     Memory growth | Calls | Callee                                                                 | Location                                                      |
| -----: | ----------: | ------------: | ----------------: | ----: | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| +61.1% | +75.171 KiB |  9.6% → 15.2% | 123 KiB → 198 KiB |     1 | `Composer\Package\Loader\ArrayLoader->load`                            | `./src/Composer/Package/Loader/ArrayLoader.php:49`            |
| -16.0% | -64.007 KiB | 31.1% → 25.8% | 400 KiB → 336 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessVersion`                | `./src/Composer/Package/Version/VersionGuesser.php:66`        |
|  +1.8% |  +4.187 KiB | 18.1% → 18.2% | 232 KiB → 236 KiB |     1 | `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` | `./src/Composer/Package/Loader/ValidatingArrayLoader.php:459` |
|  +0.1% |      +416 B | 32.7% → 32.4% |           421 KiB |     1 | `Composer\Repository\RepositoryFactory::defaultRepos`                  | `./src/Composer/Repository/RepositoryFactory.php:80`          |

###### `(anonymous)` (`./vendor/composer/ClassLoader.php:575`)

|    Change |      Delta |            % |    Memory growth |  Calls | Callee                               | Location                                                      |
| --------: | ---------: | -----------: | ---------------: | -----: | ------------------------------------ | ------------------------------------------------------------- |
| +27306.7% |    +64 KiB | <0.1% → 0.7% | 240 B → 64.2 KiB |      1 | `include`                            | `./vendor/symfony/console/Exception/ExceptionInterface.php:1` |
|   removed | -6.437 KiB |  0.1% → 0.0% |   6.44 KiB → 0 B | 32 → 0 | `Composer\Util\ErrorHandler::handle` | `./src/Composer/Util/ErrorHandler.php:38`                     |

###### `Symfony\Component\Console\Application->run` (`./vendor/symfony/console/Application.php:137`)

| Change |       Delta |     % |       Memory growth | Calls | Callee                                | Location                                     |
| -----: | ----------: | ----: | ------------------: | ----: | ------------------------------------- | -------------------------------------------- |
|  +0.1% | +10.406 KiB | 97.8% | 8.07 MiB → 8.08 MiB |     1 | `Composer\Console\Application->doRun` | `./src/Composer/Console/Application.php:151` |

###### `Symfony\Component\Process\Process->run` (`./vendor/symfony/process/Process.php:251`)

|  Change |       Delta |              % |     Memory growth | Calls | Callee                                     | Location                                   |
| ------: | ----------: | -------------: | ----------------: | ----: | ------------------------------------------ | ------------------------------------------ |
|   +8.5% | +10.046 KiB | 98.8% → 100.0% | 119 KiB → 129 KiB |     8 | `Symfony\Component\Process\Process->start` | `./vendor/symfony/process/Process.php:298` |
| removed |  -1.453 KiB |    1.2% → 0.0% |    1.45 KiB → 0 B |     8 | `Symfony\Component\Process\Process->wait`  | `./vendor/symfony/process/Process.php:416` |

###### `Symfony\Component\Process\Process->updateStatus` (`./vendor/symfony/process/Process.php:1340`)

| Change |      Delta |             % |       Memory growth |   Calls | Callee                                         | Location                                    |
| -----: | ---------: | ------------: | ------------------: | ------: | ---------------------------------------------- | ------------------------------------------- |
| +30.8% | +7.812 KiB | 94.6% → 94.4% | 25.4 KiB → 33.2 KiB | 26 → 34 | `proc_get_status`                              | `<unknown>`                                 |
| +31.3% |     +400 B |          4.7% | 1.25 KiB → 1.64 KiB | 26 → 34 | `Symfony\Component\Process\Process->readPipes` | `./vendor/symfony/process/Process.php:1437` |

###### `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` (`./vendor/symfony/process/Pipes/UnixPipes.php:102`)

| Change | Delta |             % | Memory growth |   Calls | Callee          | Location    |
| -----: | ----: | ------------: | ------------: | ------: | --------------- | ----------- |
|  -0.1% | -72 B | 80.8% → 79.0% |       129 KiB | 30 → 28 | `fread`         | `<unknown>` |
|  -9.1% | -56 B |   0.4% → 0.3% | 616 B → 560 B | 27 → 29 | `stream_select` | `<unknown>` |

###### `Symfony\Component\Process\Process->start` (`./vendor/symfony/process/Process.php:298`)

| Change |      Delta |           % |      Memory growth | Calls | Callee                                            | Location                                    |
| -----: | ---------: | ----------: | -----------------: | ----: | ------------------------------------------------- | ------------------------------------------- |
| +60.0% | +2.062 KiB | 2.7% → 4.2% | 3.44 KiB → 5.5 KiB |     8 | `Symfony\Component\Process\Process->updateStatus` | `./vendor/symfony/process/Process.php:1340` |
| +60.0% |     +120 B |        0.2% |      200 B → 320 B |     8 | `Symfony\Component\Process\Process->checkTimeout` | `./vendor/symfony/process/Process.php:1196` |

###### `Symfony\Component\Process\Process->readPipes` (`./vendor/symfony/process/Process.php:1437`)

| Change |      Delta |             % |       Memory growth |   Calls | Callee                                                    | Location                                           |
| -----: | ---------: | ------------: | ------------------: | ------: | --------------------------------------------------------- | -------------------------------------------------- |
|  +6.4% | +1.929 KiB | 91.0% → 92.1% | 30.4 KiB → 32.3 KiB | 40 → 47 | `Symfony\Component\Process\Pipes\UnixPipes->readAndWrite` | `./vendor/symfony/process/Pipes/UnixPipes.php:102` |
|  -7.8% |     -240 B |   9.0% → 7.9% | 2.99 KiB → 2.76 KiB | 11 → 10 | `Symfony\Component\Process\Process->{closure}`            | `./vendor/symfony/process/Process.php:1324`        |

###### `JsonSchema\SchemaStorage->addSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46`)

| Change |  Delta |     % |       Memory growth | Calls | Callee                                  | Location                                                                     |
| -----: | -----: | ----: | ------------------: | ----: | --------------------------------------- | ---------------------------------------------------------------------------- |
|  +0.3% | +816 B | 86.0% |   304 KiB → 305 KiB |     1 | `JsonSchema\Uri\UriRetriever->retrieve` | `./vendor/justinrainbow/json-schema/src/JsonSchema/Uri/UriRetriever.php:164` |
|  +0.3% | +160 B | 14.0% | 49.4 KiB → 49.6 KiB |     2 | `JsonSchema\SchemaStorage->expandRefs`  | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:83`     |

###### `JsonSchema\SchemaStorage->getSchema` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112`)

| Change |  Delta |     % |     Memory growth | Calls | Callee                                | Location                                                                 |
| -----: | -----: | ----: | ----------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------ |
|  +0.3% | +976 B | 99.9% | 338 KiB → 339 KiB |     1 | `JsonSchema\SchemaStorage->addSchema` | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:46` |

###### `JsonSchema\SchemaStorage->resolveRef` (`./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:124`)

| Change |  Delta |     % |     Memory growth | Calls | Callee                                | Location                                                                  |
| -----: | -----: | ----: | ----------------: | ----: | ------------------------------------- | ------------------------------------------------------------------------- |
|  +0.3% | +976 B | 98.7% | 338 KiB → 339 KiB |     5 | `JsonSchema\SchemaStorage->getSchema` | `./vendor/justinrainbow/json-schema/src/JsonSchema/SchemaStorage.php:112` |

###### `Composer\Console\Application->run` (`./src/Composer/Console/Application.php:142`)

| Change |       Delta |             % |       Memory growth | Calls | Callee                                       | Location                                       |
| -----: | ----------: | ------------: | ------------------: | ----: | -------------------------------------------- | ---------------------------------------------- |
|  +0.1% | +10.406 KiB | 96.9% → 96.8% | 8.25 MiB → 8.26 MiB |     1 | `Symfony\Component\Console\Application->run` | `./vendor/symfony/console/Application.php:137` |
|  +2.9% |  +3.718 KiB |          1.5% |   129 KiB → 132 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`   | `./vendor/composer/ClassLoader.php:423`        |

###### `Composer\Console\Application->doRun` (`./src/Composer/Console/Application.php:151`)

| Change |       Delta |             % |       Memory growth | Calls | Callee                                         | Location                                       |
| -----: | ----------: | ------------: | ------------------: | ----: | ---------------------------------------------- | ---------------------------------------------- |
|  +0.3% | +15.976 KiB | 65.1% → 65.2% | 5.27 MiB → 5.28 MiB |     1 | `Symfony\Component\Console\Application->doRun` | `./vendor/symfony/console/Application.php:220` |
|  -0.4% | -10.375 KiB | 31.2% → 31.1% | 2.53 MiB → 2.52 MiB |     2 | `Symfony\Component\Console\Application->find`  | `./vendor/symfony/console/Application.php:671` |
|  +1.6% |  +4.804 KiB |          3.6% |   297 KiB → 302 KiB |     5 | `Composer\Autoload\ClassLoader->loadClass`     | `./vendor/composer/ClassLoader.php:423`        |
| +81.8% |       +72 B |         <0.1% |        88 B → 160 B |     1 | `Composer\Factory::getComposerFile`            | `./src/Composer/Factory.php:239 → 224`         |

###### `Composer\Package\Loader\ValidatingArrayLoader::hasPackageNamingError` (`./src/Composer/Package/Loader/ValidatingArrayLoader.php:459`)

| Change |      Delta |             % |     Memory growth | Calls | Callee                                     | Location                                |
| -----: | ---------: | ------------: | ----------------: | ----: | ------------------------------------------ | --------------------------------------- |
|  +1.8% | +4.187 KiB | 99.2% → 99.3% | 231 KiB → 235 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Util\HttpDownloader->__construct` (`./src/Composer/Util/HttpDownloader.php:69`)

| Change |      Delta |     % |     Memory growth | Calls | Callee                                     | Location                                |
| -----: | ---------: | ----: | ----------------: | ----: | ------------------------------------------ | --------------------------------------- |
|  +0.2% | +1.187 KiB | 87.4% | 578 KiB → 580 KiB |     3 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Factory::createHttpDownloader` (`./src/Composer/Factory.php:639`)

| Change |      Delta |             % |     Memory growth | Calls | Callee                                      | Location                                    |
| -----: | ---------: | ------------: | ----------------: | ----: | ------------------------------------------- | ------------------------------------------- |
|  +0.2% | +1.187 KiB | 82.9% → 83.0% | 661 KiB → 662 KiB |     1 | `Composer\Util\HttpDownloader->__construct` | `./src/Composer/Util/HttpDownloader.php:69` |
|  -0.1% |     -112 B | 17.0% → 16.9% |           135 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass`  | `./vendor/composer/ClassLoader.php:423`     |

###### `Composer\Factory->createDownloadManager` (`./src/Composer/Factory.php:506`)

| Change |  Delta |     % |     Memory growth | Calls | Callee                                     | Location                                |
| -----: | -----: | ----: | ----------------: | ----: | ------------------------------------------ | --------------------------------------- |
|  +0.1% | +840 B | 99.5% | 630 KiB → 631 KiB |    13 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Json\JsonFile->validateSchema` (`./src/Composer/Json/JsonFile.php:201`)

| Change |  Delta |     % | Memory growth | Calls | Callee                                       | Location                               |
| -----: | -----: | ----: | ------------: | ----: | -------------------------------------------- | -------------------------------------- |
|  +0.1% | +784 B | 99.8% |       776 KiB |     1 | `Composer\Json\JsonFile::validateJsonSchema` | `./src/Composer/Json/JsonFile.php:227` |

###### `Composer\Json\JsonFile::validateJsonSchema` (`./src/Composer/Json/JsonFile.php:227`)

| Change |  Delta |             % |       Memory growth | Calls | Callee                                     | Location                                                             |
| -----: | -----: | ------------: | ------------------: | ----: | ------------------------------------------ | -------------------------------------------------------------------- |
|  +0.1% | +976 B | 82.1% → 82.2% |   637 KiB → 638 KiB |     1 | `JsonSchema\Validator->check`              | `./vendor/justinrainbow/json-schema/src/JsonSchema/Validator.php:76` |
|  -0.7% | -192 B |          3.3% | 25.8 KiB → 25.7 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423`                              |

###### `Composer\Json\JsonFile->__construct` (`./src/Composer/Json/JsonFile.php:64`)

| Change |  Delta |             % |       Memory growth | Calls | Callee                                     | Location                                |
| -----: | -----: | ------------: | ------------------: | ----: | ------------------------------------------ | --------------------------------------- |
|  +1.3% | +600 B | 97.3% → 97.4% | 46.3 KiB → 46.9 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Repository\ComposerRepository->__construct` (`./src/Composer/Repository/ComposerRepository.php:138`)

| Change |  Delta |     % |       Memory growth | Calls | Callee                                     | Location                                |
| -----: | -----: | ----: | ------------------: | ----: | ------------------------------------------ | --------------------------------------- |
|  +0.6% | +416 B | 96.4% | 68.2 KiB → 68.6 KiB |     2 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Repository\RepositoryFactory::createRepos` (`./src/Composer/Repository/RepositoryFactory.php:152`)

| Change |  Delta |     % | Memory growth | Calls | Callee                                                    | Location                                              |
| -----: | -----: | ----: | ------------: | ----: | --------------------------------------------------------- | ----------------------------------------------------- |
|  +0.1% | +416 B | 99.9% |       421 KiB |     1 | `Composer\Repository\RepositoryManager->createRepository` | `./src/Composer/Repository/RepositoryManager.php:124` |

###### `Symfony\Component\Console\Formatter\OutputFormatter->format` (`./vendor/symfony/console/Formatter/OutputFormatter.php:135`)

| Change |        Delta |      % |      Memory growth |   Calls | Callee                                                               | Location                                                     |
| -----: | -----------: | -----: | -----------------: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| -65.3% | -123.437 KiB | 100.0% | 189 KiB → 65.6 KiB | 50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` | `./vendor/symfony/console/Formatter/OutputFormatter.php:143` |

###### `Symfony\Component\Console\Formatter\OutputFormatter->formatAndWrap` (`./vendor/symfony/console/Formatter/OutputFormatter.php:143`)

| Change |       Delta |             % |       Memory growth |    Calls | Callee                                                                   | Location                                                              |
| -----: | ----------: | ------------: | ------------------: | -------: | ------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| -63.9% |  -82.25 KiB | 68.1% → 70.8% |  129 KiB → 46.4 KiB |  50 → 18 | `preg_match_all`                                                         | `<unknown>`                                                           |
| -81.5% | -11.937 KiB |   7.7% → 4.1% |  14.6 KiB → 2.7 KiB | 150 → 54 | `substr`                                                                 | `<unknown>`                                                           |
| -64.0% |   -6.75 KiB |   5.6% → 5.8% |  10.5 KiB → 3.8 KiB |  50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->push`    | `./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:46` |
| -64.0% |      -3 KiB |   2.5% → 2.6% | 4.69 KiB → 1.69 KiB | 150 → 54 | `Symfony\Component\Console\Formatter\OutputFormatter->applyCurrentStyle` | `./vendor/symfony/console/Formatter/OutputFormatter.php:241`          |
| -64.0% |   -1.75 KiB |   1.4% → 1.5% |  2.73 KiB → 1,008 B |  50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->pop`     | `./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:58` |

###### `Symfony\Component\Console\Color->apply` (`./vendor/symfony/console/Color.php:70`)

| Change |     Delta |     % |       Memory growth |    Calls | Callee                                   | Location                                |
| -----: | --------: | ----: | ------------------: | -------: | ---------------------------------------- | --------------------------------------- |
| -64.0% | -37.5 KiB | 50.0% | 58.6 KiB → 21.1 KiB | 100 → 36 | `Symfony\Component\Console\Color->set`   | `./vendor/symfony/console/Color.php:75` |
| -64.0% | -37.5 KiB | 50.0% | 58.6 KiB → 21.1 KiB | 100 → 36 | `Symfony\Component\Console\Color->unset` | `./vendor/symfony/console/Color.php:94` |

###### `Composer\Package\Version\VersionGuesser->guessVersion` (`./src/Composer/Package/Version/VersionGuesser.php:66`)

| Change |   Delta |             % |       Memory growth | Calls | Callee                                                     | Location                                                |
| -----: | ------: | ------------: | ------------------: | ----: | ---------------------------------------------------------- | ------------------------------------------------------- |
| -65.9% | -64 KiB |  24.2% → 9.8% | 97.2 KiB → 33.2 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessSvnVersion` | `./src/Composer/Package/Version/VersionGuesser.php:388` |
|    ~0% |    -8 B | 75.6% → 90.0% |             303 KiB |     1 | `Composer\Package\Version\VersionGuesser->guessGitVersion` | `./src/Composer/Package/Version/VersionGuesser.php:128` |

###### `Composer\Package\Version\VersionGuesser->guessSvnVersion` (`./src/Composer/Package/Version/VersionGuesser.php:388`)

| Change |   Delta |             % |       Memory growth | Calls | Callee                                     | Location                                |
| -----: | ------: | ------------: | ------------------: | ----: | ------------------------------------------ | --------------------------------------- |
| -65.8% | -64 KiB | 99.8% → 99.5% | 97.3 KiB → 33.3 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Symfony\Component\Console\Color->set` (`./vendor/symfony/console/Color.php:75`)

| Change |    Delta |           % |       Memory growth |    Calls | Callee    | Location    |
| -----: | -------: | ----------: | ------------------: | -------: | --------- | ----------- |
| -64.0% |  -20 KiB |       53.3% | 31.3 KiB → 11.3 KiB | 100 → 36 | `sprintf` | `<unknown>` |
| -66.7% | -2.5 KiB | 6.4% → 5.9% | 3.75 KiB → 1.25 KiB | 100 → 36 | `implode` | `<unknown>` |

###### `Symfony\Component\Console\Color->unset` (`./vendor/symfony/console/Color.php:94`)

| Change |    Delta |           % |       Memory growth |    Calls | Callee    | Location    |
| -----: | -------: | ----------: | ------------------: | -------: | --------- | ----------- |
| -64.0% |  -20 KiB |       53.3% | 31.3 KiB → 11.3 KiB | 100 → 36 | `sprintf` | `<unknown>` |
| -64.5% | -2.5 KiB | 6.6% → 6.5% | 3.88 KiB → 1.38 KiB | 100 → 36 | `implode` | `<unknown>` |

###### `Symfony\Component\Console\Output\Output->write` (`./vendor/symfony/console/Output/Output.php:138`)

| Change |       Delta |             % |       Memory growth |   Calls | Callee                                                        | Location                                                     |
| -----: | ----------: | ------------: | ------------------: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------ |
| -76.4% | -14.937 KiB | 47.9% → 38.6% |  19.5 KiB → 4.6 KiB | 50 → 18 | `Symfony\Component\Console\Formatter\OutputFormatter->format` | `./vendor/symfony/console/Formatter/OutputFormatter.php:135` |
| -78.4% | -13.875 KiB | 43.4% → 32.0% | 17.7 KiB → 3.81 KiB | 50 → 18 | `Symfony\Component\Console\Output\StreamOutput->doWrite`      | `./vendor/symfony/console/Output/StreamOutput.php:67`        |

###### `Composer\IO\ConsoleIO->doWrite` (`./src/Composer/IO/ConsoleIO.php:153`)

| Change |       Delta |             % |       Memory growth |   Calls | Callee                                           | Location                                         |
| -----: | ----------: | ------------: | ------------------: | ------: | ------------------------------------------------ | ------------------------------------------------ |
| -70.1% | -27.937 KiB | 98.8% → 96.2% | 39.9 KiB → 11.9 KiB | 50 → 18 | `Symfony\Component\Console\Output\Output->write` | `./vendor/symfony/console/Output/Output.php:138` |

###### `Composer\Util\ErrorHandler::handle` (`./src/Composer/Util/ErrorHandler.php:38`)

| Change |    Delta |             % |       Memory growth |   Calls | Callee                             | Location                             |
| -----: | -------: | ------------: | ------------------: | ------: | ---------------------------------- | ------------------------------------ |
| -69.6% | -2.5 KiB | 16.6% → 21.4% | 3.59 KiB → 1.09 KiB | 46 → 14 | `Composer\IO\ConsoleIO->isVerbose` | `./src/Composer/IO/ConsoleIO.php:97` |

###### `Symfony\Component\Console\Formatter\OutputFormatterStyleStack->pop` (`./vendor/symfony/console/Formatter/OutputFormatterStyleStack.php:58`)

| Change |     Delta |             % |       Memory growth |    Calls | Callee                                                            | Location                                                         |
| -----: | --------: | ------------: | ------------------: | -------: | ----------------------------------------------------------------- | ---------------------------------------------------------------- |
| -63.3% |    -7 KiB | 51.2% → 51.7% | 11.1 KiB → 4.06 KiB | 100 → 36 | `Symfony\Component\Console\Formatter\OutputFormatterStyle->apply` | `./vendor/symfony/console/Formatter/OutputFormatterStyle.php:95` |
| -64.0% | -6.75 KiB | 48.8% → 48.3% |  10.5 KiB → 3.8 KiB |  50 → 18 | `array_reverse`                                                   | `<unknown>`                                                      |

###### `Symfony\Component\Console\Formatter\OutputFormatterStyle->apply` (`./vendor/symfony/console/Formatter/OutputFormatterStyle.php:95`)

| Change |   Delta |      % |       Memory growth |    Calls | Callee                                   | Location                                |
| -----: | ------: | -----: | ------------------: | -------: | ---------------------------------------- | --------------------------------------- |
| -64.0% | -11 KiB | 100.0% | 17.2 KiB → 6.19 KiB | 100 → 36 | `Symfony\Component\Console\Color->apply` | `./vendor/symfony/console/Color.php:70` |

###### `Composer\Command\InitCommand->configure` (`./src/Composer/Command/InitCommand.php:51`)

| Change |      Delta |             % |     Memory growth | Calls | Callee                                     | Location                                |
| -----: | ---------: | ------------: | ----------------: | ----: | ------------------------------------------ | --------------------------------------- |
|  -7.5% | -8.804 KiB | 94.5% → 95.7% | 118 KiB → 109 KiB | 2 → 1 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Console\Application->getDefaultCommands` (`./src/Composer/Console/Application.php:594`)

| Change |       Delta |             % |      Memory growth | Calls | Callee                                                   | Location                                          |
| -----: | ----------: | ------------: | -----------------: | ----: | -------------------------------------------------------- | ------------------------------------------------- |
|  -3.2% | -63.687 KiB | 78.9% → 76.7% | 1.96 MiB → 1.9 MiB |    31 | `Composer\Autoload\ClassLoader->loadClass`               | `./vendor/composer/ClassLoader.php:423`           |
| +18.1% | +53.312 KiB | 11.6% → 13.7% |  294 KiB → 348 KiB |    30 | `Symfony\Component\Console\Command\Command->__construct` | `./vendor/symfony/console/Command/Command.php:99` |

###### `Symfony\Component\Console\Application->find` (`./vendor/symfony/console/Application.php:671`)

| Change |       Delta |     % |       Memory growth | Calls | Callee                                        | Location                                        |
| -----: | ----------: | ----: | ------------------: | ----: | --------------------------------------------- | ----------------------------------------------- |
|  -0.4% | -10.375 KiB | 99.3% | 2.52 MiB → 2.51 MiB |     3 | `Symfony\Component\Console\Application->init` | `./vendor/symfony/console/Application.php:1290` |

###### `Symfony\Component\Console\Application->init` (`./vendor/symfony/console/Application.php:1290`)

| Change |       Delta |     % |       Memory growth | Calls | Callee                                             | Location                                           |
| -----: | ----------: | ----: | ------------------: | ----: | -------------------------------------------------- | -------------------------------------------------- |
|  -0.4% | -10.375 KiB | 98.2% | 2.47 MiB → 2.46 MiB |     1 | `Composer\Console\Application->getDefaultCommands` | `./src/Composer/Console/Application.php:598 → 594` |

###### `Symfony\Component\Process\Process->wait` (`./vendor/symfony/process/Process.php:416`)

| Change |  Delta |             % |       Memory growth |   Calls | Callee                                            | Location                                    |
| -----: | -----: | ------------: | ------------------: | ------: | ------------------------------------------------- | ------------------------------------------- |
|  -2.8% | -528 B | 85.0% → 84.8% | 18.2 KiB → 17.7 KiB | 14 → 13 | `Symfony\Component\Process\Process->readPipes`    | `./vendor/symfony/process/Process.php:1437` |
| +42.9% | +240 B |   2.6% → 3.7% |       560 B → 800 B | 23 → 24 | `Symfony\Component\Process\Process->isRunning`    | `./vendor/symfony/process/Process.php:863`  |
| +25.0% | +120 B |   2.2% → 2.8% |       480 B → 600 B | 15 → 16 | `Symfony\Component\Process\Process->checkTimeout` | `./vendor/symfony/process/Process.php:1196` |
| +20.0% | +120 B |   2.7% → 3.4% |       600 B → 720 B |       8 | `Symfony\Component\Process\Process->updateStatus` | `./vendor/symfony/process/Process.php:1340` |

###### `Symfony\Component\Process\Process->{closure}` (`./vendor/symfony/process/Process.php:1324`)

| Change |  Delta |             % |       Memory growth |   Calls | Callee                                              | Location                                      |
| -----: | -----: | ------------: | ------------------: | ------: | --------------------------------------------------- | --------------------------------------------- |
|  -7.1% | -136 B | 62.7% → 63.2% | 1.88 KiB → 1.74 KiB | 11 → 10 | `Symfony\Component\Process\Process->addErrorOutput` | `./vendor/symfony/process/Process.php:966`    |
|  -9.1% |  -80 B | 28.7% → 28.3% |       880 B → 800 B | 11 → 10 | `Composer\Util\ProcessExecutor->{closure}`          | `./src/Composer/Util/ProcessExecutor.php:126` |

###### `Composer\IO\BaseIO->loadConfiguration` (`./src/Composer/IO/BaseIO.php:116`)

| Change |  Delta |     % |       Memory growth | Calls | Callee                                     | Location                                |
| -----: | -----: | ----: | ------------------: | ----: | ------------------------------------------ | --------------------------------------- |
|  -0.8% | -568 B | 99.2% | 67.4 KiB → 66.8 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

###### `Composer\Console\Application::{closure}` (`./src/Composer/Console/Application.php:349`)

|  Change | Delta |            % | Memory growth | Calls | Callee         | Location    |
| ------: | ----: | -----------: | ------------: | ----: | -------------- | ----------- |
| removed | -64 B | 10.4% → 0.0% |    64 B → 0 B | 1 → 0 | `md5`          | `<unknown>` |
| removed | -56 B |  9.1% → 0.0% |    56 B → 0 B | 1 → 0 | `microtime`    | `<unknown>` |
|     new | +48 B |  0.0% → 8.1% |    0 B → 48 B | 0 → 1 | `bin2hex`      | `<unknown>` |
|     new | +32 B |  0.0% → 5.4% |    0 B → 32 B | 0 → 1 | `random_bytes` | `<unknown>` |

###### `Composer\Autoload\AutoloadGenerator->dump` (`./src/Composer/Autoload/AutoloadGenerator.php:176`)

|  Change | Delta |            % | Memory growth | Calls | Callee         | Location    |
| ------: | ----: | -----------: | ------------: | ----: | -------------- | ----------- |
|     new | +64 B | 0.0% → <0.1% |    0 B → 64 B | 0 → 1 | `bin2hex`      | `<unknown>` |
| removed | -64 B | <0.1% → 0.0% |    64 B → 0 B | 1 → 0 | `md5`          | `<unknown>` |
| removed | -56 B | <0.1% → 0.0% |    56 B → 0 B | 1 → 0 | `uniqid`       | `<unknown>` |
|     new | +48 B | 0.0% → <0.1% |    0 B → 48 B | 0 → 1 | `random_bytes` | `<unknown>` |

###### `Composer\Package\Version\VersionGuesser->guessGitVersion` (`./src/Composer/Package/Version/VersionGuesser.php:128`)

| Change | Delta |     % | Memory growth | Calls | Callee                                     | Location                                |
| -----: | ----: | ----: | ------------: | ----: | ------------------------------------------ | --------------------------------------- |
|    ~0% |  -8 B | 30.8% |      93.6 KiB |     1 | `Composer\Autoload\ClassLoader->loadClass` | `./vendor/composer/ClassLoader.php:423` |

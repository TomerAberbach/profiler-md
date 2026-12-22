# PHP

## CPU profiling

Periodically samples the call stack. Useful for finding CPU hot spots.

The [Excimer](https://github.com/wikimedia/php-excimer) extension samples from a
PHP-controlled timer, so start and stop it within the program or a prepended
bootstrap script.

A new `ExcimerProfiler` samples wall-clock time every 0.1 seconds, so the
Excimer recipes set the event type and the period.

Excimer defines `EXCIMER_CPU` only where POSIX timers provide a CPU clock, so
the constant is undefined on macOS, where Excimer uses kqueue instead. Check
with `defined('EXCIMER_CPU')` and fall back to wall-clock profiling.

### Programmatic API

```php
<?php
$prof = new ExcimerProfiler();
$prof->setEventType(EXCIMER_CPU);
$prof->setPeriod(0.001); // seconds
$prof->start();

// Code to profile...

$prof->stop();
file_put_contents('cpu.speedscope.json',
    json_encode($prof->getLog()->getSpeedscopeData()));
```

## Wall-clock profiling

Samples wall-clock time rather than CPU time, including time threads spend
waiting. Useful for I/O-bound or latency-sensitive code.

### Excimer

```php
<?php
$prof = new ExcimerProfiler();
$prof->setEventType(EXCIMER_REAL);
$prof->setPeriod(0.001);
$prof->start();

// Code to profile...

$prof->stop();
file_put_contents('wall.speedscope.json',
    json_encode($prof->getLog()->getSpeedscopeData()));
```

### XHProf

[XHProf](https://github.com/longxinH/xhprof)'s sampling mode records built-in
functions too. It samples every 0.1 seconds by default, so shorten the interval.

```php
<?php
ini_set('xhprof.sampling_interval', '1000'); // microseconds
xhprof_sample_enable();

// Code to profile...

file_put_contents('wall.xhprof', serialize(xhprof_sample_disable()));
```

## Call tracing

Records every function call instead of sampling, with its wall-clock time, CPU
time, and memory. Useful for exact call counts and for finding the functions
that use the most memory. Tracing slows down small functions the most, so prefer
a sampled profile for finding CPU hot spots.

Save an XHProf or Tideways profile with `serialize()` instead of
`json_encode()`.

### XHProf

```php
<?php
xhprof_enable(XHPROF_FLAGS_CPU | XHPROF_FLAGS_MEMORY);

// Code to profile...

file_put_contents('calls.xhprof', serialize(xhprof_disable()));
```

The files that `XHProfRuns_Default::save_run()` writes convert too.

### Tideways

[Tideways' XHProf extension](https://github.com/tideways/php-xhprof-extension)
can also count memory allocations. Use it with PHP 8.1 or earlier, because it
records each built-in function twice from PHP 8.2.

```php
<?php
tideways_xhprof_enable(
    TIDEWAYS_XHPROF_FLAGS_CPU | TIDEWAYS_XHPROF_FLAGS_MEMORY);

// Code to profile...

file_put_contents('calls.xhprof', serialize(tideways_xhprof_disable()));
```

Pass `TIDEWAYS_XHPROF_FLAGS_MEMORY_ALLOC` to record each function's allocations,
deallocations, and allocated bytes. Avoid
`TIDEWAYS_XHPROF_FLAGS_MEMORY_ALLOC_AS_MU`, because it writes the allocated
bytes as memory growth.

### Xdebug

[Xdebug](https://xdebug.org/docs/profiler) profiles a whole program without
changes to its code, and records the file and line of each function.

```sh
php -d zend_extension=xdebug -d xdebug.mode=profile \
  -d xdebug.start_with_request=yes program.php
```

It writes `cachegrind.out.<pid>.gz` to the temporary directory. A call that
frees more memory than it allocates records 0 bytes, so the memory growth of a
profile can exceed the memory the program used.

Xdebug records each cost at the line its function is defined at instead of the
line that incurred it, so its profiles have no per-line costs.

Composer restarts itself without Xdebug. Set `COMPOSER_ALLOW_XDEBUG=1` to
profile it.

## Memory profiling

Records the memory a program still holds when the profile is written, and the
functions that allocated it. Useful for finding leaks.

### memprof

[memprof](https://github.com/arnaud-lb/php-memory-profiler) profiles a program
that runs with the `MEMPROF_PROFILE` environment variable set:

```sh
MEMPROF_PROFILE=1 php -d extension=memprof program.php
```

Write the profile where the program should hold little memory:

```php
<?php
memprof_dump_callgrind(fopen('memory.callgrind', 'w'));
```

memprof records no line for an allocation, so its profiles have no per-line
costs.

Set `MEMPROF_PROFILE=dump_on_limit` to write the profile to `/tmp` when the
program reaches its memory limit.

## Profiling an existing program

To profile a program without editing it, point `auto_prepend_file` at a
bootstrap script that starts the profiler and writes the result on shutdown:

```php
<?php // prepend.php
$prof = new ExcimerProfiler();
$prof->setEventType(EXCIMER_REAL);
$prof->setPeriod(0.001);
$prof->start();
register_shutdown_function(function () use ($prof) {
    $prof->stop();
    file_put_contents('profile.speedscope.json',
        json_encode($prof->getLog()->getSpeedscopeData()));
});
```

```sh
php -d auto_prepend_file=prepend.php existing_program.phar dump-autoload --optimize
```

## Excimer output formats

`getSpeedscopeData()` writes the sampled time alongside each frame's file, and
`formatCollapsed()` writes sample counts with each frame's file packed into its
name. Prefer speedscope, because a collapsed frame names a method by its
declaring class rather than its file.

```php
file_put_contents('wall.collapsed', $prof->getLog()->formatCollapsed());
```

## Excimer API

| Method                          | Description                                           |
| ------------------------------- | ----------------------------------------------------- |
| `setEventType($type)`           | `EXCIMER_REAL` (wall clock) or `EXCIMER_CPU`          |
| `setPeriod($seconds)`           | Sampling interval in seconds (e.g. `0.001` = 1000 Hz) |
| `setMaxDepth($depth)`           | Maximum stack frames per sample                       |
| `start()` / `stop()`            | Begin and end profiling                               |
| `getLog()->getSpeedscopeData()` | The collected profile as Speedscope-format data       |
| `getLog()->formatCollapsed()`   | The collected profile as collapsed stacks             |

## Xdebug settings

| Setting                       | Description                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------ |
| `xdebug.mode`                 | Set to `profile`                                                               |
| `xdebug.start_with_request`   | `yes` profiles every run, and `trigger` those with `XDEBUG_TRIGGER` set        |
| `xdebug.output_dir`           | The directory to write to                                                      |
| `xdebug.profiler_output_name` | The file's name. The default is `cachegrind.out.%p`, where `%p` is the process |
| `xdebug.profiler_append`      | Leave at `0`, because `1` adds each profile to the end of the last one's file  |

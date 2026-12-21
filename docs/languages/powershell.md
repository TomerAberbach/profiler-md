# PowerShell

## Call tracing

Records the wall-clock time of every statement instead of sampling, and the
functions that led to it. Useful for finding the functions and statements a
script spends its time in. Tracing slows down code that runs many short
statements the most. A cmdlet's time counts toward the statement that calls it.

The [Profiler](https://github.com/nohwnd/Profiler) module traces a script block
and exports it to Speedscope. It supports PowerShell 5.1 and 7.

```powershell
Install-Module Profiler

$trace = Trace-Script -ScriptBlock { & ./script.ps1 } -ExportPath script
```

This writes `script.speedscope.json`.

### Parameters

| Parameter      | Default | Description                                                               |
| -------------- | ------- | ------------------------------------------------------------------------- |
| `-ScriptBlock` |         | Code to profile                                                           |
| `-ExportPath`  |         | Output file path, with or without `.speedscope.json`                      |
| `-Preheat`     | `0`     | Untraced runs before the traced one, to leave out most of the compilation |

## Tips

### Code outside functions

A statement in a function counts toward the function. Any other statement, such
as one in a script or a script block, appears by its source text. The braces
that open and close a script block appear as `{` and `}`.

### Total time and callers

Compare functions and statements by self time. Their total time can be wrong,
because the module
[nests a statement inside the previous one](https://github.com/nohwnd/Profiler/issues/83)
when the previous one called a function:

- The total time of a statement outside a function can include the statements
  after it, or leave out the functions it called
- The total time of a function can include the statements after a call to it, if
  the call is outside a function and is only the function's name (e.g. `Build`)
- When an exception ends a function and a function it called, the total time of
  the outer function can include the next statement to run

A function that makes several calls can appear as its own caller without calling
itself.

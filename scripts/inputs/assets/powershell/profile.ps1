# The container mounts each package at /packages/<module>.zip, and Pode's tests
# at /pode-tests.

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

# Where `Install-Module -Scope AllUsers` installs.
$modules = '/usr/local/share/powershell/Modules'
foreach ($name in 'Pester', 'Pode', 'Profiler') {
    Expand-Archive -LiteralPath "/packages/$name.zip" -DestinationPath "$modules/$name"
}
Import-Module Pester, Pode, Profiler

Copy-Item -Recurse /pode-tests /workload
Set-Location /workload

# The warm-up run compiles the script blocks, so the profile excludes most of the
# compilation.
$null = Trace-Script -Preheat 1 -ScriptBlock {
    Invoke-Pester -Path tests/unit/Cookies.Tests.ps1 -Output None
} -ExportPath /out/powershell.speedscope.json

$result = Invoke-Pester -Path tests/unit/Cookies.Tests.ps1 -Output None -PassThru
if ($result.Result -ne 'Passed') {
    throw "Pester $($result.Result): $($result.FailedCount) of $($result.TotalCount) tests failed"
}

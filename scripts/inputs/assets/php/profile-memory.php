<?php

$out         = $argv[1] ?? null;
$composerSrc = $argv[2] ?? null;
$targetDir   = $argv[3] ?? null;

if ($out === null || $composerSrc === null || $targetDir === null) {
    fwrite(STDERR, "usage: php profile-memory.php <out> <composer-src> <target-dir>\n");
    exit(2);
}

// Composer 2.7 uses constants PHP 8.4 deprecated, and its own error handler
// re-emits each notice. Keep the notices off stdout.
ini_set('display_errors', 'stderr');

require "$composerSrc/src/bootstrap.php";

$app = new Composer\Console\Application();
$app->setAutoExit(false);
$exitCode = $app->run(
    new Symfony\Component\Console\Input\ArrayInput([
        'command'    => 'dump-autoload',
        '--optimize' => true,
        '-d'         => $targetDir,
    ]),
    new Symfony\Component\Console\Output\BufferedOutput()
);

if ($exitCode !== 0) {
    fwrite(STDERR, "composer dump-autoload failed (exit $exitCode)\n");
    exit($exitCode);
}

// The profile contains the memory in use here, where the application still
// holds its own.
$stream = fopen($out, 'w');
if ($stream === false) {
    fwrite(STDERR, "failed to open $out\n");
    exit(1);
}
memprof_dump_callgrind($stream);

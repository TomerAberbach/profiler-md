<?php

$out         = $argv[1] ?? null;
$mode        = $argv[2] ?? null;
$composerSrc = $argv[3] ?? null;
$targetDir   = $argv[4] ?? null;

if ($out === null || $mode === null || $composerSrc === null || $targetDir === null) {
    fwrite(STDERR, "usage: php profile-call-graph.php <out> <xhprof|xhprof-sampled|tideways|tideways-alloc> <composer-src> <target-dir>\n");
    exit(2);
}

// Composer 2.7 uses constants PHP 8.4 deprecated, and its own error handler
// re-emits each notice. Keep the notices off stdout.
ini_set('display_errors', 'stderr');

// Sampled mode takes a sample per 0.1 seconds by default, too few to rank this
// workload's functions by.
ini_set('xhprof.sampling_interval', '1000');
$repetitions = $mode === 'xhprof-sampled' ? 5 : 1;

match ($mode) {
    'xhprof'         => xhprof_enable(XHPROF_FLAGS_CPU | XHPROF_FLAGS_MEMORY),
    'xhprof-sampled' => xhprof_sample_enable(),
    'tideways'       => tideways_xhprof_enable(TIDEWAYS_XHPROF_FLAGS_CPU | TIDEWAYS_XHPROF_FLAGS_MEMORY),
    'tideways-alloc' => tideways_xhprof_enable(TIDEWAYS_XHPROF_FLAGS_MEMORY_ALLOC),
};

require "$composerSrc/src/bootstrap.php";

$exitCode = 0;
for ($i = 0; $i < $repetitions; $i++) {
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
        break;
    }
}

$data = match ($mode) {
    'xhprof'                     => xhprof_disable(),
    'xhprof-sampled'             => xhprof_sample_disable(),
    'tideways', 'tideways-alloc' => tideways_xhprof_disable(),
};

if ($exitCode !== 0) {
    fwrite(STDERR, "composer dump-autoload failed (exit $exitCode)\n");
    exit($exitCode);
}

fwrite(STDERR, 'Collected ' . count($data) . " entries\n");

if (file_put_contents($out, serialize($data)) === false) {
    fwrite(STDERR, "failed to write $out\n");
    exit(1);
}

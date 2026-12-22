# WebKit timeline recording

The [WebKit timeline recording](https://webkit.org/web-inspector/timelines-tab)
is a JSON format written by Safari's Web Inspector.

## Contents

A recording combines sampled call stacks, a browser activity breakdown (layout,
rendering, script execution, network requests), and optionally in-use memory
readings and heap allocation snapshots when those instruments are enabled.

## Conversion

The sampled call stacks of a file convert to one time profile with a single
second metric.

## Reading the output

Web Inspector derives the time each sample spans. The samples within a script
event share its duration equally, and any other sample spans 1 ms.

## Files

Files use the `.json` extension.

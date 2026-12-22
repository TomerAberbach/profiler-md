# JSC heap snapshot

The
[JSC heap snapshot](https://webkit.org/blog/6425/memory-debugging-with-web-inspector)
is a JSON format written by JavaScriptCore, the JavaScript engine of Safari and
WebKit.

## Contents

A heap snapshot records the full live object graph at a single point in time.
Each node has a self size, a class name, and whether it is internal to the
engine. Each edge has a type and a name.

## Conversion

A file converts to one heap snapshot, which shows what the heap holds rather
than where allocation happens.

## Files

Files use the `.json` extension and contain `"type": "Inspector"`.

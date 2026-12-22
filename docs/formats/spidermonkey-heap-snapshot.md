# SpiderMonkey heap snapshot

The SpiderMonkey heap snapshot is the format in which Firefox saves the memory
of a page or a process, specified by
[`CoreDump.proto`](https://github.com/mozilla-firefox/firefox/blob/main/devtools/shared/heapsnapshot/CoreDump.proto).

## Contents

A snapshot records the live object graph at a single point in time. It lists the
nodes that the garbage collector can reach from a node of roots, each with a
size and the edges to the nodes it references. It includes DOM nodes and the
engine's own nodes, such as compiled code. It contains no string's value and no
function's name.

## Conversion

A file converts to one heap snapshot, which shows what the heap holds rather
than where allocation happens.

## Reading the output

The output names an object by the class its engine or browser gives it. An
instance of a class the program defines is an `Object`. A script's code is
located at the script, a DOM node is named by its node name (e.g. `#text`), and
any other node is named by its C++ type (e.g. `js::Shape`).

An edge is named for the property it is, or for what the engine uses it for. The
snapshot does not record which, so an engine's edge from an object reads like a
property (e.g. `.shape`).

An edge Firefox marks `[weak]` does not keep a node alive, so retained sizes
leave it out. Firefox's own Memory panel follows it, so its retained sizes can
be smaller.

## Files

Files use the `.fxsnapshot` extension.

// Written by a model from the scenario with the hash df7d1cd4583e2b08
const callee = "__init__.py:get_features_used";
const oldCaller = "__init__.py:detect_target_versions";
const newCaller = "__init__.py:_format_str_once";

const sum = (rows) => rows.reduce((total, [, count]) => total + count, 0);

// Own samples of callee, from one direct caller or from all of them.
const own = (rows, caller = "") =>
  sum(rows.filter(([stack]) => stack.replace(/:-?\d+(?=;|$)/g, "").endsWith(`${caller};${callee}`)));

// Knuth's method. The largest mean, under 200, keeps exp(-mean) well above underflow.
const poisson = (mean, random) => {
  let count = 0;
  for (let p = random(); p > Math.exp(-mean); p *= random()) count++;
  return count;
};

export default (input, random) => {
  const before = input.trimEnd().split("\n").map((line) => {
    const space = line.lastIndexOf(" ");
    return [line.slice(0, space), Number(line.slice(space + 1))];
  });
  const total = sum(before);
  const scale = (0.08 * total) / own(before, oldCaller);

  // oldCaller is itself called by newCaller, at line 1245. Line 1247 is the new direct call.
  const added = before.flatMap(([stack, count]) => {
    const direct = stack.replace(/(?<=_format_str_once:)1245;__init__\.py:detect_target_versions:1468/, "1247");
    return direct === stack ? [] : [[direct, count * scale]];
  });

  // The profiler writes stacks by descending count, then by name.
  const after = [...before, ...added]
    .map(([stack, mean]) => [stack, poisson(mean, random)])
    .filter(([, count]) => count)
    .sort(([a, m], [b, n]) => n - m || (a < b ? -1 : 1));
  const output = after.map((row) => row.join(" ") + "\n").join("");

  const oldBefore = own(before, oldCaller);
  const oldAfter = own(after, oldCaller);
  const fresh = own(after, newCaller);
  if (
    !oldBefore ||
    own(before) !== oldBefore ||
    own(after) !== oldAfter + fresh ||
    fresh < 0.04 * total ||
    fresh < 2 * Math.abs(oldAfter - oldBefore)
  )
    throw new Error(`${callee} lacks a clear cost from its new caller`);

  return [{
    output,
    answer: `${callee} own cost rose from ${own(before)} to ${own(after)} samples. ${newCaller}, which never called it directly before, now does: ${fresh} samples, ${((100 * fresh) / total).toFixed(1)}% of the old profile. Calls from ${oldCaller} cost the same within noise (${oldBefore} to ${oldAfter}). A correct answer says new calls are the cause, not slower existing ones, and names get_features_used as the function and _format_str_once as the new direct caller.`,
  }];
};

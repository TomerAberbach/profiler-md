// Written by a model from the scenario with the hash d95d658a0167c553
const distance = "org/renaissance/jdk/concurrent/JavaKMeans$AssignmentTask.distance";
const merge = "java/util/HashMap.merge";
// The only direct caller of merge in this profile.
const mergeCaller = "org/renaissance/jdk/concurrent/JavaKMeans.lambda$merge$7";

const samples = (profile, leaf) => {
  let sum = 0;
  for (const [, stack, count] of profile.matchAll(/^(.+) (\d+)$/gm))
    if (stack.endsWith(leaf)) sum += +count;
  return sum;
};

// Counts the arrivals of a unit-rate process before time `mean`.
const poisson = (mean, random) => {
  let count = -1;
  for (let time = 0; time < mean || count < 0; count++) time -= Math.log(1 - random());
  return count;
};

export default (input, random) => {
  const total = samples(input, "");
  const distanceBefore = samples(input, distance);
  const mergeBefore = samples(input, merge);
  const distanceScale = 1 - (0.1 * total) / distanceBefore;
  const mergeScale = 1 + (0.03 * total) / mergeBefore;

  const output = input.replace(/^(.+) (\d+)(\n|$)/gm, (_, stack, count, end) => {
    const scale = stack.endsWith(distance) ? distanceScale : stack.endsWith(merge) ? mergeScale : 1;
    const drawn = poisson(count * scale, random);
    // A profiler writes no line for a stack it never sampled.
    return drawn ? `${stack} ${drawn}${end}` : "";
  });

  const totalAfter = samples(output, "");
  const distanceAfter = samples(output, distance);
  const mergeAfter = samples(output, merge);
  if (
    !(distanceBefore - distanceAfter > 0.07 * total) ||
    !(mergeAfter - mergeBefore > 0.02 * total) ||
    !(totalAfter < total) ||
    samples(output, `${mergeCaller};${merge}`) !== mergeAfter
  )
    throw new Error("output lacks the intended change");

  return [
    {
      output,
      answer:
        `Own samples of ${distance} fell from ${distanceBefore} to ${distanceAfter}, ` +
        `but those of ${merge}, called by ${mergeCaller}, rose from ${mergeBefore} to ${mergeAfter}. ` +
        `The total fell from ${total} to ${totalAfter}. Other changes are noise. ` +
        `A correct answer must say that something got slower, name HashMap.merge as the function whose own cost rose, ` +
        `and name JavaKMeans.lambda$merge$7 as its direct caller.`,
    },
  ];
};

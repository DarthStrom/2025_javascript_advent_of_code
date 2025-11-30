// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {

  const number = Number(Deno.args[0]).toString().padStart(2, '0');
  const input_file = await Deno.readTextFile(`./input/day${number}.txt`);
  const solution = await import(`./solutions/day${number}.ts`);

  console.log(`Part 1: ${solution.part1(input_file)}`);

  if (solution.part2) {
    console.log(`Part 2: ${solution.part2(input_file)}`);
  }
}

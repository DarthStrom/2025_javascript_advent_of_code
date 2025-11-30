import { assertEquals } from "@std/assert";
import { part1, part2 } from "../solutions/day00.ts";
import { dedent } from "@qnighy/dedent";

Deno.test("example 1", () => {
  const input = dedent`\
    3   4
    4   3
    2   5
    1   3
    3   9
    3   3
    `;

  assertEquals(part1(input), 1);
});


Deno.test("example 2", () => {
  const input = dedent`\
    3   4
    4   3
    2   5
    1   3
    3   9
    3   3
    `;

  assertEquals(part2(input), 2);
});

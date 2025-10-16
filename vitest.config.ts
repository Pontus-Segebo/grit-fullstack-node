import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // glob pattern matching all .test/.spec JS/TS files 
    // (js, jsx, ts, tsx) in /tests/unit, with optional c/m module prefix
    include: ["./tests/unit/*.{test,spec}.?(c|m)[jt]s?(x)"],
  },
});

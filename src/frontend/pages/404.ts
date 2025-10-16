import type { RouteEntry } from "../types";

export function PageNotFound(): RouteEntry {
  return {
    html: () => `
        <h1>404</h1>
    `, // this is where you return your page html
    logic: async () => {
      // this is where you write your page logic
      // e.g. console.log("Hello from home page");
    },
  };
}

import type { RouteEntry } from "../types";

// import { connectToDatabase, collections } from "../../backend/db";

export function HomePage(): RouteEntry {
  return {
    html: () => `
        <h1>Home Page</h1>
    `, // this is where you return your page html
    logic: async () => {

      // this is where you write your page logic
      // e.g. console.log("Hello from home page");
    },
  };
}

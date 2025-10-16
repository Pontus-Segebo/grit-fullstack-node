import type { Routes } from "./types";
import { HomePage } from "./pages/home";
import { DashboardPage } from "./pages/dashboard";
import { PageNotFound } from "./pages/404";

export const routes = {
  "404": PageNotFound(),
  "/": HomePage(),
  "/dashboard": DashboardPage(),
} satisfies Routes;

export type pathName = keyof typeof routes;

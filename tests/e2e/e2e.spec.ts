import { test, expect } from "@playwright/test";

test("create a blog post", async ({ page }) => {
  // navigate to correct page
  await page.goto("http://localhost:3000/dashboard");
  // fill blog title field
  await page.getByLabel("Blog Title").fill("Test Blog Title");
  // fill blog text field
  await page.getByLabel("Blog Text").fill("Test Blog Text");
  // expect the console.log success message before we submit form
  const successMessagePromise = page.waitForEvent("console");
  // click the submit button
  await page.getByRole("button", { name: "Create Post" }).click();
  // load the success message
  const successMessage = await successMessagePromise;
  // expect the success message to be correct
  expect(successMessage.text()).toMatch("Blog post created!");
});

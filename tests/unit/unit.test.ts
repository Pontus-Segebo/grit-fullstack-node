import { test, expect } from "vitest";
import { validateBlogPostFormData } from "../../src/backend/validate";

// this is just a simple example test
// and the methods are pretty self explanatory
test("test validate formData is string", () => {
  expect(
    validateBlogPostFormData({
      blogTitle: "asd",
      blogText: "asd",
    })
  ).toBe(true);
});

import type { BlogPostFormData } from "./db";

// simple validation function just to have something to test
export function validateBlogPostFormData(formData: BlogPostFormData) {
  const blogTitle = formData.blogTitle;
  const blogText = formData.blogText;
  // we validate if blog title and blog text are strings with >0 characters
  if (typeof blogTitle === "string" || typeof blogText === "string") {
    if (blogTitle.length > 0 && blogText.length > 0) {
      return true;
    }
  }
  // otherwise the validation fails
  return false;
}

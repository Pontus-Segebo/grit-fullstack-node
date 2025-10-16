import type { Request, Response } from "express";
import { collections } from "../db";
import type { BlogPostFormData } from "../db";
import { validateBlogPostFormData } from "../validate";

// simple async function to load into our express route
// since we export it as default, we import it like so: dashboardController
export default async function(req: Request, res: Response) {
  // we extract the form data from the request
  const formData: BlogPostFormData = req.body;
  // validate form data
  if (!validateBlogPostFormData(formData)) {
    // send error message for invalid form data
    return res.status(400).send("Bad Request");
  }
  try {
    // try save to the database
    await collections.blogPosts?.insertOne(formData);
    // send success message
    res.sendStatus(200);
  } catch (error) {
    // send error message for unknown error
    res.status(500).send("Internal Server Error");
  }
}

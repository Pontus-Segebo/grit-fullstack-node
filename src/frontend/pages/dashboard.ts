import type { RouteEntry } from "../types";

interface BlogPostFormData {
  blogTitle: string;
  blogText: string;
}

export function DashboardPage(): RouteEntry {
  return {
    html: () => `
        <form method="post" id="blog-form">
        <label for="blog-title">Blog Title</label>
        <input type="text" name="blog-title" id="blog-title">
        <label for="blog-text">Blog Text</label>
        <textarea name="blog-text" id="blog-text" rows="4" cols="12"></textarea>
        <button id="submit-button">Create Post</button>
        </form>    
    `,
    logic: async () => {
      // this gets the form element
      const blogForm = document.getElementById("blog-form") as HTMLFormElement;
      // this gets the input element for blog title
      const blogTitle = document.getElementById(
        "blog-title"
      ) as HTMLInputElement;
      // this gets the input element for blog text
      const blogText = document.getElementById("blog-text") as HTMLInputElement;
      // we add an event listener to the form for submit actions, i.e. pressing submit button
      blogForm.addEventListener("submit", async (e) => {
        // and prevent form submission
        e.preventDefault();
        // place form data into an object
        const formData: BlogPostFormData = {
          blogTitle: blogTitle.value,
          blogText: blogText.value,
        };
        try {
          // then send it to our backend
          const response = await fetch("http://localhost:3000/dashboard", {
            method: "post",
            headers: {
              "content-type": "application/json",
            },
            // we conver the data into json
            body: JSON.stringify(formData),
          });
          // if blog post created log success message
          if (response.status === 200) {
            console.log("Blog post created!");
          }
          // remove values from form inputs to have a clean page
          blogTitle.value = "";
          blogText.value = "";
        } catch (error) {
          console.log(error);
        }
      });
    },
  };
}

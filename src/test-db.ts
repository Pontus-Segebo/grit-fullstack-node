import { connectToDatabase, collections } from "./backend/db.ts";

async function runTest() {
  // try connecting in test mode (in-memory MongoDB)
  await connectToDatabase(true);

  // now we can use the collection
  const result = await collections.blogPosts?.insertOne({
    blogTitle: "Hello World",
    blogText: "This is a test post!",
  });

  console.log("Inserted document with ID:", result?.insertedId);

  // Fetch and display it
  const posts = await collections.blogPosts?.find().toArray();
  console.log("Current blog posts:", posts);
}

runTest().catch(console.error);

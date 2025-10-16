import * as mongoDB from "mongodb";
import { MongoMemoryServer } from "mongodb-memory-server";

// TypeScript type for form data
export type BlogPostFormData = {
  // we get back to this property later, when we call objects from the database
  // but for now, in our forms, it does not matter, I just want to prepare you
  blogId?: string;
  blogTitle: string;
  blogText: string;
};

// TypeScript interface for our blog post database entry
export interface BlogPost {
  // https://www.mongodb.com/docs/drivers/node/current/typescript/#working-with-the-_id-field
  // we have it here to give our database collection the entire object including id property
  _id?: mongoDB.ObjectId;
  blogTitle: string;
  blogText: string;
}

// clean way to have types for our database collections
export const collections: {
  // https://www.mongodb.com/docs/drivers/node/current/typescript/#working-with-the-_id-field
  blogPosts?: mongoDB.Collection<mongoDB.OptionalId<BlogPost>>;
} = {};

// we initialise the db and decide if we are testing
export async function connectToDatabase(isTesting: boolean) {
  // this is the connection string to connect to our database
  let connectionString;
  // if testing we use mongodb-memory-server
  if (isTesting) {
    const mongod = await MongoMemoryServer.create({
      instance: {
        dbName: "my-project",
      },
    });
    connectionString = mongod.getUri();
  } else {
    // else we use a real database
    connectionString = process.env.MONGODB_CONNECTION_STRING as string;
  }
  // we initialise the client
  const client: mongoDB.MongoClient = new mongoDB.MongoClient(connectionString);
  // and connect to the database server
  await client.connect();
  // we assign our database to a variable
  const db: mongoDB.Db = client.db("my-project");
  // and our blog post collection to another variable
  const blogCollection = db.collection<mongoDB.OptionalId<BlogPost>>("posts");
  // then assign it to our collections object
  collections.blogPosts = blogCollection;
  // logging that we are up and running
  console.log(
    "succefully connected to database with mongoDB client and app collections..."
  );
}

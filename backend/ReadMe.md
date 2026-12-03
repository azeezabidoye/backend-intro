## Core Components of Backend Development

1. Programming Language: JavaScript, Python, PHP, GO, C++
2. Database: MongoDB (NoSQL), SQL, PostgreSQL, SQLite
3. Runtime Environment: A runtime environment is the underlying 'engine' that executes your code outside of a browser
4. Framework: Backend frameworks help you build a server faster by giving you ready-made tools and hiding the complex, low-level stuff by handling all the common repititive tasks

**Database** is a storage where website data are stored. The major types of databases are SQL and NoSQL:

- SQL are the most structured ones where data ate stored in tabular form e.g MySQL
- NoSQL databases are the more flexible ones where you keep your data in documents, key-value pairs and in graphs e.g MongoDB

## Backend Architecture Flow

Javascript - Custom Instructions
|
V
Node JS - Engine that runs the code
|
V
Express JS - Prebuilt Structure/Toolkit
|
V
Database - Stores the Data
|
V
Backend Server - Handles API Requests (req --> res)

## How Frontend Connects to Backend

{Browser/User} --(Request)--> {API} --> {Backend Server} --> {Database}

{Browser/User} <-----------------------(Response)----------------------

**Key**

- Client --> Server == Request
- Server --> Client == Response

## Backend Folder Structure

-backend/
|--> src/
| |--> index.js ##starts the server
| |--> app.js ##setup Express & middleware
|
|--> config/
| |--> database.js ##connects to MongoDB Atlas
| |--> constants.js ##store global constants
|
|--> controllers/
| |--> auth.contoller.js #auth related route
|
|--> models/
| |--> user.model.js #mongoose user schema
|
|
|--> .env ##environment variables
|--> .gitignore ##ignore files/folder
|--> package.json ##project metadata & dependencies

## Development

1. **Project Initialization**

- Create & navigate into a new project directory
- Initialize NPM
- (Optional) Configure the ES-module type in the `package.json` file

```javascript
"type": "module"
```

> Another type is "CommonJS"

- Create `.env` and `.gitignore` file and configure it. Search for "gitignore generator" online and copy the config for node

2. ** Connecting to Database**

- Create a MongoDB Atlas Cluster for your project
- Go to [mongodb.com](mongodb.com) and select Atlas
- Click new project to create a new project
- Give the new project a name
- Skip Key-Value and select `Next`
- Skip `Add Member` and select `Create Project`
- Now it's time to create Cluster, select `Create` on the project overview page
- Choose the region closest to you
- Choose plan, give cluster a name and select `Create deployment`
  > This pops-up a window instructing you to copy `username` and `password`
- Copy both and keep them safe
- Click `Choose a connection methd` and select `Compass` method from the pop-up
- Look closely at the window pop-up and copy the mongoDB connection string
- Click `Done` to finalize the step

## Database Confiq & ENV

- Setting up the MongoDB database as an env-variable requires using the MongoDB Connection string
- The connection string provides placeholders for the database `username` & `password`
- Replace the password with the one you copied initially
- Copy URI and paste in the `.env` file

**Better Approach**

- Open MongoDB Atlas and project overview
- Select `Database and Network Access` from the sidebar
- Click `Edit` from the actions and a window with more details will pop-up
- In the `Password Authentication` section, click `Edit Password`
- Insert a new password in the provided field
- Copy the password and keep safe
- Click on `Update User` to save changes and close the modal

> Replace the password placeholder in the connection string configured in the `.env` file with the customized one you just updated

```javascript
MONGODB_URI = [mongodb_connection_string];
```

3. ** Constant Files**
   This file stores and shares the important values of your project e.g database name. So you can use them multiple times in your backend project.

- Create an `src` folder and open it
- Create a folder named `config`
- Open `config` directory and create a new file named `constant.js`
- Configure the database name

```javascript
export const DB_NAME = "backend-intro";
```

4. **App JS File**
   This is where every request comes firstly and it contains all the setup needed for an Express application.

- Create `app.js` file directly in the `src` folder
- Install Express as a dependency

```bash
npm i express
```

- Import Express into `app.js` file

```javascript
import express from "express";
```

- Create an Express application

```javascript
const app = express();
```

- Setup Express app middleware to parse JSON files

```javascript
app.use(express.json());
```

- Export the Express app created

```javascript
export default app;
```

5. **Database File**

This requires using the Mongoose Plugin to connect the project to the database (MongoDB Atlas)

- Open the `constants` directory
- Add a new file named `database.js`
- Install Mongoose plugin

```bash
npm i mongoose
```

- Import Mongoose plugin into `database.js`

```javascript
import mongoose from "mongoose";
```

- Write an async function to create the database connection using `try & catch` method

```javascript
// Create a function to connect the database using the provided URI
const connectDatabase = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}`,
    );
    console.log(
      `\n MongoDB connected successfully: ${connectionInstance.connection.host}`,
    );
  } catch (error) {
    console.error(`Error connecting to the database: ${error.message}`);
    process.exit(1); // Exit the process with an error code
  }
};
```

- Export the `connectDatabase()` function

```javascript
export default connectDatabase();
```

6. **Index/Server File**
   This is an important file that starts your backend services

- Create a new file named `index.js` in `src` directory
- Decalare the PORT for the server as an environment variable, update `.env` with:

```javascript
PORT = 5000;
```

- Install the Dotenv plugin

```bash
npm i dotenv
```

- Configure the environment variable path

```javascript
// Import dotenv to load environment variables from a .env file
import dotenv from "dotenv";

// Configure dotenv to load variables from the .env file
dotenv.config({
  path: "./.env",
});
```

- Configure database connection to the server

```javascript
// Import the connectDatabase function from the database configuration file
import connectDatabase from "./config/database.js";
```

- Import Express App from `app.js`

```javascript
// Import the express application instance from the app.js file
import app from "./app.js";
```

- Store the PORT in a variable

```javascript
// Start the server and listen on the specified port
const PORT = process.env.PORT || 8000;
```

- Create an async function to initialize the server

```javascript
// Create an asynchronous function to initialize the application server and connect to the database
const startServer = async () => {
  try {
    // Connect to the database using the connectDatabase function
    await connectDatabase();

    // Turn on the application for the database
    app.on("error", (error) => {
      console.error("Error starting the server:", error);
      throw error; // Rethrow the error to be caught by the outer try-catch block
    });

    // Start the server and listen on the specified port
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
  }
};
```

- Instantiate/call `startServer()` the function

```javascript
// Call the startServer function to initiate the server and database connection
startServer();
```

## Starting the Server

- Install Nodemon for auto reload of the server

```bash
npm i nodemon
```

- Configure the CLI in the `package.jason` `script` object

```javascript
"dev": "nodemon src/index.js"
"start": "node src/index.js"
```

- RUN: `npm run dev`

## Writing APIs

API means Application Programming Interface, it's a kind of system data with structure such routes, controllers and models.
In this project, there's need to write "authentication" and "CRUD" APIs
The "Login", "Register" and the "Logout" are the basic Auth APIs we need for this project.

**Model**
What is a model? A model is the code version of the data needed on the website.
Model defines "schemas" and schemas are basically structures.

**ER Diagram**
An ER Diagram is a visual map/design showing two things:

1. What kind of data exists in our system
2. How they relate to each other

**Example of a ER Diagram**

- Users Model
- \_id - string // We only configure the `id` cos it's generated by the database
- username - string
- email - string
- password - string
- createdAt - dateTime // Auto generated by the server

- Post Model
- \_id - string
- username - string
- email - string
- password - string
- createdAt - dateTime // Auto generated by the server
- updatedAt - dateTime

- The "Users" and the "Post" models are the only data needed for this project therefore "model" stands for "data"

## Creating a Model

- Created a folder named `model` in the `src` directory
- Create a new file for each data as:
  - users.model.js
  - posts.model.js
- Import the `Mongoose` module and `{Schema}` from `mongoose`

```javascript
import mongoose, { Schema } from "mongoose";
```

- Create the schema as designed in the ER Diagram for users
- Use the `Schema` class and provide the properties needed
  > _Each property is written as an object_
- The Schema is then saved in a variable

```javascript
const userSchema = new Schema{...}
```

> > Each property contains the options that defines it

```javascript
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 1,
      maxlength: 30,
    }
```

> \_The `timestamp` object would be the second object in the usser schema

```javascript
const userSchema = new Schema{{data-properties}, {timestamps}};
```

HINT: Write for all the properties except `_id` which will be generated by the database

- Export the structure/schema as a variable

```javascript
export const User = mongoose.model("User", userSchema);
```

## Routes

Routes are like address book, whenever a user requests something on a website - the route request needs a path to go on

- Create `routes` folder in the `src` folder
- Add `user.route.js` file to the `routes` folder for `users`
- Import `{Router}` from `express`

```javascript
import { Router } from "express";
```

- Create an instance of a route and save in a variable

```javascript
const router = Router();
```

- Export the new instance for usablility

```javascript
export default router;
```

## Controllers

Controllers decides what kind of response comes back from a request whenever a request is made through a particular route

- Add a new `controller` folder to the `src` folder
- Create a new file for `users` controller in the `controller` directory as `user.controller.js`
- Import the user-model-schema to design the controller blueprint

```javascript
import { User } from "../models/user.model.js";
```

- Create an async function to "register" users, with both `req` and `res` as the parameters and use `try & catch` for the logics
- Save the essential data as designed in the model in a variable
- Add some basic validation to comfirm if the data is provided correctly:
  - Check if user already exists
- Create a new user
- Send response to the new user
- Catch the error
- Export the `resgisterUser` async function as one of the items

```javascript
export default { registerUser };
```

## How App Calls The Routes

Each and every route is imported into the `app.js` file and used by the app

```javascript
import userRoutes from "./routes/user.route.js";
app.use("/api/v1/users", userRoutes);
```

**Journey of a Request**
How a `request` flows through an app:

- Incoming Request
  |
  v
- app.js #Receives the request
  |
  v
- routes #Checks the address (URL, path) and the HTTP method (GET, POST)
  |
  v
- controller # does the task by fetching, saving, deleting etc as provided in the request
  |
  v
- Response (sent back to user)

## Update User Route for Register

- Import the `registerUser()` function into the `user.route.js` file

```javascript
import { registerUser } from "../controllers/user.controller.js";
```

- Create the route for `registerUser()` with the URL, path and HTTP method

```javascript
router.route("/register").post(registerUser); //{routerClass}.{routeMethod}({path}).{HTTP method}(controller)
```

- When the request goes into `app.js`, it will go through the `path` provided

```javascript
app.use("/api/v1/users", userRoutes);
```

- It will then be directed to the `register` logic of `userRoute` file
- The `Route()` calls the HHTP method while the `controller`
- The `controller` sends the `response` to the `request`

**HTTP Cheat Sheet**

- Hypertext Transfer protocol is how computers (client - server) talk over the web
- Used by browsers, Postman, cURL etc to request and send data

**HTTP Methods**

- GET: fetch/get data (get a user)
- POST: Create data (register, login, post content, place order)
- PUT: Update whole (replace a user's profile)
- PATCH: Update a part (replace an info in a user's folder)
- DELETE: Delete data (delete user, post)

**HTTP Status Codes**

- 200: OK - Request successful
- 201: Created - Something new created
- 204: No Content - Success but no data to send back
- 400: Bad Request - Wrong request (invalid input)
- 403: Forbidden - Not allowed to do this
- 404: Not Found - Nothing here at this address
- 409: Conflict - Data already exists or clashes
- 500: Internal Server Error - Server messed up (not your fault)

## Testing API with Postman

Postman is an application for API development and API testing

- Open Postman
- Choose a new `workspace` and name it
- Create a new `collection` e.g auth for register, login and logout
- Click the `(+)` icon on the collection name in the side bar to make request
- Add request name e.g register
- Method: POST
- URL: urlllllllll
- Select `body` from the navbar
- Select the radio-button for `raw`
- Ensure that the format is JSON
- Write JSON object in the open text area to perform the designated task of "register"
  HINT: Fill out an object of data providing them according to the Mongoose Schema/structure

```javascript
{
    "username": "johndoe",
    "email": "johndoe@example.com",
    "password": "1234567"
}
```

- Click the `send` button beside the `url` field
  > _You will get some `response` in the console below the text area_

```javascript
{
    "message": "User registered successfully",
    "user": {
        "id": "6b0d409bcc550efd81ce1517",
        "email": "johndoe@example.com",
        "username": "johndoe"
    }
}
```

HINT: The `response` above is what was returned from the controller in thr `registerUser()` function

```javascript
    // Send a success response
    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error registering user", error: error.message });
  }
```

## View Documment In Database

- Open the project overview page on the MongoDB Atlas platform
- Lookout for the `Browse Collections` button mid-top-right
- Click on the "test" or any other available collection in the side-bar
- Proceed to opening the user directory to view documents
- Each succesfully registered user will have all their info provided in this format:

```javascript
_id: ObjectId("6b0d409bcc550efd81ce1517");
username: "johndoe";
email: "johndoe@example.com";
password: "1234567";
createdAt: ISODate("2026-11-30T09:23:39.565+00:00");
updatedAt: ISODate("2026-11-30T09:23:39.565+00:00");
__v: 0;
```

- Observe the green-indicator showing the status `201 Created`

## Hashing Password

The last update from the database revealed the password of the user in plain text which absolutely risky and unprofessional
It is mandatory to hash the password of users during registration and for that we need to update the logic in the `user.model.js`

- Install the `bcrypt` plugin

```bash
npm install bcrypt
```

- Import the `bcrypt` dependency into `user.model.js`

```javascript
import bcrypt from "bcrypt";
```

- Right below the `userSchema` class, configure the password hash

```javascript
// Pre-save middleware to hash the password before saving the user document
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    console.error("Error hashing password:", error);
  }
});
```

- The code above relates how the `userSchema` structure is configured to hash password before saving user data
- The async function taking `next()` as the only parameter
- A condition to check if the password was updated recently using the `isModified()` method to compare the `password` property provided in the `userSchema` this function is pointing to
- Then saving password as `this.password` to point directly to the `password` property of the `userSchema`
- Use `try & catch` method to generate `salt` with the `bcrypt.genSalt()` method
- Bcrypt come to play where the hashing method takes the `password` and the `salt` as arguements
- Finally, call `next()` function for the function to proceed to other/next logic
- Catch the error

## Comparing Hashed Passwords

- During login, there is need to compare the password provided by user with the one saved during registration
- This is done by using the `compare()` mebthod provided in the `methods()` function attached to `userSchema` class
- With an async function which takes the password as a parameter and return the result of using the `compare()` method of `bcrypt` on the password parsed-in and the `password` property of the `userSchema`

```javascript
userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};
```

TASK: Create a new user and check the result in MongoDB database, you will see the `password` field hashed

```javascript
_id: ObjectId("6b0da9db515da3d25077756e");
username: "bobmarley";
email: "bobmarley@example.com";
password: "$2b$10$QUiV5wZ74mtuSoUKbwituO3s.Jc5UMjFaKMQVluvFsCSS22kGCnum";
createdAt: ISODate("2026-11-30T16:52:43.451+00:00");
updatedAt: ISODate("2026-11-30T16:52:43.451+00:00");
__v: 0;
```

## Login User

- Open the `user.controller.js` to add an async function using `try & catch` to create the login logic for users as `userLogin()`
- Create some validations:
  - Check if the user exists or already logged in
  - Compare passwords
  - Set `loggedIn` boolean on `password` to `true`
  - Return the response with a `200` status code and `user` information like id, username, email and login-status

```javascript
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation to check if both email and password are provided
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Find the user by email in the database
    const user = await User.findOne({ email: email.toLowerCase() });

    // If the user is not found, return an error
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if user is already logged in
    if (!user.loggedIn) {
      return res.status(400).json({ message: "User is already logged in" });
    }

    // Compare the provided password with the hashed password in the database
    const isPasswordValid = await user.comparePassword(password);

    // If the password is invalid, return an error
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // Update the loggedIn field to true for the user
    user.loggedIn = true;

    // Send a success response
    res.status(200).json({
      message: "User logged in successfully",
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
        loggedIn: user.loggedIn,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error logging in user", error: error.message });
  }
};
```

- Import the `login()` function into the router at `user.router.js`

```javascript
import { loginUser, registerUser } from "../controllers/user.controller.js";
```

- Declare the route for the login function imported

```javascript
router.route("/login").post(loginUser);
```

## Test User-Login With Postman

- Click the `(+)` icon on the `auth collections` in the side-bar to make a new request
- Name the request "login"
- Add URL link and "save"
- Select "body"
- Choose "raw" and leave the format as JSON

```javascript
{
    "email": "bobmarley@example.com",
    "password": "7654321"
}
```

HINT: If the request says `OK` and produce a result in the console, that means login successful

## CRUD Operation

Means Create, Read, Update and Delete.

- Create a file to model the post schema as `post.model.js` in the `model` directory
- Import `mongoose` and `{Schema}` from mongoose
- Create a `postSchema()` class using `new Schema` class
- Insert two curly brases to separate data structure from timestamps
- Fill the necessary instructions for `name`, `description` and `age` properties
- Export the schema to become reusable

## The Post Controller

- Create a controller file in the `controller` dir named `post.controller.js`
- Import the data structure/schema
- Save all the logics for creating posts in the `createPost()` function
- Extract the required detail from the body
- Add basic validations to see if all required fields are filled
- Create post, send a success message and `catch` internal error
- Export `createPost()` function as an object property

## The Post Route

- Create a `post.route.js` file in the `routes` folder
- Import the `createPost()` from the controller
- Define a variable for the router and export it

```javascript
export default router;
```

- Define the router for `createPost`

```javascript
router.route("/create-post").post(createPost);
```

- Import the post Route into `app.js`
- Define how the app will use the route provided

## Testing Post with Postman

- Create a new collection as "crud"
- Add a request for `createPost`
- Add the link, header, raw & json config
- Insert the required data in the text field

```javascript
{
    "name": "Fela Kuti",
    "description": "Kolomentality",
    "age": 56
}
```

RESULT:

```javascript
{
    "message": "Post created successfully",
    "post": {
        "name": "Fela Kuti",
        "description": "Kolomentality",
        "age": 56,
        "_id": "6b1028ba399a1f0e691ff8c3",
        "createdAt": "2026-12-02T14:18:34.753Z",
        "updatedAt": "2026-12-02T14:18:34.753Z",
        "__v": 0
    }
}
```

## Reading all the posts

- Create an async function for `getPosts()` using `try&catch`
- Create a variable to svae the posts using `find()` method on the `Post` schema
- Return the response with `200` status
- Catch the error and export
- Import `getPost()` into the router file
- Define the route usinf Express Router

## Reading Posts With Postman

- Create a new request under crud collections
- GET, link, No Header, No Raw just Save and Send
  NB: All posts are listed in the console

## Updating A Post

- Posts can be updated using `PATCH` method and the `id` of the post
- Create `updatePost()` async function with `try&catch` in the posts controller
- Extract the post ID from the request parameters since we will find by ID
- Extract the field that needs to be updated
- Use the `findByIdAndUpdate()` method on the `Post` schema and save result as `updatePost`
- Export `updatePost`
- Import the function into the post router
- Define the `updatePost` route

## Updating Post With Postman

- Create a new request under crud collections named `update-post`, PATCH, Link plus ID of the post
- Select Raw and leave the format as Json and save the configuration
- Insert the updated document in the text area:

```javascript
{
    "name": "Patrice Evra",
    "description": "Let's Go united",
    "age": 40
}
```

NB: Response says `OK` and return the updated document means updating successful

## Delete Post

- Add a new `deletePost()` async function to the posts controller using `try&catch`
- Extract the ID of the post to be deleted
- Use the `findByIdAndDelete(id)` method of the Post schema and provide the ID as the only argument
- Create a basic validation to see if post exists
- Send response `OK` and catch the internal error
- Export the `deletePost()` function
- Import the `deletePost` route in the post router and define the route

## Delete Post With Postman

Like the GET HTTP method, the DELETE method doesn't require any input

- Create `delete-post` request under crud-collection
- Select DELETE method, provide the URL link with the post ID
- # Save and Send

```javascript

```

========================================================================================

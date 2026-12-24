const express = require("express");
const app = express();
app.use(express.json());
const dotenv = require("dotenv");
dotenv.config();
// const dbConnection = require("./config/dbConnection");
// dbConnection();
const port = process.env.PORT || 3000;
const userRouter = require("./routes/userRoutes");
const authRouter = require("./routes/authRoute");

//connect to postgres
const {Client}= require("pg");
const db_uri= 'postgresql://root:example@db:5432';
const client = new Client({
  connectionString: db_uri,
});
client.connect().then(() => {
  console.log("Connected to Postgres");
}).catch((err) => {
  console.error("Error connecting to Postgres", err);
});

//redis example
// const { createClient } = require("redis");
// const redisClient = createClient({
//   url: "redis://redis:6379",
// });
// redisClient.on("error", (err) =>
//   console.log("Redis Client Error", err)
// );
// redisClient.connect();

// app.get("/", (req, res) => {
//   redisClient.set("data", 178);
//   res.send("Welcome to the API ali");
// });

// app.get("/data", async(req, res) => {
//   const data= await redisClient.get("data");
//   res.send(`Data from redis is ${data}`);
// });

app.get("/", (req, res) => {
  res.send("Welcome to the API");
});
app.use("/api/users", userRouter); 
app.use("/api/auth", authRouter);

app.listen(port, () => {
  console.log(`App listening at localhost:${port}`);
});

const express = require("express");

const courseRouter = require("./routes/course-routes");

const app = express();


app.use(express.json());


app.use("/courses", courseRouter);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
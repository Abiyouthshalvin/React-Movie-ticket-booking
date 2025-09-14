const express = require("express");
const cors = require("cors");

const movieRoutes = require("./Routes/movieRoutes");
const userRoutes = require("./Routes/userRoutes");
const bookingRoutes = require("./Routes/bookingRoutes");
const theatreRoutes = require("./Routes/theatreRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Use routes
app.use("/", movieRoutes);
app.use("/", userRoutes);
app.use("/", bookingRoutes);
app.use("/", theatreRoutes);
app.use("/", bookingRoutes);

app.listen(4040, () => {
  console.log("Server running at http://127.0.0.1:4040");
});

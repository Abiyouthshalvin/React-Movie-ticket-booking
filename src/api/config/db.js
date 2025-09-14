const { MongoClient } = require("mongodb");

const connectionString = "mongodb://127.0.0.1:27017";
const mongoClient = new MongoClient(connectionString);

const connectDB = async () => {
  if (!mongoClient.topology?.isConnected()) {
    await mongoClient.connect();
    console.log("✅ MongoDB Connected");
  }
  return mongoClient.db("movie-ticket-booking");
};

module.exports = connectDB;
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AZ Slot Booking",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "az-booking",
  });
});

app.get("/mentors", (rementorsq, res) => {
  res.status(200).json([
    {id : 1, name : "John Doe", subject : "Graphs", gender: "Male"},
    {id : 2, name : "Johnny Downy", subject : "Data structures", gender: "Female"}
  ]);
});


export default app;

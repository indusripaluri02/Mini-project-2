const express = require("express");
const app = express();

app.use(express.json());

let bookings = [
  {
    id: 1,
    movieName: "Pushpa 2",
    customerName: "Ravi",
    seats: 2,
    showTime: "6:00 PM"
  }
];

// Home Route
app.get("/", (req, res) => {
  res.send("Movie Ticket Booking API Running");
});

// GET All Bookings
app.get("/bookings", (req, res) => {
  res.json(bookings);
});

// GET Booking By ID
app.get("/bookings/:id", (req, res) => {
  const booking = bookings.find(
    b => b.id === parseInt(req.params.id)
  );

  if (!booking) {
    return res.status(404).json({
      message: "Booking Not Found"
    });
  }

  res.json(booking);
});

// POST New Booking
app.post("/bookings", (req, res) => {

  const booking = {
    id: bookings.length + 1,
    movieName: req.body.movieName,
    customerName: req.body.customerName,
    seats: req.body.seats,
    showTime: req.body.showTime
  };

  bookings.push(booking);

  res.status(201).json({
    message: "Ticket Booked Successfully",
    booking
  });
});

// PUT Update Booking
app.put("/bookings/:id", (req, res) => {

  const booking = bookings.find(
    b => b.id === parseInt(req.params.id)
  );

  if (!booking) {
    return res.status(404).json({
      message: "Booking Not Found"
    });
  }

  booking.movieName = req.body.movieName;
  booking.customerName = req.body.customerName;
  booking.seats = req.body.seats;
  booking.showTime = req.body.showTime;

  res.json({
    message: "Booking Updated Successfully",
    booking
  });
});

// DELETE Booking
app.delete("/bookings/:id", (req, res) => {

  bookings = bookings.filter(
    b => b.id !== parseInt(req.params.id)
  );

  res.json({
    message: "Booking Deleted Successfully"
  });
});

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});
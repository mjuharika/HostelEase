const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let complaints = [
  {
    id: 1,
    name: "Rohit",
    roomNumber: "402",
    complaintType: "Electrical",
    description: "Power socket not working",
    status: "Pending"
  }
];

// GET all complaints
app.get("/api/complaints", (req, res) => {
  res.json(complaints);
});

// ADD new complaint
app.post("/api/complaints", (req, res) => {
  const newComplaint = {
    id: complaints.length + 1,
    ...req.body,
    status: "Pending"
  };

  complaints.push(newComplaint);
  res.json({ message: "Complaint added", newComplaint });
});

// UPDATE complaint status
app.put("/api/complaints/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const complaint = complaints.find(c => c.id === id);

  if (!complaint) {
    return res.status(404).json({ message: "Not found" });
  }

  complaint.status = req.body.status;

  res.json({ message: "Updated", complaint });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/crm");

const LeadSchema = new mongoose.Schema({
  name: String,
  email: String,
  status: String,
  notes: String
});

const Lead = mongoose.model("Lead", LeadSchema);
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let leads = [];

// GET all leads
app.get("/leads", async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
});

// ADD new lead
app.post("/leads", async (req, res) => {
  const lead = new Lead({
    name: req.body.name,
    email: req.body.email,
    status: "New",
    notes: ""
  });

  await lead.save();
  res.json(lead);
});

// UPDATE status
app.put("/leads/:id/notes", async (req, res) => {
  await Lead.findByIdAndUpdate(req.params.id, {
    notes: req.body.notes
  });
  res.json({ message: "Notes updated" });
});
// DELETE lead
app.delete("/leads/:id", async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
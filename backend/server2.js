// import bcrypt from "bcryptjs";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
// import jwt from "jsonwebtoken";
// import dotenv from "dotenv";
// import nodemailer from "nodemailer";
// express app init
// dotenv.config();
const app = express()
app.use(express.json())
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.set("trust proxy", 1);

const packageSchema = new mongoose.Schema({
  name: String,              // Birthday
  slug: String,              // birthday
  image: String,
  description: String
});

const Package = mongoose.model("Package", packageSchema);

const packageTypeSchema = new mongoose.Schema({
  packageSlug: String,       // birthday
  name: String,              // Deluxe
  price: Number,
  services: [String],
  description: String
});

const PackageType = mongoose.model("PackageType", packageTypeSchema);

/**
 * 1️⃣ GET /packages
 */
app.get("/api/packages", async (req, res) => {
  const packages = await Package.find();
  res.json(packages);
});
/**
 * 3️⃣ GET /packages/type/:id
 */
app.get("/api/packages/type/:id", async (req, res) => {
  const type = await PackageType.findById(req.params.id);
  res.json(type);
});
/**
 * 2️⃣ GET /packages/:slug
 */
app.get("/api/packages/:slug", async (req, res) => {
  const types = await PackageType.find({
    packageSlug: req.params.slug
  });
  res.json(types);
});

app.post("/api/packages", async (req, res) => {
  try {
    const pkg = new Package(req.body);
    await pkg.save();
    res.status(201).json(pkg);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/api/packages/type", async (req, res) => {
  try {
    const type = new PackageType(req.body);
    await type.save();
    res.status(201).json(type);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/api/packages/:id", async (req, res) => {
  try {
    const updated = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/packages/:id", async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) return res.status(404).json({ error: "Package not found" });

    const typesCount = await PackageType.countDocuments({
      packageSlug: pkg.slug
    });

    if (typesCount > 0) {
      return res.status(400).json({
        error: "This package has package types. Delete them first."
      });
    }

    await pkg.deleteOne();
    res.json({ message: "Package deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/packages/type/:id", async (req, res) => {
  try {
    const updated = await PackageType.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/packages/type/:id", async (req, res) => {
  try {
    await PackageType.findByIdAndDelete(req.params.id);
    res.json({ message: "Package type deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


mongoose.connect("mongodb+srv://ynagadivya36_db_user:Naga%405678@cluster0.i1v24ex.mongodb.net/PackageDB")
  .then(() => console.log("Connected to server"))
  .catch((err) => console.log(err));


app.listen(4001, () => {
  console.log("Server started on port 4001");
});
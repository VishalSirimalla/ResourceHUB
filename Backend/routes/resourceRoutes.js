import express from "express";
import Resource from "../models/Resource.js";

const router = express.Router();

/* GET all resources */
router.get("/", async (req, res) => {
  try {
    const resources = await Resource.find();
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* POST new resource */
router.post("/", async (req, res) => {
  const { title, description, link, category } = req.body;

  if (!title || !link) {
    return res.status(400).json({ message: "Title and link required" });
  }

  try {
    const newResource = new Resource({
      title,
      description,
      link,
      category,
    });

    await newResource.save();
    res.status(201).json(newResource);
  } catch (err) {
    res.status(500).json({ message: "Failed to add resource" });
  }
});
// DELETE resource by ID
router.delete("/:id", async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ message: "Resource deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});


export default router;

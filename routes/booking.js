import express from "express";
const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields required" });
  }

  // For now, just log (later: save to DB or email)
  console.log({ name, email, message });

  res.status(200).json({ message: "Message received" });
});

export default router;

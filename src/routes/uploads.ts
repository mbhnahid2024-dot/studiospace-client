import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";

const dir = path.join(process.cwd(), "uploads");
fs.mkdirSync(dir, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: dir,
    filename: (_req, file, cb) =>
      cb(
        null,
        crypto.randomUUID() + path.extname(file.originalname).toLowerCase(),
      ),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    cb(null, /^image\/(jpe?g|png|webp|gif|avif)$/.test(file.mimetype)),
});

const router = Router();

// field name must match what studio-form.tsx appends: "file"
router.post("/", upload.single("file"), (req, res) => {
  if (!req.file)
    return res.status(400).json({ message: "No valid image uploaded" });
  const base = process.env.PUBLIC_API_URL || "http://localhost:8000";
  res.status(201).json({ url: `${base}/uploads/${req.file.filename}` });
});

export default router;

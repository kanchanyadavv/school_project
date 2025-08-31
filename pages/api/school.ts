import type { NextApiRequest, NextApiResponse } from "next";
import formidable, { File } from "formidable";
import fs from "fs";
import path from "path";
import { pool } from "@/lib/db"; // named import

export const config = {
  api: {
    bodyParser: false, 
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  const uploadDir = path.join(process.cwd(), "public/schoolImages");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = formidable({ multiples: false, uploadDir, keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error("Upload error:", err);
      return res.status(500).json({ success: false, error: "File upload failed" });
    }

    try {
      const { name, address, city, state, contact, email } = fields;

      
      const file = Array.isArray(files?.image)
        ? files.image[0]
        : (files?.image as File | undefined);

      if (!file) {
        return res.status(400).json({ success: false, error: "File not uploaded" });
      }

      const imagePath = `/schoolImages/${path.basename(file.filepath)}`;

      const [result] = await pool.query(
        "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, address, city, state, contact, email, imagePath]
      );

      return res.status(200).json({ success: true, message: "School added successfully!" });
    } catch (error) {
      console.error("DB Error:", error);
      return res.status(500).json({ success: false, error: "Database error" });
    }
  });
}

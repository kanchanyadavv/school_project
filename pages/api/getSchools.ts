// pages/api/getSchools.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { pool } from "@/lib/db";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, address, city, image FROM schools ORDER BY id DESC"
    );
    res.status(200).json({ success: true, schools: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Database fetch error" });
  }
}

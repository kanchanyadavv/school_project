import type { NextApiRequest, NextApiResponse } from "next";
import { pool } from "@/lib/db";   // ✔ named import


export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const [rows] = await pool.query("SELECT 1 + 1 AS result");
    res.status(200).json({ success: true, rows });
  } catch (error: any) {
    console.error("DB Error:", error);   // <-- yeh add karo
    res.status(500).json({ success: false, error: error.message });
  }
}

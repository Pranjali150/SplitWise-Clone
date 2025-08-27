import { pool } from '../models/db.js';

export async function addFriend(req, res) {
  try {
    // Token se aaya user check karo
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Unauthorized: login required" });
    }

    const { email } = req.body;

    // Email validation
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    // Kya user exist karta hai?
    const [[friend]] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (!friend) {
      return res.status(404).json({ error: "User not found" });
    }

    const uid = req.user.id;

    // Apne aap ko add karne se rokna
    if (friend.id === uid) {
      return res.status(400).json({ error: "Cannot add yourself" });
    }

    // Dono direction me friend relation add karo
    await pool.query(
      "INSERT IGNORE INTO friends (user_id, friend_id) VALUES (?, ?), (?, ?)",
      [uid, friend.id, friend.id, uid]
    );

    res.json({ success: true, message: "Friend added successfully" });

  } catch (err) {
    console.error("Add friend error:", err);
    res.status(500).json({ error: "Server error while adding friend" });
  }
}

export async function listFriends(req, res) {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Unauthorized: login required" });
    }

    const uid = req.user.id;

    const [rows] = await pool.query(
      `SELECT u.id, u.name, u.email, u.avatar
       FROM friends f 
       JOIN users u ON f.friend_id = u.id 
       WHERE f.user_id = ?`,
      [uid]
    );

    res.json({ friends: rows });

  } catch (err) {
    console.error("List friends error:", err);
    res.status(500).json({ error: "Server error while listing friends" });
  }
}

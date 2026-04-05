// controllers/noteController.js
import db from "../config/db.js";

export const getNotesByLead = async (req, res) => {
    const { leadId } = req.params;

    try {
        // We use 'body AS text' so the frontend gets the key it expects
        // We JOIN users to get the name of the person who wrote the note
        const query = `
            SELECT 
                n.id, 
                n.body AS text, 
                n.created_at, 
                u.name AS user_name 
            FROM notes n
            LEFT JOIN users u ON n.user_id = u.id
            WHERE n.lead_id = ?
            ORDER BY n.created_at DESC
        `;

        const [notes] = await db.promise().query(query, [leadId]);
        res.status(200).json({ success: true, notes });
    } catch (err) {
        console.error("Error fetching notes:", err);
        res.status(500).json({ success: false, message: "Failed to fetch notes" });
    }
};
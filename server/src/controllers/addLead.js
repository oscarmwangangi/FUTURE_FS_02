import db from '../config/db.js';

const addLead = async (req, res) => {
    const { name, email, phone, company, source, assigned_to } = req.body;


    console.log("Received lead data:", req.body);
    try {
        const query = "INSERT INTO leads (name, email, phone, company, source, assigned_to) VALUES (?, ?, ?, ?, ?, ?)";
        const values = [name, email, phone, company, source, assigned_to];
        await db.promise().query(query, values);
        res.status(201).json({ message: "Lead added successfully" });

    } catch (error) {
        console.error("Error adding lead:", error);
        res.status(500).json({ error: "Failed to add lead" });
    }
};

export default addLead;

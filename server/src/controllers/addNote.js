import db from "../config/db.js";

const addNote = async (req,res) => {
    const { noteText, leadId, user_id } = req.body;
    console.log("Received note text:", req.body);

  try{
    const query = "INSERT INTO notes (body, lead_id, user_id) VALUES (?,?,?)";
    const values = [noteText, leadId, user_id];
    const [result] = await db.promise().query(query, values);
    res.status(201).json({ success: true, id: result.insertId, message: "Note added successfully" });
    
  }catch(err){
    console.error("Error adding note:", err);
    res.status(500).json({ success: false, message: "Failed to add note" });
  }
}

export default addNote;
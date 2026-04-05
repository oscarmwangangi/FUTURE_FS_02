import db from "../../config/db.js";
import bcrypt from "bcrypt";

const getLoginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const query = "SELECT * FROM users WHERE email = ?";
        const [rows] = await db.promise().query(query, [email]);

        if (rows.length === 0) {
            // Keep the message generic so attackers don't know if the email exists
            return res.status(401).json({ success: false, message: "Invalid email or password." });
        }

        const user = rows[0];

        // Compare the plain text password from req.body with the hash in the DB
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid email or password." });
        }

        // --- IMPROVEMENT: Filter sensitive data ---
        const { password: _, ...userData } = user; 
        // This syntax creates a new object 'userData' that contains everything EXCEPT the password

        res.status(200).json({ 
            success: true, 
            message: "Login successful.", 
            user: userData // Send the safe object
        });

    } catch (error) {
        console.error("Error during login:", error);
        res.status(500).json({ success: false, message: "An error occurred during login." });
    }
};

export default getLoginUser;
import db from "../../config/db.js";
import bcrypt from "bcrypt";

const registerUser = async (req, res) => {
    const { email, password, role,name } = req.body;

    try {
        // 1. Assign numeric role
        const userRoleValue = role === 'admin' ? 1 : 0;

        // 2. Generate Salt & Hash the password
        // '10' is the saltRounds (cost factor). Higher is more secure but slower.
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // 3. Prepare the query
        const query = "INSERT INTO users (email, password, role, name) VALUES (?, ?, ?, ?)";
        const values = [email, hashedPassword, userRoleValue, name];

        // 4. Execute using await (proper promise handling)
        await db.promise().query(query, values);

        return res.status(201).json({ 
            success: true, 
            message: "User registered securely." 
        });

    } catch (err) {
        console.error("Error registering user:", err);
        
        // Handle unique constraint errors (e.g., email already exists)
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ 
                success: false, 
                message: "Email is already registered." 
            });
        }

        return res.status(500).json({ 
            success: false, 
            message: "An error occurred during registration." 
        });
    }
};

export default registerUser;
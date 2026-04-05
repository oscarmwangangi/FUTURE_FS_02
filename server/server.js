import express, { json } from 'express';
import { join } from 'path';
import cors from 'cors';
import db from './src/config/db.js';
import  fetchLeads  from './src/controllers/fetchLeads.js';
import registerUser from './src/controllers/auth/register.js';
import getLoginUser from './src/controllers/auth/login.js';
import addLead from './src/controllers/addLead.js';
import addNote from './src/controllers/addNote.js';
import { getNotesByLead } from './src/controllers/getNotesByLead.js';





const app = express();
const PORT = process.env.PORT || 5000;



// Middleware 
app.use(cors());
app.use(json());

// Serve static files from React build (assuming build folder is in the same directory)
app.use(express.static(join(import.meta.dirname, '../client')));


app.get('/api/leads', fetchLeads)
app.post('/api/auth/register', registerUser)
app.post('/api/auth/login', getLoginUser)
app.post('/api/addLead', addLead)
app.post('/api/addNote', addNote)
app.get('/api/getNotes/:leadId', getNotesByLead)

// API routes example
// app.get('/api/leads', (req, res) => {
//     // Example: Fetch leads from database (replace with actual logic)
//     res.json([{ id: 1, name: 'John Doe', email: 'john@example.com' }]);
// });

// Catch all handler: send back React's index.html file for client-side routing
app.get((req, res) => {
    res.sendFile(join(import.meta.dirname, '../client/index.html'));
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to database');
    app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
});

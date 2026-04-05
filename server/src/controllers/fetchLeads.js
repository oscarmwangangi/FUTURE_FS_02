import db from '../config/db.js'; 

const fetchLeads = async (req, res) => {
    try {
        const leads = await db.promise().query('SELECT * FROM leads');
        res.status(200).json(leads);
        console.log(leads)
    } catch (error) {
        console.error('Error fetching leads:', error);
        res.status(500).json({ error: 'Failed to fetch leads' });
    }
};

export default  fetchLeads ;
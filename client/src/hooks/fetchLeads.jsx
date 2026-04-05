import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';

export const useLeads =  () => {
    const [Leads, setLeads] = useState([]);

    const getLeads = async()=>{
        try {

        const response = await axios.get('http://localhost:5000/api/leads');
        const res = response.data[0];
        setLeads(res);

    }catch(err){
        console.log(`error feching leads`, err)
    }

    }
    useEffect(() =>{
        getLeads();
    },[])
    


    return(
        {
            setLeads,
            Leads
        }
        
    )
}

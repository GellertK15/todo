import { useEffect, useState } from "react";
import api from "../../api/api"; 

export default function EventList() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchEvents = async () => {
            const response = await api.get("/events"); 
            setData(response.data); 
        };

        fetchEvents();
    }, []);

    return (
        <div>
            <h1>Rendezvények kilistázása</h1>

            {data.map((event) => (
                <div key={event.id}>
                    <h2>{event.title}</h2>
                    <p>{event.description}</p>
                    <p>{event.date}</p>
                </div>
            ))}
        </div>
    );
}
import { useEffect, useState } from "react";
import api from "../../api/api";

export default function UserList() {

    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            const response = await api.get("/users"); 
            setData(response.data); 
        };

        fetchUsers();
    }, []);

    return (
        <div>
            <h1>Felhasználók kilistázása</h1>

            {data.map((user) => (
                <div key={user.id}>
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                    <p>{user.created_at}</p>
                </div>
            ))}
        </div>
    );
}
import { useState } from "react";
import api from "../../api/api";

export default function EventForm() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post("/events", { title, description, date });
            console.log("Rendezvény létrehozva:", response.data);
        } catch (error) {
            console.error("Hiba a rendezvény létrehozásakor:", error);
        }
    };

    return (
        <div>
            <h1>Rendezvény létrehozása</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Cím"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                    placeholder="Leírás"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
                <button type="submit">Létrehozás</button>
            </form>
        </div>
    );
}
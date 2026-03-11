import { useState } from "react";
import api from "../../api/api";

export default function UserForm() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post("/users", {
                name: name,
                email: email
            });

            alert("Felhasználó sikeresen hozzáadva!");

            setName("");
            setEmail("");

        } catch (error) {
            alert("Hiba történt a mentés során");
        }
    };

    return (
        <div>
            <h1>Új felhasználó</h1>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Név</label><br />
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Email</label><br />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">Mentés</button>

            </form>
        </div>
    );
}
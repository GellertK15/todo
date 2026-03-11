import { useState } from "react";
import UserList from "../layout/Events/EventList";
import UserForm from "../layout/Events/EventForm";

export default function EventsPage() {
    
    const [refresh, setRefresh] = useState(false);
    
    const reloadEvents = () => setRefresh(!refresh);
    
    return (
        <div>
            <h1>Rendezvények kezelése</h1>
            <UserForm refreshEvents={reloadEvents} />
            <UserList refresh={refresh} />
        </div>
    );
}
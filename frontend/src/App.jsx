import React from "react";
import UsersPage from "./pages/UsersPage";
import EventsPage from "./pages/EventsPage";

export default function App() {
    return (
        <div className="App">
            <h1>Todo felület</h1>
            <UsersPage />
            <hr />
            <EventsPage />
        </div>
    );
}
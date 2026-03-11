import { useState } from "react";
import UserList from "../layout/users/UserList";
import UserForm from "../layout/Users/UserForm";

export default function UsersPage() {

    const [refresh, setRefresh] = useState(false);

    const reloadUsers = () => setRefresh(!refresh);

    return (
        <div>
            <h1>Felhasználók kezelése</h1>
            <UserForm refreshUsers={reloadUsers} />
            <UserList refresh={refresh} />
        </div>
    );
}
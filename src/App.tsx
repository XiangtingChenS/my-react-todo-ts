import { useState } from "react";
import "./App.css";
import AddUser from "./components/AddUser";
import UserList from "./components/UserList";
import type { User } from "./types/type";

function App() {
  const [users, setUsers] = useState<User[]>([]);

  const handleAddUser = (name: string, email: string, age: number) => {
    setUsers((prevUsers) => {
      const newUsers: User = {
        id: crypto.randomUUID(),
        name,
        email,
        age,
      };
      return [...prevUsers, newUsers];
    });
  };

  const handleDeleteUser = (id: string) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };
  console.log(users);

  return (
    <div>
      <AddUser handleAddUser={handleAddUser} />
      <hr />
      <UserList users={users} handleDeleteUser={handleDeleteUser} />
    </div>
  );
}

export default App;

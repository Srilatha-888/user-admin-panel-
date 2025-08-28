import React, { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import { User } from "./types/user";

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string>('');

  const addUser = (userData: Omit<User, 'id'>) => {
    // Check if user with same email already exists
    const userExists = users.some(
      existingUser => existingUser.email.toLowerCase() === userData.email.toLowerCase()
    );

    if (userExists) {
      setError('A user with this email already exists!');
      return;
    }
    
    const newUser: User = {
      ...userData,
      id: Date.now(),
    };
    
    setUsers(prev => [...prev, newUser]);
    setError(''); // Clear any previous errors on successful add
  };

  const deleteUser = (id: number) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  return (
    <div className="container">
      <h1>React TypeScript User App</h1>
      <UserForm 
        onAdd={addUser} 
        error={error}
        onErrorClear={() => setError('')}
      />
      <UserList users={users} onDelete={deleteUser} />
    </div>
  );
};

export default App;

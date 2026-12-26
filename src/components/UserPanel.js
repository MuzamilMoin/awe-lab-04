import React from 'react';
import Card from './Card';
import { useUser } from '../context/UserContext';

function UserPanel() {
  const { loggedIn, setLoggedIn, user, error } = useUser();

  return (
    <Card title="User (Context API and useEffect)">
      {!loggedIn && <p className="user">You are logged out.</p>}
      {loggedIn && error && <p className="user">{error}</p>}
      {loggedIn && !error && !user && <p className="user">Loading user...</p>}
      {loggedIn && user && <p className="user">Welcome, <strong>{user.name}</strong> ({user.email})</p>}
      <button className="login" onClick={() => setLoggedIn(!loggedIn)}>
        {loggedIn ? 'Logout' : 'Login'}
      </button>
    </Card>
  );
}

export default UserPanel;

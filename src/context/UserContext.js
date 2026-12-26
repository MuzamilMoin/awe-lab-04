import React, { createContext, useContext, useEffect, useState } from 'react';
import useLocalStorage from '../useLocalStorage';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [loggedIn, setLoggedIn] = useLocalStorage('loggedIn', false);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  // Load the users once, when the app starts.
  useEffect(() => {
    const controller = new AbortController();
    fetch('https://jsonplaceholder.typicode.com/users', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Server answered with ${response.status}`);
        return response.json();
      })
      .then(setUsers)
      .catch((problem) => {
        if (problem.name !== 'AbortError') setError('The user data could not be loaded.');
      });
    return () => controller.abort();
  }, []);

  const user = users.length > 0 ? users[0] : null;
  return (
    <UserContext.Provider value={{ loggedIn, setLoggedIn, user, error }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);

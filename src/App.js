import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import { UserProvider } from './context/UserContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import UserPanel from './components/UserPanel';
import CounterPanel from './components/CounterPanel';
import HookCounter from './components/HookCounter';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <UserProvider>
          <Layout title="State Management: Hooks, Context API and Redux">
            <UserPanel />
            <CounterPanel />
            <HookCounter />
          </Layout>
        </UserProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;

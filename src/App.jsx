import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import axios from 'axios';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CreateVignette from './pages/CreateVignette';
import Vignettes from './pages/Vignettes';
import Settings from './pages/Settings';

/**
 * Main React component for the Vignette application.
 * Handles routing, authentication, and global state management.
 */
const App = () => {
  const { isLoading, error, isAuthenticated, loginWithRedirect, logout } = useAuth0();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (isAuthenticated) {
        try {
          const { data } = await axios.get('/api/users/me');
          setUser(data);
        } catch (err) {
          console.error('Error fetching user data:', err);
        }
      }
    };

    fetchUserData();
  }, [isAuthenticated]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Oops... {error.message}</div>;
  }

  return (
    <Router>
      <div className="min-h-screen bg-noxen-gray-100 text-noxen-gray-800 font-inter">
        <Navbar user={user} onLogout={logout} />
        <Toaster />

        <Switch>
          <Route path="/create">
            <CreateVignette user={user} />
          </Route>
          <Route path="/vignettes">
            <Vignettes user={user} />
          </Route>
          <Route path="/settings">
            <Settings user={user} />
          </Route>
          <Route path="/">
            <Dashboard user={user} />
          </Route>
        </Switch>
      </div>
    </Router>
  );
};

export default App;
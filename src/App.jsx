import { useEffect, useState } from "react";
import Login from "./components/Login.jsx";
import Translator from "./components/Translator.jsx";

const SESSION_KEY = "rlt_user";

export default function App() {
  const [user, setUser] = useState(null);

  // Restore a prior session so a page refresh doesn't log the user out.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {
      /* ignore */
    }
  }, []);

  const handleEnter = (u) => {
    setUser(u);
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    } catch {
      /* ignore */
    }
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
  };

  if (!user) return <Login onEnter={handleEnter} />;
  return <Translator user={user} onLogout={handleLogout} />;
}

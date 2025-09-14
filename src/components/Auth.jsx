import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Load user from localStorage if available
    const user_id = localStorage.getItem("user_id");
    const name = localStorage.getItem("name");
    if (user_id && name) {
      setUser({ user_id, name });
    }
  }, []);

  // ✅ login expects an object
  const login = ({ user_id, name }) => {
    localStorage.setItem("user_id", String(user_id));
    localStorage.setItem("name", name);
    setUser({ user_id: String(user_id), name });
  };

  const logout = () => {
    localStorage.removeItem("user_id");
    localStorage.removeItem("name");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ✅ Custom hook for easy usage
export function useAuth() {
  return useContext(AuthContext);
}
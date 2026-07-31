import { createContext, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {

  let storedUser = null;

  try {
    const user = localStorage.getItem("user");

    storedUser =
      user && user !== "undefined"
        ? JSON.parse(user)
        : null;

  } catch (err) {
    storedUser = null;
  }

  const [user, setUser] = useState(storedUser);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
import { createContext, useEffect, useContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [access, setAccess] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedAccess = localStorage.getItem("access");
        const storedUser = localStorage.getItem("user");
        if (storedAccess) {
            setAccess(storedAccess);
            setUser(storedUser ? JSON.parse(storedUser) : null);
        }

        setLoading(false);
    }, []);

    const login = (accessToken, userData) => {
        localStorage.setItem("access", accessToken);
        localStorage.setItem("user", JSON.stringify(userData));

        setAccess(accessToken);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("user");

        setAccess(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, access, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import API from "../api/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    // Get saved user when app starts
    const [user, setUser] = useState(() => {

        const savedUser =
            localStorage.getItem("currentUser");

        return savedUser
            ? JSON.parse(savedUser)
            : null;
    });


    // Save user whenever user changes
    useEffect(() => {

        if (user) {

            localStorage.setItem(
                "currentUser",
                JSON.stringify(user)
            );

        } else {

            localStorage.removeItem("currentUser");

        }

    }, [user]);


    // =========================
    // REGISTER
    // =========================

    const register = async ({
        name,
        email,
        password
    }) => {

        try {

            const response = await API.post(
                "/users/register",
                {
                    name,
                    email,
                    password
                }
            );

            console.log(
                "Register response:",
                response.data
            );

            return {
                success: true,
                message: "Registration successful."
            };

        } catch (error) {

            console.error(
                "Register error:",
                error
            );

            return {
                success: false,
                message:
                    error.response?.data ||
                    "Unable to register."
            };
        }
    };


    // =========================
    // LOGIN
    // =========================

    const login = async (
        email,
        password
    ) => {

        try {

            const response = await API.post(
                "/users/login",
                {
                    email,
                    password
                }
            );

            console.log(
                "Login response:",
                response.data
            );


            // Get JWT
            const token =
                response.data.token;


            if (!token) {

                return {
                    success: false,
                    message:
                        "Token not received from backend."
                };
            }


            // Save JWT
            localStorage.setItem(
                "token",
                token
            );


            // Create logged-in user
            const loggedInUser = {

                id: response.data.userId || response.data.id,

                name: response.data.name,

                email: response.data.email,

                role: response.data.role

            };

            console.log("Logged in user:", loggedInUser);
            console.log("User ID:", loggedInUser.id);


            // Update React state
            setUser(loggedInUser);


            return {

    success: true,

    message: "Login successful.",

    user: loggedInUser

};

        } catch (error) {

            console.error(
                "Login error:",
                error
            );

            return {

                success: false,

                message:
                    error.response?.data ||
                    "Invalid email or password."

            };
        }
    };


    // =========================
    // LOGOUT
    // =========================

    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem(
            "currentUser"
        );

        setUser(null);

    };


    return (

        <AuthContext.Provider
            value={{

                user,

                register,

                login,

                logout,

                isAuthenticated: !!user

            }}
        >

            {children}

        </AuthContext.Provider>

    );
}


export function useAuth() {

    return useContext(AuthContext);

}
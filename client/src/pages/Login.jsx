import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            setMessage("Login successful!");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Smart Study Planner</h1>
                <p>Welcome back! Continue your learning journey.</p>
            </header>

            <main className="dashboard-content">
                <section className="dashboard-card">
                    <h2>Login</h2>

                    <form onSubmit={handleLogin}>
                        <input
                            type="email"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button type="submit">
                            Login
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/")}
                        >
                            Create New Account
                        </button>
                    </form>

                    <p>{message}</p>
                </section>
            </main>
        </div>
    );
}

export default Login;
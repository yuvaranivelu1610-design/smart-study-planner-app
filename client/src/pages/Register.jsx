
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/auth/register", {
                name,
                email,
                password
            });

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Registration failed"
            );
        }
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Smart Study Planner</h1>
                <p>Start planning your learning journey today.</p>
            </header>

            <main className="dashboard-content">
                <section className="dashboard-card">
                    <h2>Create Account</h2>

                    <form onSubmit={handleRegister}>
                        <input
                            type="text"
                            placeholder="Enter Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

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
                            Register
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/login")}
                        >
                            Already have an account? Login
                        </button>
                    </form>

                    <p>{message}</p>
                </section>
            </main>
        </div>
    );
}

export default Register;

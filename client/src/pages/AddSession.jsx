
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AddSession() {
    const [subject, setSubject] = useState("");
    const [topic, setTopic] = useState("");
    const [studyDate, setStudyDate] = useState("");
    const [duration, setDuration] = useState("");
    const [reminderTime, setReminderTime] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/sessions",
                {
                    subject,
                    topic,
                    studyDate,
                    duration: Number(duration),
                    reminderTime
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Failed to add session"
            );
        }
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Smart Study Planner</h1>
                <p>Create and manage your study sessions</p>
            </header>

            <main className="dashboard-content">
                <section className="dashboard-card">
                    <h2>Add Study Session</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Enter Subject"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            required
                        />

                        <input
                            type="text"
                            placeholder="Enter Topic"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            required
                        />

                        <input
                            type="date"
                            value={studyDate}
                            onChange={(e) => setStudyDate(e.target.value)}
                            required
                        />

                        <input
                            type="number"
                            placeholder="Duration in minutes"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            min="1"
                            required
                        />

                        <input
                            type="time"
                            value={reminderTime}
                            onChange={(e) => setReminderTime(e.target.value)}
                            required
                        />

                        <button type="submit">
                            Save Study Session
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/dashboard")}
                        >
                            Back to Dashboard
                        </button>
                    </form>

                    <p>{message}</p>
                </section>
            </main>
        </div>
    );
}

export default AddSession;

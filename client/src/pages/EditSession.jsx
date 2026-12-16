import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

function EditSession() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [subject, setSubject] = useState("");
    const [topic, setTopic] = useState("");
    const [studyDate, setStudyDate] = useState("");
    const [duration, setDuration] = useState("");
    const [reminderTime, setReminderTime] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchSession = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/sessions", {
                    headers: {
                        Authorization: token
                    }
                });

                const session = response.data.data.find(
                    (item) => item._id === id
                );

                if (!session) {
                    setMessage("Study session not found");
                    return;
                }

                setSubject(session.subject);
                setTopic(session.topic);
                setStudyDate(session.studyDate.split("T")[0]);
                setDuration(session.duration);
                setReminderTime(session.reminderTime);

            } catch (error) {
                setMessage("Unable to load study session");
            }
        };

        fetchSession();
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.patch(
                `/sessions/${id}`,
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

            setMessage(response.data.message || "Session updated successfully");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Failed to update study session"
            );
        }
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Smart Study Planner</h1>
                <p>Update your study session details</p>
            </header>

            <main className="dashboard-content">
                <section className="dashboard-card">
                    <h2>Edit Study Session</h2>

                    <form onSubmit={handleUpdate}>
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
                            Update Study Session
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

export default EditSession;
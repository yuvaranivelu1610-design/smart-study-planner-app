
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Dashboard() {
    const navigate = useNavigate();

    const [sessions, setSessions] = useState([]);
    const [progress, setProgress] = useState({});
    const [reminders, setReminders] = useState({
        dueNow: [],
        overdue: []
    });

    const token = localStorage.getItem("token");

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    // Mark session as completed
    const handleComplete = async (id) => {
        try {
            await API.patch(
                `/sessions/${id}`,
                { status: "Completed" },
                { headers: { Authorization: token } }
            );

            window.location.reload();
        } catch (error) {
            console.log("Update Error:", error.response?.data || error.message);
        }
    };

    // Delete session
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this session?")) {
            return;
        }

        try {
            await API.delete(`/sessions/${id}`, {
                headers: { Authorization: token }
            });

            window.location.reload();
        } catch (error) {
            console.log("Delete Error:", error.response?.data || error.message);
        }
    };

    // Fetch dashboard data
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const config = {
                    headers: { Authorization: token }
                };

                const sessionResponse = await API.get("/sessions", config);
                setSessions(sessionResponse.data.data);

                const progressResponse = await API.get(
                    "/sessions/progress/daily",
                    config
                );
                setProgress(progressResponse.data);

                const reminderResponse = await API.get(
                    "/sessions/reminders",
                    config
                );
                setReminders(reminderResponse.data);

            } catch (error) {
                console.log(
                    "Dashboard Error:",
                    error.response?.data || error.message
                );
            }
        };

        if (token) {
            fetchDashboardData();
        } else {
            navigate("/login");
        }
    }, [token]);

    return (
        <div className="dashboard">

            <header className="dashboard-header">
                <h1>Smart Study Planner</h1>
                <p>Plan your learning. Track your progress.</p>
            </header>

            <main className="dashboard-content">

                <div className="dashboard-title">
                    <h2>Dashboard</h2>

                    <div>
                        <button onClick={() => navigate("/add-session")}>
                            + Add Study Session
                        </button>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                </div>

                {/* Study Sessions */}
                <section className="dashboard-card">
                    <h3>My Study Sessions</h3>

                    {sessions.length === 0 ? (
                        <p>No study sessions yet.</p>
                    ) : (
                        <div className="session-grid">
                            {sessions.map((session) => (
                                <div className="session-card" key={session._id}>
                                    <h4>{session.subject}</h4>

                                    <p>Topic: {session.topic}</p>

                                    <p>
                                        Date: {new Date(session.studyDate).toLocaleDateString()}
                                    </p>

                                    <p>Duration: {session.duration} minutes</p>

                                    <p>
                                        Status: <strong>{session.status}</strong>
                                    </p>

                                    <div className="session-actions">
                                        {session.status === "Pending" && (
                                            <button
                                                onClick={() => handleComplete(session._id)}
                                            >
                                                Mark as Completed
                                            </button>
                                        )}

                                        <button
                                            onClick={() => navigate(`/edit-session/${session._id}`)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() => handleDelete(session._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Daily Progress */}
                <section className="dashboard-card">
                    <h3>Daily Progress</h3>

                    <div className="progress-grid">
                        <div className="progress-item">
                            <h4>Total Sessions</h4>
                            <p>{progress.totalSessions || 0}</p>
                        </div>

                        <div className="progress-item">
                            <h4>Completed</h4>
                            <p>{progress.completedSessions || 0}</p>
                        </div>

                        <div className="progress-item">
                            <h4>Pending</h4>
                            <p>{progress.pendingSessions || 0}</p>
                        </div>

                        <div className="progress-item">
                            <h4>Total Duration</h4>
                            <p>{progress.totalDuration || 0} minutes</p>
                        </div>
                    </div>
                </section>

                {/* Reminders */}
                <section className="dashboard-card">
                    <h3>Reminders</h3>

                    <div className="progress-grid">
                        <div className="progress-item">
                            <h4>Due Now</h4>
                            <p>{reminders.dueNow.length}</p>
                        </div>

                        <div className="progress-item">
                            <h4>Overdue</h4>
                            <p>{reminders.overdue.length}</p>
                        </div>
                    </div>
                </section>

            </main>
        </div>
    );
}

export default Dashboard;

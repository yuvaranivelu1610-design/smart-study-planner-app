
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddSession from "./pages/AddSession";
import EditSession from "./pages/EditSession";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/add-session" element={<AddSession />} />
                <Route path="/edit-session/:id" element={<EditSession />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

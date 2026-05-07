import { useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

export default function Login() {
    const [formData, setFormData] = useState({
        login: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Update input values
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    // check id is loged in :
    if (localStorage.getItem("token")) {
        return (<Navigate to="/addClient" replace={true}></Navigate>);
    }

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {

            const response = await axios.post(
                "http://localhost:5050/login",
                JSON.stringify(formData), {
                headers: { "Content-Type": "application/json" }
            })

            const data = await response.data;

            if (data.success) {
                localStorage.setItem("token", data.token);
                return (<Navigate to="/addClient" replace={true}></Navigate>);
            }
            setMessage(data.message);

        } catch (error) {
            setMessage(error.message);
        }

        setLoading(false);
    };

    return (
        <div style={styles.container}>
            <form style={styles.form} onSubmit={handleSubmit}>
                <h2 style={styles.title}>Admin Login</h2>
                
                <input
                    type="text"
                    name="login"
                    placeholder="Login"
                    value={formData.login}
                    onChange={handleChange}
                    style={styles.input}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    style={styles.input}
                />

                <button type="submit" style={styles.button}>
                    {loading ? "Loading..." : "Login"}
                </button>

                {message && <p style={styles.message}>{message}</p>}
            </form>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#111"
    },
    form: {
        width: "350px",
        padding: "30px",
        background: "#1e1e1e",
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        gap: "15px"
    },
    title: {
        color: "#fff",
        textAlign: "center"
    },
    input: {
        padding: "12px",
        borderRadius: "6px",
        border: "1px solid #333",
        outline: "none"
    },
    button: {
        padding: "12px",
        border: "none",
        background: "#0d6efd",
        color: "#fff",
        borderRadius: "6px",
        cursor: "pointer"
    },
    message: {
        color: "#fff",
        textAlign: "center"
    }
};
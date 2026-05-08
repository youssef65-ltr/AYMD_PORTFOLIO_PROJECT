import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/ClientsControle.css";

export default function ClientsControle() {
    const [clients, setClients] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5050/clients").then((e) => {
            if (e.data.success) {
                setClients(e.data.clients);
            } else {
                console.log(e.data.message);
            }
        });
    }, []);

    return (
        <section id="clientsControle">
           
            <div className="cc-header">
                <p className="cc-sub">{clients.length} record{clients.length !== 1 ? "s" : ""} found</p>
                <Link to="/addClient" className="cc-addClient">add client</Link>
            </div>
            <div className="cc-table-wrap">
                <table className="cc-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Image</th>
                            <th>Project</th>
                            <th>Entreprise</th>
                            <th>Description</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clients.map((elem, i) => (
                            <tr key={i}>
                                <td className="cc-id">{elem._id}</td>
                                <td>
                                    <img
                                        src={"http://localhost:5050/uploads/" + elem.image}
                                        alt={elem.ProjectName}
                                        className="cc-img"
                                    />
                                </td>
                                <td className="cc-bold">{elem.ProjectName}</td>
                                <td>
                                    <span className="cc-badge">{elem.entrepriseName}</span>
                                </td>
                                <td className="cc-desc">{elem.discription}</td>
                                <td className="cc-mono">{elem.phone}</td>
                                <td className="cc-mono">{elem.email}</td>
                                <td>
                                    <div className="cc-actions">
                                        <button className="cc-btn-delete">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
                                            </svg>
                                            Delete
                                        </button>
                                        <button className="cc-btn-update">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                            </svg>
                                            Update
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
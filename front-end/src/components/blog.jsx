import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/blog.css";

export default function Blog() {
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
    <section id="blogSection">
      <div className="blog-header">
        <span className="blog-tag">Clients</span>
        <h1 className="blog-title">Our Projects</h1>
        <p className="blog-sub">{clients.length} project{clients.length !== 1 ? "s" : ""} found</p>
      </div>

      <div className="clients-list">
        {clients.map((elem, i) => (
          <article className="client-card" key={i}>
            <div className="client-img-wrap">
              <img
                src={"http://localhost:5050/uploads/" + elem.image}
                alt={elem.ProjectName}
                className="client-img"
              />
              <div className="client-img-overlay" />
            </div>

            <div className="client-body">
              <div className="client-top">
                <span className="client-badge">{elem.entrepriseName}</span>
              </div>

              <h2 className="client-name">{elem.ProjectName}</h2>
              <p className="client-desc">{elem.discription}</p>

              <div className="client-footer">
                <div className="client-contact">
                  <span className="contact-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.64A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.9v2.02z"/>
                    </svg>
                    {elem.phone}
                  </span>
                  <span className="contact-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                    {elem.email}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Blog() {

    const [clients , setClients] = useState([]);

    useEffect( () => {
        axios.get("http://localhost:5050/clients").then((e) => {
            if (e.data.success) {
                setClients(e.data.clients)
            }else {
                console.log(e.data.message)
            }
        })
    } , [])
    return (
        <section id="blogSection">
            {clients.map((elem) => 
                <div className="client">
                    <img src={"http://localhost:5050/uploads/"+elem.image} alt={elem.image}/>
                    <li>{elem.ProjectName}</li>
                    <li>{elem.entrepriseName}</li>
                    <li>{elem.discription}</li>
                    <li>{elem.phone}</li>
                    <li>{elem.email}</li>
                </div>
            )}
        </section>
    )
}
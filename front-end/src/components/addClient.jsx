
import React, { useState } from "react";
import axios from "axios";
import {useNavigate } from "react-router-dom"
import "../styles/addClient.css"

export default function AddClient() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    ProjectName: "",
    entrepriseName: "",
    discription: "",
    phone: "",
    email: "",
    image: null,
  });
  const [message , setMessage] = useState("")

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("ProjectName", formData.ProjectName);
    data.append("entrepriseName", formData.entrepriseName);
    data.append("discription", formData.discription);
    data.append("phone", formData.phone);
    data.append("email", formData.email);
    data.append("image", formData.image);

    setMessage("Sending FormData...");
    try {
        await axios.post("http://localhost:5050/clients" , data , {headers : {"Content-Type":"multipart/form-data"}}).then((e) => {
          setMessage(e.data.message) 
        })
    }catch (err) {
        setMessage(err.message)
    }
  
  };

  return (
    <section id="addClientSection">
      <button className="return" onClick={()=> navigate(-1)}>Go Back</button>
      <form onSubmit={handleSubmit} encType="multipart/form-data" id="addClientForm">
        <div>
          <label>Project Name</label>
          <input
            type="text"
            name="ProjectName"
            value={formData.ProjectName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Entreprise Name</label>
          <input
            type="text"
            name="entrepriseName"
            value={formData.entrepriseName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            name="discription"
            value={formData.discription}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Phone</label>
          <input
            type="number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            required
          />
        </div>
        {message !== "" && <h1>{message}</h1>}
        <button type="submit">Add Client</button>
      </form>
    </section>
  );
}
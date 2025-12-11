import React, { useState } from "react";
import "./call.css";

function Call() {
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      alert("Please fill all the fields!");
      return;
    }

    alert("Thank you! Your message has been submitted.");
  };
   

  return (
   
      <div className="details" id="contacts">

        <h2 className="para1">CONTACT DETAILS</h2>

       <div className="content">
          <p>princys919@gmail.com</p>
          <p>Feel free to contact me if any enquiries or questions</p>
        

        <input 
          type="text" 
          placeholder="Name" 
          className="form-control input-box"
          onChange={(e) => setName(e.target.value)}
        />

        <input 
          type="email" 
          placeholder="Email Address" 
          className="form-control input-box"
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Message"
          className="form-control input-box"
          onChange={(e) => setMessage(e.target.value)}
          rows="4"
        ></textarea>

        <button className="btn btn-primary submit-btn"onClick={handleSubmit} >
          Submit
        </button>
</div>
</div>
     
      
    
  );
}

export default Call;

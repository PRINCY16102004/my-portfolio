import React from 'react'
import './Contact.css'
import girlImg from "../assets/girl.png"; 
import { FaMousePointer } from "react-icons/fa";
import { FaServer } from "react-icons/fa";
import { FaPalette } from "react-icons/fa";



function Contact() {
  return (
    <>
    <section className="about-section" id="about">
      <h1 className="about-title">ABOUT</h1>

      <div className="about-container">
        {/* Left Illustration */}
        <div className="about-left">
          <img  src={girlImg} alt="girl working" className="about-img" />
        </div>

        {/* Right Cards */}
        <div className="about-right">

          {/* Card 1 */}
          <div className="about-card">
            <FaMousePointer className="about-icon" />
            <div>
              <h2>Frontend Developer</h2>
              <p>
                I'm a front-end developer with experience in building responsive
                and optimized sites.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="about-card">
            <FaServer  className="about-icon" />
            <div>
              <h2>Backend Developer</h2>
              <p>
                I have experience developing fast and optimized backend systems
                and APIs.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="about-card">
            <FaPalette  className="about-icon" />
            <div>
              <h2>UI Designer</h2>
              <p>
                I have designed multiple landing pages and created design
                systems as well.
              </p>
            </div>
          </div>
          <div className="about-card">
            <FaPalette  className="about-icon" />
            <div>
              <h2>FullStack Developer</h2>
              <p>
                I have designed a fullStack project.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
      
 

      
    </>
  )
}

export default Contact

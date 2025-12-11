import React from 'react'
 import sectionImg from '../assets/princys.jpeg';




function Header() {
  return (
   <>
   <section className='section'>
    <nav className="navbar">
        <h2 className='logo'>Portfolio</h2>
        <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#experience">Languages Known</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contacts">Contact</a></li>
        
            
        </ul>
    </nav>

    <div className='content'>
        <div className='text'>
            <h1>Hi, I'm <span className='para'>Princy S</span></h1>
            <p>
            I'm a full-stack developer Intern at Luminar Technolab Kochi,Kerala.
            <br/>
            Reach out if you'd like to learn more!
             </p>
             
            <button className="btn" onClick={() => window.open('/Princy.pdf', '_blank')}>View Resume</button>
           
            
            
         
        </div>


<div className="image-container">
  <img src={sectionImg} alt="profile" />
</div>
    </div>

   </section>


   

  
   </>
  )
}

export default Header

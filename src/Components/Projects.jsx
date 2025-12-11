import React from "react";
 import './projects.css'; 

 

function Projects() {
  return (
    <>
      <section className="projects-section" id="projects">
        <h1 className="projects-title">PROJECTS</h1>

        <div className="container mt-5">
          <div className="row g-4">

            {/* CARD 1 */}
            <div className="col-md-4">
              <div className="card project-card shadow">
                <img
                  height="250px"
                  src="https://tse3.mm.bing.net/th/id/OIP.nCxfFi1U4oZY-7r8G2UVywHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3"
                  className="card-img-top"
                  alt="img1"
                />
                <div className="card-body">
                  <h5 className="card-title">DECORATION BOOKING APP</h5>
                  <p className="card-text">
                    A complete decoration booking website with cart, login, register,signup.creating using React.js
                  </p>
                </div>
                <div className="card-footer text-center">

                  <button className="btn btn-primary w-50" onClick={()=> window.open("https://elegant-medovik-124241.netlify.app/")}>SHOW</button>
                </div>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="col-md-4">
              <div className="card project-card shadow">
                <img
                  height="250px"
                  src="https://tse3.mm.bing.net/th/id/OIP.nCxfFi1U4oZY-7r8G2UVywHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3"
                  className="card-img-top"
                  alt="img2"
                />
                <div className="card-body">
                  <h5 className="card-title">SMART WALLET</h5>
                  <p className="card-text">
                   a Smart Wallet to calculate to add income and add expense  with time date and can see a pie chart of it.
                  </p>
                </div>
                <div className="card-footer text-center">
                  <button className="btn btn-primary w-50" onClick={()=> window.open("https://rad-horse-5ce381.netlify.app/")}>SHOW</button>
                </div>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="col-md-4">
              <div className="card project-card shadow">
                <img
                  height="250px"
                  src="https://tse3.mm.bing.net/th/id/OIP.nCxfFi1U4oZY-7r8G2UVywHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3"
                  className="card-img-top"
                  alt="img3"
                />
                <div className="card-body">
                  <h5 className="card-title">WEATHER APP</h5>
                  <p className="card-text">
                   An App for checking the weather in celsius temperature and its condition.
                  </p>
                </div>
                <div className="card-footer text-center">
                  
                  <button className="btn btn-primary w-50" onClick={() => window.open("https://lively-panda-dc1177.netlify.app/")}>SHOW</button>
                 
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Projects;

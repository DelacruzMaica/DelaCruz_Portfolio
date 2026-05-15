function Projects(){
    const cardStyle =
    "card h-100 shadow-sm border-0 project-card";

    const sectionTitle =
    "text-center text-white bg-dark py-3 mt-4 mb-3 rounded";
    
    return(
         <div className="container py-5">


      <div className="text-center mb-5">
        <h2 className="fw-bold">My Projects</h2>
        <p className="text-muted">First Grading to Finals Compilation</p>
      </div>

 
      <div className={sectionTitle}>
        <h4 className="m-0">First Grading</h4>
      </div>

      <div className="row g-4 justify-content-center">

        <div className="col-md-8 col-lg-5">
          <div className={cardStyle}>
            <div className="card-body d-flex flex-column">
              <h5 className="fw-bold">Project 1 : Personal Information System</h5>
              <p className="text-muted">
                A React project where personal information is displayed and managed.
              </p>
              <a
                href="https://delacruzmaica.github.io/FG_LAB2_DelaCruz/"
                target="_blank"
                className="btn btn-dark mt-auto"
              >
                View Project
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-8 col-lg-5">
          <div className={cardStyle}>
            <div className="card-body d-flex flex-column">
              <h5 className="fw-bold">Project 2 : Student Information System</h5>
              <p className="text-muted">
                Add and delete student records using React state management.
              </p>
              <a
                href="https://delacruzmaica.github.io/FG_LAB3_DelaCruz/"
                target="_blank"
                className="btn btn-dark mt-auto"
              >
                View Project
              </a>
            </div>
          </div>
        </div>
      </div>

 
      <div className={sectionTitle}>
        <h4 className="m-0">Midterms</h4>
      </div>

      <div className="row g-4 justify-content-center">

        <div className="col-md-8 col-lg-4">
          <div className={cardStyle}>
            <div className="card-body d-flex flex-column">
              <h5 className="fw-bold">Project 1 : Student Feedback Exercise</h5>
              <p className="text-muted">Controlled and uncontrolled form handling.</p>
              <a href="https://delacruzmaica.github.io/MG_LAB3_DelaCruz/" target="_blank" className="btn btn-dark mt-auto">
                View Project
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-8 col-lg-4">
          <div className={cardStyle}>
            <div className="card-body d-flex flex-column">
              <h5 className="fw-bold">Project 2 : University Event Dashboard</h5>
              <p className="text-muted">Event registration and listings system.</p>
              <a href="https://delacruzmaica.github.io/MG_LAB4_DelaCruz/" target="_blank" className="btn btn-dark mt-auto">
                View Project
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-8 col-lg-4">
          <div className={cardStyle}>
            <div className="card-body d-flex flex-column">
              <h5 className="fw-bold">Project 3 :UB Techsmart</h5>
              <p className="text-muted">
                Course listing platform for tech education programs.
              </p>
              <a href="https://delacruzmaica.github.io/MG_LAB5_DelaCruz/" target="_blank" className="btn btn-dark mt-auto">
                View Project
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* FINALS */}
      <div className={sectionTitle}>
        <h4 className="m-0">Finals</h4>
      </div>

      <div className="row g-4 justify-content-center">

        <div className="col-md-8 col-lg-5">
          <div className={cardStyle}>
            <div className="card-body d-flex flex-column">
              <h5 className="fw-bold">Project 1 : Student Feedback Form</h5>
              <p className="text-muted">
                Feedback system with database storage integration.
              </p>
              <a href="https://delacruzmaica.github.io/FINALS_LAB1_DelaCruz/" target="_blank" className="btn btn-dark mt-auto">
                View Project
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-8 col-lg-5">
          <div className={cardStyle}>
            <div className="card-body d-flex flex-column">
              <h5 className="fw-bold">Project 2 : City Issue Managemnt</h5>
              <p className="text-muted">
                A system for Reporting City Issue Management.
              </p>
              <a href="https://city-issues.github.io/city-issues/" target="_blank" className="btn btn-dark mt-auto">
                View Project
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* OPTIONAL STYLE */}
      <style>{`
        .project-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          border-radius: 12px;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.15);
        }
      `}</style>

    </div>

    );
}
export default Projects;
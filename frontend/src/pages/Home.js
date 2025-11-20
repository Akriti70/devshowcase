import { useEffect, useState } from "react";
import API from "../api/api";

export default function Home() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await API.get("/projects");
        console.log("PROJECTS DATA:", data); // Debug
        setProjects(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProjects();
  }, []);

  return (
    <>
      <style>{`
        .home-section {
          padding: 40px 20px;
          background-color: #1d1d1d;
          min-height: 100vh;
          color: white;
          font-family: Arial, sans-serif;
        }

        .home-title {
          text-align: center;
          font-size: 36px;
          font-weight: bold;
          margin-bottom: 40px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          max-width: 1200px;
          margin: auto;
        }

        .project-card {
          background: #2c2c2c;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 25px rgba(0,0,0,0.5);
        }

        .project-image {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .project-content {
          padding: 15px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .project-title {
          font-size: 20px;
          font-weight: bold;
          margin-bottom: 8px;
        }

        .project-description {
          color: #ccc;
          flex: 1;
          margin-bottom: 8px;
        }

        .project-tech {
          font-size: 14px;
          color: #999;
          margin-bottom: 12px;
        }

        .project-links {
          display: flex;
          gap: 10px;
        }

        .project-link {
          color: #facc15;
          text-decoration: none;
          font-weight: 500;
        }

        .project-link:hover {
          text-decoration: underline;
        }

        .no-projects {
          text-align: center;
          color: #aaa;
          margin-top: 20px;
        }
      `}</style>

      <section className="home-section">
        <h1 className="home-title">My Projects</h1>

        {projects.length === 0 ? (
          <p className="no-projects">No projects found.</p>
        ) : (
          <div className="projects-grid">
            {projects.map((p) => (
              <div key={p._id} className="project-card">
                <img src={p.image} alt={p.title} className="project-image" />
                <div className="project-content">
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-description">{p.description}</p>
                  {p.techStack && (
                    <p className="project-tech">
                      <strong>Tech:</strong> {p.techStack.join(", ")}
                    </p>
                  )}
                  <div className="project-links">
                    {p.githubLink && (
                      <a
                        href={p.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        GitHub
                      </a>
                    )}
                    {p.liveLink && (
                      <a
                        href={p.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

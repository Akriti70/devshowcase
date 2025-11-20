import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/api";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await API.get("/projects");
        console.log("PROJECTS DATA:", data); // Debug: see the data in console
        setProjects(data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading)
    return (
      <p style={{ textAlign: "center", marginTop: "40px", color: "#666" }}>
        Loading projects...
      </p>
    );

  if (projects.length === 0)
    return (
      <p style={{ textAlign: "center", marginTop: "40px", color: "#666" }}>
        No projects found.
      </p>
    );

  return (
    <>
      <style>{`
        .projects-container {
          padding: 60px 20px;
          background: #f5f5f5;
          min-height: 100vh;
          font-family: Arial, sans-serif;
        }

        .projects-title {
          text-align: center;
          font-size: 36px;
          font-weight: bold;
          margin-bottom: 50px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
          max-width: 1200px;
          margin: auto;
        }

        .project-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 25px rgba(0,0,0,0.2);
        }

        .project-image {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .project-content {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .project-title {
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .project-description {
          color: #555;
          flex: 1;
          margin-bottom: 10px;
        }

        .project-tech {
          font-size: 14px;
          color: #777;
          margin-bottom: 15px;
        }

        .project-links {
          display: flex;
          gap: 15px;
          margin-top: auto;
        }

        .project-link {
          color: #4f46e5;
          text-decoration: none;
          font-weight: 500;
        }

        .project-link:hover {
          text-decoration: underline;
        }
      `}</style>

      <div className="projects-container">
        <h2 className="projects-title">My Projects</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <motion.div
              key={p._id}
              className="project-card"
              whileHover={{ y: -5, boxShadow: "0px 15px 25px rgba(0,0,0,0.2)" }}
            >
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
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

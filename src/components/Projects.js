import React, { useState }  from 'react';
import ProjectCard from './ProjectCard';
import '../styles/projects.css';

import decor from '../assets/projects/decor.png';
import music from '../assets/projects/music.png';
import Form from '../assets/projects/Form.png';
import Portfolio from '../assets/projects/Portfolio.png';
import Calculate from '../assets/projects/Calculate.png'; 
import Gsuf from '../assets/projects/Gsuf.png';

const Projects = () => {
    const projectsData = [
        {
        title: "Music Player",
        description: "A web-based music player application built using ReactJS that allows users to play, pause, and skip songs from a playlist.",  
        image: music,
        buttonLabel: "GitHub",
        buttonLink: "https://github.com/darshandhamecha153/Music"
        },

        {
        title: "Calculator",
        description: "A simple calculator application built using ReactJS that performs basic arithmetic operations with a user-friendly interface.",
        image:Calculate ,
        buttonLabel: "GitHub",
        buttonLink: "https://github.com/darshandhamecha153/Calculator"
        },

        {
        title: "Form Validation System",
        description: "A web application that allows users to fill out and submit forms with real-time validation and error handling.",
        image:Form, 
        buttonLabel: "GitHub",
        buttonLink: "https://github.com/darshandhamecha153/Form-Validation-System"
        },

        {
        title: "Decor Master",
        description: "A web application that allows users to browse and purchase home decor items with a user-friendly interface and secure payment options.",
        image: decor, 
        buttonLabel: "GitHub",
        buttonLink: "https://github.com/darshandhamecha153/decor-master"
        },
        
        {
        title: "Gsuf",
        description: "A web application that provides information about GSUF events, news, and resources for students and faculty members.",
        image: Gsuf,
        buttonLabel: "GitHub",
        buttonLink: "https://github.com/darshandhamecha153/Gsuf"
        },

        {
        title: "Portfolio",
        description: "A web application that provides information about my projects, skills, and contact information.",
        image: Portfolio,
        buttonLabel: "GitHub",
        buttonLink: "https://github.com/darshandhamecha153/Portfolio"
        },
    ];
      
    const [visibleProjects, setVisibleProjects] = useState(3);

    // const showMoreProjects = () => {
    //     setVisibleProjects(visibleProjects + 3);
    // };

    const showLessProjects = () => {
        setVisibleProjects(3);
    };

    const showAllProjects = () => {
        setVisibleProjects(projectsData.length);
      };


    return (
        <div>
          <div className='project-cards'>
            {projectsData.slice(0, visibleProjects).map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                image={project.image}
                buttonLabel={project.buttonLabel}
                buttonLink={project.buttonLink}
              />
            ))}
          </div>
          <div className='view-buttons'>
            {visibleProjects < projectsData.length ? (
              <button onClick={showAllProjects} className="view-more-button">
                Show All {projectsData.length} projects
              </button>
            ) : (
              <button onClick={showLessProjects} className="view-more-button">
                Show Less
              </button>
            )}
          </div>
        </div>
      );
}

export default Projects;
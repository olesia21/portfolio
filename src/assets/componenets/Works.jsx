import React from 'react'
import { projects } from "../../helpers/projectsList.jsx";
import Projects from './project/Projects.jsx';

export default function Works() {
  return (
    <>
    <div className="works__box container">
  


    
       <ul className="works">
        {projects.map((project,index) => {
        return (
         <Projects
          key={index}
          title={project.title} 
          img={project.img}
          link={project.link}
          />
        );
        })}
        </ul> 
 
      </div>
    </>
  )
}

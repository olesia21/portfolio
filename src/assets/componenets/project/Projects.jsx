
import React from 'react'

export default function Projects({ title, img , link}) {
    return (
      <li className="projects">
        <a
          href={link}
          
          className="projects__link"
        >
          <img
            src={img}
            alt={title}
            className="projects__img"
          />
  
          <div className="projects__overlay">
            {title}
          </div>
        </a>
      </li>
    );
  }

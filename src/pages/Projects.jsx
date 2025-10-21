import React from 'react'
import './Projects.css'

export default function Projects() {
  const projects = [
    {
      id: 1,
      name: 'Rate App',
      img: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
      github: 'https://github.com/bgdd2008/homework7',
      vercel: 'https://homework7-gilt-psi.vercel.app/',        
    },
    {
      id: 2,
      name: 'sneakers Website',
      img: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
      github: 'https://github.com/bgdd2008/sneakers',       
      vercel: 'https://sneakers-steel.vercel.app/',                 
    },
    {
      id: 3,
      name: 'React Todo App',
      img: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
      github: 'https://github.com/bgdd2008/todo',     
      vercel: 'https://todo-alpha-red.vercel.app/',                 
    },
    {
      id: 4,
      name: 'Guesser App',
      img: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
      github: 'https://github.com/bgdd2008/homework6',     
      vercel: 'https://homework6-zeta.vercel.app/',             
    }
  ]

  return (
    <div className="projects-container">
      <h1 className="page-title">Projects Page</h1>

      {projects.map((p) => (
        <div key={p.id} className="project-card">
          <img src={p.img} alt={p.name} className="project-img" />
          <div className="project-info">
            <h3>{p.name}</h3>
            <div className="links">
              <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={p.vercel} target="_blank" rel="noreferrer">Vercel</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

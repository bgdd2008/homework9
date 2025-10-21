import React from 'react'
import { Link } from 'react-router-dom'
import './Hobby.css'

export default function Hobby() {
  const hobbies = [
    { id: 1, name: 'Watching Movies' },
    { id: 2, name: 'Reading' },
    { id: 3, name: 'Reading Book' },
    { id: 4, name: 'Playing Guitar' },
    { id: 5, name: 'Making Homework' },
    { id: 6, name: 'Sleep' },
    { id: 7, name: 'Playing Card Games' },
  ]

  return (
    <div className="hobby-container">
      <h1 className="page-title">Hobby Page</h1>
      <div className="hobby-grid">
        {hobbies.map((hobby) => (
          <div className="hobby-card" key={hobby.id}>
            <h3>{hobby.name}</h3>
            <Link to={`/hobby/${hobby.id}`} className="show-more-btn">
              Show more
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

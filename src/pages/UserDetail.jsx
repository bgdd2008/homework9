import React from 'react'
import { useParams, Link } from 'react-router-dom'
import './HobbyDetails.css'

export default function HobbyDetails() {
  const {id} = useParams()

  const hobbyList = {
    1: { name: 'Watching Movies', desc: 'I enjoy watching movies during weekends and discovering new genres.' },
    2: { name: 'Reading', desc: 'I like reading interesting books and learning new things every day.' },
    3: { name: 'Reading Book', desc: 'Reading novels and adventure stories helps me relax.' },
    4: { name: 'Playing Guitar', desc: 'I practice guitar almost every evening, learning new songs.' },
    5: { name: 'Making Homework', desc: 'I take time to carefully complete my homework and improve my skills.' },
    6: { name: 'Sleep', desc: 'Sleep keeps me refreshed and ready for a new day!' },
    7: { name: 'Playing Card Games', desc: 'I enjoy card games with friends and family for fun challenges.' }
  }

  const hobby = hobbyList[id]

  if (!hobby)
    return <p>Hobby not found</p>

  return (
    <div className="hobby-details">
      <Link to="/hobby" className="back-btn">Back</Link>
      <h2>{hobby.name}</h2>
      <p>{hobby.desc}</p>
    </div>
  )
}

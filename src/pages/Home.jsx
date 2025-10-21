import React from 'react'
import './Home.css'
export default function Home() {
  return (
    <div className="home-container">
      <img
        src="https://media.istockphoto.com/id/1495088043/vector/user-profile-icon-avatar-or-person-icon-profile-picture-portrait-symbol-default-portrait.jpg?s=612x612&w=0&k=20&c=dhV2p1JwmloBTOaGAtaA3AW1KSnjsdMt7-U_3EZElZ0="
        alt="Profile"
        className="profile-img" />

      <div className="home-info">
        <p>
          Hello! I am Mariam . I live in Georgia, Tbilisi. I have one sister and two little brothers. I am the oldest sibling.
        </p>

        <div className="contact-info">
          <p>Contact info:597977705</p>
          <p>GitHub: github.com/bgdd2008</p>
          <p>Email: m.bagdava@gmail.com</p>
        </div>
      </div>
    </div>
  )
}

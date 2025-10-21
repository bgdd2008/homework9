import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'   

export default function Header() {
  const location = useLocation()

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Hobby', href: '/hobby' }
  ]

  return (
    <header className="header">
      <nav className="nav">
        <ul className="nav-list">
          {links.map((el) => (
            <li key={el.href}>
              <Link
                to={el.href}
                className={location.pathname === el.href ? 'active' : ''}
              >
                {el.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

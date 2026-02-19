import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Home, Activity, Info } from 'lucide-react'

const Navbar = () => {
    return (
        <nav className="glass-card" style={{
            marginBottom: '2rem',
            padding: '1rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderRadius: '1rem'
        }}>
            <Link to="/" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                textDecoration: 'none',
                color: 'white',
                fontWeight: '700',
                fontSize: '1.25rem'
            }}>
                <Heart className="heart-icon" fill="var(--secondary)" color="var(--secondary)" size={28} />
                <span>HeartAI</span>
            </Link>
            <div style={{ display: 'flex', gap: '2rem' }}>
                <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Home size={18} /> Home
                </NavLink>
                <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Info size={18} /> About Model
                </NavLink>
                <NavLink to="/predict" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Activity size={18} /> Prediction
                </NavLink>
            </div>
        </nav>
    )
}

export default Navbar

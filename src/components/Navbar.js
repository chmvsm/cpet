import React from 'react';
import { Heart, Menu, Search, User } from 'lucide-react';
import { theme } from '../theme';

const Navbar = () => {
    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 1000,
            padding: '20px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(26, 26, 46, 0.8)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            transition: 'all 0.4s ease'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                    background: theme.colors.gradientPrimary,
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: theme.shadows.glow
                }}>
                    <Heart color="white" fill="white" size={24} />
                </div>
                <span style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    fontFamily: theme.fonts.heading,
                    letterSpacing: '-1px'
                }}>
                    MC <span style={{ color: theme.colors.primary }}>Pet</span>
                </span>
            </div>

            <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                {['Adopt', 'Donate', 'Rescue Stories', 'Marketplace'].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase().replace(' ', '-')}`}
                        style={{
                            textDecoration: 'none',
                            color: 'white',
                            fontSize: '15px',
                            fontWeight: 500,
                            opacity: 0.8,
                            transition: 'opacity 0.3s'
                        }}
                        onMouseOver={(e) => e.target.style.opacity = '1'}
                        onMouseOut={(e) => e.target.style.opacity = '0.8'}
                    >
                        {item}
                    </a>
                ))}
            </div>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <Search size={20} style={{ cursor: 'pointer', opacity: 0.7 }} />
                <User size={20} style={{ cursor: 'pointer', opacity: 0.7 }} />
                <button className="premium-button" style={{ padding: '8px 20px', fontSize: '14px' }}>
                    Get Started
                </button>
                <Menu size={24} style={{ cursor: 'pointer', display: 'none' }} className="mobile-menu" />
            </div>
        </nav>
    );
};

export default Navbar;

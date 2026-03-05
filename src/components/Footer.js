import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { theme } from '../theme';

const Footer = () => {
    return (
        <footer style={{
            background: 'rgba(26, 26, 46, 0.95)',
            padding: '80px 40px 40px',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            marginTop: '100px'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '60px',
                marginBottom: '60px'
            }}>
                {/* Brand Info */}
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                        <div style={{
                            background: theme.colors.gradientPrimary,
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Heart color="white" fill="white" size={20} />
                        </div>
                        <span style={{ fontSize: '20px', fontWeight: 700, fontFamily: theme.fonts.heading }}>
                            MC <span style={{ color: theme.colors.primary }}>Pet</span>
                        </span>
                    </div>
                    <p style={{ opacity: 0.6, fontSize: '14px', lineHeight: 1.8, marginBottom: '24px' }}>
                        Every animal deserves a loving home. We are a global movement dedicated to rescuing,
                        rehabilitating, and rehoming pets in need.
                    </p>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                            <a key={i} href="#" style={{ color: 'white', opacity: 0.5, transition: 'opacity 0.3s' }}
                                onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
                                onMouseOut={(e) => e.currentTarget.style.opacity = '0.5'}>
                                <Icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 style={{ fontSize: '18px', marginBottom: '24px' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {['Adopt a Pet', 'Donate for Rescue', 'Volunteer', 'Pet Care Tips', 'Success Stories'].map(link => (
                            <li key={link}>
                                <a href="#" style={{ textDecoration: 'none', color: 'white', opacity: 0.6, fontSize: '14px' }}>{link}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 style={{ fontSize: '18px', marginBottom: '24px' }}>Contact Us</h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <li style={{ display: 'flex', gap: '12px', alignItems: 'center', opacity: 0.6, fontSize: '14px' }}>
                            <Mail size={16} color={theme.colors.primary} />
                            hello@mcpetadoption.com
                        </li>
                        <li style={{ display: 'flex', gap: '12px', alignItems: 'center', opacity: 0.6, fontSize: '14px' }}>
                            <Phone size={16} color={theme.colors.primary} />
                            +91 98765 43210
                        </li>
                        <li style={{ display: 'flex', gap: '12px', alignItems: 'center', opacity: 0.6, fontSize: '14px' }}>
                            <MapPin size={16} color={theme.colors.primary} />
                            Mumbai, Maharashtra, India
                        </li>
                    </ul>
                </div>

                {/* Emergency Hotline */}
                <div className="glass-card" style={{ padding: '30px', textAlign: 'center' }}>
                    <h4 style={{ fontSize: '18px', marginBottom: '16px' }}>Rescue Hotline</h4>
                    <p style={{ color: theme.colors.primary, fontSize: '24px', fontWeight: 800, marginBottom: '8px' }}>1800-RESCUE</p>
                    <p style={{ fontSize: '12px', opacity: 0.5 }}>Available 24/7 for emergency rescues</p>
                </div>
            </div>

            <div style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                paddingTop: '40px',
                textAlign: 'center',
                opacity: 0.4,
                fontSize: '12px'
            }}>
                © 2026 MC Pet Adoption. Built with ❤️ for animals.
            </div>
        </footer>
    );
};

export default Footer;

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Heart, Home, Users, Award } from 'lucide-react';
import { theme } from '../theme';

const StatItem = ({ icon, value, label, suffix = "" }) => {
    const countRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(countRef.current,
            { innerText: 0 },
            {
                innerText: value,
                duration: 2,
                snap: { innerText: 1 },
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: countRef.current,
                    start: 'top 80%',
                }
            }
        );
    }, [value]);

    return (
        <div className="glass-card" style={{
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            flex: 1,
            minWidth: '200px'
        }}>
            <div style={{
                background: 'rgba(255,255,255,0.05)',
                padding: '16px',
                borderRadius: '16px',
                marginBottom: '20px',
                color: theme.colors.primary
            }}>
                {icon}
            </div>
            <div style={{ fontSize: '48px', fontWeight: 800, marginBottom: '8px', fontFamily: theme.fonts.heading }}>
                {suffix}<span ref={countRef}>0</span>
            </div>
            <div style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.6 }}>
                {label}
            </div>
        </div>
    );
};

const DonationStats = () => {
    return (
        <section id="impact" style={{ padding: '100px 0' }}>
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                <StatItem
                    icon={<Heart size={32} />}
                    value={1245}
                    label="Animals Rescued"
                />
                <StatItem
                    icon={<Home size={32} />}
                    value={850}
                    label="Pets Adopted"
                />
                <StatItem
                    icon={<Award size={32} />}
                    value={320000}
                    label="Donations Raised"
                    suffix="₹"
                />
                <StatItem
                    icon={<Users size={32} />}
                    value={150}
                    label="Active Shelters"
                />
            </div>
        </section>
    );
};

export default DonationStats;

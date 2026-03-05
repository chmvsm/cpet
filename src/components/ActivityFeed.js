import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { Bell, Heart, CheckCircle } from 'lucide-react';
import { theme } from '../theme';

const ActivityFeed = () => {
    const [activities, setActivities] = useState([
        { id: 1, text: "Someone in Mumbai adopted Luna 🐱", icon: <CheckCircle size={16} />, time: "Just now" },
        { id: 2, text: "Donation received for Max 🐶", icon: <Heart size={16} />, time: "2m ago" },
    ]);

    useEffect(() => {
        const events = [
            "New rescue story: Bella's Journey 🐕",
            "₹500 donated for Coco 🐰",
            "Someone in Delhi adopted Milo 🐱",
            "New volunteer joined from Bangalore 🤝",
            "₹1000 raised for operation rescue 🏥"
        ];

        const interval = setInterval(() => {
            const newActivity = {
                id: Date.now(),
                text: events[Math.floor(Math.random() * events.length)],
                icon: <Bell size={16} />,
                time: "Just now"
            };

            setActivities(prev => [newActivity, ...prev.slice(0, 4)]);

            // Animate the new activity
            gsap.fromTo(".activity-item:first-child",
                { x: 50, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.5 }
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{
            position: 'fixed',
            bottom: '30px',
            left: '30px',
            zIndex: 999,
            maxWidth: '320px',
            pointerEvents: 'none'
        }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {activities.map((activity, index) => (
                    <div
                        key={activity.id}
                        className="activity-item glass-card"
                        style={{
                            padding: '12px 16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            background: index === 0 ? 'rgba(255,107,107,0.15)' : 'rgba(26,26,46,0.8)',
                            borderLeft: index === 0 ? '4px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)',
                            pointerEvents: 'auto',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        <div style={{ color: index === 0 ? 'var(--primary)' : 'rgba(255,255,255,0.5)' }}>
                            {activity.icon}
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '13px', fontWeight: 500 }}>{activity.text}</div>
                            <div style={{ fontSize: '10px', opacity: 0.5 }}>{activity.time}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ActivityFeed;

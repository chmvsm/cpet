import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { theme } from '../theme';

gsap.registerPlugin(ScrollTrigger);

const RescueStories = () => {
    const containerRef = useRef(null);
    const sectionRef = useRef(null);

    useEffect(() => {
        const sections = gsap.utils.toArray('.story-section');

        gsap.to(sections, {
            xPercent: -100 * (sections.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                pin: true,
                scrub: 1,
                snap: 1 / (sections.length - 1),
                end: () => "+=" + containerRef.current.offsetWidth
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    const stories = [
        {
            id: 1,
            name: "Max's Journey",
            before: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
            after: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80",
            story: "Found abandoned in the rain, Max was weak and scared. Today, he's the king of his new forever home."
        },
        {
            id: 2,
            name: "Luna's Recovery",
            before: "https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?auto=format&fit=crop&w=800&q=80",
            after: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
            story: "Luna was rescued from a crowded shelter. With love and care, she blossomed into a playful companion."
        }
    ];

    return (
        <section ref={containerRef} style={{ overflow: 'hidden', background: '#0D0D1D' }}>
            <div style={{
                display: 'flex',
                width: `${stories.length * 100}%`,
                height: '100vh',
            }}>
                {stories.map(story => (
                    <div key={story.id} className="story-section" style={{
                        width: '100vw',
                        height: '100vh',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0 100px',
                        position: 'relative'
                    }}>
                        <div style={{
                            display: 'flex',
                            gap: '60px',
                            alignItems: 'center',
                            maxWidth: '1200px'
                        }}>
                            <div style={{ flex: 1, position: 'relative' }}>
                                <div style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '-20px',
                                    background: theme.colors.primary,
                                    padding: '8px 20px',
                                    borderRadius: '12px',
                                    zIndex: 2,
                                    fontWeight: 800
                                }}>
                                    SUCCESS STORY
                                </div>
                                <div style={{ display: 'flex', gap: '20px' }}>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontSize: '12px', marginBottom: '8px', opacity: 0.6 }}>BEFORE</p>
                                        <img src={story.before} alt="Before" style={{ width: '100%', borderRadius: '20px', filter: 'grayscale(100%)' }} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontSize: '12px', marginBottom: '8px', opacity: 0.6 }}>AFTER</p>
                                        <img src={story.after} alt="After" style={{ width: '100%', borderRadius: '20px' }} />
                                    </div>
                                </div>
                            </div>
                            <div style={{ flex: 1 }}>
                                <h2 style={{ fontSize: '56px', marginBottom: '24px' }}>{story.name}</h2>
                                <p style={{ fontSize: '20px', lineHeight: 1.6, opacity: 0.8, marginBottom: '40px' }}>
                                    {story.story}
                                </p>
                                <button className="premium-button">Read Full Story</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RescueStories;

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { theme } from '../theme';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
    const heroRef = useRef(null);
    const headlineRef = useRef(null);
    const subheadlineRef = useRef(null);
    const ctaRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();
        tl.fromTo(headlineRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 1 }
        )
            .fromTo(subheadlineRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
                '-=0.5'
            )
            .fromTo(ctaRef.current,
                { scale: 0.9, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' },
                '-=0.4'
            );
    }, []);

    return (
        <section
            ref={heroRef}
            style={{
                height: '100vh',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
                textAlign: 'center',
                padding: '0 20px',
                background: `linear-gradient(rgba(26, 26, 46, 0.7), rgba(26, 26, 46, 0.9)), url('https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div style={{
                maxWidth: '1000px',
                zIndex: 10
            }}>
                <h1
                    ref={headlineRef}
                    className="text-gradient"
                    style={{
                        fontSize: 'clamp(48px, 8vw, 96px)',
                        lineHeight: 1.1,
                        marginBottom: '24px',
                        letterSpacing: '-2px'
                    }}
                >
                    Give a Pet a Second<br />Chance at Life
                </h1>
                <p
                    ref={subheadlineRef}
                    style={{
                        fontSize: 'clamp(18px, 2vw, 24px)',
                        color: 'rgba(255, 255, 255, 0.8)',
                        marginBottom: '40px',
                        maxWidth: '700px',
                        margin: '0 auto 40px',
                        fontWeight: 400
                    }}
                >
                    Join our global movement to rescue, rehabilitate, and rehome animals in need.
                    Every paw deserves a premium home.
                </p>

                <div ref={ctaRef} style={{ display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'center' }}>
                    <button className="premium-button" style={{ padding: '16px 40px', fontSize: '18px' }}>
                        Adopt a Pet <ArrowRight size={20} />
                    </button>
                    <button className="premium-button secondary" style={{ padding: '16px 40px', fontSize: '18px' }}>
                        Watch Stories <Play size={20} />
                    </button>
                </div>
            </div>

            <div style={{
                position: 'absolute',
                bottom: '40px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                opacity: 0.6
            }}>
                <div style={{
                    width: '2px',
                    height: '60px',
                    background: 'linear-gradient(to bottom, var(--primary), transparent)',
                    borderRadius: '4px'
                }}></div>
                <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px' }}>Scroll Discover</span>
            </div>
        </section>
    );
};

export default Hero;

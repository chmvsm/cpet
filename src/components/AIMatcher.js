import React, { useState } from 'react';
import { gsap } from 'gsap';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { theme } from '../theme';

const AIMatcher = () => {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({});

    const questions = [
        { id: 'house', text: 'What is the size of your house?', options: ['Small Apartment', 'Large Apartment', 'House with Garden', 'Farm'] },
        { id: 'children', text: 'Do you have children?', options: ['Yes, under 5', 'Yes, over 5', 'No', 'Planning soon'] },
        { id: 'activity', text: 'What is your activity level?', options: ['Low (couch potato)', 'Moderate (walks)', 'High (runs/hikes)', 'Extreme (sporting)'] }
    ];

    const handleNext = (option) => {
        setAnswers({ ...answers, [questions[step].id]: option });
        if (step < questions.length - 1) {
            gsap.fromTo(".quiz-content", { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 });
            setStep(step + 1);
        } else {
            setStep(step + 1); // Result step
        }
    };

    return (
        <section id="ai-matcher" style={{ padding: '100px 0' }}>
            <div className="glass-card" style={{
                padding: '60px',
                maxWidth: '800px',
                margin: '0 auto',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Background Sparkles */}
                <div style={{ position: 'absolute', top: '10px', right: '10px', opacity: 0.1 }}><Sparkles size={100} /></div>

                {step < questions.length ? (
                    <div className="quiz-content">
                        <span style={{ color: theme.colors.primary, fontWeight: 800, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px' }}>
                            STEP {step + 1} OF {questions.length}
                        </span>
                        <h2 style={{ fontSize: '42px', margin: '20px 0 40px' }}>{questions[step].text}</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            {questions[step].options.map(option => (
                                <button
                                    key={option}
                                    className="premium-button secondary"
                                    onClick={() => handleNext(option)}
                                    style={{ padding: '20px', fontSize: '16px', justifyContent: 'center' }}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="result-content">
                        <div style={{ color: theme.colors.primary, marginBottom: '20px' }}>
                            <CheckCircle2 size={80} style={{ margin: '0 auto' }} />
                        </div>
                        <h2 style={{ fontSize: '42px', marginBottom: '20px' }}>We found your match!</h2>
                        <p style={{ fontSize: '18px', opacity: 0.7, marginBottom: '40px' }}>
                            Based on your lifestyle, we recommend a <span style={{ color: theme.colors.primary, fontWeight: 700 }}>Golden Retriever</span> or a <span style={{ color: theme.colors.primary, fontWeight: 700 }}>Maine Coon Cat</span>.
                        </p>
                        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                            <button className="premium-button">View Suggested Pets <ArrowRight size={20} /></button>
                            <button className="premium-button secondary" onClick={() => setStep(0)}>Retake Quiz</button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default AIMatcher;

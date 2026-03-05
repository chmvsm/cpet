import React, { useState } from 'react';
import { MessageCircle, X, Send, PawPrint } from 'lucide-react';
import { theme } from '../theme';

const HelpAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! I'm your MC Pet Assistant. Looking for a new furry friend today?", isBot: true }
    ]);

    return (
        <div style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            zIndex: 1000
        }}>
            {isOpen ? (
                <div className="glass-card" style={{
                    width: '320px',
                    height: '450px',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    boxShadow: '0 24px 48px rgba(0,0,0,0.4)',
                    background: 'rgba(26,26,46,0.95)',
                }}>
                    {/* Header */}
                    <div style={{
                        background: theme.colors.gradientPrimary,
                        padding: '16px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        color: 'white'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <PawPrint size={20} />
                            <span style={{ fontWeight: 700 }}>Pet Assistant</span>
                        </div>
                        <X size={20} style={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)} />
                    </div>

                    {/* Messages */}
                    <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {messages.map((msg, i) => (
                            <div key={i} style={{
                                alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                                background: msg.isBot ? 'rgba(255,255,255,0.05)' : theme.colors.primary,
                                padding: '10px 14px',
                                borderRadius: '15px',
                                fontSize: '14px',
                                maxWidth: '80%',
                                border: msg.isBot ? '1px solid rgba(255,255,255,0.1)' : 'none'
                            }}>
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    {/* Input */}
                    <div style={{ padding: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <input
                                type="text"
                                placeholder="Type a message..."
                                style={{
                                    flex: 1,
                                    background: 'rgba(255,255,255,0.05)',
                                    border: 'none',
                                    padding: '10px',
                                    borderRadius: '10px',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                            <button className="premium-button" style={{ padding: '10px', borderRadius: '10px' }}>
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: theme.colors.gradientPrimary,
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: theme.shadows.glow,
                        transition: 'transform 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                    <MessageCircle size={30} />
                </button>
            )}
        </div>
    );
};

export default HelpAssistant;

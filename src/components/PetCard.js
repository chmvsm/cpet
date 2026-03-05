import React from 'react';
import { Heart, Info, DollarSign } from 'lucide-react';
import { theme } from '../theme';

const PetCard = ({ pet }) => {
    return (
        <div className="glass-card" style={{
            overflow: 'hidden',
            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            cursor: 'pointer',
            position: 'relative',
            group: 'card'
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(255, 107, 107, 0.2)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = theme.shadows.premium;
            }}
        >
            <div style={{
                height: '240px',
                width: '100%',
                overflow: 'hidden',
                position: 'relative'
            }}>
                <img
                    src={pet.image}
                    alt={pet.name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.6s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(8px)',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'white'
                }}>
                    {pet.breed}
                </div>
            </div>

            <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '20px', margin: 0 }}>{pet.name}</h3>
                    <span style={{ fontSize: '14px', color: theme.colors.primary, fontWeight: 600 }}>{pet.age}</span>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                    {pet.tags.map(tag => (
                        <span key={tag} style={{
                            fontSize: '10px',
                            background: 'rgba(255,255,255,0.05)',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            {tag}
                        </span>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="premium-button" style={{ flex: 1, padding: '10px', fontSize: '14px' }}>
                        Adopt
                    </button>
                    <button className="premium-button secondary" style={{ padding: '10px' }}>
                        <Heart size={18} />
                    </button>
                    <button className="premium-button secondary" style={{ padding: '10px', borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>
                        <Info size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PetCard;

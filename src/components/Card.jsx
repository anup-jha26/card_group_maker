import React, { useState } from 'react';

export default function Card({ card, index, onCardClick }) {
    const [imageError, setImageError] = useState(false);

    return (
        <div
            onClick={() => onCardClick(index)}
            style={{
                aspectRatio: '2 / 3', perspective: '1000px',
                cursor: card.isFlipped ? 'default' : 'pointer',
                opacity: 0,
                animation: 'dealCard 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
                animationDelay: `${index * 0.02}s`
            }}
        >
            <div style={{
                position: 'relative', width: '100%', height: '100%',
                transition: 'transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1)',
                transformStyle: 'preserve-3d',
                transform: card.isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}>

                {/* Front of Card */}
                <div
                    style={{
                        position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
                        background: card.bgGradient, borderRadius: '12px', border: '1px solid rgba(255,255,255,0.3)',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(255,255,255,0.4)',
                        transition: 'all 0.3s ease',
                    }}
                    onMouseOver={(e) => {
                        if (!card.isFlipped) {
                            e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)';
                            e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(255, 255, 255, 0.3), inset 0 2px 4px rgba(255,255,255,0.5)';
                        }
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(255,255,255,0.4)';
                    }}
                />

                {/* Back of Card (Image or Text Fallback) */}
                <div style={{
                    position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
                    backgroundColor: '#1e293b', borderRadius: '12px', border: '3px solid #6366f1',
                    boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)', transform: 'rotateY(180deg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
                }}>
                    {!imageError ? (
                        <img
                            src={card.imageUrl} alt="Group"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        // Clean Text Fallback if image fails to load
                        <div style={{ textAlign: 'center', color: 'white', padding: '10px' }}>
                            <h3 style={{ fontSize: '0.9rem', color: '#94a3b8', margin: 0 }}>TEAM</h3>
                            <h1 style={{ fontSize: '2rem', margin: 0, fontWeight: '900', color: '#6366f1' }}>{card.id}</h1>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
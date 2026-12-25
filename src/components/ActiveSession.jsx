import React from 'react';
import Card from './Card';

const premiumGradients = [
    'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
    'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)'
];

export default function ActiveSession({ deck, isShuffling, onCardClick, onReshuffle, onReset }) {
    if (isShuffling) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#020617', backgroundImage: 'radial-gradient(circle at 50% 0%, #1e1b4b 0%, #020617 70%)', fontFamily: 'system-ui, sans-serif' }}>
                <div style={{ position: 'relative', width: '120px', height: '180px', perspective: '1000px', marginBottom: '40px' }}>
                    {[...Array(3)].map((_, i) => (
                        <div key={i} style={{
                            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                            background: premiumGradients[i], borderRadius: '12px', border: '2px solid rgba(255,255,255,0.4)',
                            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)', zIndex: 20 - i,
                            animation: i === 0 ? 'shuffleLeft 0.6s infinite ease-in-out' : i === 2 ? 'shuffleRight 0.6s infinite ease-in-out 0.3s' : 'none'
                        }} />
                    ))}
                </div>
                <h2 style={{ fontSize: '2rem', color: '#f8fafc', animation: 'pulseText 1.5s infinite', letterSpacing: '2px', fontWeight: 'bold' }}>
                    SHUFFLING DECK...
                </h2>
            </div>
        );
    }

    const remainingCards = deck.filter(card => !card.isFlipped).length;
    const totalOriginalParticipants = localStorage.getItem('designThinkingTotal') || deck.length;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', backgroundColor: '#020617', backgroundImage: 'radial-gradient(circle at 50% 0%, #1e1b4b 0%, #020617 70%)', fontFamily: 'system-ui, sans-serif', padding: '20px', paddingBottom: '100px' }}>

            <div style={{ textAlign: 'center', marginBottom: '30px', marginTop: '20px' }}>
                <h1 style={{
                    fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                    marginBottom: '0.5rem',
                    fontWeight: '900',
                    lineHeight: '1.3',
                    paddingBottom: '10px',
                    background: 'linear-gradient(to right, #a855f7, #ec4899, #f43f5e)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Find Your Group
                </h1>
                <p style={{ fontSize: 'clamp(1rem, 3vw, 1.5rem)', color: '#94a3b8', fontWeight: '600', letterSpacing: '2px' }}>
                    CARDS REMAINING: <span style={{ color: '#f8fafc' }}>{remainingCards}</span> / {totalOriginalParticipants}
                </p>
            </div>

            <div className="card-grid">
                {deck.map((card, index) => (
                    <Card key={card.uniqueId} card={card} index={index} onCardClick={onCardClick} />
                ))}
            </div>

            {/* Control Panel: Pushed up to 60px so it doesn't overlap the footer */}
            <div style={{ position: 'fixed', bottom: '60px', display: 'flex', gap: '15px', zIndex: 100, flexWrap: 'wrap', justifyContent: 'center' }}>

                <button onClick={onReshuffle} style={{ padding: '12px 20px', fontSize: '0.875rem', fontWeight: 'bold', letterSpacing: '1px', backgroundColor: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', border: '1px solid #3b82f6', borderRadius: '12px', cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.2s' }}
                    onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.4)'; e.currentTarget.style.color = 'white'; }}
                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)'; e.currentTarget.style.color = '#60a5fa'; }}
                >
                    RESHUFFLE BOARD
                </button>

                <button onClick={onReset} style={{ padding: '12px 20px', fontSize: '0.875rem', fontWeight: 'bold', letterSpacing: '1px', backgroundColor: 'rgba(15, 23, 42, 0.8)', color: '#94a3b8', border: '1px solid #334155', borderRadius: '12px', cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.2s' }}
                    onMouseOver={(e) => { e.currentTarget.style.color = '#f8fafc'; e.currentTarget.style.borderColor = '#64748b'; }}
                    onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.borderColor = '#334155'; }}
                >
                    RESET SESSION
                </button>

            </div>
            
            {/* Semantic Footer perfectly placed at 10px */}
            <footer style={{
            position: 'fixed',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(15, 23, 42, 0.78)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(168, 85, 247, 0.45)',
            borderRadius: '999px',
            padding: '4px 14px',
            color: '#cbd5e1',
            fontSize: '0.68rem',
            fontWeight: '600',
            letterSpacing: '0.5px',
            zIndex: 100,
            whiteSpace: 'nowrap',
            boxShadow: '0 0 12px rgba(168, 85, 247, 0.22), 0 4px 10px rgba(0, 0, 0, 0.5)'
        }}>
            Developed by <span style={{
                background: 'linear-gradient(to right, #c084fc, #f472b6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: '800'
            }}>Anup Kumar Jha</span>
        </footer>
        </div>
    );
}

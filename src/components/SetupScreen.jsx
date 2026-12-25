import React from 'react';

export default function SetupScreen({ participants, setParticipants, groups, setGroups, onStart }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#020617', backgroundImage: 'radial-gradient(circle at 50% 0%, #1e1b4b 0%, #020617 70%)', fontFamily: 'system-ui, sans-serif', padding: '20px' }}>

            <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.8)', padding: '40px', borderRadius: '24px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', maxWidth: '450px', width: '100%', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>

                {/* New Introductory Text */}
                <h1 style={{ fontSize: '2.2rem', marginBottom: '10px', color: '#f8fafc', textAlign: 'center', fontWeight: '900' }}>Group Maker</h1>
                <p style={{ color: '#94a3b8', textAlign: 'center', marginBottom: '30px', fontSize: '1rem', lineHeight: '1.5' }}>
                    Welcome facilitator. Enter your participant count and target groups below to generate a randomized, interactive deck.
                </p>

                <form onSubmit={onStart} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: '#cbd5e1', fontWeight: 'bold' }}>Total Participants</label>
                        <input type="number" min="1" value={participants} onChange={(e) => setParticipants(Number(e.target.value))} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', fontSize: '1.1rem', boxSizing: 'border-box' }} />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: '#cbd5e1', fontWeight: 'bold' }}>Number of Groups</label>
                        <input type="number" min="1" max="30" value={groups} onChange={(e) => setGroups(Number(e.target.value))} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', fontSize: '1.1rem', boxSizing: 'border-box' }} />
                    </div>
                    <button type="submit" style={{ padding: '16px', fontSize: '1.2rem', fontWeight: 'bold', color: 'white', background: 'linear-gradient(to right, #ec4899, #8b5cf6)', border: 'none', borderRadius: '12px', cursor: 'pointer', marginTop: '15px', boxShadow: '0 10px 15px -3px rgba(236, 72, 153, 0.4)' }}>
                        Shuffle Cards
                    </button>
                </form>
            </div>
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

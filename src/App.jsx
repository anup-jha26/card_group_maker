import React, { useState, useEffect } from 'react';
import './App.css'; // Global animations and responsive grid
import SetupScreen from './components/SetupScreen';
import ActiveSession from './components/ActiveSession';

const premiumGradients = [
  'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)', // Sunset
  'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)', // Galaxy
  'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)', // Aurora
  'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)', // Magic
  'linear-gradient(135deg, #f43f5e 0%, #f97316 100%)', // Fire
];

export default function App() {
  const [deck, setDeck] = useState(() => {
    const savedDeck = localStorage.getItem('designThinkingDeck');
    return savedDeck ? JSON.parse(savedDeck) : null;
  });

  const [participantsConfig, setParticipantsConfig] = useState(0);
  const [groupsConfig, setGroupsConfig] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);

  // Initialize a new session
  const handleStartSession = (e) => {
    e.preventDefault();
    if (groupsConfig > 30) return alert("Maximum 30 groups supported.");
    if (participantsConfig < groupsConfig) return alert("Participants must be >= groups.");

    setIsShuffling(true);

    let allImages = Array.from({ length: 30 }, (_, i) => i + 1);
    for (let i = allImages.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allImages[i], allImages[j]] = [allImages[j], allImages[i]];
    }

    const selectedImages = allImages.slice(0, groupsConfig);
    let fullDeck = [];
    let currentGroupIndex = 0;

    for (let i = 0; i < participantsConfig; i++) {
      fullDeck.push({
        id: currentGroupIndex + 1,
        uniqueId: `card-${i}`,
        imageUrl: `/images/img (${selectedImages[currentGroupIndex]}).png`,
        isFlipped: false,
        bgGradient: premiumGradients[Math.floor(Math.random() * premiumGradients.length)]
      });

      currentGroupIndex++;
      if (currentGroupIndex >= groupsConfig) currentGroupIndex = 0;
    }

    // Initial shuffle
    fullDeck.sort(() => Math.random() - 0.5);

    setTimeout(() => {
      setDeck(fullDeck);
      localStorage.setItem('designThinkingDeck', JSON.stringify(fullDeck));
      localStorage.setItem('designThinkingTotal', participantsConfig.toString());
      setIsShuffling(false);
    }, 2500);
  };

  // Flip a card
  const handleCardClick = (clickedIndex) => {
    if (deck[clickedIndex].isFlipped) return;
    const currentDeck = [...deck];
    currentDeck[clickedIndex].isFlipped = true;
    setDeck(currentDeck);
    localStorage.setItem('designThinkingDeck', JSON.stringify(currentDeck));
  };

  // Reshuffle the existing board mid-session
  const handleReshuffle = () => {
    setIsShuffling(true);
    setTimeout(() => {
      const currentDeck = [...deck];
      // Shuffle the array of remaining/flipped cards to scramble their positions
      for (let i = currentDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [currentDeck[i], currentDeck[j]] = [currentDeck[j], currentDeck[i]];
      }
      setDeck(currentDeck);
      localStorage.setItem('designThinkingDeck', JSON.stringify(currentDeck));
      setIsShuffling(false);
    }, 2000);
  };

  // Nuke everything
  const handleResetSession = () => {
    if (window.confirm("Are you sure you want to reset the session?")) {
      localStorage.removeItem('designThinkingDeck');
      localStorage.removeItem('designThinkingTotal');
      window.location.reload();
    }
  };

  return !deck ? (
    <SetupScreen
      participants={participantsConfig} setParticipants={setParticipantsConfig}
      groups={groupsConfig} setGroups={setGroupsConfig}
      onStart={handleStartSession}
    />
  ) : (
    <ActiveSession
      deck={deck} isShuffling={isShuffling}
      onCardClick={handleCardClick}
      onReshuffle={handleReshuffle}
      onReset={handleResetSession}
    />
  );
}
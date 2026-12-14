import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { weddingData } from './config/weddingData';
import CoverPage from './pages/CoverPage';
import LandingPage from './pages/LandingPage';
import { musicController } from './utils/ambientAudio';

export default function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const handleOpenInvitation = async () => {
    const started = await musicController.start(weddingData.musicUrl);
    setIsMusicPlaying(started);
  };

  const handleToggleMusic = async () => {
    const playing = await musicController.toggle(weddingData.musicUrl);
    setIsMusicPlaying(playing);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={<CoverPage onOpenInvitation={handleOpenInvitation} />}
      />
      <Route
        path="/landingpage"
        element={
          <LandingPage
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

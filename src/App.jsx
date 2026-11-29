import { useCallback, useState } from 'react';
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  useReducedMotion,
} from 'framer-motion';
import { EnvelopeScene } from './components/EnvelopeScene';
import { InvitationCard } from './components/InvitationCard';
import { BinaryBackground } from './components/BinaryBackground';
import { useInvitationAudio } from './hooks/useInvitationAudio';

const INVITATION_AUDIO_SRC = encodeURI('/audio/invitation audio.mp3');

/**
 * Root invitation experience:
 * Starts directly on the sealed navy envelope with biometric fingerprint seal;
 * unlocking opens the envelope smoothly into the interactive invitation card.
 */
function InvitationExperience() {
  const [stage, setStage] = useState('sealed');
  const [showInvitation, setShowInvitation] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const {
    status: audioStatus,
    prime: primeAudio,
    play: playAudio,
    togglePlayPause,
    replay: replayAudio,
  } = useInvitationAudio(INVITATION_AUDIO_SRC);

  const handleOpen = useCallback(() => {
    if (stage !== 'sealed') return;
    playAudio();
    if (shouldReduceMotion) {
      setShowInvitation(true);
      setStage('invitation');
      return;
    }
    setStage('opening');
  }, [playAudio, stage, shouldReduceMotion]);

  const handleRevealStart = useCallback(() => {
    setShowInvitation(true);
  }, []);

  const handleEnvelopeComplete = useCallback(() => {
    setShowInvitation(true);
    setStage('invitation');
  }, []);

  return (
    <main className={`experience ${stage}`}>
      <BinaryBackground />

      <AnimatePresence>
        {showInvitation && (
          <InvitationCard
            key="invitation"
            audioStatus={audioStatus}
            onToggleAudio={togglePlayPause}
            onReplayAudio={replayAudio}
          />
        )}

        {(stage === 'sealed' || stage === 'opening') && (
          <EnvelopeScene
            key="envelope"
            stage={stage}
            onSealPress={primeAudio}
            onOpen={handleOpen}
            onRevealStart={handleRevealStart}
            onComplete={handleEnvelopeComplete}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <InvitationExperience />
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;

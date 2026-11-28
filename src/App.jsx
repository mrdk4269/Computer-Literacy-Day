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

/**
 * Root invitation experience (Direction A — Interactive Foil Stationery):
 * Starts directly on the sealed envelope with a printed paper belly-band;
 * tapping the cobalt wax seal opens the envelope seamlessly into the
 * interactive invitation card.
 */
function InvitationExperience() {
  const [stage, setStage] = useState('sealed');
  const [showInvitation, setShowInvitation] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = useCallback(() => {
    if (stage !== 'sealed') return;
    if (shouldReduceMotion) {
      setShowInvitation(true);
      setStage('invitation');
      return;
    }
    setStage('opening');
  }, [stage, shouldReduceMotion]);

  const handleRevealStart = useCallback(() => {
    setShowInvitation(true);
  }, []);

  const handleEnvelopeComplete = useCallback(() => {
    setShowInvitation(true);
    setStage('invitation');
  }, []);

  const handleReplay = useCallback(() => {
    setShowInvitation(false);
    setStage('sealed');
  }, []);

  return (
    <main className={`experience ${stage}`}>
      <AnimatePresence>
        {showInvitation && (
          <InvitationCard key="invitation" onReplay={handleReplay} />
        )}

        {(stage === 'sealed' || stage === 'opening') && (
          <EnvelopeScene
            key="envelope"
            stage={stage}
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

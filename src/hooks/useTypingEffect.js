import { useEffect, useState } from 'react';

// Hook: type through phrases with typing/deleting and a pause at end of each phrase
export default function useTypingEffect(
  phrases = ['Intelligent Solutions', 'AI-Powered Automation', 'Enterprise Innovation'],
  { typingSpeed = 150, deletingSpeed = 80, holdTime = 3000 } = {}
) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting && typedText !== currentPhrase) {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      } else if (isDeleting && typedText.length > 1) {
        // keep at least 1 character visible for nicer transition
        setTypedText(typedText.slice(0, -1));
      } else if (!isDeleting && typedText === currentPhrase) {
        // hold before deleting
        setTimeout(() => setIsDeleting(true), holdTime);
      } else if (isDeleting && typedText.length <= 1) {
        // move to next phrase and start with first char
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        const nextPhrase = phrases[(phraseIndex + 1) % phrases.length];
        setTypedText(nextPhrase.slice(0, 1));
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, holdTime]);

  return typedText;
}

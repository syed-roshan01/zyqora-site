import { useEffect, useState } from 'react';

const WORDS = [
  'Digital Marketers',
  'Ecommerce Stores',
  'Agencies & Teams',
  'Local Businesses',
  'Lead Gen Experts',
];

export default function TypewriterText() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[index];
    const delay = deleting ? 35 : 90;

    const t = setTimeout(() => {
      if (!deleting) {
        if (text.length < word.length) {
          setText(word.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1600);
        }
      } else {
        if (text.length > 0) {
          setText(word.slice(0, text.length - 1));
        } else {
          setDeleting(false);
          setIndex((i) => (i + 1) % WORDS.length);
        }
      }
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, index]);

  return (
    <span className="bg-gradient-to-r from-cyan-400 via-blue-300 to-violet-400 bg-clip-text text-transparent whitespace-nowrap">
      {text}
      <span className="animate-blink-cursor text-cyan-400 not-italic">|</span>
    </span>
  );
}

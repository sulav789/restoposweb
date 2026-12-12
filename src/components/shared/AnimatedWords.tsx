import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AnimatedWordsProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: 'mount' | 'inView';
  highlightWords?: string[];
  highlightClassName?: string;
}

export function AnimatedWords({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.045,
  trigger = 'inView',
  highlightWords = [],
  highlightClassName = 'text-spectrum',
}: AnimatedWordsProps) {
  const reducedMotion = useReducedMotion();
  const words = text.split(' ');
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  const Tag = motion[as];

  if (reducedMotion) {
    const PlainTag = as;
    return (
      <PlainTag className={className}>
        {words.map((word, index) => {
          const clean = word.replace(/[.,!?:;]/g, '').toLowerCase();
          const isHighlighted = highlightSet.has(clean);
          return (
            <span key={`${word}-${index}`} className={isHighlighted ? highlightClassName : undefined}>
              {word}
              {index < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </PlainTag>
    );
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      {...(trigger === 'mount'
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 0.35 } })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, index) => {
        const clean = word.replace(/[.,!?:;]/g, '').toLowerCase();
        const isHighlighted = highlightSet.has(clean);

        return (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom pb-[0.06em]">
            <motion.span
              className={`inline-block ${isHighlighted ? highlightClassName : ''}`}
              variants={{
                hidden: {
                  opacity: 0,
                  y: '0.48em',
                  filter: 'blur(7px)',
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: {
                    duration: 0.68,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </Tag>
  );
}

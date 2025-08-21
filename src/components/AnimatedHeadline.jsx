import { motion } from 'framer-motion';

function AnimatedHeadline({ text, className }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.h1
      className={`text-4xl md:text-6xl lg:text-7xl font-extrabold text-center ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {text.split(' ').map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap mr-2">
          {word.split('').map((char, charIndex) => (
            <motion.span key={charIndex} className="inline-block" variants={itemVariants}>
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h1>
  );
}

export default AnimatedHeadline;
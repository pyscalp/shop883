import { motion } from 'framer-motion';

function Card({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className={`bg-white p-6 rounded-lg shadow-lg ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default Card;
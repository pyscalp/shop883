import { motion } from 'framer-motion';
import LazyImage from './LazyImage';
import { Star } from 'lucide-react';

function TestimonialCard({ name, quote, image }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="bg-white p-6 rounded-lg shadow-md text-center flex flex-col items-center"
    >
      <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-primary-300">
        <LazyImage src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <p className="text-gray-700 italic mb-4 text-sm">"{quote}"</p>
      <div className="flex text-yellow-500 mb-2">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={20} fill="currentColor" stroke="none" />
        ))}
      </div>
      <h4 className="font-semibold text-primary-600 text-md">- {name}</h4>
    </motion.div>
  );
}

export default TestimonialCard;
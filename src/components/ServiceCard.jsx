import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

function ServiceCard({ icon, title, description }) {
  const IconComponent = LucideIcons[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow duration-300"
    >
      {IconComponent && (
        <div className="text-primary-500 mb-4 flex justify-center">
          <IconComponent size={48} strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </motion.div>
  );
}

export default ServiceCard;
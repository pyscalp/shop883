import { motion } from 'framer-motion';
import AnimatedHeadline from './AnimatedHeadline';
import Button from './Button';
import { Link } from 'react-router-dom';

function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-200 to-secondary-200 opacity-90"></div>
      {/* Optional: Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      ></div>

      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        <AnimatedHeadline
          text="Langkah Ceria Si Kecil Dimulai Di Sini!"
          className="text-primary-800 mb-6 leading-tight"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-lg md:text-xl text-primary-700 mb-8 max-w-2xl mx-auto"
        >
          Temukan koleksi sandal anak paling nyaman, stylish, dan aman untuk setiap petualangan buah hati Anda.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.5, type: 'spring', stiffness: 120 }}
        >
          <Link to="/gallery">
            <Button variant="primary" className="text-lg px-8 py-4 shadow-lg hover:shadow-xl">
              Lihat Koleksi Kami
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
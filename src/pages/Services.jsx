import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { services } from '../utils/data';
import { Check, Package, ShoppingCart } from 'lucide-react';

function Services() {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center text-primary-700 mb-12"
      >
        Layanan Kami
      </motion.h1>

      {/* Service Cards */}
      <section className="mb-16">
        <h2 className="text-3xl font-semibold text-primary-600 mb-8 text-center">
          Apa yang Kami Tawarkan?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </section>

      {/* Pricing Section (Placeholder) */}
      <section className="mb-16 bg-secondary-50 p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-semibold text-secondary-700 mb-8 text-center">
          Penawaran Spesial
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 rounded-lg shadow-md text-center border-2 border-secondary-300"
          >
            <h3 className="text-2xl font-bold text-secondary-600 mb-4">Paket Ceria</h3>
            <p className="text-4xl font-extrabold text-secondary-800 mb-4">Rp 150.000</p>
            <p className="text-gray-600 mb-6">Untuk 1 pasang sandal pilihan</p>
            <ul className="text-left text-gray-700 space-y-2 mb-6">
              <li className="flex items-center gap-2"><Check size={20} className="text-green-500" /> Kualitas Premium</li>
              <li className="flex items-center gap-2"><Check size={20} className="text-green-500" /> Desain Ergonomis</li>
              <li className="flex items-center gap-2"><Check size={20} className="text-green-500" /> Garansi 30 Hari</li>
            </ul>
            <Button variant="secondary">Pilih Paket Ini</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 rounded-lg shadow-md text-center border-2 border-primary-300 relative"
          >
            <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULER</div>
            <h3 className="text-2xl font-bold text-primary-600 mb-4">Paket Petualang</h3>
            <p className="text-4xl font-extrabold text-primary-800 mb-4">Rp 250.000</p>
            <p className="text-gray-600 mb-6">Untuk 2 pasang sandal pilihan</p>
            <ul className="text-left text-gray-700 space-y-2 mb-6">
              <li className="flex items-center gap-2"><Check size={20} className="text-green-500" /> Semua fitur Paket Ceria</li>
              <li className="flex items-center gap-2"><Check size={20} className="text-green-500" /> Gratis Ongkir (Jabodetabek)</li>
              <li className="flex items-center gap-2"><Check size={20} className="text-green-500" /> Diskon Aksesoris</li>
            </ul>
            <Button variant="primary">Pilih Paket Ini</Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-semibold text-primary-600 mb-8 text-center">
          Fitur Unggulan Sandal Kami
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Package size={24} className="text-primary-500" /> Bahan Anti-Alergi & Non-Toxic
            </h3>
            <p className="text-gray-600 text-sm">
              Kami menggunakan bahan yang telah teruji aman, bebas dari zat berbahaya,
              dan tidak menyebabkan iritasi pada kulit sensitif anak.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <ShoppingCart size={24} className="text-primary-500" /> Sol Anti-Selip
            </h3>
            <p className="text-gray-600 text-sm">
              Dirancang dengan sol khusus yang memiliki daya cengkeram tinggi,
              meminimalkan risiko terpeleset saat anak aktif bermain.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Heart size={24} className="text-primary-500" /> Desain Ringan & Fleksibel
            </h3>
            <p className="text-gray-600 text-sm">
              Sandal kami sangat ringan dan fleksibel, mengikuti bentuk kaki anak
              sehingga tidak membatasi gerakan alami mereka.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Check size={24} className="text-primary-500" /> Mudah Dibersihkan
            </h3>
            <p className="text-gray-600 text-sm">
              Material sandal yang mudah dibersihkan, cukup dilap atau dicuci ringan
              untuk menjaga kebersihan dan tampilannya.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Services;
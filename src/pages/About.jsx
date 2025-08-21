import { motion } from 'framer-motion';
import Card from '../components/Card';
import LazyImage from '../components/LazyImage';
import { teamMembers } from '../utils/data';
import { Users, Building, Heart } from 'lucide-react';

function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center text-primary-700 mb-12"
      >
        Tentang Kami
      </motion.h1>

      {/* Company Story */}
      <section className="mb-16">
        <Card className="p-8">
          <h2 className="text-3xl font-semibold text-primary-600 mb-6 text-center">
            Kisah Kami: Langkah Awal Toko Sandal Anak
          </h2>
          <p className="text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
            Toko Sandal Anak Anak lahir dari sebuah mimpi sederhana: menyediakan sandal yang tidak hanya
            cantik dan nyaman, tetapi juga mendukung setiap langkah pertumbuhan kaki si kecil.
            Dimulai dari kecintaan kami pada dunia anak-anak dan kebutuhan akan alas kaki berkualitas,
            kami berkomitmen untuk menghadirkan produk terbaik yang aman, awet, dan tentunya disukai anak-anak.
            Setiap pasang sandal adalah hasil dari pemilihan bahan terbaik dan desain yang ergonomis,
            memastikan kenyamanan maksimal untuk petualangan sehari-hari mereka.
          </p>
        </Card>
      </section>

      {/* Our Values */}
      <section className="mb-16">
        <h2 className="text-3xl font-semibold text-primary-600 mb-8 text-center">Nilai-Nilai Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center">
            <div className="text-primary-500 mb-4 flex justify-center">
              <Heart size={48} strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Cinta & Perhatian</h3>
            <p className="text-gray-600 text-sm">
              Setiap sandal dibuat dengan cinta dan perhatian penuh terhadap detail,
              seperti kami merawat anak-anak kami sendiri.
            </p>
          </Card>
          <Card className="text-center">
            <div className="text-primary-500 mb-4 flex justify-center">
              <Check size={48} strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Kualitas Terbaik</h3>
            <p className="text-gray-600 text-sm">
              Kami hanya menggunakan bahan premium yang aman dan tahan lama,
              menjamin kualitas di setiap produk.
            </p>
          </Card>
          <Card className="text-center">
            <div className="text-primary-500 mb-4 flex justify-center">
              <Users size={48} strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Kebahagiaan Pelanggan</h3>
            <p className="text-gray-600 text-sm">
              Kepuasan dan senyum di wajah anak-anak serta orang tua adalah prioritas utama kami.
            </p>
          </Card>
        </div>
      </section>

      {/* Our Mission */}
      <section className="mb-16">
        <Card className="p-8 bg-secondary-100">
          <h2 className="text-3xl font-semibold text-secondary-700 mb-6 text-center">
            Misi Kami
          </h2>
          <p className="text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
            Misi kami adalah menjadi destinasi utama bagi orang tua yang mencari sandal anak
            yang tidak hanya modis, tetapi juga mendukung kesehatan dan kenyamanan kaki anak.
            Kami berkomitmen untuk terus berinovasi dalam desain dan kualitas,
            serta memberikan pengalaman belanja yang menyenangkan dan terpercaya.
          </p>
        </Card>
      </section>

      {/* Our Team */}
      <section>
        <h2 className="text-3xl font-semibold text-primary-600 mb-8 text-center">Tim Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-4 border-primary-300">
                <LazyImage src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
              <p className="text-primary-600 font-medium mb-2">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
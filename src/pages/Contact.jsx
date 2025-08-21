import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import Card from '../components/Card';
import { contactInfo } from '../utils/data';
import * as LucideIcons from 'lucide-react';

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  const IconComponent = ({ name }) => {
    const Icon = LucideIcons[name];
    return Icon ? <Icon size={24} /> : null;
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center text-primary-700 mb-12"
      >
        Hubungi Kami
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.section
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Card className="p-8">
            <h2 className="text-2xl font-semibold text-primary-600 mb-6">Kirim Pesan Kepada Kami</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                label="Nama Lengkap"
                name="fullName"
                {...register('fullName', { required: 'Nama lengkap wajib diisi' })}
                error={errors.fullName?.message}
                placeholder="Nama Anda"
              />
              <Input
                label="Email"
                type="email"
                name="email"
                {...register('email', {
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Alamat email tidak valid',
                  },
                })}
                error={errors.email?.message}
                placeholder="email@contoh.com"
              />
              <Input
                label="Subjek"
                name="subject"
                {...register('subject', { required: 'Subjek wajib diisi' })}
                error={errors.subject?.message}
                placeholder="Subjek pesan Anda"
              />
              <Textarea
                label="Pesan Anda"
                name="message"
                {...register('message', { required: 'Pesan wajib diisi' })}
                error={errors.message?.message}
                placeholder="Tulis pesan Anda di sini..."
              />
              <Button type="submit" variant="primary" className="w-full mt-4">
                Kirim Pesan
              </Button>
            </form>
          </Card>
        </motion.section>

        {/* Contact Info & Map */}
        <motion.section
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Card className="p-8 h-full flex flex-col">
            <h2 className="text-2xl font-semibold text-primary-600 mb-6">Informasi Kontak</h2>
            <ul className="space-y-4 text-gray-700 mb-8">
              <li className="flex items-center gap-3">
                <LucideIcons.Phone size={24} className="text-primary-500" />
                <span>{contactInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <LucideIcons.Mail size={24} className="text-primary-500" />
                <span>{contactInfo.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <LucideIcons.MapPin size={24} className="text-primary-500 mt-1" />
                <span>{contactInfo.address}</span>
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-primary-600 mb-4">Ikuti Kami</h3>
            <div className="flex space-x-4 mb-8">
              {contactInfo.social.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary-500 transition-colors duration-300"
                  aria-label={social.name}
                >
                  <IconComponent name={social.icon} size={32} />
                </a>
              ))}
            </div>

            <h3 className="text-xl font-semibold text-primary-600 mb-4">Lokasi Kami</h3>
            <div className="flex-grow bg-gray-200 rounded-lg overflow-hidden">
              {/* Placeholder for Map */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.303212609072!2d106.820790314769!3d-6.22087499549884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e4d0d0d0d1%3A0x123456789abcdef0!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Toko Sandal Anak Anak"
              ></iframe>
            </div>
          </Card>
        </motion.section>
      </div>
    </div>
  );
}

export default Contact;
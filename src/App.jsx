import { BrowserRouter } from 'react-router-dom';
import { motion } from 'framer-motion';
import About, { Skills } from './components/About';
import Experience from './components/Experience';
import Hackathons from './components/Hackathons';
import Hero from './components/Hero';
import aiBg from './assets/backgrounds/original-44dc7d8383528a28513e6919782b26dd.gif';

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 min-h-screen bg-[#0a0a0f]">
        {/* Background GIF - fixed behind everything */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="fixed inset-0 z-0 flex items-center justify-center">
          <img src={aiBg} alt="" className="max-w-[700px] w-full opacity-80"
            style={{ mask: 'radial-gradient(circle, black 40%, transparent 70%)', WebkitMask: 'radial-gradient(circle, black 40%, transparent 70%)' }} />
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          <Hero />

          <div className="max-w-7xl mx-auto sm:px-16 px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="py-12 flex lg:flex-row flex-col gap-12">
              <div className="lg:flex-1">
                <About />
              </div>
              <div className="lg:flex-1">
                <Experience />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="pb-12">
              <Skills />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="pb-12">
              <Hackathons />
            </motion.div>

            <motion.footer
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="py-8 border-t border-french/15 flex sm:flex-row flex-col justify-between items-center gap-4">
              <p className="text-taupe text-[13px] font-poppins">
                © 2026 Sebastian Campos Salcedo
              </p>
              <a href="mailto:sebastiancamsal2021@gmail.com"
                className="text-secondary text-[13px] font-poppins hover:text-white transition">
                sebastiancamsal2021@gmail.com
              </a>
            </motion.footer>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;

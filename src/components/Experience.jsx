import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { styles } from '../styles';
import { experiences } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';

export const ExperienceModal = ({ experience, onClose }) => {
  return (
    <AnimatePresence>
      {experience && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.25 }}
        className="relative bg-[#0a0a0f]/85 backdrop-blur-xl p-8 rounded-2xl w-full max-w-2xl z-10 border border-french/25 shadow-[0_4px_40px_rgba(168,85,247,0.25)] max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-taupe hover:text-white text-[24px] transition">
          ✕
        </button>

        <div className="flex items-center gap-4 mb-6 pr-8">
          {experience.icon && (
            <div className="w-14 h-14 rounded-xl bg-jet/40 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={experience.icon}
                alt={experience.company_name}
                className="w-10 h-10 object-contain"
              />
            </div>
          )}
          <div>
            <h3 className="text-white text-[24px] font-bold font-poppins">
              {experience.title}
            </h3>
            <p className="text-battleGray text-[16px] font-poppins">
              {experience.company_name} · {experience.date}
            </p>
            {experience.result && (
              <p className="text-secondary text-[13px] font-poppins font-medium mt-1">
                {experience.result}
              </p>
            )}
          </div>
        </div>

        <div className="w-full h-[1px] bg-french/20 my-4" />

        <ul className="space-y-3">
          {experience.points.map((point, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-silver text-[14px] leading-[22px] font-poppins">
              <span className="text-french leading-[22px] text-[6px] shrink-0">●</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
};

const ExperienceCard = ({ experience, index, onClick }) => (
  <motion.div
    variants={fadeIn('up', 'spring', index * 0.2, 0.75)}
    className="group rounded-2xl bg-jet/40 backdrop-blur-md
      shadow-[0_2px_15px_rgba(168,85,247,0.1)]
      hover:shadow-[0_4px_25px_rgba(168,85,247,0.2)] transition-all duration-300
      cursor-pointer hover:bg-jet/60"
    onClick={onClick}>
    <div className="flex items-center gap-4 p-5">
      <div className="w-12 h-12 rounded-xl bg-jetLight flex items-center justify-center overflow-hidden shrink-0">
        <img
          src={experience.icon}
          alt={experience.company_name}
          className="w-8 h-8 object-contain"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-white text-[17px] font-bold font-poppins">
          {experience.title}
        </h3>
        <p className="text-battleGray text-[14px] font-poppins">
          {experience.company_name}
        </p>
      </div>
      <div className="flex flex-col items-end shrink-0 hidden sm:flex gap-1">
        <span className="text-secondary text-[12px] font-poppins font-medium">
          {experience.date}
        </span>
        <span className="text-french text-[12px] font-poppins">
          View details →
        </span>
      </div>
    </div>
  </motion.div>
);

const Experience = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div id="work">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>
          What I've done so far
        </p>
        <h2 className={styles.sectionHeadText}>
          Work Experience.
        </h2>
      </motion.div>

      <div className="mt-8 flex flex-col gap-4">
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={index}
            experience={experience}
            index={index}
            onClick={() => setSelected(experience)}
          />
        ))}
      </div>

      <ExperienceModal
        experience={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
};

export default Experience;

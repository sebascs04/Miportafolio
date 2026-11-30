import { useState } from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { hackathons } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { ExperienceModal } from './Experience';

const HackathonCard = ({ item, index, onClick }) => {
  const clickable = item.points.length > 0;

  return (
    <motion.div
      variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
      className={`group rounded-2xl bg-jet/40 backdrop-blur-md p-5 flex flex-col gap-2
        shadow-[0_2px_15px_rgba(168,85,247,0.1)] transition-all duration-300
        ${item.featured ? 'border border-french/25' : ''}
        ${clickable ? 'cursor-pointer hover:bg-jet/60 hover:shadow-[0_4px_25px_rgba(168,85,247,0.2)]' : ''}`}
      onClick={clickable ? onClick : undefined}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-white text-[17px] font-bold font-poppins">
            {item.title}
          </h3>
          {item.company_name && <p className="text-battleGray text-[14px] font-poppins">
            {item.company_name}
          </p>}
        </div>
        <span className="text-secondary text-[12px] font-poppins font-medium shrink-0">
          {item.date}
        </span>
      </div>

      {item.summary && (
        <p className="text-silver text-[14px] leading-[22px] font-poppins">
          {item.summary}
        </p>
      )}

      {item.tags && (
        <div className="flex flex-wrap gap-2 mt-1">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full border border-french/25 text-white/85 text-[12px] font-poppins bg-jet/30">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 mt-auto pt-1">
        <span className="text-secondary text-[13px] font-poppins font-medium">
          {item.result}
        </span>
        {clickable && (
          <span className="text-french text-[12px] font-poppins">
            View details →
          </span>
        )}
      </div>
    </motion.div>
  );
};

const Hackathons = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div id="hackathons">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I&apos;ve built outside work</p>
        <h2 className={styles.sectionHeadText}>Hackathons.</h2>
      </motion.div>

      <div className="mt-8 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        {hackathons.map((item, index) => (
          <HackathonCard
            key={item.title}
            item={item}
            index={index}
            onClick={() => setSelected(item)}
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

export default Hackathons;

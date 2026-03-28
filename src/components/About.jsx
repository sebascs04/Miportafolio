import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { fadeIn, textVariant } from '../utils/motion';
import {
  python, fastapi, aws, docker, langchain, dynamodb, redis,
  openai, tensorflow, typescript, javascript, reactjs,
  nextjsIcon, tailwind, nodejs, git, celery, numpy, pandas,
} from '../assets';

const skillCategories = [
  {
    title: 'LLM Engineering',
    icons: [openai, langchain],
    iconNames: ['OpenAI', 'LangChain'],
    tags: ['Context Engineering', 'RAG', 'Multi-Agent', 'LangGraph', 'Guardrails', 'Model Routing', 'Prompt Caching', 'MCP', 'Evals', 'A/B Testing', 'Vibe Coding'],
  },
  {
    title: 'Backend',
    icons: [python, fastapi, celery, nodejs, redis],
    iconNames: ['Python', 'FastAPI', 'Celery', 'Node.js', 'Redis'],
    tags: ['Pydantic', 'LangGraph', 'LangChain'],
  },
  {
    title: 'Frontend',
    icons: [reactjs, nextjsIcon, typescript, javascript, tailwind],
    iconNames: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    tags: [],
  },
  {
    title: 'Cloud & DevOps',
    icons: [aws, docker, dynamodb],
    iconNames: ['AWS', 'Docker', 'DynamoDB'],
    tags: ['Lambda', 'SQS', 'S3', 'ECS Fargate', 'CloudWatch', 'CloudFormation', 'Bitbucket Pipelines'],
  },
  {
    title: 'AI & Data',
    icons: [tensorflow, numpy, pandas],
    iconNames: ['TensorFlow', 'NumPy', 'Pandas'],
    tags: ['Scikit-learn', 'Weaviate', 'Matplotlib'],
  },
];

const About = () => {
  return (
    <div id="about">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>About & Skills.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-silver text-[15px] leading-[26px] max-w-3xl">
        LLM Engineer at Qamaq Inc (U.S.), designing and optimizing AI agents
        for a SaaS platform deployed on AWS with a microservices architecture.
        Specialized in context engineering, advanced RAG, multi-agent
        orchestration, and post-output guardrails. Strong foundation in
        backend (FastAPI, DynamoDB, Celery) and frontend (Next.js, React).
      </motion.p>

      <div className="mt-10 flex flex-col gap-6">
        {skillCategories.map((cat, index) => (
          <motion.div
            key={cat.title}
            variants={fadeIn('up', 'spring', index * 0.15, 0.5)}
            className="flex sm:flex-row flex-col gap-4 items-start">
            {/* Category title */}
            <h4 className="text-white font-bold text-[15px] font-poppins sm:w-[160px] shrink-0 mt-1">
              {cat.title}
            </h4>

            {/* Icons + Tags */}
            <div className="flex flex-wrap items-center gap-3">
              {cat.icons.map((icon, i) => (
                <div key={i} className="relative group w-9 h-9 bg-jet/50 rounded-lg p-1.5 flex items-center justify-center
                  hover:bg-french/20 transition-colors duration-200 cursor-default">
                  <img src={icon} alt="" className="w-full h-full object-contain" />
                  {cat.iconNames?.[i] && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-jet text-white text-[11px]
                      px-2 py-1 rounded font-poppins whitespace-nowrap opacity-0 group-hover:opacity-100
                      transition-opacity duration-200 pointer-events-none">
                      {cat.iconNames[i]}
                    </span>
                  )}
                </div>
              ))}
              {cat.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border border-french/25 text-white/85 text-[12px] font-poppins bg-jet/30">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default About;

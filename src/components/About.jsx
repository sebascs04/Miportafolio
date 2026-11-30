import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { fadeIn, textVariant } from '../utils/motion';
import {
  python, fastapi, aws, docker, langchain, dynamodb, redis,
  openai, tensorflow, typescript, javascript, reactjs,
  nextjsIcon, tailwind, nodejs, git, celery, numpy, pandas,
  pydantic, langgraph, mcp, scikitlearn, bitbucket,
  awsLambda, awsSqs, awsS3, awsFargate, awsCloudwatch, awsCloudformation, weaviate,
  neo4j, supabase, googlecloud, php, mysql, mariadb, sqlserver, gemini, awsElasticache,
  html, css,
} from '../assets';

const skillCategories = [
  {
    title: 'LLM Engineering',
    wide: true,
    icons: [mcp],
    iconNames: ['MCP'],
    tags: ['Context Engineering', 'Advanced RAG', 'Hybrid Search', 'Reranking', 'Hierarchical Chunking', 'Multi-Agent', 'ReAct', 'Plan-and-Execute', 'Evals', 'A/B Testing', 'Guardrails', 'Model Routing', 'Prompt Caching', 'AI-Assisted Development'],
  },
  {
    title: 'Languages',
    icons: [python, typescript, javascript, php, html, css],
    iconNames: ['Python', 'TypeScript', 'JavaScript', 'PHP', 'HTML', 'CSS'],
    tags: [],
  },
  {
    title: 'Backend',
    icons: [fastapi, celery, langgraph, langchain, nodejs, pydantic],
    iconNames: ['FastAPI', 'Celery', 'LangGraph', 'LangChain', 'Node.js', 'Pydantic'],
    tags: [],
  },
  {
    title: 'Frontend',
    icons: [nextjsIcon, reactjs, tailwind],
    iconNames: ['Next.js', 'React', 'Tailwind CSS'],
    tags: [],
  },
  {
    title: 'Databases',
    icons: [weaviate, neo4j, supabase, redis, dynamodb, mysql, mariadb, sqlserver],
    iconNames: ['Weaviate (vector DB)', 'Neo4j (graph)', 'Supabase (Postgres)', 'Redis', 'DynamoDB', 'MySQL', 'MariaDB', 'SQL Server'],
    tags: [],
  },
  {
    title: 'Cloud & DevOps',
    wide: true,
    icons: [aws, awsLambda, awsSqs, awsS3, awsFargate, awsElasticache, awsCloudwatch, awsCloudformation, googlecloud, docker, bitbucket, git],
    iconNames: ['AWS', 'Lambda', 'SQS', 'S3', 'ECS Fargate', 'ElastiCache', 'CloudWatch', 'CloudFormation', 'Google Cloud', 'Docker', 'Bitbucket Pipelines', 'Git'],
    tags: ['Cloud Run', 'Compute Engine', 'Vertex AI'],
  },
  {
    title: 'AI & Data',
    icons: [openai, gemini, tensorflow, scikitlearn, pandas, numpy],
    iconNames: ['OpenAI API', 'Gemini (Vertex AI)', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
    tags: ['LLMs', 'RAG'],
  },
];

const About = () => {
  return (
    <div id="about">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>About.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-silver text-[15px] leading-[26px] max-w-3xl">
        LLM Engineer with experience in context engineering, advanced RAG,
        agent architecture and optimization of language models in production.
        Currently at Qamaq Inc (U.S.), designing and optimizing AI agents for
        a SaaS platform deployed on AWS with a microservices architecture.
        Strong foundation in backend (FastAPI, DynamoDB, Celery) and frontend
        (Next.js, React).
      </motion.p>

      <motion.p
        variants={fadeIn('', '', 0.15, 1)}
        className="mt-4 text-silver text-[15px] leading-[26px] max-w-3xl">
        Systems Engineering graduate (top fifth) from Universidad Nacional del
        Callao (2021 – 2026).
      </motion.p>
    </div>
  );
};

export const Skills = () => {
  return (
    <div id="skills">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I work with</p>
        <h2 className={styles.sectionHeadText}>Skills.</h2>
      </motion.div>

      <div className="mt-8 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        {skillCategories.map((cat, index) => (
          <motion.div
            key={cat.title}
            variants={fadeIn('up', 'spring', index * 0.1, 0.5)}
            className={`rounded-2xl bg-jet/40 backdrop-blur-md p-5 shadow-[0_2px_15px_rgba(168,85,247,0.1)]
              ${cat.wide ? 'lg:col-span-2' : ''}`}>
            <h4 className="text-white font-bold text-[15px] font-poppins">
              {cat.title}
            </h4>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {cat.icons.map((icon, i) => (
                <div key={i} className="relative group w-9 h-9 bg-jet/50 rounded-lg p-1.5 flex items-center justify-center
                  hover:bg-french/20 transition-colors duration-200 cursor-default">
                  <img src={icon} alt={cat.iconNames?.[i] || ''} className="w-full h-full object-contain" />
                  {cat.iconNames?.[i] && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-jet text-white text-[11px]
                      px-2 py-1 rounded font-poppins whitespace-nowrap opacity-0 group-hover:opacity-100
                      transition-opacity duration-200 pointer-events-none z-10">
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

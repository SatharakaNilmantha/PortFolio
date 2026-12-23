import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBriefcase, FaCalendarAlt, FaCheckCircle, FaChevronDown,
  FaReact, FaNodeJs, FaDocker, FaGithub, FaDatabase, FaServer, FaMicrochip
} from 'react-icons/fa';
import {
  SiSpring, SiSpringboot, SiSpringsecurity, SiApachekafka,
  SiTailwindcss, SiExpress, SiGrafana, SiApachejmeter,
  SiJsonwebtokens, SiMysql, SiNginx
} from 'react-icons/si';
import './Experience.css';

const techIcons = {
  'Node.js':                <FaNodeJs />,
  'Express.js':             <SiExpress />,
  'React.js':               <FaReact />,
  React:                    <FaReact />,
  'Tailwind CSS':           <SiTailwindcss />,
  MySQL:                    <SiMysql />,
  'Spring Boot':            <SiSpringboot />,
  'Spring Cloud':           <SiSpring />,
  'Spring Security':        <SiSpringsecurity />,
  Eureka:                   <FaServer />,
  Kafka:                    <SiApachekafka />,
  'Apache Kafka':           <SiApachekafka />,
  Docker:                   <FaDocker />,
  Nginx:                    <SiNginx />,
  JWT:                      <SiJsonwebtokens />,
  Grafana:                  <SiGrafana />,
  JMeter:                   <SiApachejmeter />,
  'Hikvision PushSDK/OTAP': <FaMicrochip />,
  'ISUP 5.0 (EHome)':       <FaMicrochip />,
  'ZKTeco iClock':          <FaMicrochip />,
  'Hikvision API':          <FaMicrochip />,
  GitHub:                   <FaGithub />,
  Microservices:            <FaServer />,
  Biometric:                <FaMicrochip />,
  MongoDB:                  <FaDatabase />,
};

const experiences = [
  {
    id: 1,
    role: 'Junior Associate Software Engineer',
    company: 'Cyber Mas Solutions (Pvt) Ltd., Colombo, Sri Lanka',
    period: 'May 2026 – Present',
    type: 'Full-time',
    dotColor: '#00F0FF',
    gradient: 'linear-gradient(90deg, #007AFF, #00F0FF)',
    tech: [
      'Node.js', 'Express.js', 'React.js', 'Tailwind CSS', 'MySQL',
      'Spring Boot', 'Spring Cloud', 'Spring Security', 'Eureka', 'Kafka',
      'Docker', 'Nginx', 'JWT', 'Hikvision PushSDK/OTAP', 'ISUP 5.0 (EHome)',
      'ZKTeco iClock',
    ],
    highlights: [
      'Implemented Spring Boot microservices with Spring Cloud (Eureka, API Gateway) and Spring Security (JWT).',
      'Maintain the payroll system, optimize MySQL queries, and improve fingerprint matching.',
      'Built Hikvision device connectivity via PushSDK (OTAP) and ISUP 5.0 (EHome) authentication, heartbeat keep-alive, real-time attendance upload, command acknowledgement, and graceful logout.',
      'Integrated ZKTeco via iClock push protocol for multi-brand attendance sync, added online/offline tracking, multipart/JSON parsing, and request tracing.',
      'Develop features and RESTful APIs (Node.js, Express.js, JWT), React.js + Tailwind CSS UI, and manage Docker + Nginx.',
    ],
    projects: [],
  },
  {
    id: 2,
    role: 'Software Engineer Intern',
    company: 'Cyber Mas Solutions (Pvt) Ltd., Colombo, Sri Lanka',
    period: 'November 2025 – May 2026',
    type: 'Internship',
    dotColor: '#007AFF',
    gradient: 'linear-gradient(90deg, #007AFF, #00F0FF)',
    tech: [
      'Spring Boot', 'Spring Cloud', 'Eureka', 'Apache Kafka',
      'Node.js', 'Express.js', 'React.js', 'Tailwind CSS', 'MySQL',
      'Docker', 'Nginx', 'Grafana', 'JMeter', 'JWT', 'Hikvision API',
    ],
    highlights: [],
    projects: [
      {
        name: 'Smart Dispatch System',
        tech: [
          'Java Spring Boot', 'Spring Cloud', 'Eureka', 'Apache Kafka',
          'React.js', 'Tailwind CSS', 'MySQL', 'Docker', 'Nginx',
          'Grafana', 'JMeter', 'JWT',
        ],
        points: [
          'Built a microservices dispatch platform with barcode generation/scanning for instant package retrieval, developed React.js + Tailwind CSS frontend via Spring Cloud API Gateway.',
          'Architected Spring Boot microservices with Eureka, API Gateway, and Apache Kafka events.',
          'Developed SMS module (dispatch/delivery notifications) via Kafka events, secured services with JWT, HTTPS, and database-per-service MySQL.',
          'Deployed with Docker + Nginx on Ubuntu, monitored with Grafana, and load-tested with JMeter under peak load.',
        ],
      },
      {
        name: 'VETAHR Payroll Management System',
        tech: [
          'Node.js', 'Express.js', 'React.js', 'Tailwind CSS',
          'MySQL', 'Docker', 'Nginx', 'JWT', 'Hikvision API',
        ],
        points: [
          'Developed automated payroll system for attendance, leave, and payroll with ETF/EPF and bank salary transfers, integrated Hikvision fingerprint terminals for real-time attendance.',
          'Built secure REST APIs (Node.js, Express.js, JWT), responsive React.js + Tailwind CSS UI in an Agile team.',
          'Deployed with Docker + Nginx on cloud infrastructure with a managed cloud database.',
        ],
      },
    ],
  },
];

export default function Experience() {
  const [expanded, setExpanded] = useState({});
  const toggle = (expId, projIdx) => {
    const key = `${expId}-${projIdx}`;
    setExpanded(p => ({ ...p, [key]: !p[key] }));
  };

  return (
    <section className="section experience" id="experience">
      {/*  Stylized Watermark */}
      <div className="section-watermark watermark-center" aria-hidden="true">
        <span className="watermark-text">TIMELINE</span>
      </div>

      <div className="container">
        <motion.div
          className="section-header-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">My Journey</span>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Building real-world solutions from day one — dispatching packages, calculating payroll,
            and shipping production code.
          </p>
        </motion.div>

        <div className="exp-timeline">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="exp-entry"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Dot */}
              <div className="exp-dot" style={{ '--dot-color': exp.dotColor }}>
                <FaBriefcase />
              </div>

              {/* Card */}
              <div className="exp-card">
                <div className="exp-card-accent" style={{ background: exp.gradient }} />
                <div className="exp-card-body">
                  {/* Header */}
                  <div className="exp-card-head">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <p className="exp-company">{exp.company}</p>
                    </div>
                    <div className="exp-badges">
                      <span className="exp-badge badge-type">{exp.type}</span>
                      <span className="exp-badge badge-period">
                        <FaCalendarAlt /> {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Tech */}
                  <div className="exp-tech-row">
                    {exp.tech.map(t => (
                      <span key={t} className="exp-tech-pill">
                        {techIcons[t] && <span>{techIcons[t]}</span>}
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  {exp.highlights.length > 0 && (
                    <ul className="exp-highlights">
                      {exp.highlights.map((h, j) => (
                        <li key={j}>
                          <FaCheckCircle className="exp-check" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Projects accordion */}
                  {exp.projects.length > 0 && (
                    <div>
                      <p className="exp-projects-label">Key Projects</p>
                      {exp.projects.map((proj, pIdx) => {
                        const key = `${exp.id}-${pIdx}`;
                        const open = !!expanded[key];
                        return (
                          <div key={pIdx} className="exp-project-item">
                            <button
                              className="exp-project-toggle"
                              onClick={() => toggle(exp.id, pIdx)}
                            >
                              <span className="exp-project-name">{proj.name}</span>
                              <span className="proj-tech-mini">
                                {proj.tech.slice(0, 3).map(t => (
                                  <span key={t} className="proj-pill-sm">{t}</span>
                                ))}
                              </span>
                              <FaChevronDown className={`exp-chevron${open ? ' open' : ''}`} />
                            </button>
                            <AnimatePresence>
                              {open && (
                                <motion.div
                                  className="exp-project-body"
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3 }}
                                  style={{ overflow: 'hidden' }}
                                >
                                  <div className="exp-proj-tech-full">
                                    {proj.tech.map(t => (
                                      <span key={t} className="proj-pill-sm">{t}</span>
                                    ))}
                                  </div>
                                  <ul className="exp-project-points">
                                    {proj.points.map((pt, k) => (
                                      <li key={k}>
                                        <FaCheckCircle className="exp-check" />
                                        <span>{pt}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

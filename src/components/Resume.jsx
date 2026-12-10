import {motion} from 'framer-motion';import {Download} from 'lucide-react';import {projects} from '../data.js';import '../styles/Resume.css';
const skills=['React.js','Java','Spring Boot','JavaScript','HTML/CSS','REST APIs','MySQL / SQL','Git'];
const fade=i=>({initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{delay:.5+i*.1}});
export default function Resume(){
  return(<section className="resume"><div className="rs-top"><h2 className="rs-h">RESUME</h2>
    <a className="rs-dl" href="/Tharan_Resume.pdf" download><Download size={16}/> Download Resume</a></div>
    <div className="rs-grid">
      <motion.div className="rs-card" {...fade(0)}><h3>Skills</h3><div className="rs-tags">{skills.map(s=><em key={s}>{s}</em>)}</div></motion.div>
      <motion.div className="rs-card" {...fade(1)}><h3>Education</h3><p><b>B.Tech — Information Technology</b><br/>Add your college &amp; year here.</p></motion.div>
      <motion.div className="rs-card" {...fade(2)}><h3>Experience</h3><p><b>Frontend &amp; Full-Stack Projects</b><br/>Built responsive web apps, integrated REST APIs and practical software solutions.</p></motion.div>
      <motion.div className="rs-card" {...fade(3)}><h3>Projects</h3><ul>{projects.map(p=><li key={p.id}><b>{p.title}</b> — {p.tech.join(', ')}</li>)}</ul></motion.div>
    </div></section>);
}

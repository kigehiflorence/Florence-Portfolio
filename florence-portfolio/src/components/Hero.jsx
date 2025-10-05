import { motion } from 'framer-motion';
import { useTypewriter } from "react-simple-typewriter";
import { siteData } from '../data';

export default function Hero(){
  const [text] = useTypewriter({
    words: [`Hi, I'm ${siteData.name} 👋`, siteData.role, 'I build interactive experiences.'],
    loop: 0,
    typeSpeed: 80,
    deleteSpeed: 50,
    delaySpeed: 1500
  });

  return (
    <section className="relative h-screen flex items-center justify-center bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid-pink opacity-20 pointer-events-none"></div>

      <img src="/assets/photo.jpg" alt={`${siteData.name}`} className="absolute top-8 left-8 w-32 h-32 rounded-full border-4 border-pinkVibe shadow-[0_0_20px_#ff1493]" />

      <div className="text-center px-4">
        <motion.h1 initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}} className="text-4xl md:text-6xl font-heading text-pinkVibe">
          {text}<span className="blinker">|</span>
        </motion.h1>

        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.6}} className="mt-6 flex gap-4 justify-center">
          <a href={siteData.resume} download className="px-5 py-2 rounded-full bg-pinkVibe text-black">Resume</a>
          <a href="#projects" className="px-5 py-2 rounded-full border border-pinkVibe">Projects</a>
        </motion.div>
      </div>
    </section>
  );
}

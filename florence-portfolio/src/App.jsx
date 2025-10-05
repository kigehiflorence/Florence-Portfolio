import { motion } from 'framer-motion';
import { useTypewriter } from "react-simple-typewriter";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";

export default function FlorencePortfolio() {
  const [text] = useTypewriter({
    words: ["Hi, I'm Florence 👋", "Front-End Developer | Software Engineer"],
    loop: {},
  });

  // ✅ This is the only return — everything stays inside this function
  return (
    <div className="bg-black text-white min-h-screen font-[Quicksand]">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,20,147,0.15),transparent_60%)] animate-pulse" />
        <div className="absolute top-0 left-0 w-full h-full bg-grid-pink opacity-20" />

        <motion.img
          src="/your-photo.jpg"
          alt="Florence Kigehi"
          className="absolute top-10 left-10 w-32 h-32 object-cover rounded-full border-4 border-pink-500 shadow-[0_0_20px_#ff1493]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        />

        <motion.h1
          className="text-4xl md:text-6xl font-bold text-pink-500 drop-shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {text}
        </motion.h1>

        <motion.div
          className="mt-8 flex gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          <Button className="bg-pink-500 text-black hover:bg-pink-600">Resume</Button>
          <Button className="border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-black">Projects</Button>
          <Button className="border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-black">Contact</Button>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 md:px-20">
        <h2 className="text-3xl text-pink-500 font-bold mb-6">About Me</h2>
        <p className="text-gray-300 leading-relaxed max-w-3xl">
          Certified, creative, and highly skilled Front-End Developer with demonstrated expertise in designing and building scalable, user-centric web applications using modern JavaScript frameworks and responsive design principles. Proficient in HTML5, CSS3, JavaScript, TypeScript, and React, with practical experience in REST APIs, Node.js, and Next.js. Dedicated to delivering clean, efficient, and accessible digital solutions that elevate usability, optimize performance, and strengthen security.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 md:px-20 bg-[#111]">
        <h2 className="text-3xl text-pink-500 font-bold mb-6">Technical Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['HTML5','CSS3','JavaScript','TypeScript','React','Next.js','TailwindCSS','Node.js','MongoDB','Python','Figma','Git','REST APIs','SCSS','Responsive Design'].map(skill => (
            <Card key={skill} className="bg-black border border-pink-500/30 hover:border-pink-500 transition-all">
              <CardContent className="text-center text-pink-400 py-6">{skill}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 md:px-20">
        <h2 className="text-3xl text-pink-500 font-bold mb-6">Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[{
            title: 'Movie Recommender App',
            desc: 'A React-based movie recommendation site with API integration.',
            link: 'https://689ce7998b0eb27aa73d266a--kigehimovie-reccomender.netlify.app/'
          },{
            title: 'Mock Shopping Site',
            desc: 'A responsive e-commerce mockup with cart and API-powered checkout.',
            link: '#'
          },{
            title: 'React Learning App',
            desc: 'An educational app built with React, focusing on intuitive UX.',
            link: '#'
          },{
            title: 'Interactive Web Forms',
            desc: 'Custom web forms with validation, error handling, and smooth UX.',
            link: '#'
          }].map(project => (
            <Card key={project.title} className="bg-black border border-pink-500/30 hover:border-pink-500 transition-all">
              <CardContent className="p-6">
                <h3 className="text-xl text-pink-400 font-bold mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-2">{project.desc}</p>
                <a href={project.link} target="_blank" rel="noreferrer" className="text-pink-400 hover:underline">View Project</a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 md:px-20 bg-[#111]">
        <h2 className="text-3xl text-pink-500 font-bold mb-6">Experience</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-xl text-pink-400 font-bold">ICT Intern - County Government of Bungoma</h3>
            <p className="text-gray-400 text-sm mb-2">May 14th 2025 - July 2025</p>
            <ul className="list-disc ml-5 text-gray-300">
              <li>Contributed to the development of official county websites.</li>
              <li>Supported content management, IT operations, and troubleshooting.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl text-pink-400 font-bold">Web Developer | Applications Developer - Personal Projects</h3>
            <p className="text-gray-400 text-sm mb-2">2023 - Present</p>
            <ul className="list-disc ml-5 text-gray-300">
              <li>Developed websites and apps with focus on usability, responsiveness, and accessibility.</li>
              <li>Created a mock shopping site with product listings, cart, and API checkout.</li>
              <li>Designed interactive web forms with validation and smooth UX.</li>
              <li>Applied responsive design for mobile-friendly performance.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6 md:px-20">
        <h2 className="text-3xl text-pink-500 font-bold mb-6">Education & Certifications</h2>
        <div className="space-y-4 text-gray-300">
          <p><strong className="text-pink-400">Bachelor of Computer Science</strong> | Kibabii University | Expected 2026</p>
          <ul className="list-disc ml-5">
            <li>Relevant Coursework: Web Design, Computing Essentials, Internet Technologies</li>
          </ul>
          <p><strong className="text-pink-400">ALX Academy Certificates</strong> (2025): Professional Foundations, Front-End Development, Pro-Dev Front-End</p>
          <p><strong className="text-pink-400">FreeCodeCamp</strong>: Responsive Web Design (2024)</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 md:px-20 bg-[#111] text-center">
        <h2 className="text-3xl text-pink-500 font-bold mb-6">Contact Me</h2>
        <p className="text-gray-300">I'm open to collaborations, internships, and full-time opportunities.</p>
        <div className="mt-6 space-x-4">
          <a href="mailto:florencekigehi@gmail.com" className="text-pink-400 hover:underline">florencekigehi@gmail.com</a>
          <a href="https://github.com/kigehiflorence" target="_blank" rel="noreferrer" className="text-pink-400 hover:underline">GitHub</a>
          <p className="text-gray-400">📍 Bungoma, Kenya</p>
        </div>
      </section>
    </div>
  );
}

import react from 'react';
import Navbar from './Navbar.jsx';
import { Github, Linkedin, Mail, ArrowRight, Code2, Database, Layout } from 'lucide-react';

const Home = () => {
  return (
    <div id="home" className="min-h-screen bg-black text-white flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
        
      
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-green-500 font-medium tracking-wide text-lg mb-4">
            HELLO, 
          </h2>
          
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            I'm <span className="text-white">Wanjiru Maina</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
            A <span className="text-green-400 font-semibold">Junior Full Stack Developer</span> specializing in the MERN stack. 
            I build accessible, user friendly web applications.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#projects"
              className="flex items-center justify-center gap-2 bg-green-600 text-black font-bold px-8 py-3 rounded-md hover:bg-green-500 transition-all hover:scale-105"
            >
              View My Work <ArrowRight size={20} />
            </a>
            
            <a 
              href="#contact"
              className="flex items-center justify-center gap-2 border border-green-500 text-green-500 font-bold px-8 py-3 rounded-md hover:bg-green-900/30 transition-all"
            >
              Contact Me
            </a>
          </div>

          
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-wrap justify-center md:justify-start gap-6 text-gray-500">
             <div className="flex items-center gap-2 hover:text-green-400 transition-colors">
                <Code2 size={20} /> <span>React.js</span>
             </div>
             <div className="flex items-center gap-2 hover:text-green-400 transition-colors">
                <Database size={20} /> <span>MongoDB</span>
             </div>
             <div className="flex items-center gap-2 hover:text-green-400 transition-colors">
                <Layout size={20} /> <span>Tailwind</span>
             </div>
          </div>
        </div>

       
        

      </div>
    </div>
  );
};

export default Home;
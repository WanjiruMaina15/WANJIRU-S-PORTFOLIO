import React from 'react';
import { BookOpen, Monitor, Server, Terminal } from 'lucide-react';

const About = () => {

  const skills = [
    {
      category: "Frontend",
      icon: <Monitor size={20} className="text-green-500" />,
      items: ["React.js", "Tailwind CSS", "HTML5/CSS3", "JavaScript )"]
    },
    {
      category: "Backend",
      icon: <Server size={20} className="text-green-500" />,
      items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs"]
    },
    {
      category: "Tools & Others",
      icon: <Terminal size={20} className="text-green-500" />,
      items: ["Git/GitHub", "Vite", "Postman", "VS Code", "SQL"]
    },
    {category: "Languages",
      
      items: ["JaavaScript", "Python", ],
    }
  ];

  return (
    <div id="about" className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
         
          <h3 className="text-3xl md:text-4xl font-bold">
            About <span className="text-green-500">Me</span>
          </h3>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
  
          <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
            <p>
              Hello! I'm <span className="text-white font-bold">Wanjiru Maina</span>. 
              My journey into tech wasn't a straight line—and that's my greatest strength.
            </p>
            
            <p>
              With a background in <span className="text-green-400">Biochemistry</span> and professional experience in <span className="text-green-400">Sales and Marketing as a Medical Representative</span>, I randomly had an idea to build an online platform to link doctors to medicl representatives(It was becoming tedious to have physical meetings with the HCPS).With the idea I took the bold move to enroll in a coding bootcamp to learn web development and turn my idea into reality.That has been the journey for the past 6mths and let me say I am loving it!
            </p>

            <p>
              I am currently pivoting into <span className="text-white font-bold">Software Development</span>, focusing on the MERN stack. I love building tools that solve real problems—like 
              <span className="text-green-500 italic"> MyChanjo</span>, an app helping parents track vaccinations.
            </p>

            <div className="flex gap-6 pt-6">
              <div className="border-l-4 border-green-600 pl-4">
                <h4 className="text-3xl font-bold text-white">6</h4>
                <p className="text-sm text-gray-500">Months Coding</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h4 className="text-3xl font-bold text-white">3</h4>
                <p className="text-sm text-gray-500">Projects Built</p>
              </div>
            </div>
          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skillGroup, index) => (
              <div 
                key={index} 
                className={`bg-gray-900/50 p-6 rounded-lg border border-gray-800 hover:border-green-500/50 transition-all duration-300 hover:-translate-y-1 ${index === 2 ? 'sm:col-span-2' : ''}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-black rounded-lg border border-gray-800">
                    {skillGroup.icon}
                  </div>
                  <h4 className="font-bold text-lg text-white">{skillGroup.category}</h4>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <span 
                      key={item} 
                      className="px-3 py-1 bg-green-900/20 text-green-400 text-sm rounded-full border border-green-900/30"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;
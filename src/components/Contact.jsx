import React from 'react';



import { Mail, MapPin, Phone, Send, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <div id="contact" className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-green-500 font-medium tracking-widest text-sm uppercase mb-3">
            Get In Touch
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold">
            Contact <span className="text-green-500">Me</span>
          </h3>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          
          <div className="space-y-8">
           
            <p className="text-gray-400 text-lg mb-8">
              I am currently open to full-time opportunities as a Junior Developer. 
              Have any question, a project idea, or just want to say hi? Drop me a message!
            </p>

            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gray-900 rounded-lg border border-gray-800 text-green-500">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a href="mailto:wanjjirumaina@gmail.com" className="text-white hover:text-green-500 transition-colors">
                    wanjjirumaina@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-gray-900 rounded-lg border border-gray-800 text-green-500">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-white">+254 713 854 865</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-gray-900 rounded-lg border border-gray-800 text-green-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-white">Nairobi, Kenya</p>
                </div>
              </div>
            </div>

            <div className="pt-8 flex gap-4">
              <a href="https://github.com/WanjiruMaina15"   target="_blank" rel="noopener noreferrer"
              className="p-3 bg-gray-900 rounded-full border border-gray-800 hover:border-green-500 hover:text-green-500 transition-all">
                
                <Github size={20} />
              
              </a>
              <a href="http://linkedin.com/in/esther-maina-283795b3" target="_blank" rel="noopener noreferrer"className="p-3 bg-gray-900 rounded-full border border-gray-800 hover:border-green-500 hover:text-green-500 transition-all">
                <Linkedin size={20} />
                
              </a>
            </div>
          </div>

          <form className="bg-gray-900/30 p-8 rounded-2xl border border-gray-800 shadow-xl">
            <div className="space-y-6">
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                <input 
                  type="text" 
            
                  className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Email</label>
                <input 
                  type="email" 
                
                  className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                />
              </div>

          
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  rows="4"
             
                  className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-green-600 text-black font-bold py-3 px-6 rounded-lg hover:bg-green-500 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>

            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Contact;
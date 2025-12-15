import react from 'react';


export default function Footer() {
  return (
    <footer className="w-full bg-gray-800 text-white py-6 mt-10">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} Wanjiru Maina. All rights reserved.</p>
      </div>
    </footer>
  );
}   
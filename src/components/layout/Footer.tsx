import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} Enterprise Task Manager. All rights reserved.</p>

        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">
            <FaFacebook size={20} />
          </a>
          <a href="#" className="hover:text-white transition">
            <FaTwitter size={20} />
          </a>
          <a href="#" className="hover:text-white transition">
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

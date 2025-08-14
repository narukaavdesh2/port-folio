import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Download } from 'lucide-react';
import Button from '../components/UI/Button';
import { Link } from 'react-router-dom';
import SEO from '../components/UI/SEO';

const Home = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about-section');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SEO
        title="Avdesh Singh - Aspiring Full-Stack Developer"
        description="Welcome to the portfolio of Avdesh Singh, an aspiring full-stack developer passionate about Python and MERN stack development."
      />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Profile Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl"
              >
                <img
                  src="../public/images/profile.jpg"
                  alt="Avdesh Singh"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Name and Title */}
              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold"
                >
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Avdesh Singh
                  </span>
                </motion.h1>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="text-xl sm:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 font-medium"
                >
                  Aspiring Full-Stack Developer | Python & MERN Stack Enthusiast
                </motion.h2>
              </div>

              {/* Animated Intro */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed"
              >
                I build clean, scalable web applications and love solving real-world problems.
              </motion.p>

              {/* Social Links and Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6"
              >
                <div className="flex items-center space-x-4">
                  <motion.a
                    href="https://github.com/narukaavdesh2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github size={24} className="text-gray-700 dark:text-gray-300" />
                  </motion.a>
                  <motion.a
                    href="https://www.linkedin.com/in/avdesh-singh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Linkedin size={24} className="text-blue-600" />
                  </motion.a>
                </div>

                <a
                  href="https://drive.google.com/file/d/15n1hT6wdv9jySh3HkyjOhPMCx2XkxhiZ/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="group">
                    <Download size={20} className="mr-2 group-hover:animate-bounce" />
                    Download Resume
                  </Button>
                </a>
              </motion.div>

              {/* Scroll Down Button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                onClick={scrollToAbout}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ChevronDown size={24} className="text-gray-600 dark:text-gray-400" />
                </motion.div>
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* About Preview Section */}
        <section id="about-section" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                About Me
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                Final-year IT student at JECRC Jaipur with 8.56 CGPA. Passionate about building scalable,
                maintainable full-stack web apps. 500+ coding questions solved. Strong grip on DSA, DBMS, OS, and Networking.
              </p>
              <Link to="/about">
                <Button size="lg">
                  Learn More About Me
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
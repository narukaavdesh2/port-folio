import { motion } from 'framer-motion';
import { Download, GraduationCap, Code, Target, MapPin } from 'lucide-react';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import SEO from '../components/UI/SEO';

const About = () => {
  const achievements = [
    {
      icon: GraduationCap,
      title: '8.56 CGPA',
      description: 'Final-year IT student at JECRC Jaipur',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Code,
      title: '500+ Problems',
      description: 'Coding questions solved across platforms',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Target,
      title: 'Strong Foundation',
      description: 'DSA, DBMS, OS, and Networking expertise',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const interests = [
    'Full-Stack Development',
    'Problem Solving',
    'System Design',
    'Database Optimization',
    'Cloud Computing',
    'Open Source Contribution'
  ];

  return (
    <>
      <SEO
        title="About - Avdesh Singh"
        description="Learn more about Avdesh Singh, a passionate full-stack developer with expertise in MERN stack, Python, and modern web technologies."
      />

      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-900/20 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                About Me
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Get to know more about my journey, passion for technology, and what drives me as a developer.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Bio Section */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Card className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    My Story
                  </h2>
                  <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                    <p>
                      I'm a final-year IT student at JECRC Jaipur with an 8.56 CGPA, passionate about
                      building scalable and maintainable full-stack web applications. My journey in
                      programming started with curiosity and has evolved into a deep passion for
                      solving real-world problems through code.
                    </p>
                    <p>
                      With over 500 coding questions solved across various platforms, I've developed
                      a strong foundation in Data Structures and Algorithms, Database Management Systems,
                      Operating Systems, and Computer Networking. This theoretical knowledge, combined
                      with practical experience through internships and personal projects, has shaped
                      me into a well-rounded developer.
                    </p>
                    <p>
                      I specialize in the MERN stack and Python, constantly exploring new technologies
                      and best practices. My goal is to create web applications that not only function
                      flawlessly but also provide exceptional user experiences.
                    </p>
                  </div>
                </Card>
              </motion.div>

              {/* Achievements */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Card className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Key Achievements
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {achievements.map((achievement, index) => (
                      <motion.div
                        key={achievement.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="text-center space-y-3"
                      >
                        <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center`}>
                          <achievement.icon size={32} className="text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                            {achievement.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {achievement.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Interests */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Card className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Areas of Interest
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {interests.map((interest, index) => (
                      <motion.span
                        key={interest}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-cyan-100 dark:from-indigo-900/30 dark:to-cyan-900/30 text-indigo-700 dark:text-indigo-300 rounded-full font-medium"
                      >
                        {interest}
                      </motion.span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Personal Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Card className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                    Personal Info
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Full Name</div>
                      <div className="font-medium text-gray-900 dark:text-white">Avdesh Singh</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Education</div>
                      <div className="font-medium text-gray-900 dark:text-white">IT Student</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">JECRC Jaipur</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Location</div>
                      <div className="font-medium text-gray-900 dark:text-white flex items-center">
                        <MapPin size={16} className="mr-1" />
                        Jaipur, India
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">CGPA</div>
                      <div className="font-medium text-gray-900 dark:text-white">8.56</div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Resume Download */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Card className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Resume
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
                    Download my latest resume to learn more about my experience and qualifications.
                  </p>
                  <a
                    href="https://drive.google.com/file/d/15n1hT6wdv9jySh3HkyjOhPMCx2XkxhiZ/view?usp=drive_link" // Replace with your actual resume file path
                    download
                    className="w-full"
                  >
                    <Button className="w-full">
                      <Download size={18} className="mr-2" />
                      Download Resume
                    </Button>
                  </a>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                    Avdesh-Singh-FlowCV-Resume-20250718.pdf
                  </p>
                </Card>
              </motion.div>

              {/* Fun Facts */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Card className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Quick Facts
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Projects Built</span>
                      <span className="font-semibold text-gray-900 dark:text-white">10+</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Internships</span>
                      <span className="font-semibold text-gray-900 dark:text-white">2</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Technologies</span>
                      <span className="font-semibold text-gray-900 dark:text-white">15+</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Coffee Cups ☕</span>
                      <span className="font-semibold text-gray-900 dark:text-white">∞</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
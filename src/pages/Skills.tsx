import { motion } from 'framer-motion';
import { skills } from '../data/portfolio';
import Card from '../components/UI/Card';
import SEO from '../components/UI/SEO';

const Skills = () => {
  const skillCategories = ['Languages', 'Web', 'Libraries', 'Tools', 'Databases'] as const;
  
  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Languages': 'from-blue-500 to-blue-600',
      'Web': 'from-green-500 to-green-600',
      'Libraries': 'from-purple-500 to-purple-600',
      'Tools': 'from-orange-500 to-orange-600',
      'Databases': 'from-red-500 to-red-600',
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <>
      <SEO 
        title="Skills - Avdesh Singh"
        description="Explore the technical skills and expertise of Avdesh Singh in web development, programming languages, and modern development tools."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-purple-900/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Skills & Technologies
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A comprehensive overview of my technical expertise and the tools I use to build amazing web applications.
            </p>
          </motion.div>

          {/* Skills by Category */}
          <div className="space-y-12">
            {skillCategories.map((category, categoryIndex) => {
              const categorySkills = skills.filter(skill => skill.category === category);
              
              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${getCategoryColor(category)}`} />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {category}
                    </h2>
                  </div>
                  
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
                  >
                    {categorySkills.map((skill) => (
                      <motion.div key={skill.id} variants={itemVariants}>
                        <Card className="p-4 text-center group">
                          <div className="space-y-2">
                            <div className={`w-12 h-12 mx-auto rounded-lg bg-gradient-to-r ${getCategoryColor(category)} flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-200`}>
                              {skill.name.charAt(0)}
                            </div>
                            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                              {skill.name}
                            </h3>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Skill Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Quick Stats
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2"
                  >
                    500+
                  </motion.div>
                  <p className="text-gray-600 dark:text-gray-300">Coding Questions Solved</p>
                </div>
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2"
                  >
                    {skills.length}
                  </motion.div>
                  <p className="text-gray-600 dark:text-gray-300">Technologies Mastered</p>
                </div>
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2"
                  >
                    8.56
                  </motion.div>
                  <p className="text-gray-600 dark:text-gray-300">CGPA at JECRC Jaipur</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Skills;
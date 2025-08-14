import { motion } from 'framer-motion';
import { ExternalLink, Calendar, MapPin, Briefcase } from 'lucide-react';
import { internships } from '../data/portfolio';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import SEO from '../components/UI/SEO';

const Internships = () => {
  const getTechColor = (tech: string) => {
    const colors: { [key: string]: string } = {
      'MERN': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      'React': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      'Node.js': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      'MongoDB': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      'Express.js': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
      'Socket.io': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
      'JWT': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      'Cloudinary': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
      'React.js': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    };
    return colors[tech] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  };

  return (
    <>
      <SEO
        title="Internships - Avdesh Singh"
        description="Discover the professional internship experiences of Avdesh Singh at leading tech companies, including full-stack development projects."
      />

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-green-900/20 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Professional Experience
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              My journey through internships where I've gained hands-on experience in full-stack development and real-world problem solving.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 to-blue-500 transform md:-translate-x-0.5" />

            {/* Internships */}
            <div className="space-y-12">
              {internships.map((internship, index) => (
                <motion.div
                  key={internship.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    } flex-col md:space-x-8`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-to-r from-green-500 to-blue-500 rounded-full transform md:-translate-x-2 border-4 border-white dark:border-gray-900 z-10" />

                  {/* Content */}
                  <div className={`w-full md:w-1/2 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                    }`}>
                    <Card className="p-8">
                      <div className="space-y-6">
                        {/* Header */}
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                            <Calendar size={16} />
                            <span>{internship.duration}</span>
                          </div>

                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                            {internship.role}
                          </h3>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Briefcase size={18} className="text-blue-600" />
                              <span className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                                {internship.company}
                              </span>
                            </div>
                            {internship.companyUrl && (
                              <a
                                href={internship.companyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Button variant="outline" size="sm">
                                  <ExternalLink size={14} className="mr-1" />
                                  Visit Company
                                </Button>
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {internship.description}
                        </p>

                        {/* Key Features */}
                        {internship.keyFeatures && internship.keyFeatures.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              Key Features & Achievements:
                            </h4>
                            <ul className="space-y-2">
                              {internship.keyFeatures.map((feature, featureIndex) => (
                                <motion.li
                                  key={featureIndex}
                                  initial={{ opacity: 0, x: -20 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                                  viewport={{ once: true }}
                                  className="text-gray-600 dark:text-gray-300 text-sm"
                                >
                                  {feature}
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Tech Stack */}
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            Technologies Used:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {internship.techStack.map((tech) => (
                              <span
                                key={tech}
                                className={`px-3 py-1 rounded-full text-sm font-medium ${getTechColor(tech)}`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Spacer for desktop layout */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <Card className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Experience Summary
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                Through these internships, I've gained valuable experience in full-stack development,
                working with modern technologies, and solving real-world problems. I've contributed to
                scalable applications, implemented secure authentication systems, and worked with
                cross-functional teams to deliver high-quality products.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Internships;
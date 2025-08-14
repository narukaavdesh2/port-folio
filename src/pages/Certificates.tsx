import { motion } from 'framer-motion';
import { ExternalLink, Award, Calendar } from 'lucide-react';
import { certificates } from '../data/portfolio';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import SEO from '../components/UI/SEO';

const Certificates = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const getPlatformColor = (platform: string) => {
    const colors: { [key: string]: string } = {
      'Coursera': 'from-blue-500 to-blue-600',
      'ServiceNow': 'from-green-500 to-green-600',
      'edX': 'from-purple-500 to-purple-600',
      'Udemy': 'from-orange-500 to-orange-600',
    };
    return colors[platform] || 'from-gray-500 to-gray-600';
  };

  return (
    <>
      <SEO
        title="Certificates - Avdesh Singh"
        description="View the professional certificates and achievements earned by Avdesh Singh in web development, programming, and technology."
      />

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-900 dark:to-orange-900/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Certificates & Achievements
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Professional certifications and courses completed to enhance my skills and stay updated with the latest technologies.
            </p>
          </motion.div>

          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          >
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                {certificates.length}
              </div>
              <p className="text-gray-600 dark:text-gray-300">Total Certificates</p>
            </Card>

            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
                {[...new Set(certificates.map(cert => cert.platform))].length}
              </div>
              <p className="text-gray-600 dark:text-gray-300">Learning Platforms</p>
            </Card>

            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                2025
              </div>
              <p className="text-gray-600 dark:text-gray-300">Most Recent</p>
            </Card>
          </motion.div>

          {/* Certificates Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {certificates.map((certificate) => (
              <motion.div key={certificate.id} variants={itemVariants}>
                <Card className="h-full p-6 group">
                  <div className="space-y-6">
                    {/* Certificate Icon */}
                    <div className="flex items-center justify-center">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${getPlatformColor(certificate.platform)} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <Award size={32} className="text-white" />
                      </div>
                    </div>

                    {/* Certificate Details */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center leading-tight">
                        {certificate.title}
                      </h3>

                      <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400">
                        <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getPlatformColor(certificate.platform)}`} />
                        <span className="font-medium">{certificate.platform}</span>
                      </div>

                      {certificate.issueDate && (
                        <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                          <Calendar size={16} />
                          <span>{certificate.issueDate}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    <div className="pt-4">
                      <a
                        href={certificate.certificateUrl} // Replace with your actual certificate link variable
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full"
                      >
                        <Button
                          variant="outline"
                          className="w-full group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-red-600 group-hover:text-white group-hover:border-transparent transition-all duration-300"
                        >
                          <ExternalLink size={16} className="mr-2" />
                          View Certificate
                        </Button>
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Learning Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <Card className="p-8">
              <div className="text-center space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Continuous Learning
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                  I believe in continuous learning and staying updated with the latest technologies.
                  These certifications represent my commitment to professional growth and my passion
                  for expanding my knowledge in web development, programming, and emerging technologies.
                </p>

                <div className="flex flex-wrap justify-center gap-3 pt-4">
                  {[...new Set(certificates.map(cert => cert.platform))].map((platform) => (
                    <span
                      key={platform}
                      className={`px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${getPlatformColor(platform)} text-white`}
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Certificates;
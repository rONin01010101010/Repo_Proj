const { Faculty, Category, Technology } = require('../models');

// Seed initial data
async function seedDatabase() {
  try {
    console.log('📦 Seeding database...');

    // Seed Faculties
    const faculties = [
      {
        name: 'Faculty of Engineering, Design and Technology',
        abbreviation: 'FEDT',
        description: 'Engineering and Technology programs'
      },
      {
        name: 'Faculty of Business and Administration',
        abbreviation: 'FBA',
        description: 'Business and Management programs'
      },
      {
        name: 'Faculty of Science and Technology',
        abbreviation: 'FST',
        description: 'Science and Technology programs'
      },
      {
        name: 'Faculty of Social Sciences',
        abbreviation: 'FSS',
        description: 'Social Sciences programs'
      },
      {
        name: 'Faculty of Law',
        abbreviation: 'FL',
        description: 'Law programs'
      }
    ];

    for (const faculty of faculties) {
      await Faculty.findOrCreate({
        where: { abbreviation: faculty.abbreviation },
        defaults: faculty
      });
    }
    console.log('✅ Faculties seeded');

    // Seed Categories
    const categories = [
      { name: 'Web Development', description: 'Web applications and websites', icon: 'globe' },
      { name: 'Mobile Applications', description: 'iOS and Android apps', icon: 'smartphone' },
      { name: 'Machine Learning / AI', description: 'Artificial Intelligence and ML projects', icon: 'brain' },
      { name: 'IoT & Embedded Systems', description: 'Internet of Things projects', icon: 'cpu' },
      { name: 'Data Science & Analytics', description: 'Data analysis and visualization', icon: 'bar-chart' },
      { name: 'Cybersecurity', description: 'Security and privacy projects', icon: 'shield' },
      { name: 'Blockchain', description: 'Blockchain and cryptocurrency', icon: 'link' },
      { name: 'Game Development', description: 'Video games and interactive media', icon: 'gamepad' },
      { name: 'Desktop Applications', description: 'Desktop software', icon: 'monitor' },
      { name: 'Research & Innovation', description: 'Academic research projects', icon: 'flask' }
    ];

    for (const category of categories) {
      await Category.findOrCreate({
        where: { name: category.name },
        defaults: category
      });
    }
    console.log('✅ Categories seeded');

    // Seed Technologies
    const technologies = [
      { name: 'React', category: 'Frontend' },
      { name: 'Vue.js', category: 'Frontend' },
      { name: 'Angular', category: 'Frontend' },
      { name: 'Node.js', category: 'Backend' },
      { name: 'Express', category: 'Backend' },
      { name: 'Django', category: 'Backend' },
      { name: 'Flask', category: 'Backend' },
      { name: 'Laravel', category: 'Backend' },
      { name: 'Python', category: 'Backend' },
      { name: 'Java', category: 'Backend' },
      { name: 'C#', category: 'Backend' },
      { name: 'PHP', category: 'Backend' },
      { name: 'MySQL', category: 'Database' },
      { name: 'PostgreSQL', category: 'Database' },
      { name: 'MongoDB', category: 'Database' },
      { name: 'SQLite', category: 'Database' },
      { name: 'Redis', category: 'Database' },
      { name: 'Flutter', category: 'Mobile' },
      { name: 'React Native', category: 'Mobile' },
      { name: 'Swift', category: 'Mobile' },
      { name: 'Kotlin', category: 'Mobile' },
      { name: 'TensorFlow', category: 'ML/AI' },
      { name: 'PyTorch', category: 'ML/AI' },
      { name: 'Keras', category: 'ML/AI' },
      { name: 'scikit-learn', category: 'ML/AI' },
      { name: 'Docker', category: 'DevOps' },
      { name: 'Kubernetes', category: 'DevOps' },
      { name: 'AWS', category: 'Cloud' },
      { name: 'Azure', category: 'Cloud' },
      { name: 'Google Cloud', category: 'Cloud' },
      { name: 'Firebase', category: 'Backend' },
      { name: 'Unity', category: 'Game Dev' },
      { name: 'Unreal Engine', category: 'Game Dev' },
      { name: 'Arduino', category: 'IoT' },
      { name: 'Raspberry Pi', category: 'IoT' },
      { name: 'Solidity', category: 'Blockchain' },
      { name: 'Ethereum', category: 'Blockchain' }
    ];

    for (const tech of technologies) {
      await Technology.findOrCreate({
        where: { name: tech.name },
        defaults: tech
      });
    }
    console.log('✅ Technologies seeded');

    console.log('✅ Database seeding completed!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

module.exports = { seedDatabase };

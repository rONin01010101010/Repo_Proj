require('dotenv').config();

module.exports = {
  secret: process.env.JWT_SECRET || 'your-secret-key',
  expiresIn: process.env.JWT_EXPIRE || '24h',

  // Generate JWT payload
  generatePayload: (user) => {
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      facultyId: user.faculty_id
    };
  }
};

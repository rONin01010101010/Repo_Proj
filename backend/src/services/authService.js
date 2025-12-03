const jwt = require('jsonwebtoken');
const { User, Faculty } = require('../models');
const jwtConfig = require('../config/jwt');

class AuthService {
  // Register new user
  async register(userData) {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({
        where: { email: userData.email }
      });

      if (existingUser) {
        throw new Error('Email already registered');
      }

      // Check if student ID is provided and already exists
      if (userData.studentId) {
        const existingStudentId = await User.findOne({
          where: { student_id: userData.studentId }
        });

        if (existingStudentId) {
          throw new Error('Student ID already registered');
        }
      }

      // Create new user
      const user = await User.create({
        email: userData.email,
        password_hash: userData.password, // Will be hashed by model hook
        first_name: userData.firstName,
        last_name: userData.lastName,
        role: userData.role || 'student',
        faculty_id: userData.facultyId || null,
        department: userData.department || null,
        student_id: userData.studentId || null,
        bio: userData.bio || null
      });

      // Generate JWT token
      const token = this.generateToken(user);

      // Get user with faculty information
      const userWithFaculty = await User.findByPk(user.id, {
        include: [
          {
            model: Faculty,
            as: 'faculty',
            attributes: ['id', 'name', 'abbreviation']
          }
        ],
        attributes: { exclude: ['password_hash'] }
      });

      return {
        token,
        user: userWithFaculty
      };
    } catch (error) {
      throw error;
    }
  }

  // Login user
  async login(email, password) {
    try {
      // Find user by email
      const user = await User.findOne({
        where: { email },
        include: [
          {
            model: Faculty,
            as: 'faculty',
            attributes: ['id', 'name', 'abbreviation']
          }
        ]
      });

      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Check if user is active
      if (!user.is_active) {
        throw new Error('Account is deactivated. Please contact administrator.');
      }

      // Compare password
      const isPasswordValid = await user.comparePassword(password);

      if (!isPasswordValid) {
        throw new Error('Invalid email or password');
      }

      // Generate JWT token
      const token = this.generateToken(user);

      // Remove password from response
      const userResponse = user.toJSON();

      return {
        token,
        user: userResponse
      };
    } catch (error) {
      throw error;
    }
  }

  // Get current user profile
  async getCurrentUser(userId) {
    try {
      const user = await User.findByPk(userId, {
        include: [
          {
            model: Faculty,
            as: 'faculty',
            attributes: ['id', 'name', 'abbreviation']
          }
        ],
        attributes: { exclude: ['password_hash'] }
      });

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  // Generate JWT token
  generateToken(user) {
    const payload = jwtConfig.generatePayload(user);
    return jwt.sign(payload, jwtConfig.secret, {
      expiresIn: jwtConfig.expiresIn
    });
  }

  // Verify token
  verifyToken(token) {
    try {
      return jwt.verify(token, jwtConfig.secret);
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }
}

module.exports = new AuthService();

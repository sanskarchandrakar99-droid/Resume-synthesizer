const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');
const { isMongoConnected, localDB } = require('../data/db');

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_resume_ai_key_2026_jwt_token';

// Helper to generate JWT
function generateToken(user) {
  return jwt.sign(
    {
      id: user._id || user.id,
      email: user.email,
      name: user.name,
      targetRole: user.targetRole,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// 1. REGISTER USER
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, targetRole, experienceLevel } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required fields.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (isMongoConnected) {
      // MongoDB Mode
      const existing = await User.findOne({ email: normalizedEmail });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists.',
        });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const newUser = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        targetRole: targetRole || 'Full Stack Developer',
        experienceLevel: experienceLevel || 'Mid Level',
      });

      const token = generateToken(newUser);

      return res.status(201).json({
        success: true,
        message: 'User registered successfully!',
        token,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          targetRole: newUser.targetRole,
          experienceLevel: newUser.experienceLevel,
        },
      });
    } else {
      // Local Database Fallback Mode
      const users = localDB.getUsers();
      if (users.some((u) => u.email === normalizedEmail)) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists.',
        });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const newUser = {
        id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        targetRole: targetRole || 'Full Stack Developer',
        experienceLevel: experienceLevel || 'Mid Level',
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localDB.saveUsers(users);

      const token = generateToken(newUser);

      return res.status(201).json({
        success: true,
        message: 'User registered successfully!',
        token,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          targetRole: newUser.targetRole,
          experienceLevel: newUser.experienceLevel,
        },
      });
    }
  } catch (err) {
    console.error('Registration Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error during registration: ' + err.message,
    });
  }
});

// 2. LOGIN USER
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (isMongoConnected) {
      const user = await User.findOne({ email: normalizedEmail });
      if (!user) {
        return res.status(400).json({
          success: false,
          message: 'Invalid credentials. User not found.',
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: 'Invalid credentials. Password incorrect.',
        });
      }

      const token = generateToken(user);

      return res.json({
        success: true,
        message: 'Logged in successfully!',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          targetRole: user.targetRole,
          experienceLevel: user.experienceLevel,
        },
      });
    } else {
      const users = localDB.getUsers();
      const user = users.find((u) => u.email === normalizedEmail);

      if (!user) {
        return res.status(400).json({
          success: false,
          message: 'Invalid credentials. User not found.',
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: 'Invalid credentials. Password incorrect.',
        });
      }

      const token = generateToken(user);

      return res.json({
        success: true,
        message: 'Logged in successfully!',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          targetRole: user.targetRole,
          experienceLevel: user.experienceLevel,
        },
      });
    }
  } catch (err) {
    console.error('Login Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error during login: ' + err.message,
    });
  }
});

// 3. GET CURRENT USER PROFILE
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    if (isMongoConnected) {
      const user = await User.findById(userId).select('-password');
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      return res.json({ success: true, user });
    } else {
      const users = localDB.getUsers();
      const user = users.find((u) => u.id === userId);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      const { password, ...safeUser } = user;
      return res.json({ success: true, user: safeUser });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 4. UPDATE USER PROFILE
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetRole, experienceLevel, name } = req.body;

    if (isMongoConnected) {
      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });

      if (name) user.name = name.trim();
      if (targetRole) user.targetRole = targetRole.trim();
      if (experienceLevel) user.experienceLevel = experienceLevel;

      await user.save();
      return res.json({
        success: true,
        message: 'Profile updated!',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          targetRole: user.targetRole,
          experienceLevel: user.experienceLevel,
        },
      });
    } else {
      const users = localDB.getUsers();
      const index = users.findIndex((u) => u.id === userId);
      if (index === -1) return res.status(404).json({ success: false, message: 'User not found' });

      if (name) users[index].name = name.trim();
      if (targetRole) users[index].targetRole = targetRole.trim();
      if (experienceLevel) users[index].experienceLevel = experienceLevel;

      localDB.saveUsers(users);
      const { password, ...safeUser } = users[index];
      return res.json({ success: true, message: 'Profile updated!', user: safeUser });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

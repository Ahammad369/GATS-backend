import { Request, Response } from 'express';
import User from '../models/User';
import { generateTestTravelers } from '../scripts/generateTestTravelers';
import { validateEmail, validatePhone, validatePassword } from '../utils/validation';
import { hashPassword } from '../services/authService';

// Get all users
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error });
  }
};

// Get user by ID
export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user', error });
  }
};

// Create new user
export const createUser = async (req: Request, res: Response) => {
  try {
    const { email, password, firstName, lastName, phone, role } = req.body;

    // Validate required fields
    if (!email || !password || !firstName || !lastName || !phone || !role) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Validate email format
    if (!validateEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    // Validate password strength
    if (!validatePassword(password)) {
      return res.status(400).json({ message: 'Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one number' });
    }

    // Validate phone format
    if (!validatePhone(phone)) {
      return res.status(400).json({ message: 'Invalid phone number format' });
    }

    // Validate role
    if (!['traveler', 'driver', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role. Must be traveler, driver, or admin' });
    }

    // Hash the password
    const hashedPassword = await hashPassword(password);

    // Create user data with hashed password
    const userData = {
      email,
      password: hashedPassword,
      firstName,
      lastName,
      phone,
      role,
      profilePicture: req.body.profilePicture || undefined,
      isActive: req.body.isActive !== undefined ? req.body.isActive : true
    };

    const newUser = new User(userData);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error: any) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Email already exists' });
    } else {
      res.status(400).json({ message: 'Error creating user', error: error.message });
    }
  }
};

// Update user
export const updateUser = async (req: Request, res: Response) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: 'Error updating user', error });
  }
};

// Delete user
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error });
  }
};

// Generate test data
export const generateTestData = async (req: Request, res: Response) => {
  try {
    const result = await generateTestTravelers();
    if (result.success) {
      res.json(result);
    } else {
      res.status(500).json(result);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error generating test data', error });
  }
};

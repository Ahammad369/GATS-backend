import mongoose from 'mongoose';
import { connectDB } from '../config/database';
import User from '../models/User';

export const generateTestTravelers = async () => {
  await connectDB();

  const testTravelers = [
    {
      email: 'traveler1@example.com',
      password: 'hashedpassword1', // In real scenario, hash the password
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1234567890',
      role: 'traveler' as const,
      isActive: true,
      dateCreated: new Date('2023-01-01'),
    },
    {
      email: 'traveler2@example.com',
      password: 'hashedpassword2',
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '+1234567891',
      role: 'traveler' as const,
      isActive: true,
      dateCreated: new Date('2023-02-01'),
    },
    {
      email: 'traveler3@example.com',
      password: 'hashedpassword3',
      firstName: 'Alice',
      lastName: 'Johnson',
      phone: '+1234567892',
      role: 'traveler' as const,
      isActive: true,
      dateCreated: new Date('2023-03-01'),
    },
  ];

  console.log('Generated Test Traveler Data:');
  testTravelers.forEach((traveler, index) => {
    console.log(`Traveler ${index + 1}:`, traveler);
  });

  try {
    await User.insertMany(testTravelers);
    console.log('Test travelers inserted successfully into the database.');
    return { success: true, message: 'Test travelers inserted successfully' };
  } catch (error) {
    console.error('Error inserting test travelers:', error);
    return { success: false, message: 'Error inserting test travelers', error };
  }
};

// For running as standalone script
if (require.main === module) {
  generateTestTravelers().catch(console.error);
}

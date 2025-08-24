import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export const createDefaultAdmin = async () => {
  try {
    // Check if any admin exists
    const anyAdminExists = await User.findOne({ isAdmin: true });

    if (!anyAdminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);

      const adminUser = new User({
        name: 'Default Admin',
        email: 'admin@skincare.com',
        password: hashedPassword,
        isAdmin: true,
      });

      await adminUser.save();
      console.log('✅ Default admin created');
    } else {
      console.log('✅ An admin already exists.');
    }
  } catch (err) {
    console.error('❌ Error creating default admin:', err.message);
  }
};

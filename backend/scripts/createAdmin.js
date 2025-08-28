const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

// Default admin accounts to create
const defaultAdmins = [
  {
    firstName: 'Super',
    lastName: 'Admin',
    email: 'admin@skillbridge.com',
    password: 'SuperAdmin123!',
    userType: 'both',
    adminLevel: 'super_admin',
    bio: 'Platform Super Administrator with full access to all features.'
  },
  {
    firstName: 'Content',
    lastName: 'Moderator',
    email: 'moderator@skillbridge.com',
    password: 'Moderator123!',
    userType: 'both',
    adminLevel: 'moderator',
    bio: 'Content moderator responsible for reviewing and managing platform content.'
  }
];

async function createDefaultAdmins() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('🔗 Connected to MongoDB');

    for (const adminData of defaultAdmins) {
      // Check if admin already exists
      const existingUser = await User.findOne({ email: adminData.email });
      
      if (existingUser) {
        console.log(`⚠️  Admin ${adminData.email} already exists`);
        
        // Update existing user to admin if not already
        if (!existingUser.isAdmin) {
          await existingUser.makeAdmin(adminData.adminLevel);
          console.log(`✅ Updated ${adminData.email} to ${adminData.adminLevel}`);
        }
        continue;
      }

      // Create new admin user
      const newAdmin = new User({
        firstName: adminData.firstName,
        lastName: adminData.lastName,
        email: adminData.email,
        password: adminData.password,
        userType: adminData.userType,
        bio: adminData.bio,
        isVerified: true,
        isActive: true
      });

      await newAdmin.save();
      
      // Make them admin with appropriate level
      await newAdmin.makeAdmin(adminData.adminLevel);
      
      console.log(`✅ Created ${adminData.adminLevel}: ${adminData.email}`);
      console.log(`   Password: ${adminData.password}`);
      console.log(`   Permissions: ${newAdmin.adminPermissions.join(', ')}`);
    }

    console.log('\n🎉 Default admin accounts created successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('Super Admin:');
    console.log('  Email: admin@skillbridge.com');
    console.log('  Password: SuperAdmin123!');
    console.log('\nModerator:');
    console.log('  Email: moderator@skillbridge.com');
    console.log('  Password: Moderator123!');
    
  } catch (error) {
    console.error('❌ Error creating admin accounts:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Disconnected from MongoDB');
    process.exit(0);
  }
}

// Function to promote existing user to admin
async function promoteUserToAdmin(email, adminLevel = 'admin') {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('🔗 Connected to MongoDB');

    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      console.log(`❌ User with email ${email} not found`);
      return;
    }

    await user.makeAdmin(adminLevel);
    
    console.log(`✅ Successfully promoted ${email} to ${adminLevel}`);
    console.log(`   Permissions: ${user.adminPermissions.join(', ')}`);
    
  } catch (error) {
    console.error('❌ Error promoting user:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  }
}

// Check command line arguments
const args = process.argv.slice(2);

if (args.length === 0) {
  // Create default admins
  createDefaultAdmins();
} else if (args[0] === 'promote' && args[1]) {
  // Promote specific user
  const email = args[1];
  const level = args[2] || 'admin';
  promoteUserToAdmin(email, level);
} else {
  console.log('Usage:');
  console.log('  node createAdmin.js                    - Create default admin accounts');
  console.log('  node createAdmin.js promote <email>    - Promote user to admin');
  console.log('  node createAdmin.js promote <email> <level> - Promote user to specific level');
  console.log('');
  console.log('Admin levels: moderator, admin, super_admin');
  process.exit(1);
}


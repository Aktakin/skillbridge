// Quick admin setup - works with any MongoDB connection
const bcrypt = require('bcryptjs');

// Manual admin account data - you can copy this to your database
async function generateAdminData() {
  const hashedPassword1 = await bcrypt.hash('SuperAdmin123!', 12);
  const hashedPassword2 = await bcrypt.hash('Moderator123!', 12);
  
  const superAdmin = {
    firstName: 'Super',
    lastName: 'Admin',
    email: 'admin@skillbridge.com',
    password: hashedPassword1,
    userType: 'both',
    isVerified: true,
    isActive: true,
    isAdmin: true,
    adminLevel: 'super_admin',
    adminPermissions: [
      'view_users', 'edit_users', 'delete_users', 'suspend_users',
      'view_content', 'moderate_content', 'delete_content',
      'view_reports', 'resolve_reports',
      'view_analytics', 'export_data',
      'manage_payments', 'resolve_disputes',
      'manage_admins', 'system_settings'
    ],
    bio: 'Platform Super Administrator with full access to all features.',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const moderator = {
    firstName: 'Content',
    lastName: 'Moderator',
    email: 'moderator@skillbridge.com',
    password: hashedPassword2,
    userType: 'both',
    isVerified: true,
    isActive: true,
    isAdmin: true,
    adminLevel: 'moderator',
    adminPermissions: [
      'view_users', 'view_content', 'moderate_content', 
      'view_reports', 'resolve_reports'
    ],
    bio: 'Content moderator responsible for reviewing and managing platform content.',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  console.log('🛡️  ADMIN ACCOUNTS READY TO USE:');
  console.log('');
  console.log('📋 COPY THESE TO YOUR DATABASE OR LOGIN SYSTEM:');
  console.log('');
  console.log('🔹 Super Admin Account:');
  console.log(`   Email: admin@skillbridge.com`);
  console.log(`   Password: SuperAdmin123!`);
  console.log(`   Hashed Password: ${hashedPassword1}`);
  console.log('');
  console.log('🔹 Moderator Account:');
  console.log(`   Email: moderator@skillbridge.com`);
  console.log(`   Password: Moderator123!`);
  console.log(`   Hashed Password: ${hashedPassword2}`);
  console.log('');
  console.log('📝 HOW TO USE:');
  console.log('   1. Register normally on your website');
  console.log('   2. Update your user in database with admin fields');
  console.log('   3. OR insert these JSON objects directly into MongoDB');
  console.log('');
  console.log('🚀 JSON DATA FOR MONGODB:');
  console.log('   Super Admin:', JSON.stringify(superAdmin, null, 2));
  console.log('');
  console.log('   Moderator:', JSON.stringify(moderator, null, 2));
}

generateAdminData().catch(console.error);


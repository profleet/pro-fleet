const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function createAdmin() {
  try {
    console.log('🔄 إنشاء حساب الأدمن...');

    // تشفير كلمة المرور
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // إنشاء حساب الأدمن
    const admin = await prisma.user.create({
      data: {
        email: 'admin@profleet.app',
        name: 'مدير النظام',
        phone: '+966539977837',
        password: hashedPassword,
        role: 'ADMIN',
        isActive: true,
      },
    });

    console.log('✅ تم إنشاء حساب الأدمن بنجاح!');
    console.log('📧 البريد الإلكتروني: admin@profleet.app');
    console.log('🔑 كلمة المرور: admin123');
    console.log('👤 الاسم:', admin.name);
    console.log('🆔 المعرف:', admin.id);

  } catch (error) {
    if (error.code === 'P2002') {
      console.log('⚠️  حساب الأدمن موجود بالفعل!');
      
      // البحث عن الحساب الموجود
      const existingAdmin = await prisma.user.findUnique({
        where: { email: 'admin@profleet.app' }
      });
      
      if (existingAdmin) {
        console.log('📧 البريد الإلكتروني: admin@profleet.app');
        console.log('👤 الاسم:', existingAdmin.name);
        console.log('🆔 المعرف:', existingAdmin.id);
      }
    } else {
      console.error('❌ خطأ في إنشاء حساب الأدمن:', error);
    }
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();

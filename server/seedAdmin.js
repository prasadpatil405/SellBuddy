const prisma = require('./src/config/prisma');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const seedAdmin = async () => {
    try {
        const adminEmail = 'admin@srmist.edu.in';
        const adminExists = await prisma.user.findUnique({
            where: { email: adminEmail }
        });

        if (adminExists) {
            console.log('Admin user already exists');
            process.exit();
        }

        const hashedPassword = await bcrypt.hash('admin123@srmist', 10);

        const admin = await prisma.user.create({
            data: {
                name: 'SellBuddy Admin',
                email: adminEmail,
                password: hashedPassword,
                regNo: 'ADMIN001',
                dept: 'Administration',
                year: 'Staff',
                role: 'admin'
            }
        });

        if (admin) {
            console.log('Admin user created successfully');
            console.log('Email: admin@srmist.edu.in');
            console.log('Password: admin123@srmist');
        }

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedAdmin();

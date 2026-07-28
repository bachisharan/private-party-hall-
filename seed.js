/**
 * Database Seed Script
 * Run: node seed.js
 * Seeds the database with sample theatres and an admin user.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Theatre = require('./models/Theatre');

const seedData = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/carnival-castle';
        await mongoose.connect(mongoURI);
        console.log('Connected to MongoDB');

        // ===== SEED ADMIN USER =====
        const existingAdmin = await User.findOne({ email: 'admin@carnivalcastle.com' });
        if (!existingAdmin) {
            await User.create({
                name: 'Admin',
                email: 'admin@carnivalcastle.com',
                phone: '8341428342',
                password: 'admin123',
                role: 'admin'
            });
            console.log('✅ Admin user created (admin@carnivalcastle.com / admin123)');
        } else {
            console.log('ℹ️  Admin user already exists');
        }

        // ===== SEED THEATRES =====
        const theatreCount = await Theatre.countDocuments();
        if (theatreCount === 0) {
            const defaultSlots = [
                { startTime: '10:00 AM', endTime: '01:00 PM', duration: 3 },
                { startTime: '01:30 PM', endTime: '04:30 PM', duration: 3 },
                { startTime: '05:00 PM', endTime: '08:00 PM', duration: 3 },
                { startTime: '08:30 PM', endTime: '11:30 PM', duration: 3 }
            ];

            const theatres = [
                {
                    name: 'Royal Suite',
                    branch: 'Gachibowli',
                    capacity: 8,
                    description: 'A luxurious private theatre with premium recliners and Dolby surround sound. Perfect for intimate celebrations.',
                    amenities: ['4K Projector', 'Dolby Surround Sound', 'Premium Recliners', 'AC', 'LED Decorations', 'Fog Machine'],
                    basePrice: 1399,
                    slots: defaultSlots
                },
                {
                    name: 'Grand Castle',
                    branch: 'Gachibowli',
                    capacity: 12,
                    description: 'Our largest theatre with space for bigger groups. Equipped with a massive screen and immersive sound system.',
                    amenities: ['4K Projector', 'Dolby Atmos', 'Luxury Recliners', 'AC', 'LED Decorations', 'Fog Machine', 'Karaoke System'],
                    basePrice: 1599,
                    slots: defaultSlots
                },
                {
                    name: 'Diamond Hall',
                    branch: 'Kondapur',
                    capacity: 10,
                    description: 'Premium theatre with elegant decor and top-notch audio-visual setup for memorable celebrations.',
                    amenities: ['4K Projector', 'Dolby Surround Sound', 'Premium Recliners', 'AC', 'LED Decorations', 'Fog Machine', 'Photo Booth'],
                    basePrice: 1599,
                    slots: defaultSlots
                },
                {
                    name: 'Sapphire Lounge',
                    branch: 'Kondapur',
                    capacity: 6,
                    description: 'A cozy and intimate private theatre perfect for couples and small groups.',
                    amenities: ['4K Projector', 'Surround Sound', 'Cozy Seating', 'AC', 'Mood Lighting', 'Fog Machine'],
                    basePrice: 1399,
                    slots: defaultSlots
                },
                {
                    name: 'Emerald Screen',
                    branch: 'Miyapur',
                    capacity: 8,
                    description: 'Modern theatre setup with stunning visual effects and ambient lighting for your special day.',
                    amenities: ['4K Projector', 'Dolby Surround Sound', 'Premium Seating', 'AC', 'Star Ceiling', 'Fog Machine'],
                    basePrice: 1399,
                    slots: defaultSlots
                },
                {
                    name: 'Platinum Palace',
                    branch: 'Miyapur',
                    capacity: 15,
                    description: 'The ultimate celebration space with premium amenities for large group celebrations.',
                    amenities: ['4K Projector', 'Dolby Atmos', 'Luxury Recliners', 'AC', 'LED Decorations', 'Fog Machine', 'Karaoke', 'Photo Booth'],
                    basePrice: 1899,
                    slots: defaultSlots
                }
            ];

            await Theatre.insertMany(theatres);
            console.log(`✅ ${theatres.length} theatres seeded`);
        } else {
            console.log(`ℹ️  ${theatreCount} theatres already exist`);
        }

        console.log('\n🎉 Seed complete!\n');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seed error:', error.message);
        process.exit(1);
    }
};

seedData();

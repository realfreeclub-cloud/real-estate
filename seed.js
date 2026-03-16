require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/heavengarden_mock';

// Define schemas as closely to actual models as possible so validation works:

const AdminSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
});

const SiteConfigSchema = new mongoose.Schema({
    name: { type: String, default: 'Heaven Garden Infrastructure & Hospitality Pvt. Ltd.' },
    theme: {
        mode: { type: String, default: 'light' },
        preset: { type: String, default: 'corporate' },
        primaryColor: { type: String, default: '#064e3b' },
        secondaryColor: { type: String, default: '#d4af37' },
        buttonColor: { type: String, default: '#d4af37' },
        textColor: { type: String, default: '#334155' },
        backgroundColor: { type: String, default: '#ffffff' },
        headingFont: { type: String, default: 'Inter' },
        bodyFont: { type: String, default: 'Inter' },
    },
    contact: {
        email: { type: String, default: 'heavengarden843@gmail.com' },
        phone: { type: String, default: '099716 43412' },
        address: { type: String, default: 'G-19, 2nd Floor, Sector 3 Noida, Uttar Pradesh, India 201301' },
    },
    companyInfo: {
        aboutUs: { type: String },
        founderName: { type: String },
        experience: { type: String },
    },
    footer: {
        description: { type: String },
        copyrightText: { type: String },
    },
    menu: [{ label: String, href: String, order: Number }]
});

const ProjectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, unique: true, required: true },
    projectType: { type: String },
    location: { type: String },
    shortDescription: { type: String },
    features: [{ type: String }],
    attractions: [{ type: String }],
    priceRange: { type: String },
    availability: { type: String },
    developer: { type: String },
    showOnHome: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
});

const TeamMemberSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    role: { type: String, required: true },
    bio: { type: String },
    order: { type: Number, default: 0 },
});

const PageSchema = new mongoose.Schema({
    slug: { type: String, unique: true, required: true },
    title: { type: String, required: true },
    isPublished: { type: Boolean, default: false },
    sections: [{ type: mongoose.Schema.Types.Mixed }],
    content: { type: mongoose.Schema.Types.Mixed, default: {} },
});

const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);
const SiteConfig = mongoose.models.SiteConfig || mongoose.model('SiteConfig', SiteConfigSchema);
const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
const TeamMember = mongoose.models.TeamMember || mongoose.model('TeamMember', TeamMemberSchema);
const Page = mongoose.models.Page || mongoose.model('Page', PageSchema);

async function seed() {
    try {
        console.log('🌱 Seeding Heaven Garden Data...');
        await mongoose.connect(MONGODB_URI);

        // --- Clean up ---
        console.log('Clearing old data...');
        await SiteConfig.deleteMany({});
        await Project.deleteMany({});
        await TeamMember.deleteMany({});
        await Page.deleteMany({});

        // --- Admin ---
        const adminEmail = 'admin@heavengarden.com';
        const adminPassword = 'admin'; // For dev
        const existingAdmin = await Admin.findOne({ email: adminEmail });
        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash(adminPassword, 10);
            await Admin.create({ email: adminEmail, passwordHash: hashedPassword });
            console.log('✅ Admin user created');
        }

        // --- Site Config ---
        await SiteConfig.create({
            name: 'Heaven Garden Infrastructure & Hospitality Pvt. Ltd.',
            theme: { primaryColor: '#064e3b', secondaryColor: '#d4af37' },
            contact: {
                email: 'heavengarden843@gmail.com',
                phone: '099716 43412',
                address: 'G-19, 2nd Floor, Sector 3 Noida, Uttar Pradesh, India 201301'
            },
            companyInfo: {
                aboutUs: 'Heaven Garden Infrastructure & Hospitality Pvt. Ltd. is a fast-growing, dynamic and professionally managed company working in the real estate industry for more than 30 years.\n\nThe company focuses on plotted land development and residential projects, providing investment opportunities with strong returns for customers.\n\nWith its early mover advantage in plotted developments, the company has successfully delivered valuable real estate investment opportunities to a wide range of clients.',
                founderName: 'Mr. Om Prakash Nagpal',
                experience: '30+ Years in Real Estate Industry'
            },
            footer: {
                description: 'The company focuses on plotted land development and residential projects, providing investment opportunities with strong returns for customers.',
                copyrightText: '© 2022 Heaven Garden. All rights reserved.'
            },
            menu: [
                { label: 'Home', href: '/', order: 1 },
                { label: 'About Us', href: '/about', order: 2 },
                { label: 'Ongoing Projects', href: '/projects', order: 3 },
                { label: 'Attractions', href: '/attractions', order: 4 },
                { label: 'Gallery', href: '/gallery', order: 5 },
                { label: 'Why Invest', href: '/why-invest', order: 6 },
                { label: 'Contact', href: '/contact', order: 7 }
            ]
        });
        console.log('✅ Site config created');

        // --- Projects ---
        const projects = [
            {
                title: 'Jewar Nest',
                slug: 'jewar-nest',
                projectType: 'Residential Plots',
                location: 'Near Jewar International Airport',
                shortDescription: 'Investment plots near upcoming airport. Close to hotel hub and film city. High growth investment area.',
                features: ['Investment plots near upcoming airport', 'Close to hotel hub and film city', 'High growth investment area'],
                attractions: ['Jewar International Airport', 'Upcoming Film City', 'Hotel Hub', 'Major development corridor'],
                priceRange: '₹9500 to ₹12000 per square yard',
                availability: 'Open',
                developer: 'Heaven Garden Infrastructure & Hospitality Pvt. Ltd.',
                order: 1
            },
            {
                title: 'Rukmani City',
                slug: 'rukmani-city',
                projectType: 'Residential Project',
                location: 'Vrindavan',
                shortDescription: 'Residential plotted development. Close to major temples and tourist destinations.',
                features: ['Residential plotted development', 'Close to major temples and tourist destinations'],
                attractions: ['Chandrodaya Temple', 'Prem Temple', 'Vaishno Devi Temple', 'Pre-Yojana Area', 'Other Vrindavan tourist attractions'],
                order: 2
            },
            {
                title: 'Rukmani Farms',
                slug: 'rukmani-farms',
                projectType: 'Farm Land Development',
                location: 'Vrindavan',
                shortDescription: 'Farm plots in natural and peaceful environment. Investment + farmhouse opportunity.',
                features: ['Farm plots', 'Natural and peaceful environment', 'Investment + farmhouse opportunity'],
                order: 3
            },
            {
                title: 'The Forestory Farms',
                slug: 'the-forestory-farms',
                projectType: 'Forest Farm / Resort Farms',
                location: 'Near Jim Corbett Region',
                shortDescription: 'Nature resort development and farm investment opportunity.',
                features: ['Nature resort development', 'Farm investment opportunity', 'Tourism growth potential'],
                attractions: ['Jim Corbett National Park', 'Garjiya Devi Temple', 'Nainital', 'Natural waterfalls', 'Forest tourism destinations'],
                order: 4
            }
        ];

        for (const proj of projects) {
            await Project.create(proj);
            console.log(`✅ Project created: ${proj.title}`);
        }

        // --- Team ---
        const teamMembers = [
            {
                fullName: 'Mr. Om Prakash Nagpal',
                role: 'Founder & Managing Director',
                bio: '30+ Years in Real Estate Industry. Founded Heaven Garden Infrastructure & Hospitality Pvt. Ltd.',
                order: 1
            },
            {
                fullName: 'Mr. Anshul Nagpal',
                role: 'Founder (The Forestory)',
                bio: 'Handles hospitality services including resort and forest farm development. Expanding portfolio through strategic partnerships and structured investments aimed at long-term growth.',
                order: 2
            }
        ];

        for (const member of teamMembers) {
            await TeamMember.create(member);
            console.log(`✅ Team Member created: ${member.fullName}`);
        }

        // --- Pages ---
        const homeSections = [
            {
                type: 'HERO',
                content: {
                    title: 'Welcome to Heaven Garden',
                    subtitle: 'Building Trust, Growing Investments',
                    backgroundImage: '',
                    buttonText: 'Explore Projects',
                    buttonLink: '/projects',
                }
            },
            {
                type: 'ABOUT',
                content: {
                    title: 'About Heaven Garden',
                    subtitle: '30+ Years of Excellence',
                    description: 'Heaven Garden Infrastructure & Hospitality Pvt. Ltd. is a fast-growing, dynamic and professionally managed company working in the real estate industry for more than 30 years.',
                    image1Url: '',
                    image2Url: '',
                    yearsExperience: '30',
                }
            },
            {
                type: 'SERVICES_GRID',
                content: {
                    title: 'Our Projects',
                    subtitle: 'Discover our top residential and farm developments',
                    services: projects.map(p => ({
                        title: p.title,
                        description: p.shortDescription,
                        icon: 'home',
                        link: `/projects/${p.slug}`
                    }))
                }
            },
            {
                type: 'APPOINTMENT',
                content: {
                    title: 'Get In Touch',
                    subtitle: 'Contact us today for investment opportunities and brochures.',
                    description: 'Our agents will reach out to you within 24 hours.'
                }
            }
        ];

        await Page.create({
            slug: 'home',
            title: 'Home',
            isPublished: true,
            sections: homeSections,
        });
        console.log('✅ Home page created');

        console.log('\n🎉 Heaven Garden database seeding completed!');
        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}
seed();

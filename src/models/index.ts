import mongoose, { Schema, Document, Model } from 'mongoose';

// --- Interfaces ---

export interface ISiteConfig extends Document {
    name: string;
    theme: {
        mode: 'light' | 'dark' | 'system';
        preset: 'default' | 'classic' | 'corporate';
        primaryColor: string;
        secondaryColor: string;
        buttonColor: string;
        textColor: string;
        backgroundColor: string;
        headingFont: string;
        bodyFont: string;
        borderRadius: string;
    };
    contact: {
        email: string;
        phone: string;
        address: string;
        mapUrl?: string;
        showMapOnHome: boolean;
    };
    socialMedia?: {
        facebook?: string;
        twitter?: string;
        linkedin?: string;
        instagram?: string;
    };
    companyInfo: {
        aboutUs: string;
        founderName: string;
        experience: string;
    };
    logoUrl?: string;
    header?: {
        workingHours: string;
        showTopBar: boolean;
        showSocialMedia: boolean;
        logoHeight?: string;
    };
    footer?: {
        description: string;
        showSocialMedia: boolean;
        showLogo?: boolean;
        logoHeight?: string;
        copyrightText?: string;
    };
    menu?: {
        label: string;
        href: string;
        order: number;
    }[];
}

export interface IProject extends Document {
    title: string;
    slug: string;
    projectType: string;
    location: string;
    shortDescription: string;
    fullDescription: string;
    features: string[];
    attractions: string[];
    priceRange: string;
    availability: string;
    developer: string;
    brochureUrl?: string;
    coverImage?: string;
    galleryImages: string[];
    showOnHome: boolean;
    order: number;
    seo: {
        metaTitle?: string;
        metaDesc?: string;
        focusKeyword?: string;
    };
}

export interface ITeamMember extends Document {
    fullName: string;
    role: string;
    bio: string;
    imageUrl?: string;
    experience?: string;
    email?: string;
    linkedinUrl?: string;
    order: number;
}


export interface ILead extends Document {
    name: string;
    email: string;
    phone: string;
    projectId?: mongoose.Types.ObjectId;
    projectName?: string;
    message?: string;
    teamMember?: string;
    status: 'New' | 'Contacted' | 'Qualified' | 'Converted' | 'Lost';
    createdAt: Date;
}

export interface ISlider extends Document {
    title: string;
    subtitle: string;
    imageUrl: string;
    link?: string;
    buttonText?: string;
    description?: string;
    titleFontSize?: string;
    subtitleFontSize?: string;
    descFontSize?: string;
    order: number;
    isActive: boolean;
}

export interface IPage extends Document {
    slug: string;
    title: string;
    metaDesc?: string;
    isPublished: boolean;
    sections: any[];
    content: any;
    createdAt: Date;
    updatedAt: Date;
}

export interface IAdmin extends Document {
    email: string;
    passwordHash: string;
}

export interface IGallery extends Document {
    title: string;
    url: string;
    category?: string;
    showInGallery: boolean;
    order: number;
    createdAt: Date;
}

export interface IBlogCategory extends Document {
    name: string;
    slug: string;
    description?: string;
    count?: number;
}

export interface IBlogPost extends Document {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    featuredImage: string;
    category: string;
    tags: string[];
    author: string;
    status: 'Draft' | 'Published';
    publishedAt: Date;
    readTime: number;
    seo: {
        metaTitle: string;
        metaDesc: string;
        focusKeyword: string;
    };
    views: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface IClient extends Document {
    name: string;
    logoUrl: string;
    isActive: boolean;
    order: number;
    createdAt: Date;
}

// --- Schemas ---

const SiteConfigSchema = new Schema<ISiteConfig>({
    name: { type: String, default: 'Heaven Garden Infrastructure & Hospitality Pvt. Ltd.' },
    theme: {
        mode: { type: String, enum: ['light', 'dark', 'system'], default: 'light' },
        preset: { type: String, enum: ['default', 'classic', 'corporate'], default: 'corporate' },
        primaryColor: { type: String, default: '#064e3b' }, // Dark Green for nature
        secondaryColor: { type: String, default: '#d4af37' }, // Gold
        buttonColor: { type: String, default: '#d4af37' },
        textColor: { type: String, default: '#334155' },
        backgroundColor: { type: String, default: '#ffffff' },
        headingFont: { type: String, default: 'Inter' },
        bodyFont: { type: String, default: 'Inter' },
        borderRadius: { type: String, default: '0.5rem' },
    },
    contact: {
        email: { type: String, default: 'heavengarden843@gmail.com' },
        phone: { type: String, default: '099716 43412' },
        address: { type: String, default: 'G-19, 2nd Floor, Sector 3 Noida, Uttar Pradesh, India 201301' },
        mapUrl: { type: String, default: '' },
        showMapOnHome: { type: Boolean, default: true },
    },
    socialMedia: {
        facebook: { type: String },
        twitter: { type: String },
        linkedin: { type: String },
        instagram: { type: String },
    },
    companyInfo: {
        aboutUs: { type: String, default: 'Heaven Garden Infrastructure & Hospitality Pvt. Ltd. is a fast-growing, dynamic and professionally managed company working in the real estate industry for more than 30 years.' },
        founderName: { type: String, default: 'Mr. Om Prakash Nagpal' },
        experience: { type: String, default: '30+ Years in Real Estate Industry' },
    },
    logoUrl: { type: String },
    header: {
        workingHours: { type: String, default: 'Mon – Sat: 10.00 am – 6.00pm' },
        showTopBar: { type: Boolean, default: true },
        showSocialMedia: { type: Boolean, default: true },
        logoHeight: { type: String, default: '4rem' },
    },
    footer: {
        description: { type: String, default: 'Focuses on plotted land development and residential projects, providing investment opportunities with strong returns.' },
        showSocialMedia: { type: Boolean, default: true },
        showLogo: { type: Boolean, default: true },
        logoHeight: { type: String, default: '4rem' },
        copyrightText: { type: String, default: '© 2022 Heaven Garden. All rights reserved.' },
    },
    menu: [{
        label: { type: String, required: true },
        href: { type: String, required: true },
        order: { type: Number, default: 0 }
    }],
});

const ProjectSchema = new Schema<IProject>({
    title: { type: String, required: true },
    slug: { type: String, unique: true, required: true },
    projectType: { type: String, default: 'Residential' },
    location: { type: String },
    shortDescription: { type: String },
    fullDescription: { type: String },
    features: [{ type: String }],
    attractions: [{ type: String }],
    priceRange: { type: String },
    availability: { type: String, default: 'Open' },
    developer: { type: String, default: 'Heaven Garden Infrastructure & Hospitality Pvt. Ltd.' },
    brochureUrl: { type: String },
    coverImage: { type: String },
    galleryImages: [{ type: String }],
    showOnHome: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    seo: {
        metaTitle: { type: String },
        metaDesc: { type: String },
        focusKeyword: { type: String },
    },
});

const TeamMemberSchema = new Schema<ITeamMember>({
    fullName: { type: String, required: true },
    role: { type: String, required: true },
    bio: { type: String },
    imageUrl: { type: String },
    experience: { type: String },
    email: { type: String },
    linkedinUrl: { type: String },
    order: { type: Number, default: 0 },
});


const LeadSchema = new Schema<ILead>({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
    projectName: { type: String },
    message: { type: String },
    teamMember: { type: String },
    status: { type: String, enum: ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'], default: 'New' },
    createdAt: { type: Date, default: Date.now },
});

const SliderSchema = new Schema<ISlider>({
    title: { type: String },
    subtitle: { type: String },
    imageUrl: { type: String, required: true },
    link: { type: String },
    buttonText: { type: String, default: 'Learn More' },
    description: { type: String },
    titleFontSize: { type: String, default: '5rem' },
    subtitleFontSize: { type: String, default: '0.875rem' },
    descFontSize: { type: String, default: '1.125rem' },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
});

const PageSchema = new Schema<IPage>({
    slug: { type: String, unique: true, required: true },
    title: { type: String, required: true },
    metaDesc: { type: String },
    isPublished: { type: Boolean, default: false },
    sections: [{ type: Schema.Types.Mixed }],
    content: { type: Schema.Types.Mixed, default: {} },
}, { timestamps: true });

const AdminSchema = new Schema<IAdmin>({
    email: { type: String, unique: true, required: true },
    passwordHash: { type: String, required: true },
});

const GallerySchema = new Schema<IGallery>({
    title: { type: String, required: true },
    url: { type: String, required: true },
    category: { type: String, default: 'General' },
    showInGallery: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });

const BlogCategorySchema = new Schema<IBlogCategory>({
    name: { type: String, required: true },
    slug: { type: String, unique: true, required: true },
    description: { type: String },
});

const BlogPostSchema = new Schema<IBlogPost>({
    title: { type: String, required: true },
    slug: { type: String, unique: true, required: true },
    excerpt: { type: String },
    content: { type: String, required: true },
    featuredImage: { type: String },
    category: { type: String, default: 'General' },
    tags: [{ type: String }],
    author: { type: String, default: 'Admin' },
    status: { type: String, enum: ['Draft', 'Published'], default: 'Draft' },
    publishedAt: { type: Date },
    readTime: { type: Number, default: 5 },
    seo: {
        metaTitle: { type: String },
        metaDesc: { type: String },
        focusKeyword: { type: String },
    },
    views: { type: Number, default: 0 },
}, { timestamps: true });

const ClientSchema = new Schema<IClient>({
    name: { type: String, default: '' },
    logoUrl: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });

// --- Models ---
export const SiteConfig: Model<ISiteConfig> = mongoose.models.SiteConfig || mongoose.model<ISiteConfig>('SiteConfig', SiteConfigSchema);
export const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
export const TeamMember: Model<ITeamMember> = mongoose.models.TeamMember || mongoose.model<ITeamMember>('TeamMember', TeamMemberSchema);
export const Lead: Model<ILead> = mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
export const Slider: Model<ISlider> = mongoose.models.Slider || mongoose.model<ISlider>('Slider', SliderSchema);
export const Page: Model<IPage> = mongoose.models.Page || mongoose.model<IPage>('Page', PageSchema);
export const Admin: Model<IAdmin> = mongoose.models.Admin || mongoose.model<IAdmin>('Admin', AdminSchema);
export const Gallery: Model<IGallery> = mongoose.models.Gallery || mongoose.model<IGallery>('Gallery', GallerySchema);
export const BlogCategory: Model<IBlogCategory> = mongoose.models.BlogCategory || mongoose.model<IBlogCategory>('BlogCategory', BlogCategorySchema);
export const BlogPost: Model<IBlogPost> = mongoose.models.BlogPost || mongoose.model<IBlogPost>('BlogPost', BlogPostSchema);
export const Client: Model<IClient> = mongoose.models.Client || mongoose.model<IClient>('Client', ClientSchema);

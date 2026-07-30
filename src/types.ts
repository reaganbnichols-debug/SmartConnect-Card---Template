export interface ContactInfo {
  name: string;
  title: string;
  subtitle: string;
  role: string;
  organisation: string;
  slogan: string;
  badge: string;
  mobile: string;
  whatsApp: string;
  email: string;
  website: string;
  facebook: string;
  instagram: string;
  qualifications: string[];
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  category: string;
  iconName: string;
  details?: string[];
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  slogan: string;
  website: string;
  phone: string;
  email: string;
  qualifications: string[];
  pillars: string[];
}


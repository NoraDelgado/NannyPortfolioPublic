export interface Testimonial {
  quote: string;
  author: string;
  relationship: string;
  childAge: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface Certification {
  title: string;
  icon: string;
}

export interface ContactInfo {
  name: string;
  xHandle?: string;
  xUrl?: string;
  location?: string;
  phone?: string;
  phoneFormatted?: string;
}

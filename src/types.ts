/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Custom types for Dr. Shabeer Ali Cholakkal's Premium Personal Brand Website

import drShabeerProfile from "./assets/images/dr_shabeer_profile.png";
import luxuryTreatmentRoom from "./assets/images/luxury_treatment_room_1780670623702.png";
import perfectSmileImg from "./assets/images/perfect_smile_transformation_1780670636987.png";
import beforeSmileImg from "./assets/images/before_smile_transformation_1780675444457.png";
import case2AfterSmileImg from "./assets/images/case2_after_smile_1780675472827.png";
import case2BeforeSmileImg from "./assets/images/case2_before_smile_1780675495439.png";

export interface Treatment {
  id: string;
  title: string;
  description: string;
  category: "Cosmetic" | "General" | "Advanced";
  highlights: string[];
  iconName: string;
}

export interface TrustCard {
  title: string;
  description: string;
  subtitle: string;
  tag: string;
}

export interface TransformationItem {
  id: string;
  title: string;
  subtitle: string;
  beforeImg: string;
  afterImg: string;
  details: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  treatment: string;
  review: string;
  videoUrlPlaceholder?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

// Global Image Resources mapping to generated premium images
export const IMAGES = {
  drShabeerHero: drShabeerProfile,
  drShabeerAbout: drShabeerProfile,
  luxuryClinicRoom: luxuryTreatmentRoom,
  perfectSmile: perfectSmileImg,
  beforeSmile: beforeSmileImg,
  case2AfterSmile: case2AfterSmileImg,
  case2BeforeSmile: case2BeforeSmileImg
};

// Data assets configured for ultra-luxury tier website
export const CLINIC_LOCATIONS = [
  {
    city: "Calicut",
    name: "Aura Smile Atelier - Calicut",
    address: "3rd Floor, Golden Plaza, Mavoor Road, Calicut, Kerala - 673001",
    mapLink: "https://maps.google.com/?q=Calicut,Kerala",
    days: "Mon - Sat",
    hours: "09:30 AM - 07:30 PM"
  },
  {
    city: "Malappuram",
    name: "Luxury Dental lounge - Malappuram",
    address: "Premium Enclave, KM Junction, Malappuram, Kerala - 676505",
    mapLink: "https://maps.google.com/?q=Malappuram,Kerala",
    days: "Mon - Sat",
    hours: "09:30 AM - 07:30 PM"
  }
];

export const STATISTICS = [
  { value: "1000+", label: "Happy Patients", desc: "Crafted smiles across Kerala & GCC" },
  { value: "Cosmetic", label: "Dentistry Expert", desc: "Digital smile designing mastery" },
  { value: "Advanced", label: "Smile Design", desc: "Porcelain veneers & bio-materials" },
  { value: "Patient", label: "Focused Care", desc: "Premium pain-free laser technology" }
];

export const TRUST_CARDS: TrustCard[] = [
  {
    title: "General Dentistry",
    subtitle: "Absolute Oral Wellness",
    description: "Holistic preventive dental diagnostics and maintenance utilizing microscopic clarity and minimally invasive therapies.",
    tag: "PREVENTIVE"
  },
  {
    title: "Cosmetic Dentistry",
    subtitle: "Aesthetic Atelier",
    description: "Designing gorgeous, natural radiant smiles that perfectly balance with facial symmetry, skin tone, and persona.",
    tag: "AESTHETICS"
  },
  {
    title: "Smile Makeovers",
    subtitle: "Veneers & Artistry",
    description: "Bespoke full-mouth physical design with ultra-thin porcelain veneers, closing gaps and elevating brilliance seamlessly.",
    tag: "SIGNATURE"
  },
  {
    title: "Modern Techniques",
    subtitle: "State-of-the-Art Care",
    description: "Employing 3D Intraoral Scanners, computerized laser tools, and microscopic dental diagnostics.",
    tag: "TECHNOLOGY"
  },
  {
    title: "Patient Satisfaction",
    subtitle: "Luxury Care Standard",
    description: "Every treatment curated with dynamic relaxation systems, personalized music, and maximum dental empathy.",
    tag: "EXPERIENCE"
  },
  {
    title: "Professional Care",
    subtitle: "Elite Medical Precision",
    description: "Dr. Shabeer's high-precision approach guarantees standard clinical mastery for every dental micro-restoration.",
    tag: "METICULOUS"
  }
];

export const TREATMENTS: Treatment[] = [
  {
    id: "smile-design",
    title: "Smile Design",
    description: "Advanced Digital Smile Design (DSD) to plan your transformation visually before starting. Every smile custom proportioned.",
    category: "Cosmetic",
    highlights: ["Digital Pre-Visualization", "Golden Proportion Matching", "Natural Texturing"],
    iconName: "Sparkles"
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    description: "Premium laser-assisted teeth whitening. Achieve deep dental brilliance up to 8 shades brighter in a single premium session.",
    category: "Cosmetic",
    highlights: ["Laser-Assisted", "Zero Sensitivity Formula", "Long-Lasting Radiance"],
    iconName: "Flame"
  },
  {
    id: "dental-veneers",
    title: "Dental Veneers",
    description: "Micro-thin, bespoke porcelain laminates made to design lifetime veneers for instant straightening, gap closure, and brightening.",
    category: "Cosmetic",
    highlights: ["Ultra-Thin Porcelain", "Minimal Tooth Reduction", "Stain-Resistant Glass-Ceramic"],
    iconName: "Layers"
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    description: "Single-visit micro-endodontics. Pain-free file therapy utilizing computerized high-precision apex locators and laser sterile irrigation.",
    category: "Advanced",
    highlights: ["Single-Visit Comfort", "Microscope-Guided", "3D Thermoplastic Fillings"],
    iconName: "Activity"
  },
  {
    id: "dental-fillings",
    title: "Dental Fillings",
    description: "Biocompatible composite restoration. Multi-layered resin composites perfectly color-matched to natural dentin and enamel.",
    category: "General",
    highlights: ["Nanocomposite Durability", "Zero Mercury", "Anatomical Sculpting"],
    iconName: "Shield"
  },
  {
    id: "general-dentistry",
    title: "General Dentistry",
    description: "Complete general treatments from digital diagnostic scanning to high-precision painless tooth extractions and composite restorations.",
    category: "General",
    highlights: ["Computerized Diagnostics", "Minimally Invasive Care", "Painless Techniques"],
    iconName: "Stethoscope"
  },
  {
    id: "preventive-care",
    title: "Preventive Care",
    description: "Airflow deep cleaning and polishing, customized fluoride shields, and early decay detection via premium digital fluorescence.",
    category: "General",
    highlights: ["Airflow Technology", "Remineralization Shields", "Decay Diagnostics"],
    iconName: "Heart"
  },
  {
    id: "cosmetic-procedures",
    title: "Cosmetic Procedures",
    description: "Aesthetic gum contouring, lip-repositioning smiles, and comprehensive non-surgical cosmetic transformations for ultimate symmetry.",
    category: "Cosmetic",
    highlights: ["Digital Laser Contouring", "Gummy Smile Corrections", "Total Facial Harmony"],
    iconName: "Smile"
  }
];

export const S_TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "trans-1",
    title: "Symmetry Masterpiece",
    subtitle: "8 Porcelain Veneers",
    beforeImg: IMAGES.beforeSmile,
    afterImg: IMAGES.perfectSmile,
    details: "Corrected severe crowd-spacing, mismatched shade disparity, and dynamic facial projection using ultra-thin porcelain atelier veneers."
  },
  {
    id: "trans-2",
    title: "Signature Glow",
    subtitle: "Cosmetic Smile Contour & Whitening",
    beforeImg: IMAGES.case2BeforeSmile,
    afterImg: IMAGES.case2AfterSmile,
    details: "Laser aesthetic gum leveling combined with single-visit premium whitening to correct disproportionate gummy ratio."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Rohan Mathew",
    location: "Calicut, Kerala",
    rating: 5,
    treatment: "Cosmetic Smile Design",
    review: "Dr. Shabeer is a genuine artist. I wanted veneers but was afraid of losing natural tooth structures. He designed my smile digitally first, and the final porcelain veneers are indistinguishable from natural teeth. Absolute luxury clinic experience."
  },
  {
    id: "test-2",
    name: "Naila Yasmin",
    location: "Dubai, UAE",
    rating: 5,
    treatment: "Laser Dental Veneers",
    review: "I flew from Dubai to Calicut specifically for Dr. Shabeer. His attention to detail and modern cosmetic techniques are top-tier. He took the time to explain the proportions, making me feel completely comfortable. Highly recommended!"
  },
  {
    id: "test-3",
    name: "Dr. Fahad K.",
    location: "Malappuram, Kerala",
    rating: 5,
    treatment: "Single-Visit Root Canal",
    review: "As a fellow healthcare professional, I appreciate technical mastery. Dr. Shabeer uses high-end computerized systems that made my root canal entirely painless and completed in just under 45 minutes. Brilliant work!"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "What is Digital Smile Designing (DSD)?",
    answer: "Digital Smile Designing is an advanced luxury dentistry protocol. We capture high-resolution photos and 3D videos of your facial anatomy. Using specialized software, we design your ideal teeth length, width, and alignment to match your lip line and face. You can preview, choose, and approve this design before we ever touch your teeth."
  },
  {
    question: "How long does a full Smile Makeover with Porcelain Veneers take?",
    answer: "Typically, a complete custom smile makeover takes only 2 to 3 clinic visits over a span of 7 to 10 days. During your first visit, we perform digital mockups and preparation. In the second visit, your custom-crafted veneers are bonded seamlessly to your teeth."
  },
  {
    question: "Will the procedures be painful?",
    answer: "No. Our clinic operates under a strict 'Comfort-First' philosophy. We utilize digital painless anesthesia delivery and modern laser dentistry, which dramatically reduces discomfort, swelling, and healing times. Most patients experience zero pain during and after treatments."
  },
  {
    question: "Does Dr. Shabeer consult in both Calicut and Malappuram clinics?",
    answer: "Yes, Dr. Shabeer Ali divides his practice schedule between Mavoor Road in Calicut and KM Junction in Malappuram. When you complete the appointment form or WhatsApp, our coordinator schedules you on his exact consulting days in your preferred city."
  },
  {
    question: "How long do porcelain veneers last?",
    answer: "With good oral hygiene and routine dental inspections, premium glass-ceramic or porcelain veneers can easily last 15 to 20 years, or even a lifetime. They are highly stain-resistant, far stronger than natural enamel, and do not discolor over time."
  }
];

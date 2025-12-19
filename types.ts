
export enum ServiceCategory {
  PPF = 'PPF Fólie',
  WRAPPING = 'Wrapping',
  DETAILING = 'Detailing',
  ACCESSORIES = 'Příslušenství'
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  benefits: string[];
  imageUrl: string;
  fullDescription: string;
  process: ProcessStep[];
  technicalSpecs?: string[];
}

export interface Project {
  id: string;
  title: string;
  carModel: string;
  serviceType: string;
  imageUrl: string;
  category: string;
}

export interface Review {
  id: string;
  text: string;
  author: string;
  car: string;
}

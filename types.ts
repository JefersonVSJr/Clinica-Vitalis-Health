
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export enum Section {
  HERO = 'hero',
  SERVICES = 'services',
  SPECIALISTS = 'specialists',
  ABOUT = 'about',
  CONTACT = 'contact'
}

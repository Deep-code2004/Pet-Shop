
export interface Pet {
  id: string;
  name: string;
  breed: string;
  gender: 'Male' | 'Female';
  age: string;
  image: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

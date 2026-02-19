
export interface Book {
  id: string;
  title: string;
  author: string;
  imageUrl: string;
  price?: number;
}

export interface Specialty {
  id: string;
  title: string;
  description: string;
  tag: string;
  imageUrl: string;
  tagColor: string;
  icon: string;
}

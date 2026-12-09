export interface ApiResponse<T> {
  status: number;
  body: T;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: { lat: string; lng: string };
  };
  phone: string;
  website: string;
  company: { name: string; catchPhrase: string; bs: string };
}

export interface NewPost {
  userId: number;
  title: string;
  body: string;
}

export interface Post extends NewPost {
  id: number;
}

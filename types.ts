export type Page =
  | 'Home'
  | 'Courses'
  | 'CourseDetail'
  | 'About'
  | 'BecomeTeacher'
  | 'Contact'
  | 'Login'
  | 'Dashboard'
  | 'Certificate'
  | 'Admin';

export enum CourseLevel {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced',
}

export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  level: CourseLevel;
  price: number;
  duration: string;
  teacher_id: number;
  image: string;
  rating: number;
  reviewCount: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: number;
  title: string;
  video_url?: string;
  content: string;
}

export interface Instructor {
  id: number;
  name: string;
  bio: string;
  experience: string;
  image: string;
}

export interface Review {
  id: number;
  userName: string;
  userImage: string;
  rating: number;
  comment: string;
}

export interface Testimonial {
  id: number;
  name: string;
  image: string;
  rating: number;
  feedback: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string; // Added for authentication
  role: 'admin' | 'student';
}

export interface Enrollment {
    id: number;
    user_id: number;
    course_id: number;
    status: 'active' | 'completed';
    completionDate?: string;
}
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface User {
  id: string;
  email: string;
  name: string;
  image_url?: string;
  bio?: string;
  created_at: string;
}

export interface Skill {
  id: string;
  user_id: string;
  type: 'offer' | 'request';
  title: string;
  description: string;
  category: string;
  status: 'active' | 'inactive';
  created_at: string;
  users?: User;
}

export interface Connection {
  id: string;
  requester_id: string;
  provider_id: string;
  skill_id: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  created_at: string;
  skills?: Skill;
  requester?: User;
  provider?: User;
}

export interface Review {
  id: string;
  connection_id: string;
  reviewer_id: string;
  rating: number;
  comment?: string;
  created_at: string;
  users?: User;
}

// Skill categories
export const SKILL_CATEGORIES = [
  'Programming & Development',
  'Design & Creative',
  'Business & Finance',
  'Marketing & Sales',
  'Education & Training',
  'Health & Wellness',
  'Crafts & Hobbies',
  'Language Learning',
  'Music & Arts',
  'Sports & Fitness',
  'Home & Garden',
  'Technology & IT',
  'Writing & Communication',
  'Photography & Video',
  'Other'
];
export type Gender = "male" | "female" | "other";

export interface Profile {
  id: string; // auth.users id
  full_name: string;
  age: number;
  gender: Gender;
  standard: string; // e.g., "Grade 6" / "Class 8"
  role?: 'student' | 'parent' | 'teacher' | 'principal';
  unlocked_avatar_packs?: string[]; // e.g., ['silver', 'gold']
  selected_avatar?: string; // e.g., '/assets/avatars/silver/avatar-1.png'
  created_at?: string;
  updated_at?: string;
}

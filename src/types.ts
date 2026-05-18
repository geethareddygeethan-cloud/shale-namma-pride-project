/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'kn';

export interface User {
  uid: string;
  role: 'admin' | 'parent';
  name: string;
}

export interface Meal {
  id: string;
  date: string;
  menuEn: string;
  menuKn: string;
  imageUrl: string;
  timestamp: number;
}

export interface Facility {
  id: string;
  nameEn: string;
  nameKn: string;
  descriptionEn: string;
  descriptionKn: string;
  imageUrl: string;
}

export interface StudentStar {
  id: string;
  nameEn: string;
  nameKn: string;
  achievementEn: string;
  achievementKn: string;
  categoryEn: string;
  categoryKn: string; // e.g., "Student of the Week", "Sports Winner"
  imageUrl: string;
  date: string;
}

export interface Feedback {
  id: string;
  message: string;
  isAnonymous: boolean;
  parentName?: string;
  timestamp: number;
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  traits: string[];
  arc?: string;
  imageUrl?: string;
}

export interface WorldNote {
  id: string;
  title: string;
  content: string;
  category: '배경/장소' | '마법/시스템' | '플롯 복선' | '기타';
}

export interface Chapter {
  id: string;
  title: string;
  content: string;
  order: number;
  wordCount: number;
  status: '초고' | '퇴고중' | '완료';
}

export interface Project {
  id: string;
  title: string;
  synopsis: string;
  genre: string;
  chapters: Chapter[];
  characters: Character[];
  worldNotes: WorldNote[];
  lastUpdated: number;
}

export const GENRES = [
  '판타지',
  '로맨스',
  '미스터리/스릴러',
  '무협/무협 판타지',
  '현대 판타지',
  '역사/대체 역사',
  'SF',
  '공포'
];

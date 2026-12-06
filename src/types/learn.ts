// 기초 지식 글의 데이터 구조

import type { IllustrationKey } from '@/illustrations';
import type { Source } from './guide';

export interface ArticleSection {
  heading: string;
  /** 문단 */
  paragraphs?: string[];
  /** 용어 → 설명 목록 (예: 바디 형태별 특징) */
  items?: { term: string; desc: string }[];
  /** 짧은 점 목록 */
  bullets?: string[];
  image?: IllustrationKey;
  tip?: string;
  caution?: string;
}

export interface Article {
  id: string;
  icon: string;
  title: string;
  summary: string;
  sections: ArticleSection[];
  sources: Source[];
}

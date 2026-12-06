// 기초 지식 글 목록
import type { Article } from '@/types/learn';

export const articles: Article[] = [];

export function getArticle(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

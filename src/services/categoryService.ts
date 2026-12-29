import { CULTURAL_CATEGORIES, CULTURE_TOPICS } from '../data';
import type { CulturalCategory, CultureTopic } from '../types';

export const categoryService = {
  getAllCategories(): CulturalCategory[] {
    return [...CULTURAL_CATEGORIES].sort((a, b) => a.order - b.order);
  },

  getCategoryById(categoryId: string): CulturalCategory {
    return (
      CULTURAL_CATEGORIES.find((cat) => cat.id === categoryId) ??
      CULTURAL_CATEGORIES[0]
    );
  },

  getTopicsForCategory(categoryId: string): CultureTopic[] {
    return CULTURE_TOPICS.filter((topic) => topic.categoryId === categoryId);
  },

  getTopicCountForCategory(categoryId: string): number {
    return CULTURE_TOPICS.filter((topic) => topic.categoryId === categoryId)
      .length;
  },

  searchCategories(query: string): CulturalCategory[] {
    const q = query.trim().toLowerCase();
    const sorted = this.getAllCategories();
    if (!q) return sorted;
    return sorted.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q)
    );
  },
};

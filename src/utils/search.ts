import { Product } from "@/types";
import { products } from "./data";

export interface SearchResult {
  product: Product;
  score: number;
  matchedFields: string[];
}

/**
 * Full-text search function that searches across product name, description, category, and tags
 */
export const searchProducts = (query: string): SearchResult[] => {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const searchTerm = query.toLowerCase().trim();
  const searchTerms = searchTerm.split(/\s+/); // Split into individual words
  const results: SearchResult[] = [];

  products.forEach((product) => {
    let score = 0;
    const matchedFields: string[] = [];

    // Search in product name (highest weight)
    const nameLower = product.name.toLowerCase();
    if (nameLower.includes(searchTerm)) {
      score += 100;
      matchedFields.push("name");
    } else {
      // Check for individual words in name
      const nameWords = nameLower.split(/\s+/);
      searchTerms.forEach((term) => {
        if (nameWords.some((word) => word.startsWith(term))) {
          score += 50;
          if (!matchedFields.includes("name")) matchedFields.push("name");
        }
      });
    }

    // Search in description (medium weight)
    const descLower = product.description.toLowerCase();
    if (descLower.includes(searchTerm)) {
      score += 30;
      matchedFields.push("description");
    } else {
      searchTerms.forEach((term) => {
        if (descLower.includes(term)) {
          score += 15;
          if (!matchedFields.includes("description"))
            matchedFields.push("description");
        }
      });
    }

    // Search in category (medium weight)
    const categoryLower = product.category.toLowerCase();
    if (categoryLower.includes(searchTerm)) {
      score += 40;
      matchedFields.push("category");
    }

    // Search in tags (low weight but multiple matches)
    if (product.tags) {
      product.tags.forEach((tag) => {
        const tagLower = tag.toLowerCase();
        if (tagLower.includes(searchTerm)) {
          score += 20;
          if (!matchedFields.includes("tags")) matchedFields.push("tags");
        } else {
          searchTerms.forEach((term) => {
            if (tagLower.includes(term)) {
              score += 10;
              if (!matchedFields.includes("tags")) matchedFields.push("tags");
            }
          });
        }
      });
    }

    // If any match found, add to results
    if (score > 0) {
      results.push({
        product,
        score,
        matchedFields,
      });
    }
  });

  // Sort by score (highest first)
  return results.sort((a, b) => b.score - a.score);
};

/**
 * Get search suggestions based on partial query
 */
export const getSearchSuggestions = (
  query: string,
  limit: number = 5
): string[] => {
  if (!query || query.trim().length < 2) {
    return [];
  }

  const searchTerm = query.toLowerCase().trim();
  const suggestions = new Set<string>();

  // Get product names that match
  products.forEach((product) => {
    const nameLower = product.name.toLowerCase();
    if (nameLower.includes(searchTerm)) {
      suggestions.add(product.name);
    }
  });

  // Get categories that match
  products.forEach((product) => {
    const categoryLower = product.category.toLowerCase();
    if (categoryLower.includes(searchTerm)) {
      suggestions.add(product.category);
    }
  });

  // Get tags that match
  products.forEach((product) => {
    if (product.tags) {
      product.tags.forEach((tag) => {
        const tagLower = tag.toLowerCase();
        if (tagLower.includes(searchTerm)) {
          suggestions.add(tag);
        }
      });
    }
  });

  return Array.from(suggestions).slice(0, limit);
};


export interface IngredientGroup {
  category?: string;
  items: string[];
}

export interface Recipe {
  id: string;
  title: string;
  season: 'Spring' | 'Summer' | 'Autumn' | 'Winter' | 'All';
  description: string;
  ingredients: IngredientGroup[];
  instructions: string[];
  imageUrl: string;
  tags: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export type AppView = 'HOME' | 'MANIFESTO' | 'RECIPES' | 'ASSISTANT' | 'RECIPE_DETAIL';

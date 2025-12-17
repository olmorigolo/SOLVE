
import { Recipe } from './types';
import { RECIPES as INITIAL_RECIPES } from './constants';

const DB_KEY = 'solve_recipes_db';

class RecipeDatabase {
  private recipes: Recipe[] = [];

  constructor() {
    this.init();
  }

  private init() {
    const stored = localStorage.getItem(DB_KEY);
    if (stored) {
      try {
        this.recipes = JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse stored recipes', e);
        this.recipes = [...INITIAL_RECIPES];
      }
    } else {
      this.recipes = [...INITIAL_RECIPES];
      this.persist();
    }
  }

  private persist() {
    localStorage.setItem(DB_KEY, JSON.stringify(this.recipes));
  }

  public getAll(): Recipe[] {
    return [...this.recipes];
  }

  public add(recipe: Recipe): void {
    // Add to the beginning of the list for "latest first" feel
    this.recipes = [recipe, ...this.recipes];
    this.persist();
  }

  public getById(id: string): Recipe | undefined {
    return this.recipes.find(r => r.id === id);
  }
}

export const db = new RecipeDatabase();

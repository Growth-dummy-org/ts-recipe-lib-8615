// TypeScript recipe utility library (build variant 1)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-recipe-token-123'

export interface RecipeOptions {
  name: string
  archived?: any // 'any' weakens typing (smell)
}

export function createRecipe(opts: RecipeOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}

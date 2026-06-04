// Recipe document shape for Firestore
export const createEmptyRecipe = () => ({
  id: null,
  title: '',
  description: '',
  ingredients: [],        // [{ amount: '', unit: '', name: '', notes: '' }]
  method: [],             // [{ step: 1, instruction: '' }]
  tags: [],               // string[]
  cuisine: '',
  servings: '',
  prepTime: '',           // minutes
  cookTime: '',           // minutes
  source: {
    type: 'manual',       // 'manual' | 'url' | 'photo'
    url: null,
    imageRef: null,       // Firebase Storage path
  },
  images: [],             // Firebase Storage paths
  createdAt: null,
  updatedAt: null,
})

export const CUISINES = [
  'British', 'Italian', 'French', 'Spanish', 'Greek',
  'Indian', 'Chinese', 'Japanese', 'Thai', 'Mexican',
  'American', 'Middle Eastern', 'African', 'Other',
]

export const COMMON_UNITS = [
  'g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'cup', 'oz', 'lb',
  'pinch', 'handful', 'slice', 'whole', '',
]

import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import RecipeListPage from './pages/RecipeListPage'
import RecipeFormPage from './pages/RecipeFormPage'
import RecipeViewPage from './pages/RecipeViewPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<RecipeListPage />} />
        <Route path="recipes/new" element={<RecipeFormPage />} />
        <Route path="recipes/:id/edit" element={<RecipeFormPage />} />
        <Route path="recipes/:id" element={<RecipeViewPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

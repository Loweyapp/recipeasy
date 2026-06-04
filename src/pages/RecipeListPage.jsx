import { useState, useEffect } from 'react'
import { Box, Heading, Text, SimpleGrid, Card, Badge, Spinner, Center, Button } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { getRecipes } from '../services/recipes'
import { FiClock, FiUsers } from 'react-icons/fi'

function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipes/${recipe.id}`} style={{ textDecoration: 'none' }}>
      <Card.Root
        bg="white"
        border="1px solid #F0EAE0"
        rounded="xl"
        overflow="hidden"
        _hover={{ shadow: 'md', borderColor: '#C4622D', transform: 'translateY(-2px)' }}
        transition="all 0.2s"
        cursor="pointer"
      >
        <Card.Body p={4}>
          <Heading
            size="md"
            fontFamily='"Playfair Display", Georgia, serif'
            color="#2D2D2D"
            mb={1}
            lineHeight="1.3"
          >
            {recipe.title}
          </Heading>
          {recipe.description && (
            <Text fontSize="sm" color="gray.500" noOfLines={2} mb={2}>
              {recipe.description}
            </Text>
          )}
          <Box display="flex" gap={3} mt={2} flexWrap="wrap" alignItems="center">
            {recipe.prepTime && (
              <Text fontSize="xs" color="gray.500" display="flex" alignItems="center" gap={1}>
                <FiClock size={12} /> {recipe.prepTime}m prep
              </Text>
            )}
            {recipe.servings && (
              <Text fontSize="xs" color="gray.500" display="flex" alignItems="center" gap={1}>
                <FiUsers size={12} /> {recipe.servings} servings
              </Text>
            )}
            {recipe.cuisine && (
              <Badge size="sm" bg="#F0EAE0" color="#8B6914" rounded="full" px={2}>
                {recipe.cuisine}
              </Badge>
            )}
          </Box>
          {recipe.tags?.length > 0 && (
            <Box display="flex" gap={1} mt={2} flexWrap="wrap">
              {recipe.tags.slice(0, 3).map(tag => (
                <Badge key={tag} size="sm" bg="#eef2ec" color="#4A5C3F" rounded="full" px={2}>
                  {tag}
                </Badge>
              ))}
            </Box>
          )}
        </Card.Body>
      </Card.Root>
    </Link>
  )
}

export default function RecipeListPage() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getRecipes()
      .then(setRecipes)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Center py={12}><Spinner color="#C4622D" size="xl" /></Center>

  if (error) return (
    <Center py={12} flexDir="column" gap={4}>
      <Text color="red.500">Couldn&apos;t load recipes: {error}</Text>
    </Center>
  )

  if (recipes.length === 0) return (
    <Center py={16} flexDir="column" gap={4} textAlign="center">
      <Text fontSize="4xl">🍽️</Text>
      <Heading fontFamily='"Playfair Display", Georgia, serif' color="#C4622D">
        Your cookbook awaits
      </Heading>
      <Text color="gray.500">Add your first recipe to get started</Text>
      <Link to="/recipes/new">
        <Button bg="#C4622D" color="white" _hover={{ bg: '#a35226' }} rounded="full">
          Add a Recipe
        </Button>
      </Link>
    </Center>
  )

  return (
    <Box>
      <Heading
        mb={6}
        fontFamily='"Playfair Display", Georgia, serif'
        color="#2D2D2D"
        size="xl"
      >
        My Recipes
        <Text as="span" fontSize="sm" fontWeight="normal" color="gray.400" ml={3} fontFamily="Inter, sans-serif">
          {recipes.length} recipe{recipes.length !== 1 ? 's' : ''}
        </Text>
      </Heading>
      <SimpleGrid columns={1} gap={4}>
        {recipes.map(r => <RecipeCard key={r.id} recipe={r} />)}
      </SimpleGrid>
    </Box>
  )
}

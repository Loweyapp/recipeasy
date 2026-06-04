import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box, Heading, Text, Badge, Flex, IconButton, Spinner,
  Center, Stack,
} from '@chakra-ui/react'
import { FiArrowLeft, FiEdit2, FiTrash2, FiClock, FiUsers, FiExternalLink } from 'react-icons/fi'
import { getRecipe, deleteRecipe } from '../services/recipes'

function TimeChip({ icon: Icon, label, value }) {
  if (!value) return null
  return (
    <Flex align="center" gap={1} bg="white" border="1px solid #F0EAE0" rounded="full" px={3} py={1}>
      <Icon size={14} color="#C4622D" />
      <Text fontSize="xs" color="gray.600">{label}</Text>
      <Text fontSize="xs" fontWeight="bold" color="#2D2D2D">{value}m</Text>
    </Flex>
  )
}

export default function RecipeViewPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getRecipe(id)
      .then(setRecipe)
      .catch(() => navigate('/'))
      .finally(() => setLoading(false))
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleDelete = async () => {
    if (!confirm('Delete this recipe? This cannot be undone.')) return
    await deleteRecipe(id)
    navigate('/')
  }

  if (loading) return <Center py={12}><Spinner color="#C4622D" size="xl" /></Center>
  if (!recipe) return null

  const totalTime = (Number(recipe.prepTime) || 0) + (Number(recipe.cookTime) || 0)

  return (
    <Box pb={16}>
      {/* Header */}
      <Flex justify="space-between" align="center" mb={4}>
        <IconButton aria-label="Back" variant="ghost" onClick={() => navigate(-1)} color="#4A5C3F" _hover={{ bg: '#eef2ec' }}>
          <FiArrowLeft />
        </IconButton>
        <Flex gap={2}>
          <IconButton aria-label="Edit" variant="ghost" onClick={() => navigate(`/recipes/${id}/edit`)} color="#4A5C3F" _hover={{ bg: '#eef2ec' }}>
            <FiEdit2 />
          </IconButton>
          <IconButton aria-label="Delete" variant="ghost" onClick={handleDelete} color="red.400" _hover={{ bg: 'red.50' }}>
            <FiTrash2 />
          </IconButton>
        </Flex>
      </Flex>

      {/* Title */}
      <Heading
        fontFamily='"Playfair Display", Georgia, serif'
        color="#2D2D2D"
        size="2xl"
        lineHeight="1.2"
        mb={2}
      >
        {recipe.title}
      </Heading>

      {recipe.description && (
        <Text color="gray.500" mb={4} fontSize="md">{recipe.description}</Text>
      )}

      {/* Meta chips */}
      <Flex gap={2} flexWrap="wrap" mb={4}>
        {recipe.cuisine && (
          <Badge bg="#F0EAE0" color="#8B6914" rounded="full" px={3} py={1} fontSize="xs">
            {recipe.cuisine}
          </Badge>
        )}
        {recipe.servings && (
          <Flex align="center" gap={1} bg="white" border="1px solid #F0EAE0" rounded="full" px={3} py={1}>
            <FiUsers size={14} color="#4A5C3F" />
            <Text fontSize="xs" color="gray.600">Serves {recipe.servings}</Text>
          </Flex>
        )}
        <TimeChip icon={FiClock} label="Prep" value={recipe.prepTime} />
        <TimeChip icon={FiClock} label="Cook" value={recipe.cookTime} />
        {totalTime > 0 && (
          <Flex align="center" gap={1} bg="#FDF1EB" border="1px solid #C4622D" rounded="full" px={3} py={1}>
            <FiClock size={14} color="#C4622D" />
            <Text fontSize="xs" color="#C4622D" fontWeight="bold">Total {totalTime}m</Text>
          </Flex>
        )}
      </Flex>

      {recipe.tags?.length > 0 && (
        <Flex gap={2} flexWrap="wrap" mb={5}>
          {recipe.tags.map(tag => (
            <Badge key={tag} bg="#eef2ec" color="#4A5C3F" rounded="full" px={2} fontSize="xs">#{tag}</Badge>
          ))}
        </Flex>
      )}

      <Box borderBottom="1px solid #F0EAE0" mb={6} />

      {/* Ingredients */}
      {recipe.ingredients?.length > 0 && (
        <Box mb={8}>
          <Heading size="md" fontFamily='"Playfair Display", Georgia, serif' color="#2D2D2D" mb={4}>
            Ingredients
          </Heading>
          <Stack gap={2}>
            {recipe.ingredients.map((ing, i) => (
              <Flex key={i} align="baseline" gap={2} py={2} borderBottom="1px solid #F0EAE0">
                <Box w={2} h={2} rounded="full" bg="#C4622D" flexShrink={0} mt={1.5} />
                <Text fontWeight="600" color="#2D2D2D" minW="60px">
                  {ing.amount} {ing.unit}
                </Text>
                <Text color="#2D2D2D">{ing.name}</Text>
                {ing.notes && <Text color="gray.400" fontSize="sm">({ing.notes})</Text>}
              </Flex>
            ))}
          </Stack>
        </Box>
      )}

      {/* Method */}
      {recipe.method?.length > 0 && (
        <Box mb={8}>
          <Heading size="md" fontFamily='"Playfair Display", Georgia, serif' color="#2D2D2D" mb={4}>
            Method
          </Heading>
          <Stack gap={5}>
            {recipe.method.map((step, i) => (
              <Flex key={i} gap={4} align="start">
                <Box
                  minW="32px"
                  h="32px"
                  rounded="full"
                  bg="#C4622D"
                  color="white"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  fontSize="sm"
                  fontWeight="bold"
                  flexShrink={0}
                >
                  {step.step || i + 1}
                </Box>
                <Text color="#2D2D2D" lineHeight="1.7" pt={1}>
                  {step.instruction}
                </Text>
              </Flex>
            ))}
          </Stack>
        </Box>
      )}

      {/* Source link */}
      {recipe.source?.url && (
        <Box mt={4} p={3} bg="#F0EAE0" rounded="lg">
          <Flex align="center" gap={2}>
            <FiExternalLink size={14} color="#8B6914" />
            <Text fontSize="sm" color="#8B6914">Source: </Text>
            <a href={recipe.source.url} target="_blank" rel="noopener noreferrer">
              <Text fontSize="sm" color="#C4622D" textDecoration="underline">
                {recipe.source.url}
              </Text>
            </a>
          </Flex>
        </Box>
      )}
    </Box>
  )
}

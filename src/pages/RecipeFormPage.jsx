import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import {
  Box, Button, Heading, Input, Textarea, Select, Stack,
  Text, IconButton, Flex, Badge, Spinner, Center, Grid,
} from '@chakra-ui/react'
import { FiPlus, FiTrash2, FiArrowLeft, FiSave, FiX } from 'react-icons/fi'
import { saveRecipe, getRecipe } from '../services/recipes'
import { createEmptyRecipe, CUISINES, COMMON_UNITS } from '../schema/recipe'

function FormField({ label, error, children, required }) {
  return (
    <Box>
      <Text fontSize="sm" fontWeight="600" color="#4A5C3F" mb={1}>
        {label}{required && <Text as="span" color="#C4622D"> *</Text>}
      </Text>
      {children}
      {error && <Text fontSize="xs" color="red.500" mt={1}>{error}</Text>}
    </Box>
  )
}

function TagInput({ tags, onChange }) {
  const [input, setInput] = useState('')
  const add = () => {
    const val = input.trim().toLowerCase()
    if (val && !tags.includes(val)) onChange([...tags, val])
    setInput('')
  }
  const remove = (tag) => onChange(tags.filter(t => t !== tag))
  return (
    <Box>
      <Flex gap={2} mb={2}>
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), add())}
          placeholder="Add a tag and press Enter"
          size="sm"
          bg="white"
          border="1px solid #F0EAE0"
          _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
        />
        <Button size="sm" onClick={add} bg="#C4622D" color="white" _hover={{ bg: '#a35226' }}>Add</Button>
      </Flex>
      <Flex gap={2} flexWrap="wrap">
        {tags.map(tag => (
          <Badge key={tag} bg="#eef2ec" color="#4A5C3F" rounded="full" px={3} py={1} display="flex" alignItems="center" gap={1}>
            {tag}
            <Box as="button" onClick={() => remove(tag)} ml={1} _hover={{ color: '#C4622D' }}>
              <FiX size={10} />
            </Box>
          </Badge>
        ))}
      </Flex>
    </Box>
  )
}

export default function RecipeFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [tags, setTags] = useState([])
  const [cuisine, setCuisine] = useState('')

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: createEmptyRecipe(),
  })

  const { fields: ingredients, append: addIngredient, remove: removeIngredient } = useFieldArray({ control, name: 'ingredients' })
  const { fields: steps, append: addStep, remove: removeStep } = useFieldArray({ control, name: 'method' })

  useEffect(() => {
    if (!isEdit) {
      addIngredient({ amount: '', unit: '', name: '', notes: '' })
      addStep({ step: 1, instruction: '' })
      return
    }
    getRecipe(id).then(recipe => {
      reset(recipe)
      setTags(recipe.tags || [])
      setCuisine(recipe.cuisine || '')
      setLoading(false)
    }).catch(() => navigate('/'))
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = async (data) => {
    setSaving(true)
    try {
      const recipeId = await saveRecipe({
        ...data,
        id: isEdit ? id : null,
        tags,
        cuisine,
        method: data.method.map((s, i) => ({ ...s, step: i + 1 })),
        source: data.source || { type: 'manual', url: null, imageRef: null },
      })
      navigate(`/recipes/${recipeId}`)
    } catch (err) {
      console.error(err)
      alert('Failed to save recipe. Check your Firebase config.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Center py={12}><Spinner color="#C4622D" size="xl" /></Center>

  return (
    <Box pb={12}>
      <Flex align="center" gap={3} mb={6}>
        <IconButton
          aria-label="Back"
          variant="ghost"
          onClick={() => navigate(-1)}
          color="#4A5C3F"
          _hover={{ bg: '#eef2ec' }}
        >
          <FiArrowLeft />
        </IconButton>
        <Heading fontFamily='"Playfair Display", Georgia, serif' color="#2D2D2D" size="xl">
          {isEdit ? 'Edit Recipe' : 'New Recipe'}
        </Heading>
      </Flex>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack gap={5}>
          {/* Title */}
          <FormField label="Title" required error={errors.title?.message}>
            <Input
              {...register('title', { required: 'Title is required' })}
              placeholder="e.g. Mum's Chicken Tikka Masala"
              bg="white"
              border="1px solid #F0EAE0"
              _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
              fontFamily='"Playfair Display", Georgia, serif'
              fontSize="lg"
            />
          </FormField>

          {/* Description */}
          <FormField label="Description">
            <Textarea
              {...register('description')}
              placeholder="A short description of the dish..."
              rows={2}
              bg="white"
              border="1px solid #F0EAE0"
              _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
            />
          </FormField>

          {/* Meta row: cuisine, servings, times */}
          <Grid templateColumns="1fr 1fr" gap={4}>
            <FormField label="Cuisine">
              <Select.Root
                collection={{ items: CUISINES.map(c => ({ label: c, value: c })) }}
                value={cuisine ? [cuisine] : []}
                onValueChange={details => setCuisine(details.value[0] || '')}
              >
                <Select.Trigger
                  bg="white"
                  border="1px solid #F0EAE0"
                  _focus={{ borderColor: '#C4622D' }}
                >
                  <Select.ValueText placeholder="Select cuisine" />
                </Select.Trigger>
                <Select.Content>
                  {CUISINES.map(c => (
                    <Select.Item key={c} item={{ label: c, value: c }}>{c}</Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            </FormField>
            <FormField label="Servings">
              <Input
                {...register('servings')}
                placeholder="e.g. 4"
                type="number"
                min={1}
                bg="white"
                border="1px solid #F0EAE0"
                _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
              />
            </FormField>
          </Grid>

          <Grid templateColumns="1fr 1fr" gap={4}>
            <FormField label="Prep time (mins)">
              <Input
                {...register('prepTime')}
                placeholder="e.g. 15"
                type="number"
                min={0}
                bg="white"
                border="1px solid #F0EAE0"
                _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
              />
            </FormField>
            <FormField label="Cook time (mins)">
              <Input
                {...register('cookTime')}
                placeholder="e.g. 30"
                type="number"
                min={0}
                bg="white"
                border="1px solid #F0EAE0"
                _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
              />
            </FormField>
          </Grid>

          {/* Tags */}
          <FormField label="Tags">
            <TagInput tags={tags} onChange={setTags} />
          </FormField>

          {/* Ingredients */}
          <Box>
            <Text fontSize="sm" fontWeight="600" color="#4A5C3F" mb={3}>Ingredients</Text>
            <Stack gap={2}>
              {ingredients.map((field, index) => (
                <Flex key={field.id} gap={2} align="center">
                  <Input
                    {...register(`ingredients.${index}.amount`)}
                    placeholder="Amount"
                    w="70px"
                    size="sm"
                    bg="white"
                    border="1px solid #F0EAE0"
                    _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
                  />
                  <Input
                    {...register(`ingredients.${index}.unit`)}
                    placeholder="Unit"
                    w="70px"
                    size="sm"
                    bg="white"
                    border="1px solid #F0EAE0"
                    _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
                    list="units-list"
                  />
                  <datalist id="units-list">
                    {COMMON_UNITS.map(u => <option key={u} value={u} />)}
                  </datalist>
                  <Input
                    {...register(`ingredients.${index}.name`, { required: true })}
                    placeholder="Ingredient name"
                    size="sm"
                    flex={1}
                    bg="white"
                    border="1px solid #F0EAE0"
                    _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
                  />
                  <Input
                    {...register(`ingredients.${index}.notes`)}
                    placeholder="Notes"
                    w="90px"
                    size="sm"
                    bg="white"
                    border="1px solid #F0EAE0"
                    _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
                  />
                  <IconButton
                    aria-label="Remove ingredient"
                    size="sm"
                    variant="ghost"
                    color="red.400"
                    onClick={() => removeIngredient(index)}
                    disabled={ingredients.length === 1}
                  >
                    <FiTrash2 />
                  </IconButton>
                </Flex>
              ))}
            </Stack>
            <Button
              size="sm"
              variant="ghost"
              color="#C4622D"
              mt={2}
              onClick={() => addIngredient({ amount: '', unit: '', name: '', notes: '' })}
            >
              <FiPlus style={{ marginRight: '4px' }} /> Add Ingredient
            </Button>
          </Box>

          {/* Method steps */}
          <Box>
            <Text fontSize="sm" fontWeight="600" color="#4A5C3F" mb={3}>Method</Text>
            <Stack gap={3}>
              {steps.map((field, index) => (
                <Flex key={field.id} gap={3} align="start">
                  <Box
                    minW="28px"
                    h="28px"
                    rounded="full"
                    bg="#C4622D"
                    color="white"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontSize="xs"
                    fontWeight="bold"
                    mt={2}
                    flexShrink={0}
                  >
                    {index + 1}
                  </Box>
                  <Textarea
                    {...register(`method.${index}.instruction`, { required: true })}
                    placeholder={`Step ${index + 1}...`}
                    rows={2}
                    flex={1}
                    size="sm"
                    bg="white"
                    border="1px solid #F0EAE0"
                    _focus={{ borderColor: '#C4622D', boxShadow: '0 0 0 1px #C4622D' }}
                  />
                  <IconButton
                    aria-label="Remove step"
                    size="sm"
                    variant="ghost"
                    color="red.400"
                    onClick={() => removeStep(index)}
                    disabled={steps.length === 1}
                    mt={2}
                  >
                    <FiTrash2 />
                  </IconButton>
                </Flex>
              ))}
            </Stack>
            <Button
              size="sm"
              variant="ghost"
              color="#C4622D"
              mt={2}
              onClick={() => addStep({ step: steps.length + 1, instruction: '' })}
            >
              <FiPlus style={{ marginRight: '4px' }} /> Add Step
            </Button>
          </Box>

          {/* Submit */}
          <Button
            type="submit"
            size="lg"
            bg="#C4622D"
            color="white"
            _hover={{ bg: '#a35226' }}
            rounded="full"
            loading={saving}
            loadingText="Saving..."
            mt={4}
          >
            <FiSave style={{ marginRight: '8px' }} />
            {isEdit ? 'Save Changes' : 'Save Recipe'}
          </Button>
        </Stack>
      </form>
    </Box>
  )
}

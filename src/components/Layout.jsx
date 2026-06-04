import { Box, Flex, Heading, IconButton } from '@chakra-ui/react'
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { FiPlusCircle } from 'react-icons/fi'

export default function Layout() {
  const navigate = useNavigate()
  return (
    <Box minH="100vh" bg="cream" className="bg-[#FAF7F2]">
      <Flex
        as="header"
        align="center"
        justify="space-between"
        px={4}
        py={3}
        bg="white"
        borderBottom="2px solid"
        borderColor="#F0EAE0"
        position="sticky"
        top={0}
        zIndex={10}
        shadow="sm"
      >
        <Link to="/" style={{ textDecoration: 'none' }}>
          <Heading
            size="lg"
            fontFamily='"Playfair Display", Georgia, serif'
            color="#C4622D"
            letterSpacing="-0.5px"
          >
            🍳 Recipeasy
          </Heading>
        </Link>
        <IconButton
          aria-label="Add recipe"
          onClick={() => navigate('/recipes/new')}
          variant="solid"
          size="md"
          bg="#C4622D"
          color="white"
          _hover={{ bg: '#a35226' }}
          rounded="full"
        >
          <FiPlusCircle />
        </IconButton>
      </Flex>
      <Box as="main" maxW="600px" mx="auto" px={4} py={6}>
        <Outlet />
      </Box>
    </Box>
  )
}

import {
  Container,
  SimpleGrid,
  Text,
  VStack,
  Box,
  Heading,
  Image,
  HStack,
  IconButton,
  useColorModeValue,
  useToast,
} from '@chakra-ui/react';
import { EditIcon, DeleteIcon } from '@chakra-ui/icons';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const ProductCard = ({ product, onDelete }) => {
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'cyan.900');
  const toast = useToast();

  const handleDelete = async () => {
    const res = await fetch(`/api/products/${product._id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      onDelete(product._id);
      toast({ title: 'Product deleted', status: 'success', duration: 2000 });
    } else {
      toast({ title: 'Error deleting product', status: 'error', duration: 2000 });
    }
  };

  return (
    <Box
      bg={cardBg}
      border="1px solid"
      borderColor={borderColor}
      rounded="xl"
      overflow="hidden"
      transition="all 0.3s"
      _hover={{
        transform: 'translateY(-4px)',
        shadow: '0 0 20px rgba(0, 255, 255, 0.15)',
        borderColor: 'cyan.500',
      }}
    >
      <Image src={product.image} alt={product.name} h={48} w="full" objectFit="cover" />
      <Box p={5}>
        <Heading size="md" mb={2}>{product.name}</Heading>
        <Text fontWeight="bold" fontSize="xl" color="cyan.400" mb={3}>
          ${product.price}
        </Text>
        <HStack spacing={2} justifyContent="flex-end">
          <Link to={`/create?edit=${product._id}`}>
            <IconButton
              icon={<EditIcon />}
              size="sm"
              variant="outline"
              borderColor="blue.400"
              color="blue.400"
              _hover={{ bg: 'blue.500', color: 'white' }}
              aria-label="Edit product"
            />
          </Link>
          <IconButton
            icon={<DeleteIcon />}
            size="sm"
            variant="outline"
            borderColor="red.400"
            color="red.400"
            _hover={{ bg: 'red.500', color: 'white' }}
            onClick={handleDelete}
            aria-label="Delete product"
          />
        </HStack>
      </Box>
    </Box>
  );
};

const Homepage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.success) setProducts(data.data);
    };
    fetchProducts();
  }, []);

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p._id !== id));
  };

  return (
    <Container maxW="1140px" py={12}>
      <VStack spacing={8}>
        <Heading
          fontSize="3xl"
          bgGradient="linear(to-r, cyan.400, blue.500)"
          bgClip="text"
          letterSpacing="wide"
        >
          Current Products
        </Heading>

        {products.length === 0 ? (
          <Text fontSize="xl" color="gray.500">
            No products found.{' '}
            <Link to="/create">
              <Text as="span" color="cyan.400" _hover={{ textDecoration: 'underline' }}>
                Add one
              </Text>
            </Link>
          </Text>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8} w="full">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} onDelete={handleDelete} />
            ))}
          </SimpleGrid>
        )}
      </VStack>
    </Container>
  );
};

export default Homepage;

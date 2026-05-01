import {
  Container,
  VStack,
  Heading,
  Box,
  Input,
  Button,
  useColorModeValue,
  useToast,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({ name: '', price: '', image: '' });
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'cyan.900');
  const inputBg = useColorModeValue('gray.50', 'gray.700');

  const handleSubmit = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      toast({ title: 'Please fill in all fields', status: 'warning', duration: 2000 });
      return;
    }

    setIsLoading(true);
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    });
    const data = await res.json();
    setIsLoading(false);

    if (data.success) {
      toast({ title: 'Product created!', status: 'success', duration: 2000 });
      setNewProduct({ name: '', price: '', image: '' });
      navigate('/');
    } else {
      toast({ title: 'Error creating product', status: 'error', duration: 2000 });
    }
  };

  return (
    <Container maxW="500px" py={12}>
      <VStack spacing={8}>
        <Heading
          fontSize="3xl"
          bgGradient="linear(to-r, cyan.400, blue.500)"
          bgClip="text"
          letterSpacing="wide"
        >
          Create New Product
        </Heading>

        <Box
          w="full"
          bg={cardBg}
          border="1px solid"
          borderColor={borderColor}
          rounded="xl"
          p={6}
          shadow="0 0 15px rgba(0, 255, 255, 0.05)"
        >
          <VStack spacing={4}>
            <Input
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              bg={inputBg}
              border="1px solid"
              borderColor={borderColor}
              focusBorderColor="cyan.500"
              _hover={{ borderColor: 'cyan.400' }}
            />
            <Input
              placeholder="Price"
              type="number"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              bg={inputBg}
              border="1px solid"
              borderColor={borderColor}
              focusBorderColor="cyan.500"
              _hover={{ borderColor: 'cyan.400' }}
            />
            <Input
              placeholder="Image URL"
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
              bg={inputBg}
              border="1px solid"
              borderColor={borderColor}
              focusBorderColor="cyan.500"
              _hover={{ borderColor: 'cyan.400' }}
            />
            <Button
              w="full"
              bgGradient="linear(to-r, cyan.500, blue.500)"
              color="white"
              _hover={{ bgGradient: 'linear(to-r, cyan.600, blue.600)' }}
              onClick={handleSubmit}
              isLoading={isLoading}
              size="lg"
            >
              Create Product
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default CreatePage;

import { Container, Flex, HStack, Text, Button, useColorMode, IconButton } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { PlusSquareIcon, MoonIcon, SunIcon } from '@chakra-ui/icons';

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Container maxW="1140px" px={4}>
      <Flex
        h={16}
        alignItems="center"
        justifyContent="space-between"
        borderBottom="1px solid"
        borderColor={colorMode === 'dark' ? 'cyan.800' : 'gray.200'}
      >
        <Text
          fontSize={{ base: '22px', sm: '28px' }}
          fontWeight="bold"
          textTransform="uppercase"
          bgGradient="linear(to-r, cyan.400, blue.500)"
          bgClip="text"
          letterSpacing="wider"
        >
          <Link to="/">Product Store</Link>
        </Text>

        <HStack spacing={3}>
          <Link to="/create">
            <Button
              variant="outline"
              borderColor="cyan.500"
              color="cyan.400"
              _hover={{ bg: 'cyan.500', color: 'white' }}
              leftIcon={<PlusSquareIcon />}
              size="sm"
            >
              Add Product
            </Button>
          </Link>
          <IconButton
            icon={colorMode === 'dark' ? <SunIcon /> : <MoonIcon />}
            onClick={toggleColorMode}
            variant="ghost"
            color="cyan.400"
            _hover={{ bg: 'cyan.500', color: 'white' }}
            size="sm"
            aria-label="Toggle theme"
          />
        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;

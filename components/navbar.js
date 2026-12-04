import { forwardRef } from 'react'
import { Logo } from './logo.js'
import NextLink from 'next/link'
import {
  Container,
  Box,
  Link,
  Stack,
  Heading,
  Flex,
  Menu,
  MenuItem,
  MenuList,
  MenuButton,
  IconButton,
  useColorModeValue
} from '@chakra-ui/react'
import { HamburgerIcon } from '@chakra-ui/icons'
import { ThemeToggleButton } from './theme-toggle-button'

const LinkItem = ({ href, path, target, children, ...props }) => {
  const active = path === href || path?.startsWith(`${href}/`)
  const activeColor = useColorModeValue('gray.800', 'whiteAlpha.900')
  const inactiveColor = useColorModeValue('gray.500', 'whiteAlpha.600')
  return (
    <Link
      as={NextLink}
      href={href}
      scroll={false}
      target={target}
      aria-current={active ? 'page' : undefined}
      position="relative"
      py={1}
      fontWeight="medium"
      letterSpacing="tight"
      color={active ? activeColor : inactiveColor}
      transition="color 300ms ease"
      _after={{
        content: '""',
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: '-2px',
        height: '2px',
        borderRadius: 'full',
        bg: 'link-color',
        transform: active ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: active ? 'left' : 'right',
        transition: 'transform 400ms cubic-bezier(0.65, 0, 0.35, 1)'
      }}
      _hover={{
        textDecoration: 'none',
        color: activeColor,
        _after: { transform: 'scaleX(1)', transformOrigin: 'left' }
      }}
      _focusVisible={{
        outline: 'none',
        color: activeColor,
        _after: { transform: 'scaleX(1)', transformOrigin: 'left' }
      }}
      {...props}
    >
      {children}
    </Link>
  )
}

const MenuLink = forwardRef((props, ref) => (
  <Link ref={ref} as={NextLink} {...props} />
))

const Navbar = props => {
  const { path } = props

  return (
    <Box
      position="fixed"
      as="nav"
      w="100%"
      bg={useColorModeValue('#f0e7db99', '#1a1a1a99')}
      borderBottomWidth="1px"
      borderColor={useColorModeValue('blackAlpha.100', 'whiteAlpha.100')}
      css={{ backdropFilter: 'blur(12px)' }}
      zIndex={2}
      {...props}
    >
      <Container
        display="flex"
        px={2}
        py={3}
        maxW="container.md"
        wrap="wrap"
        align="center"
        justify="space-between"
      >
        <Flex align="center" mr={5}>
          <Heading as="h1" size="lg">
            <Logo />
          </Heading>
        </Flex>

        <Stack
          direction={{ base: 'column', md: 'row' }}
          display={{ base: 'none', md: 'flex' }}
          width={{ base: 'full', md: 'auto' }}
          alignItems="center"
          spacing={6}
          flexGrow={1}
          mt={{ base: 4, md: 0 }}
        >
          <LinkItem href="/works" path={path}>
            Works
          </LinkItem>
          <LinkItem href="/articles" path={path}>
            Articles
          </LinkItem>
        </Stack>

        <Box flex={1} align="right">
          <ThemeToggleButton />

          <Box ml={2} display={{ base: 'inline-block', md: 'none' }}>
            <Menu isLazy id="navbar-menu">
              <MenuButton
                as={IconButton}
                icon={<HamburgerIcon />}
                size="sm"
                variant="ghost"
                borderWidth="1px"
                borderColor={useColorModeValue('blackAlpha.200', 'whiteAlpha.200')}
                color={useColorModeValue('gray.800', 'whiteAlpha.900')}
                transition="color 300ms ease, background 300ms ease, border-color 300ms ease"
                _hover={{
                  color: 'link-color',
                  borderColor: 'link-color',
                  bg: useColorModeValue('blackAlpha.50', 'whiteAlpha.50')
                }}
                aria-label="Options"
              />
              <MenuList>
                <MenuItem
                  as={MenuLink}
                  href="/"
                  _focus={{ boxShadow: 'none' }}
                  _active={{
                    bg: useColorModeValue('gray.100', 'whiteAlpha.100')
                  }}
                >
                  About
                </MenuItem>
                <MenuItem
                  as={MenuLink}
                  href="/works"
                  _focus={{ boxShadow: 'none' }}
                  _active={{
                    bg: useColorModeValue('gray.100', 'whiteAlpha.100')
                  }}
                >
                  Works
                </MenuItem>
                <MenuItem
                  as={MenuLink}
                  href="/articles"
                  _focus={{ boxShadow: 'none' }}
                  _active={{
                    bg: useColorModeValue('gray.100', 'whiteAlpha.100')
                  }}
                >
                  Articles
                </MenuItem>
              </MenuList>
            </Menu>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Navbar

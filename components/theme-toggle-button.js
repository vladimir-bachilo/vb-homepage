import { useId } from 'react'
import { flushSync } from 'react-dom'
import { motion, MotionConfig } from 'framer-motion'
import { IconButton, useColorMode, useColorModeValue } from '@chakra-ui/react'

const spring = { type: 'spring', stiffness: 260, damping: 22 }
const rays = [0, 45, 90, 135, 180, 225, 270, 315]

const SunMoonIcon = ({ isDark }) => {
  const maskId = `moon-mask-${useId().replace(/:/g, '')}`
  const isMoon = !isDark

  return (
    <motion.svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      initial={false}
      animate={{ rotate: isMoon ? 40 : 90 }}
      transition={spring}
    >
      <mask id={maskId}>
        <rect x="0" y="0" width="24" height="24" fill="white" />
        <motion.circle
          r="9"
          fill="black"
          initial={false}
          animate={isMoon ? { cx: 17, cy: 5 } : { cx: 30, cy: -6 }}
          transition={spring}
        />
      </mask>
      <motion.circle
        cx="12"
        cy="12"
        fill="currentColor"
        stroke="none"
        mask={`url(#${maskId})`}
        initial={false}
        animate={{ r: isMoon ? 9 : 5 }}
        transition={spring}
      />
      <motion.g
        style={{ originX: '12px', originY: '12px' }}
        initial={false}
        animate={
          isMoon
            ? { opacity: 0, scale: 0.4, rotate: -45 }
            : { opacity: 1, scale: 1, rotate: 0 }
        }
        transition={{ ...spring, opacity: { duration: 0.2 } }}
      >
        {rays.map(angle => (
          <line
            key={angle}
            x1="12"
            y1="1.5"
            x2="12"
            y2="3.5"
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
      </motion.g>
    </motion.svg>
  )
}

export const ThemeToggleButton = () => {
  const { colorMode, toggleColorMode } = useColorMode()
  const isDark = colorMode === 'dark'

  const handleToggle = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (!document.startViewTransition || reduceMotion) {
      toggleColorMode()
      return
    }

    document.startViewTransition(() => {
      flushSync(toggleColorMode)
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      <IconButton
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        icon={<SunMoonIcon isDark={isDark} />}
        onClick={handleToggle}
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
        _active={{ transform: 'scale(0.92)' }}
      />
    </MotionConfig>
  )
}

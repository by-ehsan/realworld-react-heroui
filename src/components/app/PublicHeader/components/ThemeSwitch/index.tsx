import { useTheme } from '@/features/theme/useTheme'
import { Button } from '@heroui/react'
import { Moon, Sun } from 'lucide-react'

export const ThemeSwitch: React.FC = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button isIconOnly variant="outline" onClick={() => toggleTheme()}>
      {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
    </Button>
  )
}

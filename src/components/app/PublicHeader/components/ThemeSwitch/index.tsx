import { useTheme } from '@/features/theme/useTheme'
import { Switch } from '@heroui/react'
import { Moon, Sun } from 'lucide-react'

export const ThemeSwitch: React.FC = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <Switch isSelected={theme === 'dark'} onChange={() => toggleTheme()}>
      {({ isSelected }) => (
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb>
              <Switch.Icon>{isSelected ? <Sun size={12} /> : <Moon size={12} />}</Switch.Icon>
            </Switch.Thumb>
          </Switch.Control>
        </Switch.Content>
      )}
    </Switch>
  )
}

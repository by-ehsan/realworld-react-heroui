import { Button, Surface, Typography } from '@heroui/react'
import type { ReactNode } from 'react'

export interface EmptyStateAction {
  label: ReactNode
  onPress: () => void
}

export interface EmptyStateProps {
  icon: ReactNode
  title: ReactNode
  description?: ReactNode
  action?: EmptyStateAction
  className?: string
}

export function EmptyState({ icon, title, description, action, className = '' }: EmptyStateProps) {
  return (
    <Surface
      variant="transparent"
      className={`flex min-h-72 w-full mt-5 flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-border/80 bg-surface/40 p-8 text-center ${className}`}
    >
      <div className="flex size-14 items-center justify-center rounded-2xl bg-surface-tertiary/50  [&>svg]:size-7">
        {icon}
      </div>

      <div className="flex flex-col items-center gap-2">
        <Typography.Heading level={3} className="text-xl font-semibold">
          {title}
        </Typography.Heading>

        {description ? (
          <Typography.Paragraph color="muted" size="sm" className="max-w-sm text-center">
            {description}
          </Typography.Paragraph>
        ) : null}
      </div>

      {action ? (
        <Button variant="primary" onPress={action.onPress}>
          {action.label}
        </Button>
      ) : null}
    </Surface>
  )
}

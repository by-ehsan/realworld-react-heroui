import { Link, Surface, Typography } from '@heroui/react'

export const PublicFooter: React.FC = () => {
  return (
    <Surface className="flex items-center border-t justify-center py-5 mt-26">
      <Typography type="body-sm" color="muted">
        © 2026. An interactive learning project from <Link>RealWorld OSS Project.</Link> Code
        licensed under MIT.
      </Typography>
    </Surface>
  )
}

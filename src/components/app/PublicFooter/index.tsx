import { Link, Surface, Typography } from '@heroui/react'

export const PublicFooter: React.FC = () => {
  return (
    <Surface className="flex items-center border-t justify-center py-5 mt-10 md:mt-26 max-md:px-4 max-md:text-center">
      <Typography type="body-sm" color="muted" className="max-md:w-full max-md:text-center">
        © 2026. An interactive learning project from <Link>RealWorld OSS Project.</Link> Code
        licensed under MIT.
      </Typography>
    </Surface>
  )
}

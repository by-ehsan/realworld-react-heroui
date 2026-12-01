import { GithubSvg } from '@/components/kit/icon/github'
import { Link } from '@heroui/react'

export const CheckInGithub: React.FC = () => {
  return (
    <Link
      href="https://github.com/by-ehsan/realworld-react-heroui"
      target="_blank"
      rel="noreferrer"
      aria-label="Check in GitHub"
      className="group flex h-9 w-9 items-center overflow-hidden rounded-full border border-border bg-surface p-px text-foreground no-underline transition-all duration-300 ease-out md:hover:w-40 hover:border-foreground hover:bg-foreground hover:text-background md:focus-visible:w-40 focus-visible:border-foreground focus-visible:bg-foreground focus-visible:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="flex h-full w-8 shrink-0 items-center justify-center">
        <GithubSvg className="size-4 fill-current" />
      </span>

      <span className="max-md:hidden ml-0 max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-32 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-32 group-focus-visible:opacity-100">
        Check in GitHub
      </span>
    </Link>
  )
}

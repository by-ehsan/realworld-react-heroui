import { AuthForm } from './components/AuthForm'
import { TechOrbitDisplay } from './components/TechOrbitDisplay'
import type { AuthPageProps } from './types'

export function AuthPage({ mode }: AuthPageProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto grid min-h-dvh max-w-[1600px] lg:grid-cols-2">
        <div className="relative hidden min-h-dvh p-6 lg:flex">
          <TechOrbitDisplay />
        </div>

        <div className="flex min-h-dvh items-center justify-center px-4 py-10 sm:px-8">
          <AuthForm mode={mode} />
        </div>
      </div>
    </div>
  )
}

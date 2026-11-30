import { Card, Skeleton } from '@heroui/react'

export const ProfileSkeleton: React.FC = () => {
  return (
    <section className="container mx-auto mt-12 max-w-5xl px-4 pb-16">
      <Card className="gap-5 p-6">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <Skeleton className="size-24 shrink-0 rounded-full" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-6 w-48 rounded" />
            <Skeleton className="h-4 w-full max-w-lg rounded" />
            <Skeleton className="h-4 w-2/3 max-w-md rounded" />
          </div>
        </div>
      </Card>
      <div className="mt-8 space-y-3">
        <Skeleton className="h-9 w-48 rounded" />
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-32 w-full rounded-2xl" />
      </div>
    </section>
  )
}

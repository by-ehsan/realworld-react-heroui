import { UserServices } from '@/api/services/userServises'
import type { IUserProfile } from '@/api/services/userServises/types'
import { useAuth } from '@/features/auth/useAuth'
import { Button, Card, toast, Typography } from '@heroui/react'
import { UserPen, UserRoundPlus, UserRoundX } from 'lucide-react'
import { useState } from 'react'

interface IProps {
  userProfile: IUserProfile
  setUserProfile: (data: IUserProfile) => void
}

export const ProfileHeader: React.FC<IProps> = ({ userProfile, setUserProfile }) => {
  const { user, isAuthenticated } = useAuth()
  const [isFollowPending, setIsFollowPending] = useState(false)

  const handleFollowToggle = async () => {
    if (!isAuthenticated || isFollowPending) return

    setIsFollowPending(true)

    try {
      const response = userProfile.following
        ? await UserServices.UNFOLLOW_USER(userProfile.username)
        : await UserServices.FOLLOW_USER(userProfile.username)

      setUserProfile(response.data.profile)
    } catch {
      toast.danger('We cannot update the follow status right now.')
    } finally {
      setIsFollowPending(false)
    }
  }

  return (
    <Card className="overflow-hidden">
      <Card.Content className="flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:items-start sm:text-start">
        {userProfile.image ? (
          <img
            src={userProfile.image}
            alt={`${userProfile.username}'s profile`}
            className="size-24 shrink-0 rounded-full object-cover ring-4 ring-accent/10"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-24 shrink-0 items-center justify-center rounded-full bg-accent/10 text-2xl font-semibold text-accent"
          >
            {userProfile.username.slice(0, 2).toUpperCase()}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <Typography.Heading level={1} className="text-2xl font-bold">
            {userProfile.username}
          </Typography.Heading>
          <Typography.Paragraph color="muted" className="mt-2 max-w-2xl">
            {userProfile.bio || 'This user has not added a bio yet.'}
          </Typography.Paragraph>
        </div>

        {user?.username !== userProfile.username ? (
          <Button
            variant={userProfile.following ? 'danger-soft' : 'primary'}
            isDisabled={!isAuthenticated}
            isPending={isFollowPending}
            onPress={handleFollowToggle}
          >
            {userProfile.following ? <UserRoundX /> : <UserRoundPlus />}
            {userProfile.following ? 'Unfollow' : 'Follow'}
          </Button>
        ) : null}
        {user?.username === userProfile.username ? (
          <Button
            variant={userProfile.following ? 'danger-soft' : 'primary'}
            isDisabled={!isAuthenticated}
            isPending={isFollowPending}
            onPress={handleFollowToggle}
          >
            <UserPen />
            Edit Profile
          </Button>
        ) : null}
      </Card.Content>
    </Card>
  )
}

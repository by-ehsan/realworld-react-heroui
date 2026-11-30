import { ArticleServices } from '@/api/services/articleServices'
import type { IArticleDetails } from '@/api/services/articleServices/types'
import { UserServices } from '@/api/services/userServises'
import { useAuth } from '@/features/auth/useAuth'
import { formatDate } from '@/utility/date'
import { Button, Link, toast, Typography } from '@heroui/react'
import { Heart, UserRoundPlus, UserRoundX } from 'lucide-react'
import { Ripple } from 'm3-ripple'
import { useEffect, useState } from 'react'

interface IProps {
  articleDetails: IArticleDetails
}

export const ArticleDetailsHeader: React.FC<IProps> = ({ articleDetails }) => {
  const { user, isAuthenticated } = useAuth()
  const [isFavorited, setIsFavorited] = useState(Boolean(articleDetails.favorited))
  const [favoritesCount, setFavoritesCount] = useState(articleDetails.favoritesCount)
  const [isFollowing, setIsFollowing] = useState(Boolean(articleDetails.author.following))
  const [isFavoritePending, setIsFavoritePending] = useState(false)
  const [isFollowPending, setIsFollowPending] = useState(false)

  useEffect(() => {
    setIsFavorited(Boolean(articleDetails.favorited))
    setFavoritesCount(articleDetails.favoritesCount)
  }, [articleDetails.favorited, articleDetails.favoritesCount, articleDetails.slug])

  useEffect(() => {
    setIsFollowing(Boolean(articleDetails.author.following))
  }, [articleDetails.author.following, articleDetails.author.username])

  const handleFavoriteToggle = async () => {
    if (!isAuthenticated || isFavoritePending) return

    setIsFavoritePending(true)

    try {
      const response = isFavorited
        ? await ArticleServices.UNFAVORITE_ARTICLE(articleDetails.slug)
        : await ArticleServices.FAVORITE_ARTICLE(articleDetails.slug)

      const article = response.data.article
      setIsFavorited(Boolean(article.favorited))
      setFavoritesCount(article.favoritesCount)
    } catch {
      toast.danger('We cannot update the article favorite right now.')
    } finally {
      setIsFavoritePending(false)
    }
  }

  const handleFollowToggle = async () => {
    const authorUsername = articleDetails.author.username

    if (
      !isAuthenticated ||
      !authorUsername ||
      user?.username === authorUsername ||
      isFollowPending
    ) {
      return
    }

    setIsFollowPending(true)

    try {
      const response = isFollowing
        ? await UserServices.UNFOLLOW_USER(authorUsername)
        : await UserServices.FOLLOW_USER(authorUsername)

      setIsFollowing(response.data.profile.following)
    } catch {
      toast.danger('We cannot update the follow status right now.')
    } finally {
      setIsFollowPending(false)
    }
  }

  return (
    <div className="flex flex-col">
      <Typography.Heading level={1}>{articleDetails?.title}</Typography.Heading>
      <div className="flex mt-8 justify-between gap-5 w-full">
        <div className="flex items-center gap-3  ">
          <div className="rounded-full overflow-hidden w-12">
            <img src={articleDetails?.author.image} />
          </div>
          <span>
            <Link href={`/profiles/${articleDetails.author.username}`}>
              {articleDetails?.author.username} <Link.Icon />
            </Link>
            <Typography color="muted" type="body-sm">
              {formatDate(articleDetails?.createdAt || '')}
            </Typography>
          </span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            variant={isFavorited ? 'primary' : 'outline'}
            isDisabled={!isAuthenticated}
            isPending={isFavoritePending}
            onPress={handleFavoriteToggle}
          >
            <Heart className={isFavorited ? 'fill-current' : undefined} />
            {isFavorited ? 'Unlike' : 'Like'} {favoritesCount}
          </Button>
          {user?.username !== articleDetails.author.username ? (
            <Button
              variant={isFollowing ? 'danger-soft' : 'primary'}
              isDisabled={!isAuthenticated}
              isPending={isFollowPending}
              onPress={handleFollowToggle}
            >
              {isFollowing ? <UserRoundX /> : <UserRoundPlus />}
              {isFollowing
                ? `Unfollow ${articleDetails.author.username}`
                : `Follow ${articleDetails.author.username}`}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}

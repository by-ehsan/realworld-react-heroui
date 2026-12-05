import { ArticleServices } from '@/api/services/articleServices'
import type { IArticle } from '@/api/services/articleServices/types'
import { UserServices } from '@/api/services/userServises'
import type { IUserProfile } from '@/api/services/userServises/types'
import { EmptyState } from '@/components/kit/EmptyState'
import { TabKit } from '@/components/kit/TabKit'
import { ArticlesList } from '@/pages/articles/components/ArticlesList'
import { Skeleton, toast } from '@heroui/react'
import { FileText, Heart, UserRound } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { ProfileHeader } from './components/ProfileHeader'
import { ProfileSkeleton } from './components/ProfileSkeleton'

const profileTabList = [
  { key: 'myPosts', value: 'My Posts' },
  { key: 'likedPosts', value: 'Liked Posts' },
]

export const ProfilePage: React.FC = () => {
  const { username } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const isFavoritesRoute = location.pathname.endsWith('/favorites')
  const selectedTab = isFavoritesRoute ? 'likedPosts' : 'myPosts'
  const profileRoutePrefix = location.pathname.startsWith('/profiles/') ? 'profiles' : 'profile'

  const [userProfile, setUserProfile] = useState<IUserProfile>()
  const [userArticles, setUserArticles] = useState<IArticle[]>([])
  const [likedArticles, setLikedArticles] = useState<IArticle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLikedPostsLoading, setIsLikedPostsLoading] = useState(false)

  const fetchProfilePage = useCallback(async () => {
    if (!username) {
      setIsLoading(false)
      return
    }

    setIsLoading(true)

    const [profileResult, articlesResult] = await Promise.allSettled([
      UserServices.GET_USER_PROFILE(username),
      ArticleServices.GET_ARTICLES_BY_AUTHOR(username),
    ])

    if (profileResult.status === 'fulfilled') {
      setUserProfile(profileResult.value.data.profile)
    } else {
      toast.danger('We cannot get this user profile right now.')
    }

    if (articlesResult.status === 'fulfilled') {
      setUserArticles(articlesResult.value.data.articles)
    } else {
      toast.danger('We cannot get this user posts right now.')
    }

    setIsLoading(false)
  }, [username])

  const fetchLikedPosts = useCallback(async () => {
    if (!username) return

    setIsLikedPostsLoading(true)

    try {
      const response = await ArticleServices.GET_ARTICLES_BY_FAVORITE(username)
      setLikedArticles(response.data.articles)
    } catch {
      toast.danger('We cannot get this user liked posts right now.')
    } finally {
      setIsLikedPostsLoading(false)
    }
  }, [username])

  useEffect(() => {
    void fetchProfilePage()
  }, [fetchProfilePage])

  useEffect(() => {
    if (isFavoritesRoute) {
      void fetchLikedPosts()
    }
  }, [fetchLikedPosts, isFavoritesRoute])

  const handleTabChange = (nextTab: string) => {
    if (!username) return

    const nextPath =
      nextTab === 'likedPosts'
        ? `/${profileRoutePrefix}/${username}/favorites`
        : `/${profileRoutePrefix}/${username}`

    navigate(nextPath)
  }

  if (isLoading) {
    return <ProfileSkeleton />
  }

  if (!userProfile) {
    return (
      <section className="container mx-auto mt-12 max-w-5xl px-4 pb-16">
        <EmptyState
          icon={<UserRound />}
          title="Profile not found"
          description="This profile could not be loaded."
          action={{ label: 'Back to articles', onPress: () => navigate('/articles') }}
        />
      </section>
    )
  }

  return (
    <section className="container mx-auto mt-12 max-w-5xl px-4 pb-16">
      <ProfileHeader userProfile={userProfile} setUserProfile={setUserProfile} />
      <div className="mt-10">
        <TabKit
          selectedTab={selectedTab}
          setSelectedTab={handleTabChange}
          tabList={profileTabList}
          ariaLabel="Profile posts"
        />

        {selectedTab === 'myPosts' ? (
          userArticles.length > 0 ? (
            <ArticlesList articles={userArticles} />
          ) : (
            <EmptyState
              icon={<FileText />}
              title="No posts yet"
              description={`${userProfile.username} has not published any articles yet.`}
            />
          )
        ) : isLikedPostsLoading ? (
          <div className="mt-4 space-y-3">
            {Array.from({ length: 2 }).map((_, index) => (
              <Skeleton key={index} className="h-32 w-full rounded-2xl" />
            ))}
          </div>
        ) : likedArticles.length > 0 ? (
          <ArticlesList articles={likedArticles} />
        ) : (
          <EmptyState
            icon={<Heart />}
            title="No liked posts yet"
            description={`${userProfile.username} has not liked any articles yet.`}
          />
        )}
      </div>
    </section>
  )
}

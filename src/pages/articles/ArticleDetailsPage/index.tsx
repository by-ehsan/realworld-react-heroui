import { ApiError } from '@/api/interceptor'
import { ArticleServices } from '@/api/services/articleServices'
import type {
  IArticleDetails,
  IComments,
  ICommentsData,
} from '@/api/services/articleServices/types'
import { EmptyState } from '@/components/kit/EmptyState'
import { useAuth } from '@/features/auth/useAuth'
import { NotFoundPage } from '@/pages/notFound'
import {
  Button,
  Card,
  Chip,
  Link,
  Separator,
  Spinner,
  TextArea,
  toast,
  Typography,
} from '@heroui/react'
import { FileText, Tags } from 'lucide-react'
import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import { useNavigate, useParams } from 'react-router-dom'
import { ArticleComments } from './components/ArticleComments'
import { ArticleDetailsHeader } from './components/ArticleDetailsHeader'

export const ArticleDetailsPage: React.FC = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const [articleDetails, setArticleDetails] = useState<IArticleDetails>()
  const [articleComments, setArticleComments] = useState<IComments[]>([])
  const [commentBody, setCommentBody] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isPostingComment, setIsPostingComment] = useState(false)
  const [articleLoadError, setArticleLoadError] = useState<'not-found' | 'unavailable' | null>(null)

  const handlePostComment = async () => {
    const body = commentBody.trim()

    if (!body || !slug || isPostingComment) return

    const commentData: ICommentsData = {
      comment: {
        body,
      },
    }

    setIsPostingComment(true)

    try {
      const response = await ArticleServices.POST_ARTICLE_COMMENTS(slug, commentData)
      const createdComment = response.data.comment

      setArticleComments((state) => [...state, createdComment])
      setCommentBody('')
      toast.success('Your comment was posted.')
    } catch {
      toast.danger('Unable to post your comment.')
    } finally {
      setIsPostingComment(false)
    }
  }

  useEffect(() => {
    if (!slug) {
      setArticleLoadError('not-found')
      setIsLoading(false)
      return
    }

    let isActive = true
    setArticleDetails(undefined)
    setArticleComments([])
    setCommentBody('')
    setArticleLoadError(null)
    setIsLoading(true)

    const loadArticle = async () => {
      const [articleResult, commentsResult] = await Promise.allSettled([
        ArticleServices.GET_ARTICLES_DETAILS(slug),
        ArticleServices.GET_ARTICLE_COMMENTS(slug),
      ])

      if (!isActive) return

      if (articleResult.status === 'fulfilled') {
        setArticleDetails(articleResult.value.data.article)
      } else {
        const error = articleResult.reason
        setArticleLoadError(error instanceof ApiError && error.status === 404 ? 'not-found' : 'unavailable')
        toast.danger(error instanceof Error ? error.message : 'We cannot load this article right now.')
      }

      if (commentsResult.status === 'fulfilled') {
        setArticleComments(commentsResult.value.data.comments)
      } else {
        toast.danger('We cannot load comments right now.')
      }

      setIsLoading(false)
    }

    void loadArticle()

    return () => {
      isActive = false
    }
  }, [slug])

  if (isLoading) {
    return (
      <section className="container mx-auto mt-12 max-w-3xl px-4 pb-16">
        <Card>
          <Card.Content className="flex min-h-48 items-center justify-center gap-3">
            <Spinner />
            <Typography color="muted">Loading article...</Typography>
          </Card.Content>
        </Card>
      </section>
    )
  }

  if (articleLoadError === 'unavailable') {
    return (
      <section className="container mx-auto mt-12 max-w-3xl px-4 pb-16">
        <EmptyState
          icon={<FileText />}
          title="Unable to load this article"
          description="The article could not be loaded. Please try again or return to the articles list."
          action={{ label: 'Back to articles', onPress: () => navigate('/articles') }}
        />
      </section>
    )
  }

  if (articleLoadError === 'not-found' || !articleDetails) return <NotFoundPage />
  return (
    <section>
      <div className="container mx-auto px-76 mt-12">
        <ArticleDetailsHeader articleDetails={articleDetails} />
      </div>
      <Separator className="my-8" />
      <article className="container mx-auto px-76 mt-12">
        <Typography.Prose className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-4">
          {articleDetails?.body ? <Markdown>{articleDetails.body}</Markdown> : null}
        </Typography.Prose>
      </article>
      <div className=" container mx-auto px-76 flex flex-wrap items-center gap-3 mt-5">
        {articleDetails?.tagList.map((tag, index) => (
          <Chip key={index + 1}>
            <Tags size={12} />
            <Chip.Label>{tag}</Chip.Label>
          </Chip>
        ))}
      </div>
      <div className="container mx-auto mt-12 px-76 pb-16">
        <Typography.Heading level={2} className="mb-6">
          Comments
        </Typography.Heading>

        {isAuthenticated ? (
          <div className="mb-4 max-w-3xl">
            <Card>
              <Card.Content className="p-4">
                <TextArea
                  aria-label="Comment"
                  className="min-h-28 w-full rounded-lg "
                  placeholder="Write a comment..."
                  value={commentBody}
                  onChange={(event) => setCommentBody(event.target.value)}
                  variant="secondary"
                />
              </Card.Content>
              <Separator />
              <Card.Footer className="flex items-center gap-3 p-4">
                {user?.image ? (
                  <img
                    src={user.image}
                    alt={`${user.username}'s profile`}
                    className="size-9 rounded-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex size-9 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent"
                  >
                    {user?.username.slice(0, 2).toUpperCase()}
                  </div>
                )}

                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col">
                    <Link href={`/profiles/${user?.username}`}>
                      <Typography type="body-sm" weight="medium">
                        {user?.username}
                      </Typography>
                      <Link.Icon />
                    </Link>
                  </div>
                  <Button
                    isDisabled={!commentBody.trim()}
                    isPending={isPostingComment}
                    onPress={handlePostComment}
                  >
                    {isPostingComment ? 'Posting...' : 'Post Comment'}
                  </Button>
                </div>
              </Card.Footer>
            </Card>
          </div>
        ) : (
          <div className="mb-5 mx-5">
            <Typography>
              If you want to write a comment{' '}
              <Link href="/login" className="text-accent">
                Login/Signup
                <Link.Icon />
              </Link>
            </Typography>
          </div>
        )}
        <ArticleComments
          comments={articleComments}
          slug={slug ?? ''}
          currentUsername={user?.username}
          onCommentDeleted={(commentId) =>
            setArticleComments((state) => state.filter((comment) => comment.id !== commentId))
          }
        />
      </div>
    </section>
  )
}

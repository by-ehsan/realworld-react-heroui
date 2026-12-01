import { ArticleServices } from '@/api/services/articleServices'
import type {
  IArticleDetails,
  IComments,
  ICommentsData,
} from '@/api/services/articleServices/types'
import { useAuth } from '@/features/auth/useAuth'
import { NotFoundPage } from '@/pages/notFound'
import { Button, Card, Chip, Link, Separator, TextArea, toast, Typography } from '@heroui/react'
import { Tags } from 'lucide-react'
import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import { useParams } from 'react-router-dom'
import { ArticleComments } from './components/ArticleComments'
import { ArticleDetailsHeader } from './components/ArticleDetailsHeader'

export const ArticleDetailsPage: React.FC = () => {
  const { slug } = useParams()
  const { user, isAuthenticated } = useAuth()
  const [articleDetails, setArticleDetails] = useState<IArticleDetails>()
  const [articleComments, setArticleComments] = useState<IComments[]>([])
  const [commentBody, setCommentBody] = useState('')

  const getArticleDetails = async () => {
    if (!slug) return
    try {
      const response = await ArticleServices.GET_ARTICLES_DETAILS(slug)
      const data = response.data.article
      setArticleDetails(data)
    } catch {
      toast.danger('we can not load article yet')
    }
  }

  const getArticleComments = async () => {
    if (!slug) return
    try {
      const response = await ArticleServices.GET_ARTICLE_COMMENTS(slug)
      const data = response.data.comments
      setArticleComments(data)
    } catch {
      toast.danger('we can not load comments yet')
    }
  }

  const handlePostComment = async () => {
    const body = commentBody.trim()

    if (!body || !slug) return

    const commentData: ICommentsData = {
      comment: {
        body,
      },
    }

    try {
      const response = await ArticleServices.POST_ARTICLE_COMMENTS(slug, commentData)
      const createdComment = response.data.comment

      setArticleComments((state) => [...state, createdComment])
      setCommentBody('')
      toast.success('your comment posted but we are in demo :)')
    } catch {
      toast.danger('Unable to post your comment.')
    }
  }

  useEffect(() => {
    getArticleDetails()
    getArticleComments()
  }, [])

  if (!articleDetails) {
    return <NotFoundPage />
  }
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
                  <Button isDisabled={!commentBody.trim()} onPress={handlePostComment}>
                    Post Comment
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
        <ArticleComments comments={articleComments} />
      </div>
    </section>
  )
}

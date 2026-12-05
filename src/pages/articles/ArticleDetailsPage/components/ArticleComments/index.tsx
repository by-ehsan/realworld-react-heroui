import { ArticleServices } from '@/api/services/articleServices'
import type { IComments } from '@/api/services/articleServices/types'
import { formatDate } from '@/utility/date'
import { AlertDialog, Button, Card, Link, Separator, toast, Typography } from '@heroui/react'
import { Trash2 } from 'lucide-react'
import { useState } from 'react'

interface IProps {
  comments: IComments[]
  slug: string
  currentUsername?: string
  onCommentDeleted: (commentId: number) => void
}

export const ArticleComments: React.FC<IProps> = ({
  comments,
  slug,
  currentUsername,
  onCommentDeleted,
}) => {
  const [deletingCommentId, setDeletingCommentId] = useState<number | null>(null)

  const handleDelete = async (commentId: number) => {
    if (deletingCommentId !== null) return

    setDeletingCommentId(commentId)

    try {
      await ArticleServices.DELETE_ARTICLE_COMMENT(slug, commentId)
      onCommentDeleted(commentId)
      toast.success('Your comment was deleted.')
    } catch {
      toast.danger('We cannot delete this comment right now.')
    } finally {
      setDeletingCommentId(null)
    }
  }

  return (
    <div className="flex max-w-3xl flex-col gap-4">
      {comments.map((comment) => (
        <Card key={comment.id} className="overflow-hidden">
          <Card.Content className="p-5">
            <Typography type="body" className="leading-7">
              {comment.body}
            </Typography>
          </Card.Content>

          <Separator />

          <Card.Footer className="flex items-center gap-3 p-4">
            {comment.author.image ? (
              <img
                src={comment.author.image}
                alt={`${comment.author.username}'s profile`}
                className="size-9 rounded-full object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent"
              >
                {comment.author.username.slice(0, 2).toUpperCase()}
              </div>
            )}

            <div className="flex min-w-0 flex-1 flex-col">
              <Link href={`/profiles/${comment.author.username}`}>
                <Typography type="body-sm" weight="medium">
                  {comment.author.username}
                </Typography>
                <Link.Icon />
              </Link>

              <Typography type="body-xs" color="muted">
                {formatDate(comment.createdAt)}
              </Typography>
            </div>
            {currentUsername === comment.author.username ? (
              <AlertDialog>
                <Button
                  isIconOnly
                  size="sm"
                  variant="ghost"
                  aria-label="Delete comment"
                  className="text-danger"
                >
                  <Trash2 className="size-4" />
                </Button>
                <AlertDialog.Backdrop>
                  <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-[400px]">
                      <AlertDialog.CloseTrigger />
                      <AlertDialog.Header>
                        <AlertDialog.Icon status="danger" />
                        <AlertDialog.Heading>Delete this comment?</AlertDialog.Heading>
                      </AlertDialog.Header>
                      <AlertDialog.Body>
                        <p>This action permanently removes your comment.</p>
                      </AlertDialog.Body>
                      <AlertDialog.Footer>
                        <Button slot="close" variant="tertiary">
                          Cancel
                        </Button>
                        <Button
                          slot="close"
                          variant="danger"
                          isPending={deletingCommentId === comment.id}
                          onPress={() => handleDelete(comment.id)}
                        >
                          Delete comment
                        </Button>
                      </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                  </AlertDialog.Container>
                </AlertDialog.Backdrop>
              </AlertDialog>
            ) : null}
          </Card.Footer>
        </Card>
      ))}
    </div>
  )
}

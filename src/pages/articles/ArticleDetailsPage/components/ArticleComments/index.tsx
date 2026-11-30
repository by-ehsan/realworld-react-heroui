import type { IComments } from '@/api/services/articleServices/types'
import { formatDate } from '@/utility/date'
import { Card, Link, Separator, Typography } from '@heroui/react'

interface IProps {
  comments: IComments[]
}

export const ArticleComments: React.FC<IProps> = ({ comments }) => {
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

            <div className="flex flex-col">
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
          </Card.Footer>
        </Card>
      ))}
    </div>
  )
}

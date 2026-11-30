import type { IArticleDetails } from '@/api/services/articleServices/types'
import { formatDate } from '@/utility/date'
import { Button, Link, Typography } from '@heroui/react'
import { Heart, Plus } from 'lucide-react'

interface IProps {
  articleDetails: IArticleDetails
}

export const ArticleDetailsHeader: React.FC<IProps> = ({ articleDetails }) => {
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
          <Button variant="outline">
            <Heart /> {`Like ${articleDetails?.favoritesCount}`}
          </Button>
          <Button>
            <Plus /> {`Follow ${articleDetails?.author.username}`}
          </Button>
        </div>
      </div>
    </div>
  )
}

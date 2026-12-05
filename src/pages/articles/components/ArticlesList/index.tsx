import type { IArticle } from '@/api/services/articleServices/types'
import { formatDate } from '@/utility/date'
import { Button, Card, Chip } from '@heroui/react'
import { Tags } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'

interface IProps {
  articles: IArticle[]
}
export const ArticlesList: React.FC<IProps> = ({ articles }) => {
  const navigate = useNavigate()

  return (
    <>
      {articles &&
        articles.map((gArticle, index) => (
          <Card key={index + 1} className="w-full items-stretch md:flex-row mt-3">
            <div className="relative h-35 w-full shrink-0 overflow-hidden rounded-2xl sm:h-31 sm:w-31">
              <NavLink
                to={`/profiles/${gArticle.author.username}`}
                className="absolute inset-0 z-10 block cursor-pointer"
                aria-label={`View ${gArticle.author.username}'s profile`}
              >
                {gArticle.author.image ? (
                  <img
                    alt={`${gArticle.author.username}-profileImage`}
                    className="pointer-events-none h-full w-full scale-125 object-cover select-none"
                    loading="lazy"
                    src={gArticle.author.image}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-full w-full items-center justify-center bg-accent/10 text-2xl font-semibold text-accent"
                  >
                    {gArticle.author.username.slice(0, 2).toUpperCase()}
                  </div>
                )}
              </NavLink>
            </div>
            <div className="flex flex-1 flex-col gap-3">
              <Card.Header className="gap-1">
                <Card.Title className="pe-8">{gArticle.title}</Card.Title>
                <Card.Description>{gArticle.description}</Card.Description>
              </Card.Header>
              <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">
                    <NavLink
                      to={`/profiles/${gArticle.author.username}`}
                      className=" hover:text-accent-hover "
                    >
                      {gArticle.author.username}
                    </NavLink>
                  </span>
                  <span className="text-xs text-muted">
                    {`created at: `}
                    {formatDate(gArticle.createdAt)}
                  </span>
                  <span className="flex gap-3 mt-1">
                    {gArticle.tagList.map((tag, index) => (
                      <Chip key={index + 1}>
                        <Tags size={12} />
                        <Chip.Label>{tag}</Chip.Label>
                      </Chip>
                    ))}
                  </span>
                </div>
                <Button
                  className="w-full sm:w-auto"
                  onPress={() => navigate(`/articles/${encodeURIComponent(gArticle.slug)}`)}
                >
                  Read More
                </Button>
              </Card.Footer>
            </div>
          </Card>
        ))}
    </>
  )
}

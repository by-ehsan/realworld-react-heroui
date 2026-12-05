import { ArticleServices } from '@/api/services/articleServices'
import type { IArticle } from '@/api/services/articleServices/types'
import { EmptyState } from '@/components/kit/EmptyState'
import { TabKit } from '@/components/kit/TabKit'
import { useAuth } from '@/features/auth/useAuth'
import { Button, Pagination, toast, Typography } from '@heroui/react'
import { FileText, Tags } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArticlesList } from './components/ArticlesList'
import { ArticlesLoadingPage } from './components/ArticlesLoadingPage'
import { articleTabList } from './tabList'

const ARTICLES_LIMIT = 10
type FeedTab = 'globalFeed' | 'yourFeed'
type PageItem = number | 'ellipsis'

interface ArticlePaginationProps {
  page: number
  totalPages: number
  articlesCount: number
  onPageChange: (page: number) => void
}

function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const items: PageItem[] = [1]

  if (page > 3) {
    items.push('ellipsis')
  }

  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)

  for (let currentPage = start; currentPage <= end; currentPage += 1) {
    items.push(currentPage)
  }

  if (page < totalPages - 2) {
    items.push('ellipsis')
  }

  items.push(totalPages)
  return items
}

function ArticlePagination({
  page,
  totalPages,
  articlesCount,
  onPageChange,
}: ArticlePaginationProps) {
  if (articlesCount === 0) return null

  const firstArticle = (page - 1) * ARTICLES_LIMIT + 1
  const lastArticle = Math.min(page * ARTICLES_LIMIT, articlesCount)

  return (
    <Pagination className="mt-8 flex-col gap-3 sm:flex-row sm:justify-between">
      <Pagination.Summary>
        Showing {firstArticle}-{lastArticle} of {articlesCount} articles
      </Pagination.Summary>
      {totalPages > 1 ? (
        <Pagination.Content className="flex-wrap justify-center">
          <Pagination.Item>
            <Pagination.Previous
              isDisabled={page === 1}
              onPress={() => onPageChange(Math.max(1, page - 1))}
            >
              <Pagination.PreviousIcon />
              <span>Previous</span>
            </Pagination.Previous>
          </Pagination.Item>
          {getPageItems(page, totalPages).map((item, index) =>
            item === 'ellipsis' ? (
              <Pagination.Item key={`ellipsis-${index}`}>
                <Pagination.Ellipsis />
              </Pagination.Item>
            ) : (
              <Pagination.Item key={item}>
                <Pagination.Link isActive={item === page} onPress={() => onPageChange(item)}>
                  {item}
                </Pagination.Link>
              </Pagination.Item>
            ),
          )}
          <Pagination.Item>
            <Pagination.Next
              isDisabled={page === totalPages}
              onPress={() => onPageChange(Math.min(totalPages, page + 1))}
            >
              <span>Next</span>
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      ) : null}
    </Pagination>
  )
}

export const ArticlePage: React.FC = () => {
  const navigate = useNavigate()
  const { isAuthenticated, status } = useAuth()
  const [selectedTab, setSelectedTab] = useState<FeedTab>('globalFeed')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [articles, setArticles] = useState<IArticle[]>([])
  const [articlesCount, setArticlesCount] = useState(0)
  const [popularTags, setPopularTags] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const articleRequestId = useRef(0)

  const getArticles = useCallback(async () => {
    const requestId = articleRequestId.current + 1
    articleRequestId.current = requestId

    if (selectedTab === 'yourFeed' && status !== 'authenticated') {
      setArticles([])
      setArticlesCount(0)
      setLoading(false)
      return
    }

    setLoading(true)

    try {
      const params = {
        limit: ARTICLES_LIMIT,
        offset: (page - 1) * ARTICLES_LIMIT,
      }
      const response =
        selectedTab === 'yourFeed'
          ? await ArticleServices.GET_FEED_ARTICLES(params)
          : await ArticleServices.GET_ALL_ARTICLES({
              ...params,
              ...(selectedTag ? { tag: selectedTag } : {}),
            })

      if (requestId !== articleRequestId.current) return

      setArticles(response.data.articles)
      setArticlesCount(response.data.articlesCount ?? response.data.articles.length)
    } catch {
      if (requestId !== articleRequestId.current) return

      setArticles([])
      setArticlesCount(0)
      toast.danger(
        selectedTab === 'yourFeed'
          ? 'We cannot load your feed right now.'
          : 'We cannot load the global feed right now.',
      )
    } finally {
      if (requestId === articleRequestId.current) setLoading(false)
    }
  }, [page, selectedTab, selectedTag, status])

  const getTags = useCallback(async () => {
    try {
      const response = await ArticleServices.GET_POPULAR_TAGS()
      setPopularTags(response.data.tags)
    } catch {
      toast.danger('We cannot load tags right now.')
    }
  }, [])

  useEffect(() => {
    void getArticles()
  }, [getArticles])

  useEffect(() => {
    void getTags()
  }, [getTags])

  const handleFeedChange = (nextTab: string) => {
    const nextFeed = nextTab as FeedTab
    setSelectedTab(nextFeed)
    setPage(1)

    if (nextFeed === 'yourFeed') {
      setSelectedTag(null)
    }
  }

  const handleTagChange = (tag: string) => {
    setSelectedTab('globalFeed')
    setSelectedTag((currentTag) => (currentTag === tag ? null : tag))
    setPage(1)
  }

  const totalPages = Math.max(1, Math.ceil(articlesCount / ARTICLES_LIMIT))
  const isFeedAuthLoading = selectedTab === 'yourFeed' && status === 'loading'

  if (loading || isFeedAuthLoading) {
    return <ArticlesLoadingPage selectedTab={selectedTab} setSelectedTab={handleFeedChange} />
  }

  return (
    <section className="container mx-auto mt-12 px-4">
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="min-w-0 flex-1">
          <TabKit
            selectedTab={selectedTab}
            setSelectedTab={handleFeedChange}
            tabList={articleTabList}
          />

          {selectedTag ? (
            <div className="mt-4 flex items-center gap-2">
              <Typography type="body-sm" color="muted">
                Filtered by tag:
              </Typography>
              <Button
                size="sm"
                variant="primary"
                aria-pressed="true"
                onPress={() => handleTagChange(selectedTag)}
              >
                <Tags size={12} />
                {selectedTag}
              </Button>
            </div>
          ) : null}

          {articles.length > 0 ? (
            <ArticlesList articles={articles} />
          ) : selectedTab === 'yourFeed' && !isAuthenticated ? (
            <EmptyState
              icon={<FileText />}
              title="Sign in to see your feed"
              description="Follow authors to build a personalized stream of articles."
              action={{ label: 'Sign in', onPress: () => navigate('/login') }}
            />
          ) : (
            <EmptyState
              icon={<FileText />}
              title={selectedTab === 'yourFeed' ? 'No articles in your feed' : 'No articles found'}
              description={
                selectedTag
                  ? `There are no articles tagged ${selectedTag}.`
                  : selectedTab === 'yourFeed'
                    ? 'Your Feed shows articles from authors you follow. Your own articles remain in Global Feed.'
                    : 'There are no articles available in the global feed.'
              }
              action={{
                label: 'Create article',
                onPress: () => navigate('/editor'),
              }}
            />
          )}

          <ArticlePagination
            page={page}
            totalPages={totalPages}
            articlesCount={articlesCount}
            onPageChange={setPage}
          />
        </div>

        <aside className="w-full shrink-0 lg:max-w-xs lg:flex-1">
          <Typography>Popular tags</Typography>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {popularTags.map((tag) => (
              <Button
                key={tag}
                size="sm"
                variant={selectedTag === tag ? 'primary' : 'outline'}
                aria-pressed={selectedTag === tag}
                onPress={() => handleTagChange(tag)}
              >
                <Tags size={12} />
                {tag}
              </Button>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}

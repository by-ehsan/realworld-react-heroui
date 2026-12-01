import { ArticleServices } from '@/api/services/articleServices'
import type { IArticle } from '@/api/services/articleServices/types'
import { TabKit } from '@/components/kit/TabKit'
import { Chip, toast, Typography } from '@heroui/react'
import { FileText, Tags } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ArticlesList } from './components/ArticlesList'
import { ArticlesLoadingPage } from './components/ArticlesLoadingPage'
import { articleTabList } from './tabList'
import { EmptyState } from '@/components/kit/EmptyState'
import { useNavigate } from 'react-router-dom'

export const ArticlePage: React.FC = () => {
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState('globalFeed')
  const [globalArticle, setGlobalArticle] = useState<IArticle[]>([])
  const [popularTag, setPopularTag] = useState<string[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  const getGlobalArticle = async () => {
    setLoading(true)
    try {
      const response = await ArticleServices.GET_ALL_ARTICLES()
      const data = response.data.articles
      console.log(data)

      setGlobalArticle(data)
    } catch {
      toast.danger('we can not get global article right now')
    } finally {
      setLoading(false)
    }
  }

  const getTags = async () => {
    try {
      const response = await ArticleServices.GET_POPULAR_TAGS()
      const data = response.data.tags
      setPopularTag(data)
    } catch {
      toast.danger('we can not get tags right now')
    }
  }

  useEffect(() => {
    getGlobalArticle()
    getTags()
  }, [selectedTab])

  if (loading) {
    return <ArticlesLoadingPage selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
  }
  return (
    <section className="container mx-auto px-4 mt-12">
      <div className="flex gap-5 ">
        <div className="flex-1 flex-col">
          <TabKit
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            tabList={articleTabList}
          />
          {selectedTab === 'globalFeed' &&
            (globalArticle.length > 0 ? (
              <ArticlesList articles={globalArticle} />
            ) : (
              <EmptyState
                icon={<FileText />}
                title="No articles found"
                description="There are no articles available in the global feed."
                action={{
                  label: 'Create article',
                  onPress: () => navigate('/editor'),
                }}
              />
            ))}

          {selectedTab === 'yourFeed' && (
            <EmptyState
              icon={<FileText />}
              title="No articles in your feed"
              description="Create your first article and share your story."
              action={{
                label: 'Create article',
                onPress: () => navigate('/editor'),
              }}
            />
          )}
        </div>
        <div className="min-w-1/4 max-w-1/4">
          <Typography>Popular Tag</Typography>
          <div className="flex flex-wrap items-center gap-3 mt-5">
            {popularTag.map((tag, index) => (
              <Chip key={index + 1}>
                <Tags size={12} />
                <Chip.Label>{tag}</Chip.Label>
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { Card, Skeleton } from '@heroui/react'
import { articleTabList } from '../../tabList'
import { TabKit } from '@/components/kit/TabKit'

interface IProps {
  selectedTab: string
  setSelectedTab: (selectedTab: string) => void
}

export const ArticlesLoadingPage: React.FC<IProps> = (props) => {
  const { selectedTab, setSelectedTab } = props
  return (
    <section className="container mx-auto px-4 mt-12">
      <div className="flex">
        <div className="flex-1 flex-col">
          <TabKit
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            tabList={articleTabList}
          />
          {Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className=" h-30 flex flex-row items-center gap-3 mt-3">
              <Skeleton className="h-20 w-20 shrink-0 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-full rounded" />
                <Skeleton className="h-3 w-4/5 rounded" />
                <Skeleton className="h-3 w-4/6 rounded" />
              </div>
            </Card>
          ))}
        </div>
        <div className="min-w-1/4">Popular Tags</div>
      </div>
    </section>
  )
}

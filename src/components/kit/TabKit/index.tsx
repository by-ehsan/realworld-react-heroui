import { Tabs } from '@heroui/react'

export interface ITabList {
  key: string
  value: string
}

interface IProps {
  selectedTab: string
  setSelectedTab: (newSelectedTab: string) => void
  tabList: ITabList[]
  ariaLabel?: string
  variant?: 'primary' | 'secondary'
}

export const TabKit: React.FC<IProps> = (props) => {
  const {
    selectedTab,
    setSelectedTab,
    tabList,
    ariaLabel = 'Tabs',
    variant = 'primary',
  } = props

  return (
    <div className="flex-1">
      <Tabs
        className="max-w-fit"
        variant={variant}
        selectedKey={selectedTab}
        onSelectionChange={(key) => setSelectedTab(String(key))}
      >
        <Tabs.ListContainer>
          <Tabs.List aria-label={ariaLabel}>
            {tabList.map((tab) => (
              <Tabs.Tab key={tab.key} id={tab.key} className="whitespace-nowrap">
                {tab.value}
                <Tabs.Indicator />
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.ListContainer>
      </Tabs>
    </div>
  )
}

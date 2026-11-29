import { Typography } from '@heroui/react'
import decimeterLogo from '@/assets/icons/decimeter-logo.svg'
import forozalLogo from '@/assets/icons/firozal-logo.svg'
import ompfinexlLogo from '@/assets/icons/ompfinex-logo.svg'
import tabanShahrLogo from '@/assets/icons/tabanShahr-logo.png'

export const ImpactSection: React.FC = () => {
  return (
    <section className="mt-5 border-t border-b">
      <div className="container mx-auto px-4 border-r border-l">
        <div className="flex flex-col items-center py-12 text-center">
          <Typography type="body" color="muted">
            Where I've made an impact
          </Typography>
          <div className="flex items-center gap-18 mt-6">
            <div>
              <img src={decimeterLogo} />
            </div>
            <div>
              <img src={forozalLogo} />
            </div>
            <div>
              <img src={ompfinexlLogo} width={240} />
            </div>
            <div>
              <img src={tabanShahrLogo} width={200} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

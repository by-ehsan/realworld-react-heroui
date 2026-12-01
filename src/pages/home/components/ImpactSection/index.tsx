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
          <div className="mt-6 grid w-full grid-cols-2 items-center gap-x-6 gap-y-5 max-md:*:grid max-md:*:h-12 max-md:*:place-items-center max-md:[&_img]:h-auto max-md:[&_img]:w-28 max-md:[&_img]:max-w-full md:flex md:w-auto md:gap-18">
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

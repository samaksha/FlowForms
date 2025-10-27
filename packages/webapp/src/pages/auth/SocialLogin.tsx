import { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { getDeviceId, useRouter } from '@/utils'

import IconGoogle from '@/assets/google.svg?react'
import { Button, Divider } from '@/components'

interface SocialLoginProps {
  isSignUp?: boolean
}

const SocialLogin: FC<SocialLoginProps> = () => {
  const { t } = useTranslation()
  const router = useRouter()

  function handleConnect(type: string) {
    router.redirect(`/connect/${type}`, {
      query: {
        state: getDeviceId()
      },
      extend: true
    })
  }

  return (
    <>
      <div>
        <Button variant="outline" className="block w-full" onClick={() => handleConnect('google')}>
          <IconGoogle className="h-4 w-4" />
          <span>Google</span>
        </Button>
      </div>

      <Divider>{t('login.continueWith')}</Divider>
    </>
  )
}

export default SocialLogin

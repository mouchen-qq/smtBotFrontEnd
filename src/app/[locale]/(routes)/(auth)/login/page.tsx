import LoginForm from '@/components/app/auth/LoginForm'
import SocialLoginButtons from '@/components/app/auth/SocialLoginButtons'
import { ROUTES } from '@/utils/routes'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import React from 'react'

export default function Index() {

    const t = useTranslations()

  return ( 
    <div className='bg-white'>
        <div className=''>
            <div className='grid md:grid-cols-2 gap-3 md:h-screen'>
            <div className='flex justify-center items-center h-full bg-blue-700'></div>
            <div className='flex flex-col items-center justify-between h-full'>
                <div></div>
                <div className='w-full max-w-lg md:px-10 px-3'>
                    <h1 className='font-bold text-2xl mb-5'>{t('Welcome Back!')}👋</h1>
                    <SocialLoginButtons />
                    <div className='text-center text-sm my-2'>{t('Or')}</div>
                    <LoginForm />
                    <div className='flex items-center justify-end gap-1 text-xs py-3'>
                        <span>{t("Don't have an account?")}</span>
                        <Link href={ROUTES.SIGN_IN} className='font-semibold underline text-blue-500 hover:text-blue-300 duration-200'>{t('Sign up')}</Link>
                    </div>
                </div>
                <div className='p-3 flex items-center gap-1'>
                    <span className='text-xs text-gray-600 hover:underline cursor-pointer hidden'>العربية</span>
                    <span className='text-xs text-gray-600'>© {new Date().getFullYear()}, SmtPlus - 
                        <Link href={ROUTES.PRIVACY_POLICY}>{t('Privacy policy')}</Link>
                    </span>
                </div>
            </div>
        </div>
        </div>
    </div>
  )
}

"use client";
import { GoogleSvg } from '@/components/ui/icons/GoogleSvg';
import { useTranslations } from 'next-intl';
import React from 'react'
import FacebookLoginButton from './FacebookLoginButton';

const SocialLoginButtons = () => {
    const t = useTranslations();
    return (
        <div className='login_buttons flex justify-center gap-2'>
           <FacebookLoginButton />
            <button className='hidden flex items-center gap-1.5 outline-none bg-white text-white hover:bg-zinc-50 duration-200 px-2 py-1 h-10 rounded-xl border border-zinc-300'>
                <GoogleSvg classNames='w-4 h-4 flex-none' />
                <span className='text-zinc-800 text-sm font-meduim'>{t('Continue with Google')}</span>
            </button>
        </div>
    )
}
export default SocialLoginButtons; 
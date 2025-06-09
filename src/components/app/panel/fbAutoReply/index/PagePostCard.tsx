import { usePanelContext } from '@/providers/PanelProvider'
import { ROUTES } from '@/utils/routes'
import { FbPostItem } from '@/utils/types'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import React from 'react'

interface PagePostCardProps {
    fbPost:FbPostItem
}
 

const PagePostCard:React.FC<PagePostCardProps> = ({ fbPost }) => {

    const { accountData } = usePanelContext();
    const t = useTranslations();

  return (
    <div key={fbPost.id} className="flex gap-2 bg-white rounded-lg p-2 mb-2">
        <div className="w-20 h-20 bg-zinc-100 rounded-lg overflow-hidden">
            {fbPost.picture || fbPost.full_picture ? 
            <img src={fbPost.picture || fbPost.full_picture} alt="post image" className="w-full h-full object-cover" />
            :
            <div className='flex justify-center items-center h-full'>
                <i className="ri-image-line text-4xl text-zinc-300"></i>
            </div>
            }
        </div>
        <div className="flex-1 flex flex-col h-20">
            <h3 className="text-sm">{fbPost.message || t('No Text')}</h3>
            <div className="flex-grow" />
            <div className='flex items-center gap-1 text-zinc-700'>
                <i className="ri-calendar-schedule-line"></i>
                <span className='text-xs'>{fbPost.created_time}</span>
            </div>
        </div>
        <div className="flex items-center">
            <Link
                href={`${`/${accountData?.tracking}${ROUTES.NEW_FB_AUTO_REPLY}`}?postId=${fbPost.id}`}
                className='bg-mainColor hover:bg-mainColor/70 text-white rounded-lg px-5 py-2 text-sm'
                >
                {t('Select')}
            </Link>
        </div>
    </div>
  )
}

export default PagePostCard;
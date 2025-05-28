import NewReplyForm from '@/components/app/panel/fbAutoReply/newReply/NewReplyForm';
import { panelRoutes, ROUTES } from '@/utils/routes';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React from 'react'

export default function Index({ params }: { params: { pageid:string, id: number } }) {
    const t = useTranslations();

    return (
        <div>
            <nav className="text-sm text-gray-500 flex items-center mb-2">
                <Link href={panelRoutes(params.pageid).fbAutoReply} className="hover:underline">{t('Auto Reply')}</Link>
                <i className="ri-arrow-right-s-line"></i> 
                <span className="text-gray-700">{t('new')}</span>
            </nav>  
            <NewReplyForm />
        </div>
    )
}

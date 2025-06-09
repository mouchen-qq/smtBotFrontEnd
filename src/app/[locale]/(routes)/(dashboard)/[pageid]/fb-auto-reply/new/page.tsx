import AddEditAutoReply from '@/components/app/panel/fbAutoReply/AddEditAutoReply';
import { panelRoutes, ROUTES } from '@/utils/routes';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React from 'react'

export default function Index({ params }: { params: { pageid:string, id: number } }) {
    const t = useTranslations();

    return (
        <div>
            <nav className="text-xs flex items-center mb-2">
                <Link href={panelRoutes(params.pageid).fbAutoReply} className="text-blue-500 hover:underline">{t('Auto Reply')}</Link>
                <i className="ri-arrow-right-s-line"></i> 
                <span className="text-gray-500">{t('new')}</span>
            </nav>  
            <AddEditAutoReply/>
        </div>
    )
}

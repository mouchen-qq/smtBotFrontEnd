'use client';
import NewReplyForm from '@/components/app/panel/fbAutoReply/newReply/NewReplyForm';
import { useAutomationQuery } from '@/data/facebook/getAutomation';
import { panelRoutes, ROUTES } from '@/utils/routes';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';


export default function Index({ params }: { params: { pageid:string, id: number } }) {

    const [automationLoading, setAutomationLoading] = useState(true);

    const { data:automation, isLoading, error, refetch} = useAutomationQuery(params.pageid,params.id);
    
    const router = useRouter();

    const t = useTranslations();

    useEffect(() => {
        if (!isLoading && !automation) {
            router.push(`/${params.pageid}${ROUTES.FB_AUTO_REPLY}`); 
        }

        params.id == automation?.data.id && setAutomationLoading(false);

    }, [automation, isLoading]);

    if (automationLoading) {
        return (
            <div className='p-20 flex justify-center items-center'>
                <Spin size="large" indicator={<LoadingOutlined spin />} />
            </div>
        )
    }

    return (
        <div>
            <nav className="text-sm text-gray-500 flex items-center mb-2">
                <Link href={panelRoutes(params.pageid).fbAutoReply} className="text-blue-500 hover:underline">{t('Auto Reply')}</Link>
                <i className="ri-arrow-right-s-line"></i> 
                <span className="text-gray-700">{automation?.data?.name}</span>
            </nav>  
            <NewReplyForm formData={automation?.data} refetch={refetch} />
        </div>
    )
}

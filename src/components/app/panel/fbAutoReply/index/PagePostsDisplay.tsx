'use client';
import { useFbPostsQuery } from '@/data/facebook/getPage';
import { useRouter } from '@/i18n/routing';
import { usePanelContext } from '@/providers/PanelProvider';
import { ROUTES } from '@/utils/routes';
import { FbPostItem } from '@/utils/types';
import { LoadingOutlined } from '@ant-design/icons';
import { Button, Spin } from 'antd';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React from 'react'
import PagePostCard from './PagePostCard';

interface PagePostsDisplayProps {

}

const PagePostsDisplay:React.FC<PagePostsDisplayProps> = () => {

    const { accountData } = usePanelContext();
    const t = useTranslations();

    const fbPostFilter = {
        isModalOpen:false,
        page_id: accountData?.tracking,
        search: ''
    }

    const {data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage} = useFbPostsQuery(fbPostFilter);

    return (
        <div>
            {!isLoading ?
                data?.pages && data?.pages?.some(page => page?.data?.posts?.length > 0) ? 
                    data.pages.map((page, i) => (
                            page?.data?.posts.map((fbPost: FbPostItem, i:number) => (
                                <PagePostCard key={i} fbPost={fbPost} />
                            ))
                        ))
                    :
                    <div className='text-center text-sm py-10'>
                        {t('No posts found')}
                    </div>
                :
                    <div className='p-5 flex justify-center items-center'>
                        <Spin indicator={<LoadingOutlined spin />} />
                    </div>
            }
            {hasNextPage && 
                <div className='flex justify-center py-5'>
                    <Button 
                        onClick={() => fetchNextPage()}
                        disabled={isFetchingNextPage}
                        type="primary"
                    >
                        {isFetchingNextPage &&
                            <Spin indicator={<LoadingOutlined spin />} />
                        }
                        {t('Load more')}
                    </Button>
                </div>
            }
        </div>
    )
}
export default PagePostsDisplay;
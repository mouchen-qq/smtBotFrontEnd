import UserFbPagesListSkeleton from '@/components/skeleton/account/UserFbPagesListSkeleton';
import { useFbPageListQuery } from '@/data/users/getUser';
import { FACEBOOK_NEW_PAGE_URL } from '@/utils/constants';
import { FbPagesListItem } from '@/utils/types';
import { Modal, Spin } from 'antd';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React, { useCallback, useEffect, useRef, useState } from 'react'
import FacebookPageInfo from './FacebookPageInfo';
import { LoadingOutlined } from '@ant-design/icons';
import { useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS } from '@/utils/api/endpoints';

interface FacebookPagesModalProps{
    isModalOpen: boolean;
    setIsFbModalOpen: (value:boolean) => void;
    refetchAccountList?: () => void; 
}

const FacebookPagesModal:React.FC<FacebookPagesModalProps> = ({isModalOpen, setIsFbModalOpen, refetchAccountList}) => {

    const t = useTranslations();
    const popoverContentRef = useRef<HTMLDivElement>(null);
    const queryClient = useQueryClient();

    const initialFilter = {
        isModalOpen: isModalOpen,
    }
    const {data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage, refetch, error} = useFbPageListQuery(initialFilter);

    const refetchPages = () => {
        queryClient.resetQueries({ queryKey: [API_ENDPOINTS.USER_FACEBOOK_PAGES_LIST] })
    }

    useEffect(() => {
        if (!isModalOpen) {
           refetchPages();
        }
    }, [isModalOpen]);

    const handleOk = () => setIsFbModalOpen(false);

    const handleCancel = () => {
        setIsFbModalOpen(false);
    };

    const handleScroll = () => {
        if (popoverContentRef.current  && !isFetchingNextPage) {
            const { scrollTop, scrollHeight, clientHeight } = popoverContentRef.current;
            if (scrollTop + clientHeight >= scrollHeight - 100 && hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        }
    };

    

    return (
        <>
            <Modal
                style={{ top: 20 }}
                open={isModalOpen}
                title={<div className='flex items-center gap-1'> <i className="ri-facebook-box-fill text-3xl text-mainColor"></i> <h3 className='text-xl font-semibold'>{t('Connect Facebook Page')}</h3> </div>}
                onOk={handleOk}
                onCancel={handleCancel}
                footer={false}
            >       
                    <>
                        <div 
                        className='max-h-[400px] overflow-y-auto my-5'
                        ref={popoverContentRef}
                        onScroll={handleScroll}
                        >
                            {!isLoading ?
                                data?.pages && data?.pages?.some(page => page?.fbPages?.length > 0) ? 
                                        data.pages.map((page, i) => (
                                            page?.fbPages.map((fbPage: FbPagesListItem) => (
                                                <FacebookPageInfo 
                                                    key={fbPage.id} 
                                                    fbPage={fbPage} 
                                                    handleCancel={handleCancel} 
                                                    refetchAccountList={refetchAccountList} 
                                                />
                                            ))
                                        ))
                                    :
                                    <div className='text-center text-sm py-10'>
                                        {t('No Data Found!')}
                                    </div>
                                :
                                    Array(4).fill(null).map((_,index) => (
                                        <UserFbPagesListSkeleton key={index} />
                                    ))
                            }
                            {isFetchingNextPage && 
                                <div className='p-5 flex justify-center items-center'>
                                    <Spin indicator={<LoadingOutlined spin />} />
                                </div>
                            }
                           
                        </div>
                        {!isLoading &&
                            <div className='flex justify-end gap-2'>
                                <Link href={FACEBOOK_NEW_PAGE_URL} target='_blank' className="flex items-center gap-1 px-4 py-1.5 border border-zinc-400 hover:text-mainColor hover:border-mainColor duration-200 rounded-lg">
                                    <i className="ri-add-line text-sm"></i>
                                    {t('Add New Page')}
                                </Link>
                                <button onClick={refetchPages} className="flex items-center gap-1 px-3 text-sm py-1.5 border border-zinc-400 hover:bg-zinc-100 duration-200 rounded-lg">
                                    <i className="ri-refresh-line text-sm"></i>
                                    {t('Refrech')}
                                </button>
                            </div>
                        }
                        
                    </>
        </Modal>
        </>
    )
}

export default FacebookPagesModal;


"use client";
import FbAutoReplyCard from '@/components/app/panel/fbAutoReply/FbAutoReplyCard';
import Button from '@/components/ui/Button';
import Skeleton from '@/components/ui/Skeleton';
import { useAutomationListQuery } from '@/data/facebook/getAutomation';
import { usePanelContext } from '@/providers/PanelProvider'
import { ROUTES } from '@/utils/routes'
import { FbAutoReplyItem } from '@/utils/types';
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/16/solid'
import { useTranslations } from 'next-intl';
import Link from 'next/link'
import React from 'react'


export default function Index({ params }: { params: { pageid: string } }) {
    const [searchText, setSearchText] = React.useState<string>('');
    const [active, setActive] = React.useState<string>('');
    const { accountData } = usePanelContext();

    const t = useTranslations();

    const initialFilter = {
        search: searchText,
        account: params.pageid,
        active:active,
        page: "1",
    }

    const {data:automations, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage, refetch} = useAutomationListQuery(initialFilter);

    // if (loading) {
    //     return (
    //         <div className='p-20 flex justify-center items-center'>
    //             <Spin size="large" indicator={<LoadingOutlined spin />} />
    //         </div>
    //     )
    // }

    if (automations && !automations?.pages[0].has_automations) {
        return (
            <div className='py-10 text-center'>
                <div className='flex justify-center py-4'>
                    <img src="/images/empty-folder.png" alt="Empty Data icon" className='md:h-28 h-20' />
                </div>
                <h3 className='md:text-3xl text-xl font-semibold mb-3'>{t('Create Your First Automation!')}</h3>
                <p className='text-sm text-zinc-600'>{t('You have no automations, create you first auto reply automation now')}</p>
                <div className='flex justify-center py-6'>
                    <Link href={`/${accountData?.tracking}${ROUTES.NEW_FB_AUTO_REPLY}`} className='bg-mainColor text-white px-4 py-2.5 text-sm rounded-lg flex gap-2 items-center hover:opacity-80 duration-200'>
                        <PlusIcon className='w-5 h-5' />
                        {t('Add new')}
                    </Link>
                </div>
            </div>
        )
    }


  return (
    <div>
        <div>
            <h1 className='text-xl font-medium mb-4 md:text-start text-center'>{t('Facebook Auto Reply')}</h1>
        </div>
        <div className='flex justify-between items-center mb-4 md:flex-row flex-col gap-4'>
            <div className='flex items-center gap-2'>
                <button onClick={() => setActive('')} className={`${active == '' ? 'bg-mainColor text-white' : 'bg-white text-zinc-500'} px-3 py-1.5 rounded-full flex gap-4 items-center`}>
                    <div className='flex items-center gap-1 text-sm'>
                        <i className="ri-gemini-line"></i>
                        <span>{t('All')}</span>
                    </div>
                </button>
                <button onClick={() => setActive('active')} className={`${active == 'active' ? 'bg-mainColor text-white' : 'bg-white text-zinc-500'} px-3 py-1.5 rounded-full flex gap-4 items-center`}>
                    <div className='flex items-center gap-1 text-sm'>
                        <i className="ri-play-fill"></i>
                        <span>{t('Runing')}</span>
                    </div>
                </button>
                <button onClick={() => setActive('unactive')} className={`${active == 'unactive' ? 'bg-mainColor text-white' : 'bg-white text-zinc-500'} px-3 py-1.5 rounded-full flex gap-4 items-center`}>
                    <div className='flex items-center gap-1 text-sm'>
                        <i className="ri-pause-line"></i>
                        <span>{t('Paused')}</span>
                    </div>
                </button>
            </div> 
            <div className='flex items-center gap-2 md:w-auto w-full'>
                <div className="relative md:w-auto w-full">
                    <div className="absolute inset-y-0 left-1 flex items-center ps-3 pointer-events-none">
                        <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                    </div>
                    <input 
                        type="search" 
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        id="default-search" 
                        autoComplete='off' 
                        className="bg-zinc-200 pl-12 pr-4 py-2.5 text-sm rounded-xl md:w-52 duration-200 w-full outline-none" 
                        placeholder={t('Search')}    
                    />
                </div>    
                <Link href={`/${accountData?.tracking}${ROUTES.NEW_FB_AUTO_REPLY}`} className='flex-none bg-mainColor text-white px-4 py-2.5 text-sm rounded-lg flex gap-2 items-center hover:opacity-80 duration-200'>
                    <PlusIcon className='w-5 h-5' />
                    {t('Add new')}
                </Link>
            </div>  
        </div>
        {
            !isLoading ?
                automations?.pages?.some(page => page.data.length > 0) ? (
                    <div className='grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-4'>
                        {automations.pages.map((page, i) => (
                            <React.Fragment key={i}>
                                {page.data.map((automation: FbAutoReplyItem, i:number) => (
                                    <FbAutoReplyCard key={i} automation={automation} refetch={refetch} />
                                ))} 
                            </React.Fragment>
                        ))}
                        {hasNextPage && (
                            <div className="accounts_show_more flex justify-center text-center py-10 md:col-span-2">
                                <Button 
                                    onClick={() => fetchNextPage()}
                                    disabled={isFetchingNextPage}
                                    label={t('Load more')}
                                    size='lg'
                                    OtherClass="!rounded-full"
                                    loading={isFetchingNextPage}

                                />
                            </div>
                        )}
                    </div>
                ):(
                    <div className='py-10 text-center'>
                        <div className='flex justify-center py-4'>
                            <img src="/images/empty-filter.png" alt="Empty Data icon" className='h-20' />
                        </div>
                        <h3 className='text-lg mb-3'>{t('No Data Found!')}</h3>
                    </div>
                )
            :
            <div className=''>
                <Skeleton classess='w-full h-36 rounded-2xl' />
            </div> 
        }
       
    </div>
  )
}

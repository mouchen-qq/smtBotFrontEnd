
"use client";
import FbAutoReplyCard from '@/components/app/panel/fbAutoReply/FbAutoReplyCard';
import Button from '@/components/ui/Button';
import { useAutomationListQuery } from '@/data/facebook/getAutomation';
import { usePanelContext } from '@/providers/PanelProvider'
import { ROUTES } from '@/utils/routes'
import { FbAutoReplyItem } from '@/utils/types';
import { LoadingOutlined } from '@ant-design/icons';
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/16/solid'
import { Spin } from 'antd';
import { useTranslations } from 'next-intl';
import Link from 'next/link'
import React from 'react'


export default function Index({ params }: { params: { pageid: string } }) {

    const { accountData } = usePanelContext();

    const t = useTranslations();

    const initialFilter = {
        search: '',
        account: params.pageid,
        page: "1",
    }

    const {data:automations, isLoading : loading, fetchNextPage, hasNextPage, isFetchingNextPage, refetch} = useAutomationListQuery(initialFilter);

    if (loading) {
        return (
            <div className='p-20 flex justify-center items-center'>
                <Spin size="large" indicator={<LoadingOutlined spin />} />
            </div>
        )
    }

    if (automations && !automations?.pages[0].has_automations) {
        return (
            <div className='py-10 text-center'>
                <div className='flex justify-center py-4'>
                    <img src="/images/empty-folder.png" alt="Empty Data icon" className='h-28' />
                </div>
                <h3 className='text-3xl font-semibold mb-3'>Create Your First Automation!</h3>
                <p className='text-sm text-zinc-600'>You have no automations, create you first auto reply automation now.</p>
                <div className='flex justify-center py-6'>
                    <Link href={`/${accountData?.tracking}${ROUTES.NEW_FB_AUTO_REPLY}`} className='bg-mainColor text-white px-4 py-2.5 text-sm rounded-lg flex gap-2 items-center hover:opacity-80 duration-200'>
                        <PlusIcon className='w-5 h-5' />
                        New auto reply
                    </Link>
                </div>
            </div>
        )
    }


  return (
    <div>
        {automations?.pages?.some(page => page.data.length > 0) ? 
                    <>
                        <div>
                        <h1 className='text-xl font-medium mb-4'>Facebook Auto Reply</h1>
                    </div>
                    <div className='flex justify-between items-center mb-4'>
                        <div className='flex items-center gap-2'>
                            <button className='bg-mainColor text-white px-3 py-2 rounded-full flex gap-4 items-center'>
                                <div className='flex items-center gap-1'>
                                    <i className="ri-gemini-line"></i>
                                    <span>All</span>
                                </div>
                                <span className='w-5 h-5 flex justify-center items-center text-xs bg-white rounded-full text-zinc-600'>10</span>
                            </button>
                            <button className='bg-white text-zinc-500 px-3 py-2 rounded-full flex gap-4 items-center'>
                                <div className='flex items-center gap-1'>
                                    <i className="ri-play-fill"></i>
                                    <span>Runing</span>
                                </div>
                                <span className='w-5 h-5 text-sm bg-zinc-200 rounded-full text-zinc-600'>2</span>
                            </button>
                            <button className='bg-white text-zinc-500 px-3 py-2 rounded-full flex gap-4 items-center'>
                                <div className='flex items-center gap-1'>
                                    <i className="ri-pause-line"></i>
                                    <span>Paused</span>
                                </div>
                                <span className='w-5 h-5 text-sm bg-zinc-200 rounded-full text-zinc-600'>2</span>
                            </button>
                        </div> 
                        <div className='flex items-center gap-2'>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-1 flex items-center ps-3 pointer-events-none">
                                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                                </div>
                                <input 
                                    type="search" 
                                    id="default-search" 
                                    autoComplete='off' 
                                    className="bg-zinc-200 pl-12 pr-4 py-2.5 text-sm rounded-xl md:w-52 focus:w-72 duration-200 w-full outline-none" 
                                    placeholder="Search"    
                                />
                            </div>    
                            <Link href={`/${accountData?.tracking}${ROUTES.NEW_FB_AUTO_REPLY}`} className='bg-mainColor text-white px-4 py-2.5 text-sm rounded-lg flex gap-2 items-center hover:opacity-80 duration-200'>
                                <PlusIcon className='w-5 h-5' />
                                Add new
                            </Link>
                        </div>  
                    </div>
                    <div className='grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-4'>
                        {automations.pages.map((page, i) => (
                            <React.Fragment key={i}>
                                {page.data.map((automation: FbAutoReplyItem, i:number) => (
                                    <FbAutoReplyCard key={i} automation={automation} />
                                ))}
                            </React.Fragment>
                        ))}
                        {hasNextPage && (
                            <div className="accounts_show_more flex justify-center text-center py-10 md:col-span-2">
                                <Button 
                                    onClick={() => fetchNextPage()}
                                    disabled={isFetchingNextPage}
                                    label='عرض المزيد'
                                    size='lg'
                                    OtherClass="!rounded-full"
                                    loading={isFetchingNextPage}

                                />
                            </div>
                        )}
                    </div>
                    </>
                :
                <h4 className="md:col-span-2 text-center p-4 md:text-xl text-lg mb-10">{t('nothing-found')}</h4>
            }
       
    </div>
  )
}

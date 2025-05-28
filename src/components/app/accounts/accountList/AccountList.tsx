"use client";
import React, { useState } from 'react'
import AccountCard from './AccountCard';
import { AccountItem } from '@/utils/types';
import Button from '@/components/ui/Button';
import { useTranslations } from 'next-intl';
import { useAccountsListQuery } from '@/data/accounts/GetAccount';
import AddAccount from '../addAccount/AddAccount';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import AccountListSkeleton from '@/components/skeleton/account/AccountListSkeleton';

export default function AccountList() {
    
    const t = useTranslations();

    const [search, setSearch] = useState<string>('');

    const initialFilter = {
        search: search,
        page: "1",
    }

    const {data:accounts, isLoading : loading, fetchNextPage, hasNextPage, isFetchingNextPage, refetch, error} = useAccountsListQuery(initialFilter);
    
    return (
        <div className="md:min-h-[calc(100vh-64px)] min-h-screen bg-zinc-100 md:pt-0 pt-[64px]">
            {accounts && !accounts?.pages[0]?.has_accounts ?(
                <div className='py-10 text-center'>
                    <h3 className='text-3xl font-semibold mb-3'>{t('Create Your First Account!')}</h3>
                    <p className='text-sm text-zinc-600'>{t("Welcome! It seems like you're new here—let's create your first account")}.</p>
                    <div className='flex justify-center py-6'>
                        <AddAccount refetchAccountList={refetch}/>
                    </div>
                </div>
            ):(
                <div className='container'>
                    <div className='accounts_data pb-20'>   
                        <div className='md:py-10 py-5 flex justify-end gap-2'>
                            <div className="relative md:w-auto w-full">
                                <div className="absolute inset-y-0 left-1 flex items-center ps-3 pointer-events-none">
                                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                                </div>
                                <input 
                                    type="search" 
                                    id="default-search" 
                                    autoComplete='off' 
                                    className="bg-zinc-200 pl-12 pr-4 h-[44px] text-sm rounded-xl md:w-96 w-full outline-none" 
                                    placeholder={t('Search')} 
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}   
                                />
                            </div>
                            <AddAccount refetchAccountList={refetch}/>
                        </div>  
                        
                        {!loading ?
                                accounts?.pages?.some(page => page?.data?.length > 0) ? 
                                    <>
                                        <div className='grid md:grid-cols-[50%,20%,20%,10%] grid-cols-[70%,15%,15%] pb-3 text-zinc-600 text-sm font-semibold'>
                                            <div></div>
                                            <div>{t('Type')}</div>
                                            <div className='md:block hidden'>{t('Date added')}</div>
                                            <div className='text-center'>{t('Actions')}</div>
                                        </div>
                                        {accounts.pages.map((page, i) => (
                                            <React.Fragment key={i}>
                                                {page.data.map((account: AccountItem, i:number) => (
                                                    <AccountCard key={i} account={account} refetch={refetch} />
                                                ))}
                                            </React.Fragment>
                                        ))}
                                        {hasNextPage && (
                                            <div className="accounts_show_more flex justify-center text-center py-10 md:col-span-2">
                                                <Button 
                                                    onClick={() => fetchNextPage()}
                                                    disabled={isFetchingNextPage}
                                                    size='md'
                                                    OtherClass="!rounded-full"
                                                    loading={isFetchingNextPage}

                                                >
                                                    Load More
                                                </Button>
                                            </div>
                                        )}
                                    </>
                                :
                                <div className='py-10 text-center'>
                                    <div className='flex justify-center py-4'>
                                        <img src="/images/empty-filter.png" alt="Empty Data icon" className='h-20' />
                                    </div>
                                    <h3 className='text-lg mb-3'>{t('No Data Found!')}</h3>
                                </div>
                                    
                                
                        :
                            <AccountListSkeleton />
                            
                        }
                    </div>
                </div>
            )}
            
        </div>
    )
}

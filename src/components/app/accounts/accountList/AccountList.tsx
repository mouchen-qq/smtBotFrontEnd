"use client";
import React from 'react'
import AccountCard from './AccountCard';
import { AccountItem } from '@/utils/types';
import Button from '@/components/ui/Button';
import { useTranslations } from 'next-intl';
import { useAccountsListQuery } from '@/data/accounts/GetAccount';
import AddAccount from '../addAccount/AddAccount';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import AccountListSkeleton from '@/components/skeleton/account/AccountListSkeleton';

const initialFilter = {
    search: '',
    page: "1",
}

export default function AccountList() {
    
    const t = useTranslations();

    const {data:accounts, isLoading : loading, fetchNextPage, hasNextPage, isFetchingNextPage, refetch} = useAccountsListQuery(initialFilter);

    if (accounts && !accounts?.pages[0].has_accounts) {
        return (
            <div className='py-10 text-center'>
                <h3 className='text-3xl font-semibold mb-3'>Create Your First Account!</h3>
                <p className='text-sm text-zinc-600'>Welcome! It seems like you're new here—let's create your first account.</p>
                <div className='flex justify-center py-6'>
                    <AddAccount refetchAccounrList={refetch}/>
                </div>
            </div>
        )
    }

    return (
        <div className='accounts_data'>
            
            {!loading ?
                    accounts?.pages?.some(page => page.data.length > 0) ? 
                        <>
                            <div className='pt-10 pb-7 flex justify-end gap-2'>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-1 flex items-center ps-3 pointer-events-none">
                                        <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <input 
                                        type="search" 
                                        id="default-search" 
                                        autoComplete='off' 
                                        className="bg-zinc-200  pl-12 pr-4 h-[44px] text-sm rounded-xl md:w-96 w-full outline-none" 
                                        placeholder="Search"    
                                    />
                                </div>
                                <AddAccount refetchAccounrList={refetch}/>
                            </div>
                            <div className='grid grid-cols-[50%,20%,20%,10%] py-3 text-zinc-600 text-sm font-semibold'>
                                <div></div>
                                <div>Type</div>
                                <div>Date added</div>
                                <div className='text-center'>Actions</div>
                            </div>
                            {accounts.pages.map((page, i) => (
                                <React.Fragment key={i}>
                                    {page.data.map((account: AccountItem, i:number) => (
                                        <AccountCard key={i} data={account} />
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
                        </>
                    :
                    <h4 className="md:col-span-2 text-center p-4 md:text-xl text-lg mb-10">{t('nothing-found')}</h4>
                        
                    
            :
                <AccountListSkeleton />
                
            }
        </div>
    )
}

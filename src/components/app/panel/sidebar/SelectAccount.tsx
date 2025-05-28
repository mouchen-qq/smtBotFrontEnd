"use client";
import SidebarAccountsSkeleton from '@/components/skeleton/account/SidebarAccountsSkeleton';
import { useAccountsListQuery } from '@/data/accounts/GetAccount';
import { usePanelContext } from '@/providers/PanelProvider';
import { ROUTES } from '@/utils/routes';
import { AccountItem } from '@/utils/types';
import { ArrowUpRightIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react'

export default function SelectAccount() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [search, setSearch] = useState<string>();
    const dropdownRef = useRef<HTMLDivElement>(null);
    const t = useTranslations();

    const { accountData } = usePanelContext();

    const handleClose = () => {
        setIsMenuOpen(false);
    };
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                handleClose();
            }
        };
    
        if (isMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
    
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMenuOpen]);

    const toggleMenuDisplay = () => {
        setIsMenuOpen(!isMenuOpen);
    }   

    const initialFilter = {
        search: search,
        page: "1",
    }

    const {data:accounts, isLoading : loading, fetchNextPage, hasNextPage, isFetchingNextPage} = useAccountsListQuery(initialFilter);

  return (
    <div className='relative mb-6' ref={dropdownRef}>
        <div onClick={toggleMenuDisplay} className='border border-mainColor/20 hover:bg-zinc-100 duration-200 px-1.5 py-1 rounded-lg flex gap-2 items-center justify-between cursor-pointer'>
            <div className='flex gap-1.5 items-center'>
                <img src={accountData?.image} alt={accountData?.title} className='w-9 h-9 rounded-md' />
                <div>
                    <span className='text-[10px] block text-zinc-500'>{t('Account')}</span>
                    <span className='text-xs'>{accountData?.title}</span>
                </div>
            </div>
            <span className={`w-5 h-5 flex justify-center items-center ${isMenuOpen ? 'rotate-180' : ''}`}>
                <i className="ri-arrow-down-s-line"></i>
            </span>
        </div>
        <div className={`z-[1] max-h-[250px] absolute md:w-72 w-full bg-white p-2 ltr:left-0 rtl:right-0 mt-1 rounded-xl shadow-lg overflow-hidden duration-200 ${ isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
            <div className='mb-1 flex justify-end'>
                <Link href={ROUTES.ACCOUNTS}>
                    <span className='inline-flex items-center gap-1 text-mainColor group border-mainColor'>
                        <span className='group-hover:underline text-sm'>{t('See All')}</span>
                        <ArrowUpRightIcon className="h-3 w-3 rtl:-rotate-90" />
                    </span>
                </Link>
            </div>
                <div className="relative mb-3">
                    <div className="absolute inset-y-0 left-1 flex items-center ps-3 pointer-events-none">
                        <MagnifyingGlassIcon className="h-4 w-4 text-gray-500" />
                    </div>
                    <input 
                        type="search" 
                        id="default-search" 
                        autoComplete='off' 
                        className="bg-zinc-200 pl-12 pr-4 py-2.5 text-sm rounded-xl w-full outline-none" 
                        placeholder={t('Search')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}    
                    />
                </div>
            {!loading ? 
                accounts?.pages?.some(page => page.data.length > 0) ? 
                    accounts && accounts.pages.map((page, i) => (
                        <React.Fragment key={i}>
                            {page.data.map((account: AccountItem, index:number) => (
                                <Link 
                                    key={index}
                                    href={`/${account.tracking}${ROUTES.PANEL}`}
                                    onClick={() => window.location.href = `/${account.tracking}${ROUTES.PANEL}`} 
                                    className='p-2 hover:bg-zinc-100 rounded-lg block'
                                >   
                                    <div className='flex gap-1.5 items-center'>
                                        <img src={account.image} alt={account.title} className='w-9 h-9 rounded-md' />
                                        <div>
                                            <span className='text-sm'>{account.title}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </React.Fragment>
                    ))
                :
                <div className='text-center text-sm py-6'>
                    <div className='flex justify-center mb-2'>
                        <img src="/images/empty-filter.png" alt="Empty Data icon" className='h-14' />
                    </div>
                    {t('No Data Found!')}
                </div>
            :
                <SidebarAccountsSkeleton />
            }
            
        </div>
    </div>
    
  )
}

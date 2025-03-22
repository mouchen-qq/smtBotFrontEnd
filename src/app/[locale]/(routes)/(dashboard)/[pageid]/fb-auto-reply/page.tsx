
"use client";
import { usePanelContext } from '@/providers/PanelProvider'
import { ROUTES } from '@/utils/routes'
import { ChatBubbleOvalLeftIcon, ClockIcon, MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/16/solid'
import { Cog6ToothIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import React from 'react'

export default function Index() {

    const { pageid } = usePanelContext();

  return (
    <div>
        <div className='flex justify-end gap-2 items-center'>
            <div className="relative">
                <div className="absolute inset-y-0 left-1 flex items-center ps-3 pointer-events-none">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                </div>
                <input 
                    type="search" 
                    id="default-search" 
                    autoComplete='off' 
                    className="bg-zinc-200  pl-12 pr-4 py-3 text-sm rounded-xl md:w-96 w-full outline-none" 
                    placeholder="Search"    
                />
            </div>
        </div>
        <div className='grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-4'>
            <Link href={`/${pageid}${ROUTES.NEW_FB_AUTO_REPLY}`} className=' border-[2px] border-zinc-300 border-dashed hover:bg-zinc-200 duration-200 rounded-2xl grid place-items-center cursor-pointer'>
                <div className='text-center'>
                    <h3 className='md:text-xl text-sm mb-2 text-zinc-600'>Add New Auto Reply</h3>
                    <button className='p-4 rounded-full text-white bg-mainColor'>
                        <PlusIcon className='w-6 h-6' />
                    </button>
                </div>
            </Link>
            <div className='bg-white p-3 rounded-2xl relative'>
                <div className=''>
                    <button className='absolute -right-2 -top-2 p-2.5 rounded-full bg-white text-black border-[10px] border-zinc-100'>
                        <span className='absolute w-[25px] top-[-4px] left-[-29px] rotate-[-90deg] filter_edit_automate'><img src="/assets/icons/editAutomation.png" alt="editAutomation1" /></span>
                        <Cog6ToothIcon className='w-5 h-5' />
                        <span className='absolute w-[23px] right-[-2px] bottom-[-30px] rotate-[180deg] filter_edit_automate'><img src="/assets/icons/editAutomation1.png" alt="editAutomation1" /></span>
                    </button>
                </div>
                <div className=''>
                    <button className='bg-green-500 px-3 py-2 rounded-full flex gap-1 items-center'>
                        <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                        </span>
                        <span className='text-xs text-white font-semibold'>Active</span>
                        
                    </button>
                </div>
                <div className='mt-2 mb-6'>
                    <Link href={`#`}><h3 className='font-medium text-lg'>My Fisrt Automation</h3></Link>
                    <div className='flex items-center gap-1'>
                        <ClockIcon className='w-4 h-4 text-gray-600' />
                        <span className='text-xs text-gray-600'>10.02.2024 10:50PM</span>
                    </div>
                </div>
                <div className='flex gap-2'>
                    <div className='bg-gray-100 px-3 py-2 inline-flex items-center gap-1 rounded-full'>
                        <ChatBubbleOvalLeftIcon className="h-5 w-5 text-gray-500" /> 
                        <span className='text-xs text-gray-700 font-semibold'>50</span>
                    </div>
                    <div className='bg-gray-100 px-3 py-2 inline-flex items-center gap-1 rounded-full'>
                        <ChatBubbleOvalLeftIcon className="h-5 w-5 text-gray-500" />
                        <span className='text-xs text-gray-700 font-semibold'>50</span>
                    </div>
                </div>
            </div>
            </div>
    </div>
  )
}

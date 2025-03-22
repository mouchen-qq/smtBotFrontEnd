"use client";
import SelectAccount from '@/components/app/panel/sidebar/SelectAccount';
import { usePanelContext } from '@/providers/PanelProvider';
import { ROUTES } from '@/utils/routes'
import Link from 'next/link'
import React from 'react'

const SideBar = () => {

  const { accountData } = usePanelContext();

  return (
    <div className="flex-none w-52 min-h-[33rem] bg-white mx-5 relative">
        <SelectAccount />
        <ul>
          <li className="mb-3">
              <Link href={ROUTES.HOME} className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-mainColor hover:opacity-80 duration-200">
                  <div className='flex-none flex items-center gap-2'>
                    <svg className='w-5 h-5 invert' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <g id="SVGRepo_bgCarrier" strokeWidth="0"/> <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/> <g id="SVGRepo_iconCarrier"> <path d="M22 12.2039V13.725C22 17.6258 22 19.5763 20.8284 20.7881C19.6569 22 17.7712 22 14 22H10C6.22876 22 4.34315 22 3.17157 20.7881C2 19.5763 2 17.6258 2 13.725V12.2039C2 9.91549 2 8.77128 2.5192 7.82274C3.0384 6.87421 3.98695 6.28551 5.88403 5.10813L7.88403 3.86687C9.88939 2.62229 10.8921 2 12 2C13.1079 2 14.1106 2.62229 16.116 3.86687L18.116 5.10812C20.0131 6.28551 20.9616 6.87421 21.4808 7.82274" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/> <path d="M15 18H9" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/> </g> </svg>
                    <span className="capitalize text-sm font-medium text-white">Home</span>
                  </div>
                  <i className="ri-arrow-right-s-line text-white text-lg"></i>
              </Link>
          </li>
          <li className="mb-3">
              <Link href={`/${accountData?.page_id}${ROUTES.FB_AUTO_REPLY}`} className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:opacity-80 duration-200">
                  <div className='flex-none flex items-center gap-2'>
                    <svg className='w-5 h-5' viewBox="0 0 512 512"> <g id="SVGRepo_bgCarrier" strokeWidth="0"/> <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/> <g id="SVGRepo_iconCarrier"> <g id="7935ec95c421cee6d86eb22ecd11b7e3"> <path d="M283.122,122.174c0,5.24,0,22.319,0,46.583h83.424l-9.045,74.367h-74.379 c0,114.688,0,268.375,0,268.375h-98.726c0,0,0-151.653,0-268.375h-51.443v-74.367h51.443c0-29.492,0-50.463,0-56.302 c0-27.82-2.096-41.02,9.725-62.578C205.948,28.32,239.308-0.174,297.007,0.512c57.713,0.711,82.04,6.263,82.04,6.263 l-12.501,79.257c0,0-36.853-9.731-54.942-6.263C293.539,83.238,283.122,94.366,283.122,122.174z"> </path> </g> </g> </svg>
                    <span className="capitalize text-sm">Auto reply</span>
                  </div>
              </Link>
          </li>
          <li className="mb-3">
              <Link href={ROUTES.HOME} className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:opacity-80 duration-200">
                  <div className='flex-none flex items-center gap-2'>
                  <svg className='w-5 h-5' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <g id="SVGRepo_bgCarrier" strokeWidth="0"/> <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/> <g id="SVGRepo_iconCarrier"> <path d="M18 8.5V8.35417C18 6.50171 16.4983 5 14.6458 5H9.5C7.567 5 6 6.567 6 8.5C6 10.433 7.567 12 9.5 12H14.5C16.433 12 18 13.567 18 15.5C18 17.433 16.433 19 14.5 19H9.42708C7.53436 19 6 17.4656 6 15.5729V15.5M12 3V21" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/> </g> </svg>
                    <span className="capitalize text-sm">billing</span>
                  </div>
              </Link>
          </li>
          <li className="mb-3">
              <Link href={ROUTES.HOME} className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:opacity-80 duration-200">
                  <div className='flex-none flex items-center gap-2'>
                  <svg className='w-5 h-5' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <g id="SVGRepo_bgCarrier" strokeWidth="0"/> <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/> <g id="SVGRepo_iconCarrier"> <path d="M7.84308 20.1979C9.8718 21.3993 10.8862 22 12 22C13.1138 22 14.1282 21.3993 16.1569 20.1979L16.8431 19.7915C18.8718 18.5901 19.8862 17.9894 20.4431 17C21 16.0106 21 14.8092 21 12.4063M20.8147 8C20.7326 7.62759 20.6141 7.3038 20.4431 7C19.8862 6.01057 18.8718 5.40987 16.8431 4.20846L16.1569 3.80211C14.1282 2.6007 13.1138 2 12 2C10.8862 2 9.8718 2.6007 7.84308 3.80211L7.15692 4.20846C5.1282 5.40987 4.11384 6.01057 3.55692 7C3 7.98943 3 9.19084 3 11.5937V12.4063C3 14.8092 3 16.0106 3.55692 17C3.78326 17.4021 4.08516 17.74 4.5 18.0802" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/> <circle cx="12" cy="12" r="3" stroke="#000000" strokeWidth="1.5"/> </g> </svg>
                    <span className="capitalize text-sm">settings</span>
                  </div>
              </Link>
          </li>
        </ul>
        <div>
            <div className='bg-gray-900 rounded-2xl p-3 w-full absolute bottom-4 overflow-hidden'>
                <div className='relative z-10'>
                    <h5 className='text-white text-xl font-bold mb-3'>Upgrade Pro</h5>  
                    <p className='text-[12px] text-gray-400 mb-1'>Your free trial ends in 7 days.</p>  
                    <p className='text-[11px] text-gray-400'>Upgrade your plan and unlock full potential.</p>
                    <Link href='#' className='flex items-center gap-2 justify-center bg-blue-600 hover:opacity-80 duration-200 text-white p-2 mt-5 rounded-xl text-center text-sm'>
                      Activate Pro Trial 
                    </Link>
                </div>
                <div className='text-[10rem] font-bold opacity-5 absolute top-1 left-0 z-0 text-white'>Pro</div>
            </div>
        </div>
    </div>
  )
}

export default SideBar; 
"use client";
import { LogoutSvg } from '@/components/ui/icons/LogoutSvg';
import { UserSvg } from '@/components/ui/icons/UserSvg';
import Skeleton from '@/components/ui/Skeleton';
import { useProfile } from '@/providers/ProfileProvider';
import { API_ENDPOINTS } from '@/utils/api/endpoints';
import { AUTH_TOKEN } from '@/utils/constants';
import UseCustomMutation from '@/utils/hook/useMutation';
import { ROUTES } from '@/utils/routes';
import { ChevronDownIcon } from '@heroicons/react/24/solid';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import Cookies from "js-cookie";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    
    const router = useRouter();

    const { profileData } = useProfile()

    const { mutate: logout } = UseCustomMutation(API_ENDPOINTS.LOGOUT);
  
    const handleLogout = () => {
      const values = {};
      logout(values,
        {
          onSuccess: () => {
            Cookies.remove(AUTH_TOKEN);
            router.push(ROUTES.LOGIN);
          },
        }
      );
  
    }

    return (
        <div className="bg-white flex justify-between px-6 h-16 items-center">
            <div className='flex items-center'>
                <img className='h-5' src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Tailwind_CSS_logo.svg/512px-Tailwind_CSS_logo.svg.png" alt="" />
            </div>
            <div>
            <ul className="flex-row items-center gap-4">
                <li className='hidden'>
                    <div className='p-2.5 relative bg-zinc-100 rounded-full'>
                        <span className='w-2 h-2 bg-red-400 border border-white absolute rounded-full top-3 right-[13px]'></span>
                        <svg width="25px" height="25px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <g id="SVGRepo_bgCarrier" strokeWidth="0"/> <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/> <g id="SVGRepo_iconCarrier"> <path d="M15 19.25C15 20.0456 14.6839 20.8087 14.1213 21.3713C13.5587 21.9339 12.7956 22.25 12 22.25C11.2044 22.25 10.4413 21.9339 9.87869 21.3713C9.31608 20.8087 9 20.0456 9 19.25" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> <path d="M5.58096 18.25C5.09151 18.1461 4.65878 17.8626 4.36813 17.4553C4.07748 17.048 3.95005 16.5466 4.01098 16.05L5.01098 7.93998C5.2663 6.27263 6.11508 4.75352 7.40121 3.66215C8.68734 2.57077 10.3243 1.98054 12.011 1.99998V1.99998C13.6977 1.98054 15.3346 2.57077 16.6207 3.66215C17.9069 4.75352 18.7557 6.27263 19.011 7.93998L20.011 16.05C20.0723 16.5452 19.9462 17.0454 19.6576 17.4525C19.369 17.8595 18.9386 18.144 18.451 18.25C14.2186 19.2445 9.81332 19.2445 5.58096 18.25V18.25Z" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> </g> </svg>
                    </div>
                </li>
                <li className="flex items-center gap-2 cursor-pointer relative">
                    <div className='relative' onClick={toggleMenu}>
                        <div className='flex items-center gap-1 hover:opacity-80'>
                            {profileData ? 
                            (
                                <div>
                                    <span className='w-2.5 h-2.5 rounded-full bg-green-500 block absolute bottom-[3px]'></span>
                                    <div className='w-10 h-10 rounded-full overflow-hidden'>
                                        <img className='w-full h-full' src={profileData?.avatar} alt="" />
                                    </div>
                                </div>
                            ) : (
                                <Skeleton classess='w-10 h-10 rounded-full' />     
                            )
                            }
                            
                            <ChevronDownIcon className="h-4 w-4 text-zinc-800" />
                        </div>
                        <div className={`z-[1] absolute w-56 bg-white p-2 right-0 mt-4 rounded-3xl shadow-lg overflow-hidden duration-200 ${ isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
                            <ul className=" text-zinc-900 text-sm">
                                <li className='flex items-center gap-2 p-3 opacity-70 hover:opacity-100 hover:font-semibold hover:bg-zinc-100 rounded-2xl'>
                                    <UserSvg classNames='h-6' />
                                    Account setting
                                </li>
                                <li onClick={() => handleLogout()} className='flex items-center gap-2 p-3 opacity-70 hover:opacity-100 hover:font-semibold hover:bg-zinc-100 rounded-2xl'>
                                    <LogoutSvg classNames='h-5' />
                                    Logout
                                </li>
                            </ul>
                        </div>
                    </div>
                </li>
            </ul>
            </div>
        </div>
    )
}

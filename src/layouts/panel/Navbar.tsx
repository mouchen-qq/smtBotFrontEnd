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
import React, { useState } from 'react';
import Cookies from "js-cookie";
import { Dropdown, MenuProps } from 'antd';
import { useLocale, useTranslations } from 'next-intl';
import { GlobalOutlined } from '@ant-design/icons';
import { usePathname, useRouter } from '@/i18n/routing';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    const pathname = usePathname();
    const locale = useLocale();
    const t = useTranslations();
    const router = useRouter();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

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

    const handleLocaleChange = (newLocale: string) => {
        router.replace(pathname, { locale: newLocale });
    };

     const items: MenuProps['items'] = [
    {
      key: 'en',
      label: t('english'),
      disabled: locale === 'en',
      onClick: () => handleLocaleChange('en')
    },
    {
      key: 'ar',
      label: t('arabic'),
      disabled: locale === 'ar',
      onClick: () => handleLocaleChange('ar')
    }
  ];


    return (
        <div className="bg-white flex justify-between px-6 h-16 items-center md:relative fixed w-full z-10">
            <div className='fle items-center'>
                <img className='h-5 md:block hidden' src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Tailwind_CSS_logo.svg/512px-Tailwind_CSS_logo.svg.png" alt="" />
            </div>
            <div>
            <ul className="flex items-center gap-4">
                <li>
                    <Dropdown menu={{ items }} placement="bottomRight">
                        <div className="cursor-pointer flex items-center gap-0 px-3 py-1 rounded-xl hover:bg-zinc-100">
                            <i className="ri-global-line text-xl"></i>
                            <i className="ri-arrow-drop-down-line"></i>
                        </div>
                    </Dropdown>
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
                        <div className={`z-[1] absolute w-56 bg-white p-2 ltr:right-0 rtl:left-0 mt-4 rounded-3xl shadow-lg overflow-hidden duration-200 ${ isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
                            <ul className=" text-zinc-900 text-sm">
                                <li className='flex items-center gap-2 p-3 opacity-70 hover:opacity-100 hover:font-semibold hover:bg-zinc-100 rounded-2xl'>
                                    <UserSvg classNames='h-6' />
                                    {t('Account setting')}
                                </li>
                                <li onClick={() => handleLogout()} className='flex items-center gap-2 p-3 opacity-70 hover:opacity-100 hover:font-semibold hover:bg-zinc-100 rounded-2xl'>
                                    <LogoutSvg classNames='h-5' />
                                    {t('Logout')}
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

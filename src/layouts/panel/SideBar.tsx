"use client";
import SelectAccount from '@/components/app/panel/sidebar/SelectAccount';
import { usePanelContext } from '@/providers/PanelProvider';
import { ROUTES } from '@/utils/routes'
import Link from 'next/link'
import React, { ReactNode, useEffect, useState } from 'react'
import { usePathname } from "next/navigation";
import HomeIcon from '@/components/ui/icons/HomeIcon';
import FbIcon from '@/components/ui/icons/FbIcon';
import SettingIcon from '@/components/ui/icons/SettingIcon';
import BillingIcon from '@/components/ui/icons/BillingIcon';
import { MenuOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';

export interface menuItem {
  id: number;
  label: string;
  path: string;
  icon: ReactNode;
}

const SideBar = () => {

  const [mobileSideBar, setMobileSideBar] = React.useState<boolean>(false);
  const { accountData } = usePanelContext();
  const t = useTranslations();

  const menuItems = [
    {
        id: 1,
        label: t('Home'),
        path: `/${accountData?.tracking}${ROUTES.PANEL}`,
        icon: <HomeIcon className="w-5 h-5" />,
  
    },
    {
      id: 2,
      label: t('Auto Reply'),
      path: `/${accountData?.tracking}${ROUTES.FB_AUTO_REPLY}`,
      icon: <FbIcon className="w-5 h-5" />,

    },
    {
      id: 3,
      label: t('Billing'),
      path: `/${accountData?.tracking}${ROUTES.BILLING}`,
      icon: <BillingIcon className="w-5 h-5" />,

    },
    {
      id: 4,
      label: t('Settings'),
      path: `/${accountData?.tracking}${ROUTES.SETTINGS}`,
      icon: <SettingIcon className="w-5 h-5" />,

    }
  ];

  const pathName = usePathname();
  const [active, setActive] = useState<menuItem | null>(null);

  useEffect(() => {

    setActive(null);

    if (pathName) {

      menuItems?.forEach((menuItem) => {
            if (pathName.includes(menuItem?.path)) {
                setActive(menuItem);
            }
            
        });
 
    }
}, [pathName]);

  return (
    <div className='min-h-[33rem]'>
      {mobileSideBar &&
        <div onClick={() => setMobileSideBar(false)} className='md:hidden block fixed inset-0 bg-black/20 z-[999]'></div>
      }
      <div className={`flex-none md:w-64 h-full bg-white md:relative fixed w-[80%] z-[999] inset-0 transform transition-transform duration-300 ease-in-out
          ${mobileSideBar ? '!translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full md:!translate-x-0 '}
        `}>
        <button 
          onClick={() => setMobileSideBar(!mobileSideBar)} 
          className='md:hidden bg-mainColor/60 w-8 h-8 flex justify-center items-center rounded-lg text-white absolute ltr:right-[-50px] rtl:left-[-50px] top-[17px]'
          >
            {mobileSideBar ?
              <i className="ri-close-large-line"></i>
              :
              <MenuOutlined />
            }
          
        </button>
        <div className="md:mx-3 mx-3 relative h-full">
          <div className='py-5 flex justify-between items-center md:hidden'>
            <div>
              <img className='h-4' src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Tailwind_CSS_logo.svg/512px-Tailwind_CSS_logo.svg.png" alt="" />
            </div>
          </div>
          <SelectAccount />
          <ul className='sidebar-list'>
            {menuItems.map((item, index) => (
              <li className="mb-3" key={index}>
              <Link href={item.path} className={`${active?.id == item.id ? 'active' : ''} flex items-center justify-between gap-2 p-2 hover:opacity-80 duration-200`}>
                <div className='flex-none flex items-center gap-2'>
                  {item.icon}
                  <span className="capitalize text-sm">{item.label}</span>
                </div>
              </Link>
            </li>
            ))}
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
      </div>
    </div>
  )
}

export default SideBar; 
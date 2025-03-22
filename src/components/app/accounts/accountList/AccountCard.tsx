import { ROUTES } from '@/utils/routes'
import { AccountItem } from '@/utils/types'
import { CalendarDaysIcon, DocumentDuplicateIcon, EllipsisHorizontalIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Dropdown, MenuProps } from 'antd'
import Link from 'next/link'
import React from 'react'

interface AccountCardProps {
    data:AccountItem
}

const items: MenuProps['items'] = [
    {
      key: '1',
      label: 'Copy',
      icon: <DocumentDuplicateIcon className="h-4 w-4 text-zinc-700" />,
    },
    {
        key: '2',
        label: 'Delete',
        danger: true,
        icon: <TrashIcon className="h-4 w-4" />,
      },
  ];

const AccountCard:React.FC<AccountCardProps> = ({data}) => {
  return (
    <div className='grid items-center grid-cols-[50%,20%,20%,10%] bg-white rounded-full h-16 mb-3'>
        <div>
            <div className='flex items-center gap-2'>
                <img src={data.image} alt="" className='w-14 h-14 rounded-full ltr:ml-1.5 rtl:mr-1.5' />
                <div className='flex-none'>
                    <Link href={`${data.tracking}${ROUTES.PANEL}`} className='block text-[18px] font-semibold h-[23px] hover:opacity-80 duration-200'>{data.title}</Link>
                    <span className='text-gray-700 text-sm'>Connected to <Link href={`https://www.facebook.com/${data.page_id}`} className='underline' target='_blank'>{data.page_name}</Link></span>
                </div>
            </div>
        </div>
        <div>
            <div className='flex items-center gap-1'>
                <i className="ri-facebook-box-fill text-2xl text-mainColor"></i>
                Facebook
            </div>
        </div>
        <div>
            <div className='flex items-center gap-1'>
                <CalendarDaysIcon className='w-5 h-5 text-gray-600' />
                <span className='text-sm'>{data.created_at}</span>
            </div>
        </div>
        <div className='flex justify-center'>
                
                <Dropdown menu={{ items }} trigger={['click']}>
                    <div onClick={(e) => e.preventDefault()} className='cursor-pointer hover:bg-zinc-200 rounded-full p-1.5'>
                        <EllipsisHorizontalIcon className='w-6 text-zinc-800' />
                    </div>
                </Dropdown>
        </div>
    </div>
  )
}

export default AccountCard;
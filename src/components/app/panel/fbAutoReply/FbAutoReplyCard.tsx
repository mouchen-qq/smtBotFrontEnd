import { ROUTES } from '@/utils/routes';
import { FbAutoReplyItem } from '@/utils/types';
import { EllipsisHorizontalIcon, TrashIcon } from '@heroicons/react/24/solid';
import { Dropdown, MenuProps } from 'antd';
import Link from 'next/link';
import React from 'react'

const items: MenuProps['items'] = [
    {
    key: '1',
    label: 'Delete',
    danger: true,
    icon: <TrashIcon className="h-4 w-4" />,
    },
];

interface FbAutoReplyCardProps {
    automation: FbAutoReplyItem
}

const FbAutoReplyCard:React.FC<FbAutoReplyCardProps> = ({
    automation
}) => {
    const itemUrl = `/${automation?.tracking}${ROUTES.FB_AUTO_REPLY}/${automation?.id}`;
  return (
    <Link href={itemUrl} className='relative bg-white p-3 rounded-3xl hover:bg-zinc-50 duration-200'>
        <div className='mb-1 flex justify-between items-center gap-2'>
            <span className='bg-green-200 text-green-800 px-2 py-1 rounded-xl text-xs inline-block'>Active</span>
            <div>
            <Dropdown menu={{ items }} trigger={['click']}>
                <div onClick={(e) => e.preventDefault()} className='cursor-pointer hover:bg-zinc-200 rounded-full p-1'>
                    <EllipsisHorizontalIcon className='w-6 text-zinc-800' />
                </div>
            </Dropdown>
            </div>
        </div>
        <h4 className='text-sm font-medium mb-3'>{automation?.name}</h4>
        <div className='flex items-center justify-between gap-1'>
            <div>
                <div className='text-sm text-zinc-700 flex items-center gap-1'>
                    <i className="ri-timer-2-line"></i>
                    <span className='text-xs'>{automation.created_at}</span>
                </div>
                <div className='text-sm text-zinc-700 flex items-center gap-1'>
                    <i className="ri-flag-2-line text-orange-500"></i>
                    <span className='text-xs'>{automation.posts}</span>
                </div>
            </div>
        </div>
    </Link>
  )
}

export default FbAutoReplyCard;
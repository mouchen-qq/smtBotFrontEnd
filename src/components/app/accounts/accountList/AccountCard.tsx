import Spinner from '@/components/ui/Spinner'
import { API_ENDPOINTS } from '@/utils/api/endpoints'
import UseCustomMutation from '@/utils/hook/useMutation'
import { ROUTES } from '@/utils/routes'
import { AccountItem } from '@/utils/types'
import { DeleteOutlined } from '@ant-design/icons'
import { CalendarDaysIcon, DocumentDuplicateIcon, EllipsisHorizontalIcon, TrashIcon } from '@heroicons/react/24/outline'
import { MenuProps, Popconfirm, PopconfirmProps } from 'antd'
import Link from 'next/link'
import React from 'react'
import toast from 'react-hot-toast'

interface AccountCardProps {
    account:AccountItem;
    refetch?:() => void;
}



const AccountCard:React.FC<AccountCardProps> = ({ account, refetch }) => {


    const { mutate: deleteItem, isPending: deleteLoading } = UseCustomMutation(API_ENDPOINTS.DELETE_ACCOUNT(account.tracking), 'delete');

    const handleDelete = () => {
        
    }

    const items: MenuProps['items'] = [
        {   
            key: '1',
            label: 'Delete',
            danger: true,
            icon: <TrashIcon className="h-4 w-4" />,
            onClick: handleDelete
        },
    ];
    const confirm: PopconfirmProps['onConfirm'] = (e) => {
        deleteItem({},
            {
                onSuccess: ({data}) => {
                    refetch?.();
                    toast.success(data.message);
                },
                onError: (error: any) => {
                    if (error.response) {
                        const { status, data } = error.response;
                        if (data?.message) {
                            toast.error(data.message);
                        }else {
                            toast.error('Something went wrong, please try again');
                        }
                    }
                },
            }
        )
    };

    return (
        <div className='grid items-center grid-cols-[50%,20%,20%,10%] bg-white rounded-full h-16 mb-3'>
            <div>
                <div className='flex items-center gap-2'>
                    <img src={account.image} alt="" className='w-14 h-14 rounded-full ltr:ml-1.5 rtl:mr-1.5' />
                    <div className='flex-none'>
                        <Link 
                            href={`${account.tracking}${ROUTES.PANEL}`} 
                            onClick={() => window.location.href = `${account.tracking}${ROUTES.PANEL}`} 
                            className='block text-[18px] font-semibold h-[23px] hover:opacity-80 duration-200'
                        >
                            {account.title}
                        </Link>
                        <span className='text-gray-700 text-sm'>Connected to <Link href={`https://www.facebook.com/${account.page_id}`} className='underline' target='_blank'>{account.page_name}</Link></span>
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
                    <span className='text-sm'>{account.created_at}</span>
                </div>
            </div>
            <div className='flex justify-center'>
                    <Popconfirm
                        title="Delete this account"
                        description="Are you sure to delete this account?"
                        onConfirm={confirm}
                        okText="Yes"
                        cancelText="No"
                        icon=''
                    >
                        <div className='p-2 hover:bg-red-50 duration-150 rounded-xl bg-red-100 w-8 h-8 flex justify-center items-center cursor-pointer'>
                            {deleteLoading ? 
                                <Spinner ClassNames='w-5 h-5'/>
                            :
                                <DeleteOutlined className='text-red-500' />
                            }
                        </div>
                    </Popconfirm>
            </div>
        </div>
    )
}

export default AccountCard;
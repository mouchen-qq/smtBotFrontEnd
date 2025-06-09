import { API_ENDPOINTS } from '@/utils/api/endpoints'
import UseCustomMutation from '@/utils/hook/useMutation'
import { ROUTES } from '@/utils/routes'
import { AccountItem } from '@/utils/types'
import { DeleteOutlined } from '@ant-design/icons'
import { CalendarDaysIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Button, MenuProps, Modal, PopconfirmProps } from 'antd'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import React from 'react'
import toast from 'react-hot-toast'

interface AccountCardProps {
    account:AccountItem;
    refetch?:() => void;
}

const AccountCard:React.FC<AccountCardProps> = ({ account, refetch }) => {

    const [open, setOpen] = React.useState<boolean>(false);
    const { mutate: deleteItem, isPending: deleteLoading } = UseCustomMutation(API_ENDPOINTS.DELETE_ACCOUNT(account.tracking), 'delete');
    const t = useTranslations();

    const items: MenuProps['items'] = [
        {   
            key: '1',
            label: 'Delete',
            danger: true,
            icon: <TrashIcon className="h-4 w-4" />,
        },
    ];
    const confirm: PopconfirmProps['onConfirm'] = (e) => {
        deleteItem({},
            {
                onSuccess: ({data}) => {
                    setOpen(false);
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

    const handleCancel = () => setOpen(false);
    
    return (
        <div className='grid items-center grid-cols-[85%,15%] bg-white rounded-full md:h-16 h-14 mb-3'>
            <Modal
                open={open}
                title={t('Are you sure?')}
                // onOk={confirm}
                onCancel={handleCancel}
                footer={[
                <Button key="back" onClick={handleCancel}>
                    {t('Cancel')}
                </Button>,
                <Button key="submit" type="primary" loading={deleteLoading} onClick={confirm}>
                    {t('Yes, Delete')}
                </Button>
                ]}
            >
                {t('Do you really want to delete this item?')}
            </Modal>
            <div>
                <Link 
                    href={`${account.tracking}${ROUTES.PANEL}`} 
                    onClick={() => window.location.href = `${account.tracking}${ROUTES.PANEL}`} 
                    className=''
                >
                    <div className='flex items-center gap-2'>
                        <div className='relative'>
                            <img src={account.image} alt="page image" className='md:w-14 md:h-14 w-10 h-10 rounded-full ltr:ml-1.5 rtl:mr-1.5' />
                            <div className='absolute rtl:right-0 ltr:left-0 bottom-0 bg-blue-600 text-white md:w-6 w-4 md:h-6 h-4 flex justify-center items-center rounded-full'>
                                <i className="ri-facebook-line"></i>
                            </div>
                        </div>
                        <div className='flex-none flex flex-col gap-1'>
                            <span className='block md:text-[18px] text-[14px] font-semibold md:h-[23px] h-[15px] hover:opacity-80 duration-200'>
                                {account.title}
                            </span>
                            <div className='flex items-center gap-1'>
                                <CalendarDaysIcon className='w-3 h-3 text-zinc-600' />
                                <span className='text-xs'>{account.created_at}</span>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
            {/* <div className='hidden'>
                <div className='flex items-center gap-1'>
                    <CalendarDaysIcon className='w-5 h-5 text-gray-600' />
                    <span className='text-sm'>{account.created_at}</span>
                </div>
            </div> */}
            <div className='flex justify-center'>
                <div onClick={() => setOpen(true)} className='md:p-2 p-1 hover:bg-red-50 duration-150 rounded-xl bg-red-100 w-8 h-8 flex justify-center items-center cursor-pointer'>
                    <DeleteOutlined className='text-red-500' />
                </div>
            </div>
        </div>
    )
}

export default AccountCard;
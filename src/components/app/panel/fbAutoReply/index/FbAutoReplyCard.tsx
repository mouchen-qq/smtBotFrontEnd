import { API_ENDPOINTS } from '@/utils/api/endpoints';
import { useClickOutside } from '@/utils/hook/useClickOutside';
import UseCustomMutation from '@/utils/hook/useMutation';
import { ROUTES } from '@/utils/routes';
import { FbAutoReplyItem } from '@/utils/types';
import { EllipsisHorizontalIcon, TrashIcon } from '@heroicons/react/24/solid';
import { Button, Dropdown, MenuProps, Modal } from 'antd';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React, { useRef } from 'react'
import toast from 'react-hot-toast';



interface FbAutoReplyCardProps {
    automation: FbAutoReplyItem;
    refetch?:() => void;
}

const FbAutoReplyCard:React.FC<FbAutoReplyCardProps> = ({
    automation,
    refetch
}) => {
    const [openDeleteModal, setOpenDeleteModal] = React.useState<boolean>(false);
    const [openActiveModal, setOpenActiveModal] = React.useState<boolean>(false);
    const [open, setOpen] = React.useState<boolean>(false);
    const t = useTranslations();

    const itemUrl = `/${automation?.tracking}${ROUTES.FB_AUTO_REPLY}/${automation?.id}`;
    const { mutate: deleteItem, isPending: deleteLoading } = UseCustomMutation(API_ENDPOINTS.FB_AUTO_REPLY_ID(automation?.id), 'delete');
    const handleDelete = () => {
            deleteItem({},
                {
                    onSuccess: ({data}) => {
                        setOpenDeleteModal(false);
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
    const { mutate: setActive, isPending: activeLoading } = UseCustomMutation(API_ENDPOINTS.FB_AUTO_REPLY_ID_ACTIVE(automation?.id));
    const handleActive = () => {
        setActive({},
            {
                onSuccess: ({data}) => {
                    setOpenActiveModal(false);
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

    const showUnactiveConfirm = (e:React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        setOpenActiveModal(true);
    };

    const showDeleteConfirm = (e:React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        setOpenDeleteModal(true);
    };

    const handleCancel = () => {
        setOpenDeleteModal(false);
        setOpenActiveModal(false);
    };

    const handleOpen = (e:React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setOpen(true);
    }

    const items: MenuProps['items'] = [
        {
            key: 'unactive',
            label: (
            <div onClick={showUnactiveConfirm} className='flex items-center gap-1 px-2 py-1'>
                {automation.active ? (
                    <span className='text-red-500'><i className="ri-shut-down-line"></i> {t('Set unactive')}</span>
                ):(
                    <span className='text-green-500'><i className="ri-shut-down-line"></i> {t('Set active')}</span>
                )}
            </div>
            ),
            className:"!p-0"
        },
        {
            key: '1',
            label: (
            <div onClick={showDeleteConfirm} className='flex items-center gap-1 px-2 py-1'>
                <TrashIcon className="h-4 w-4" />
                <span>{t('Delete')}</span>
            </div>
            ),
            danger: true,
            className:"!p-0"
        },
    ];

  return (
    <div className='relative bg-white p-3 rounded-3xl hover:bg-zinc-50 duration-200'>
        <div className='absolute top-2 left-2 z-10'>
            <Dropdown open={open} onOpenChange={() => setOpen(false)} menu={{ items }} trigger={['click']}>
                <div onClick={(e) => handleOpen(e)} className='cursor-pointer hover:bg-zinc-200 rounded-full p-1'>
                    <EllipsisHorizontalIcon className='w-6 text-zinc-800' />
                </div>
            </Dropdown>
        </div>
        <Link href={itemUrl} className=''>
            <div className='mb-1 flex justify-between items-center gap-2'>
                {automation.active ?
                    <span className='bg-green-200 text-green-800 px-2 py-1 rounded-xl text-xs inline-block'>
                        <i className="ri-shut-down-line"></i> 
                        {t('Active')}
                    </span>
                    :
                    <span className='bg-red-200 text-red-800 px-2 py-1 rounded-xl text-xs inline-block'>
                        <i className="ri-shut-down-line"></i> 
                        {t('Unactive')}
                    </span>
                    
                }
                
                
            </div>
            <h4 className='text-sm font-medium mb-3 line-clamp-2'>{automation?.name}</h4>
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
        <Modal
            open={openDeleteModal}
            title={t('Are you sure?')}
            onCancel={handleCancel}
            footer={[
            <Button key="back" onClick={handleCancel}>
                {t('Cancel')}
            </Button>,
            <Button key="submit" type="primary" loading={deleteLoading} onClick={handleDelete}>
                {t('Yes, Delete')}
            </Button>
            ]}
        >
            {t('Do you really want to delete this account?')}
        </Modal>
        <Modal
            open={openActiveModal}
            title={t('Are you sure?')}
            onCancel={handleCancel}
            footer={[
            <Button key="back" onClick={handleCancel}>
                {t('Cancel')}
            </Button>,
            <Button key="submit" type="primary" loading={activeLoading} onClick={handleActive}>
                {t('Yes, Confirm')}
            </Button>
            ]}
        >
            {t('Do you really want to set this item as')} {automation?.active ? t('Unactive') : t('Active')}?
        </Modal>

    </div>
  )
}

export default FbAutoReplyCard;
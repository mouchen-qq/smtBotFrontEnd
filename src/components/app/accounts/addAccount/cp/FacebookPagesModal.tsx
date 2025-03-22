import UserFbPagesListSkeleton from '@/components/skeleton/account/UserFbPagesListSkeleton';
import Button from '@/components/ui/Button';
import { useFbUserListQuery } from '@/data/users/getUser';
import { API_ENDPOINTS } from '@/utils/api/endpoints';
import { FACEBOOK_NEW_PAGE_URL } from '@/utils/constants';
import UseCustomMutation from '@/utils/hook/useMutation';
import { ROUTES } from '@/utils/routes';
import { FbPagesListItem } from '@/utils/types';
import { Modal } from 'antd';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';

interface FacebookPagesModalProps{
    isModalOpen: boolean;
    setIsFbModalOpen: (value:boolean) => void;
    refetchAccounrList?: () => void;
}

const FacebookPagesModal:React.FC<FacebookPagesModalProps> = ({isModalOpen, setIsFbModalOpen, refetchAccounrList}) => {

    const t = useTranslations();

    const { data, isLoading, isPending, refetch} = useFbUserListQuery(isModalOpen);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        setLoading(isPending)
    },[data])
    
    const handleOk = () => {
        setIsFbModalOpen(false);
    };

    const handleCancel = () => {
        setIsFbModalOpen(false);
        setLoading(true)
    };

   const { mutate: connectFbPage, isPending: connectFbPageLoading } = UseCustomMutation(API_ENDPOINTS.NEW_FB_ACCOUNT);

   const handlePageConnect = (id: number) => {
        connectFbPage({id},
                {
                    onSuccess: ({data}) => {
                        toast.success(data.message);
                        refetchAccounrList?.();
                        setIsFbModalOpen(false);
                        
                    },
                    onError: (error: any) => {
                    
                    },
                }
            )
        }
    const refetchPages = () => {
        setLoading(true)
        refetch()
    }

  return (
    <>
        <Modal
            open={isModalOpen}
            title={<div className='flex items-center gap-1'> <i className="ri-facebook-box-fill text-3xl text-mainColor"></i> <h3 className='text-xl font-semibold'>Connect Facebook Page</h3> </div>}
            onOk={handleOk}
            onCancel={handleCancel}
            //bodyStyle={{ maxHeight: "80vh", overflowY: "auto" }}
            footer={false}
        >       
            <div className='py-10'>
                {!loading ?
                    data && data?.fbPages?.length > 0 ?
                        data.fbPages.map((fbPage: FbPagesListItem) => (
                            <div key={fbPage.id} className='mb-3 flex items-center justify-between gap-2 w-full'>
                                <div className='flex items-center gap-2'>
                                    <img src={fbPage.image} alt={fbPage.name} className='w-12 h-12 rounded-xl'/>
                                    <h3 className='font-medium text-lg'>{fbPage.name}</h3>
                                </div>
                                <div>
                                    <Button onClick={() => handlePageConnect(fbPage.id)} disabled={fbPage.connected} loading={connectFbPageLoading}>
                                        {fbPage.connected ? 'Connected' : 'Connect'}
                                    </Button>
                                </div>
                            </div>
                        ))
                        
                    :
                    <div className='text-center text-sm py-10'>
                        {t('No data found')}
                    </div>

                :
                
                    Array(4).fill(null).map((_,index) => (
                        <UserFbPagesListSkeleton key={index} />
                    ))

                }  
            </div>
            <div className='flex justify-end gap-2'>
                <Link href={FACEBOOK_NEW_PAGE_URL} target='_blank' className="flex items-center gap-1 px-4 py-1.5 border border-zinc-400 hover:text-mainColor hover:border-mainColor duration-200 rounded-lg">
                    <i className="ri-add-line text-sm"></i>
                    {t('Add New Page')}
                </Link>
                <button onClick={refetchPages} className="flex items-center gap-1 px-3 text-sm py-1.5 border border-zinc-400 hover:bg-zinc-100 duration-200 rounded-lg">
                    <i className="ri-refresh-line text-sm"></i>
                    {t('Refrech')}
                </button>
            </div>
      </Modal>
    </>
  )
}

export default FacebookPagesModal;

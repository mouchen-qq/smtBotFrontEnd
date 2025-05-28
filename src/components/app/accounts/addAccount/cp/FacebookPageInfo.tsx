import Button from '@/components/ui/Button';
import { API_ENDPOINTS } from '@/utils/api/endpoints';
import UseCustomMutation from '@/utils/hook/useMutation';
import { FbPagesListItem } from '@/utils/types'
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React from 'react'
import toast from 'react-hot-toast';

interface FacebookPageInfoProps{
    fbPage:FbPagesListItem;
    refetchAccountList?: () => void;
    handleCancel: () => void;
}

const FacebookPageInfo:React.FC<FacebookPageInfoProps> = ({fbPage, refetchAccountList, handleCancel}) => {

    const t = useTranslations();
    const { mutate: connectFbPage, isPending: connectFbPageLoading } = UseCustomMutation(API_ENDPOINTS.NEW_FB_ACCOUNT);
    const handlePageConnect = (id: number) => {
        connectFbPage({id},
            {
                onSuccess: ({data}) => {
                    toast.success(data.message);
                    refetchAccountList?.();
                    handleCancel();
                    
                },
                onError: (error: any) => {
                
                },
            }
        )
    }
  return (
    <div className='mb-3 flex items-center justify-between gap-2 w-full'>
        <div className='flex items-center gap-2'>
            <img src={fbPage.image} alt={fbPage.name} className='w-12 h-12 rounded-xl'/>
            <Link href={`https://www.facebook.com/${fbPage.id}`} className='font-medium text-lg hover:underline' target='_blank'>{fbPage.name}</Link>
        </div>
        <div>
            <Button size='sm' onClick={() => handlePageConnect(fbPage.id)} disabled={fbPage.connected} loading={connectFbPageLoading}>
                {fbPage.connected ? t('Connected') : t('Connect')}
            </Button>
        </div>
    </div>
  )
}

export default FacebookPageInfo;
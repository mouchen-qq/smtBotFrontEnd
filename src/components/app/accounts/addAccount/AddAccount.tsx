"use client";

import { PlusIcon } from '@heroicons/react/24/outline'
import React, { useEffect, useRef, useState } from 'react'
import FacebookPagesModal from './cp/FacebookPagesModal';
import { FacebookSvg } from '@/components/ui/icons/FacebookSvg';
import { TelegramSvg } from '@/components/ui/icons/TelegramSvg';
import { useProfile } from '@/providers/ProfileProvider';
import { UserProvider } from '@/utils/types';
import useFacebookSdk from '@/utils/hook/useFacebookSdk';
import UseCustomMutation from '@/utils/hook/useMutation';
import toast from 'react-hot-toast';
import { useTranslations } from 'next-intl';
import { API_ENDPOINTS } from '@/utils/api/endpoints';
import Spinner from '@/components/ui/Spinner';

interface AddAccountProps {
  refetchAccountList?: () => void;
}

const AddAccount:React.FC<AddAccountProps> = ({refetchAccountList}) => {
    const [isFbModalOpen, setIsFbModalOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const { profileData, refetch:refetchUserData } = useProfile();
    const { login } = useFacebookSdk();
    const t = useTranslations();
    
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };
  
    const handleClose = () => {
      setIsMenuOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            handleClose();
          }
        };
    
        if (isMenuOpen) {
          document.addEventListener('mousedown', handleClickOutside);
        }
    
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMenuOpen]);
    
    const handleFacebookSelected = () => {
      const hasFacebookProvider = profileData?.user_providers?.some(
          (provider: UserProvider) => provider.provider === 'facebook'
      );

      if (hasFacebookProvider) {
        setIsFbModalOpen(true);
        handleClose();
      }else{
       handleConnect();
      }
      
    }

    const { mutate: authFacebook, isPending: loading } = UseCustomMutation(API_ENDPOINTS.FACEBOOK_CONNECT);
    const scope = "public_profile,email,catalog_management,ads_management,ads_read,business_management,pages_show_list,pages_read_engagement,pages_manage_posts,pages_manage_engagement,pages_manage_metadata,pages_read_user_content,pages_messaging,pages_manage_ads,pages_manage_cta";
    
    const handleConnect = async () => {
      try {
        const response = await login(scope);
        if (response.authResponse) {
          const token = response.authResponse.accessToken;
          const values = {
            token,
            action:'connect'
          }
          authFacebook(values,
            {
                onSuccess: ({data}) => {
                    toast.success(t('Connected'));

                    setIsFbModalOpen(true);
                    handleClose();
                    refetchUserData();

                },
                onError: (error: any) => {
                    if (error.response) {
                        const { status, data } = error.response;
                        if (data?.message) {
                            toast.error(data.message);
                        }else {
                            toast.error(t('Something went wrong, please try again'));
                        }
                    }
                }
            }
          )
        }
      } catch (error) {
        toast.error(t('Connect failed'));
      }
    };

  return (
    <div className='relative' ref={dropdownRef}>
        <button onClick={toggleMenu} className='bg-mainColor hover:opacity-80 duration-200 h-[44px] px-6 rounded-xl text-white flex items-center gap-1'>
            {loading ?
              <Spinner ClassNames='w-5 h-5' />
              :
              <PlusIcon className='w-5 h-5' />
            }
            New account
        </button>
        <div className={`z-[1] absolute w-56 bg-white p-2 mt-2 rounded-3xl shadow-lg overflow-hidden duration-200 left-1/2 transform -translate-x-1/2 ${ isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
              <ul className=" text-zinc-900 text-sm">
                <li onClick={() => handleFacebookSelected()} className='cursor-pointer flex items-center gap-2 p-3 opacity-70 hover:opacity-100 hover:font-semibold hover:bg-zinc-100 rounded-2xl'>
                  <FacebookSvg classNames='h-5' />
                  Facebook page
                </li>
                <li className='hidden cursor-pointer flex items-center gap-2 p-3 opacity-70 hover:opacity-100 hover:font-semibold hover:bg-zinc-100 rounded-2xl'>
                  <TelegramSvg classNames='h-5' />
                  Telegram account
                </li>
            </ul>
        </div>
        <FacebookPagesModal 
          isModalOpen={isFbModalOpen} 
          setIsFbModalOpen={setIsFbModalOpen} 
          refetchAccountList={refetchAccountList}
        />
    </div>
  )
}

export default AddAccount;
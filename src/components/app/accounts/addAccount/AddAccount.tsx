"use client";

import { PlusIcon } from '@heroicons/react/24/outline'
import React, { useEffect, useRef, useState } from 'react'
import FacebookPagesModal from './cp/FacebookPagesModal';
import { FacebookSvg } from '@/components/ui/icons/FacebookSvg';
import { TelegramSvg } from '@/components/ui/icons/TelegramSvg';

interface AddAccountProps {
  refetchAccounrList?: () => void;
}

const AddAccount:React.FC<AddAccountProps> = ({refetchAccounrList}) => {
    const [isFbModalOpen, setIsFbModalOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
  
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
  
  const showFbModal = () => {
    setIsFbModalOpen(true);
    handleClose();
  }

  return (
    <div className='relative' ref={dropdownRef}>
        <button onClick={toggleMenu} className='bg-mainColor hover:opacity-80 duration-200 h-[44px] px-6 rounded-xl text-white flex items-center'>
            <PlusIcon className='w-5 h-5' />
            New account
        </button>
        <div className={`z-[1] absolute w-56 bg-white p-2 mt-2 rounded-3xl shadow-lg overflow-hidden duration-200 left-1/2 transform -translate-x-1/2 ${ isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
              <ul className=" text-zinc-900 text-sm">
                <li onClick={showFbModal} className='cursor-pointer flex items-center gap-2 p-3 opacity-70 hover:opacity-100 hover:font-semibold hover:bg-zinc-100 rounded-2xl'>
                  <FacebookSvg classNames='h-5' />
                  Facebook page
                </li>
                <li className='cursor-pointer flex items-center gap-2 p-3 opacity-70 hover:opacity-100 hover:font-semibold hover:bg-zinc-100 rounded-2xl'>
                  <TelegramSvg classNames='h-5' />
                  Telegram account
                </li>
            </ul>
        </div>
        <FacebookPagesModal 
          isModalOpen={isFbModalOpen} 
          setIsFbModalOpen={setIsFbModalOpen} 
          refetchAccounrList={refetchAccounrList}
        />
    </div>
  )
}

export default AddAccount;
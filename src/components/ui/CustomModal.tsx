import React, { ReactNode, useEffect, useState } from 'react';
import Button from './Button';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const CustomModal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 200); 
  };

  if (!isOpen && !isClosing) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={handleClose}
    >
      <div
        className={`relative w-[90%] max-w-xl px-6 py-3 max-h-[500px] bg-white rounded-2xl overflow-y-auto ${
          isClosing ? 'animate-slideDownFade' : 'animate-slideUpFade'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
            className="absolute top-4 right-4 text-xl flex items-center justify-center"
            onClick={handleClose}
          >
            <XMarkIcon className="h-8 w-8 text-gray-500" />
          </button>
        <div className="">{children}</div>
      </div>
    </div>
  );
};

export default CustomModal;

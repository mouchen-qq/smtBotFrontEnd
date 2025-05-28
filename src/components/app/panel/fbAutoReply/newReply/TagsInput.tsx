import React, { useState } from 'react';
import { Input, Tag } from 'antd';
import { FormikHelpers } from 'formik';
import { cancelEnterSubmit } from '@/utils/Helpers';
import { useTranslations } from 'next-intl';

interface TagInputProps {
  tags: string[];
  setFieldValue: FormikHelpers<any>["setFieldValue"];
}

const TagInput: React.FC<TagInputProps> = ({tags, setFieldValue}) => {
  //const [tags, setTags] = useState<string[]>([]); 
  const [inputValue, setInputValue] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setInputValue(e.target.value);
  };

  const handleInputConfirm = (): void => {
    if (inputValue && !tags.includes(inputValue)) {
      setFieldValue('keywords', [...tags, inputValue]) 
    }
    setInputValue('');
  };

  const handleTagClose = (removedTag: string): void => {
    setFieldValue('keywords', tags.filter((tag) => tag !== removedTag)) 
  };

  const t = useTranslations();

  return (
    <div className='mt-3'>
      <label htmlFor="" className='text-blue-500 text-xs'>{t('Press Enter to add a keyword')}</label>
      <Input
        value={inputValue}
        onChange={handleInputChange}
        onPressEnter={handleInputConfirm}
        onBlur={handleInputConfirm}
        placeholder={t('Press Enter to add a keyword')}
        size="large"
        className='mb-2'
        onKeyDown={cancelEnterSubmit}
      />
      {tags.length > 0 &&
        <div className='bg-gray-100 p-2 rounded-xl'>
            <span className="uppercase text-xs text-gray-600 block mb-1">{t('Keywords')}</span>
            {tags.map((tag) => (
            <Tag
                key={tag}
                color="#108ee9"
                closable
                className='px-2 py-1 mb-2'
                onClose={() => handleTagClose(tag)}
            >
                {tag}
            </Tag>
            ))}
        </div>    
      }
      
    </div>
  );
};

export default TagInput;

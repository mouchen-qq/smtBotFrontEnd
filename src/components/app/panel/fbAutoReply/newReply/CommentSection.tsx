import { Select } from 'antd';
import React from 'react'
import TagInput from './TagsInput';
import { NewAutoReplyProps } from '@/utils/types';
import { FormikHelpers } from 'formik';

interface CommentSectionProps {
  values: NewAutoReplyProps;
  setFieldValue: FormikHelpers<any>["setFieldValue"];
}

const CommentSection:React.FC<CommentSectionProps> = ({values, setFieldValue}) => {
    
    return (
        <div className='bg-white p-3 rounded-xl mb-3'>
            <div className='flex items-center gap-2'>
                <h3 className='text-lg font-light text-zinc-800 flex items-center gap-1'><i className="ri-chat-smile-ai-fill"></i>COMMENTS</h3>
                <Select
                    defaultValue={values.comment_replies}
                    style={{ width: 160 }}
                    onChange={(value) => setFieldValue("comment_replies", value)}
                    options={[
                        { value: 'all', label: 'All Comments' },
                        { value: 'specific', label: 'Specific Keywords' },
                    ]}
                />
            </div>
            {values.comment_replies == 'specific' && <TagInput tags={values.keywords} setFieldValue={setFieldValue} />}
        </div>
    )
}

export default CommentSection;
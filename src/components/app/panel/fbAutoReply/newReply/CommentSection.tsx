import { Select, Switch } from 'antd';
import React from 'react'
import TagInput from './TagsInput';
import { NewAutoReplyProps } from '@/utils/types';
import { FormikHelpers } from 'formik';
import ReplyTexts from './ReplyTexts';

interface CommentSectionProps {
  values: NewAutoReplyProps;
  setFieldValue: FormikHelpers<any>["setFieldValue"];
}

const CommentSection:React.FC<CommentSectionProps> = ({values, setFieldValue}) => {
    
    return (
        <div>
        <div className='mb-3 flex gap-3 items-center '>
            <span className="uppercase text-xs text-gray-600 block flex-none">Comments </span>
            <span className='border-b border-gray-300 w-full'></span>
        </div>
        <div className='mb-3'>
                <label className='text-sm rtl:ml-1 ltr:mr-1'>Reply to:</label>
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
            <ReplyTexts replies={values.replies} setFieldValue={setFieldValue} />
            <div className='mb-3 flex items-center gap-1'>
                <Switch defaultChecked />
                <label className='text-sm'>Like Comment</label>
            </div>
        </div>
    )
}

export default CommentSection;
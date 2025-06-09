"use client";
import { API_ENDPOINTS } from '@/utils/api/endpoints';
import UseCustomMutation from '@/utils/hook/useMutation';
import { ErrorMessage, Form, Formik, FormikHelpers } from 'formik'
import { useTranslations } from 'next-intl';
import React from 'react'
import * as Yup from "yup";
import PostSection from './sections/PostSection';
import CommentSection from './sections/CommentSection';
import { Button, Input } from 'antd';
import Spinner from '@/components/ui/Spinner';
import { AccountItem, NewAutoReplyProps } from '@/utils/types';
import { cancelEnterSubmit } from '@/utils/Helpers';
import { usePanelContext } from '@/providers/PanelProvider';
import ReplyTexts from './sections/ReplyTexts';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/utils/routes';
import SettingSection from './sections/SettingSection';

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Title is required"),
  post_replies: Yup.string().oneOf(["all", "specific"]).required("Required"),
  comment_replies: Yup.string().oneOf(["all", "specific"]).required("Required"),
  posts: Yup.array().when("post_replies", {
    is: "specific",
    then: (schema) => schema.min(1, "At least one post is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  keywords: Yup.array().when("comment_replies", {
    is: "specific",
    then: (schema) => schema.min(1, "At least one keyword is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  replies: Yup.array().when("enable_replies", {
    is: true,
    then: (schema) => schema.min(1, "At least one reply is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
});

const getInitialFormValues = (accountData: AccountItem | null) => ({
  account: accountData?.tracking,
  name: "",
  post_replies: "all" as "all",
  comment_replies: "all" as "all",
  like_comment: true,
  enable_replies:false,
  delay_between_replies: {
    enabled: true,
    value: 1,
    selected: 'seconds',
  },
  posts: [],
  keywords: [],
  replies: [""],
  settings: {
    enable_multi_reply_same_user: 'false',
    enable_reply_to_reply: 'false',
  }
});

interface AddEditAutoReplyProps {
  formData?: NewAutoReplyProps;
  refetch?: () => void;
}

const AddEditAutoReply:React.FC<AddEditAutoReplyProps> = ({
  formData,
  refetch
}) => {
  
  const { accountData } = usePanelContext();

  const initialFormValues = formData ? formData : getInitialFormValues(accountData);

  const t = useTranslations();
  const router = useRouter();
  

  const urlAutoReply = formData ? 
    `${API_ENDPOINTS.FB_AUTO_REPLY_LIST}/${accountData?.tracking}/${formData?.id}` 
    : API_ENDPOINTS.FB_AUTO_REPLY_NEW(accountData?.tracking || '');

  const { mutate: submitAutoReply, isPending: loading } = UseCustomMutation(urlAutoReply); 

  const handleSubmit = (values: NewAutoReplyProps, { setErrors }: FormikHelpers<NewAutoReplyProps>) => {

    submitAutoReply(values,
        {
            onSuccess: ({data}) => {
              toast.success(data?.message);
              refetch?.();

              setTimeout(() => {
                router.push(`/${accountData?.tracking}${ROUTES.FB_AUTO_REPLY}`);
              }, 500);

            },
            onError: (error: any) => {
               
            },
        }
    )
  }
  
  return (
    <>
        <Formik
            initialValues={initialFormValues}
            validationSchema={validationSchema}
            validateOnChange={false}
            validateOnBlur={false}
            onSubmit={handleSubmit}>
                {({values, setFieldValue, errors, touched}) => (
                    <Form>
                    
                    <div className='flex justify-between items-center mb-5'>
                        <h3 className='text-2xl font-semibold text-gray-800'>{formData ? t('Edit auto reply') : t('New auto reply')}</h3>
                        <Button
                          type="primary"
                          icon={<i className="ri-save-3-line text-lg"></i>}
                          loading={loading && { icon: <Spinner ClassNames='w-5 h-5 mt-1' /> }}
                          className='bg-mainColor px-4'
                          size='large'
                          htmlType='submit'
                        >
                          {t('Save')}
                        </Button>
                    </div>
                    {/* TITLE SECTION*/}
                    
                    <div className='bg-white p-3 rounded-xl mb-3'>
                        <h3 className='text-lg font-light text-zinc-800 mb-1 flex items-center gap-1 uppercase'><i className="ri-signpost-fill"></i>{t('Title')}</h3>
                        <Input 
                          name='name' 
                          placeholder={t('Insert title')} 
                          size="large" 
                          value={values.name} 
                          onChange={(e) => setFieldValue("name", e.target.value)} 
                          onKeyDown={cancelEnterSubmit}
                        />
                        <ErrorMessage name="name" component="p" className="text-red-500 text-xs" />
                    </div>
                    <PostSection 
                      formValues={values} 
                      setFieldValue={setFieldValue} 
                    />
                    <CommentSection 
                        values={values} 
                        setFieldValue={setFieldValue} 
                      />
                    <ReplyTexts 
                      formValues={values} 
                      setFieldValue={setFieldValue}
                      errors={errors}
                      touched={touched}
                    />
                    <SettingSection 
                      formValues={values} 
                      setFieldValue={setFieldValue}
                      />
                  </Form>
                )}
        </Formik>
    </>
  )
}

export default AddEditAutoReply;
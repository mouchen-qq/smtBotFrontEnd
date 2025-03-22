"use client";
import { API_ENDPOINTS } from '@/utils/api/endpoints';
import UseCustomMutation from '@/utils/hook/useMutation';
import { YupObject } from '@/utils/validation/validationSchemas'
import { ErrorMessage, Form, Formik, FormikHelpers } from 'formik'
import { useTranslations } from 'next-intl';
import React from 'react'
import * as Yup from "yup";
import PostSection from './PostSection';
import CommentSection from './CommentSection';
import { Button, Input } from 'antd';
import Spinner from '@/components/ui/Spinner';
import { NewAutoReplyProps } from '@/utils/types';
import { cancelEnterSubmit } from '@/utils/Helpers';

const validationSchema = Yup.object().shape({
  // name: Yup.string().required("Name is required"),
  // post_replies: Yup.string().oneOf(["all", "specific"]).required("Required"),
  // comment_replies: Yup.string().oneOf(["all", "specific"]).required("Required"),
  // active: Yup.boolean(),
  // posts: Yup.array().when("post_replies", {
  //   is: "specific",
  //   then: (schema) => schema.min(1, "At least one post is required"),
  //   otherwise: (schema) => schema.notRequired(),
  // }),
  // keywords: Yup.array().when("comment_replies", {
  //   is: "specific",
  //   then: (schema) => schema.min(1, "At least one keyword is required"),
  //   otherwise: (schema) => schema.notRequired(),
  // }),
  // replies: Yup.array().min(1, "At least one reply is required"),
});



export default function NewReplyForm() {

  const t = useTranslations();

  const { mutate: newAutoReply, isPending: loading } = UseCustomMutation(API_ENDPOINTS.FB_AUTO_REPLY_NEW); 

  const handleSubmit = (values: NewAutoReplyProps, { setErrors }: FormikHelpers<NewAutoReplyProps>) => {

    newAutoReply(values,
        {
            onSuccess: ({data}) => {
              

            },
            onError: (error: any) => {
               
            },
        }
    )
  }

  

  return (
    <>
        <Formik
            initialValues={{
              name: "",
              post_replies: "all",
              comment_replies: "all",
              posts: [],
              keywords: [],
              replies: [""],
            }}
            validationSchema={validationSchema}
            validateOnChange={false}
            validateOnBlur={false}
            onSubmit={handleSubmit}>
                {({values, setFieldValue}) => (
                    <Form>
                      <div className='flex justify-between items-center mb-5'>
                          <h3 className='text-2xl font-semibold text-gray-800'>New auto reply</h3>
                          <Button
                            type="primary"
                            icon={<i className="ri-save-3-line text-lg"></i>}
                            loading={loading && { icon: <Spinner ClassNames='w-5 h-5 mt-1' /> }}
                            className='bg-mainColor px-4'
                            size='large'
                            htmlType='submit'
                          >
                            Save
                          </Button>
                      </div>
                      <div className='bg-white p-4 rounded-xl'>
                        <div className='form_input mb-5'>
                            <label htmlFor="" className='text-xs'>Automation Name</label>
                            <Input 
                              name='name' 
                              placeholder="Automation name" 
                              size="large" 
                              value={values.name} 
                              onChange={(e) => setFieldValue("name", e.target.value)} 
                              onKeyDown={cancelEnterSubmit}
                            />
                            <ErrorMessage name="name" component="p" className="text-red-500 text-xs" />
                        </div>
                        <PostSection 
                          values={values} 
                          setFieldValue={setFieldValue} 
                        />
                        <CommentSection 
                          values={values} 
                          setFieldValue={setFieldValue} 
                        />
                      </div>
                    </Form>
                )}
        </Formik>
    </>
  )
}

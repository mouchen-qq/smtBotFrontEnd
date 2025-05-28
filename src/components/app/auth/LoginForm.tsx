"use client";
import Button from '@/components/ui/Button'
import { useRouter } from '@/i18n/routing';
import { useProfile } from '@/providers/ProfileProvider';
import { API_ENDPOINTS } from '@/utils/api/endpoints';
import { setAuthCredentials } from '@/utils/auth';
import UseCustomMutation from '@/utils/hook/useMutation';
import { ROUTES } from '@/utils/routes'
import { LoginFormValues, NotificationType } from '@/utils/types';
import { emailSchema, passwordSchema, YupObject } from '@/utils/validation/validationSchemas'
import { Input } from 'antd';
import { ErrorMessage, Form, Formik, FormikHelpers } from 'formik'
import { useTranslations } from 'next-intl';
import Link from 'next/link'
import React, { useState } from 'react'
import toast from 'react-hot-toast';

export default function LoginForm() {
    const t = useTranslations();
    const { refetch } = useProfile();

    const { mutate: signIN, isPending: loading } = UseCustomMutation(API_ENDPOINTS.LOGIN); 

    const handleSubmit = (values: LoginFormValues, { setErrors }: FormikHelpers<LoginFormValues>) => {
      
        signIN(values,
            {
                onSuccess: ({data}) => {
                    setAuthCredentials(data?.token, data?.role);

                    refetch();
                    toast.success(t('Welcome back! 🙂'));

                    setTimeout(() => {
                            window.location.href = ROUTES.ACCOUNTS;
                    }, 500);

                },
                onError: (error: any) => {
                    if (error.response) {
                        const { status, data } = error.response;
                        if (data?.message) {
                            toast.error(data.message);
                        } else if (status === 422 && data?.errors) {
                            const formattedErrors = Object.keys(data.errors).reduce((acc, field) => {
                                acc[field] = data.errors[field].join(', ');
                                return acc;
                            }, {} as Record<string, string>);
                            setErrors(formattedErrors);
                        } else {
                            toast.error(t('Something went wrong, please try again'));
                        }
                    }
                },
            }
        )
    }
  return (
    <div>
        <Formik
            initialValues={{
                email: '',
                password: '',
            }}
            validationSchema={YupObject({
                email: emailSchema(t),
                password: passwordSchema(t),
            })}
            validateOnChange={false}
            validateOnBlur={false}
            onSubmit={handleSubmit}>
                {({values, setFieldValue}) => (
                    <Form>
                        <div className="form-input mb-3">
                            <label htmlFor="name" className='text-sm text-zinc-600 flex items-center gap-1'>
                                {t('Email')}
                                <ErrorMessage name="email" component="p" className="text-red-500 text-xs" />
                            </label>
                            <Input 
                                type="email" 
                                name="email" 
                                placeholder={t('Enter your email')}
                                onChange={(e) => setFieldValue('email', e.target.value)}
                                size='large'
                             />
                             
                        </div>
                        <div className="form-input mb-2">
                            <label htmlFor="name" className='text-sm text-zinc-600 flex items-center gap-1'>
                                {t('Password')}
                                <ErrorMessage name="password" component="p" className="text-red-500 text-xs" />
                            </label>
                            <Input.Password
                                type='password'
                                placeholder={t('Enter your password')}
                                size='large'
                                onChange={(e) => setFieldValue('password', e.target.value)}
                            />
                        </div>
                        <div className='flex justify-end mb-3'>
                            <Link href={ROUTES.FORGET_PASSWORD} className='text-xs underline text-mainColor hover:text-blue-400'>{t('Forget Password?')}</Link>
                        </div>
                        <Button type='submit' size='md' OtherClass='w-full' loading={loading}>
                            {t('Login')}
                        </Button>
                    </Form>
                )}
        </Formik>
    </div>

  )
}

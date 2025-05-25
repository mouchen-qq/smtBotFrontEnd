"use client";
import Button from '@/components/ui/Button'
import { useProfile } from '@/providers/ProfileProvider';
import { API_ENDPOINTS } from '@/utils/api/endpoints';
import { setAuthCredentials } from '@/utils/auth';
import UseCustomMutation from '@/utils/hook/useMutation';
import { ROUTES } from '@/utils/routes'
import { RegisterFormValues } from '@/utils/types';
import { emailSchema, passwordSchema, requiredSchema, YupObject } from '@/utils/validation/validationSchemas'
import { Input } from 'antd';
import { ErrorMessage, Form, Formik, FormikHelpers } from 'formik'
import { useTranslations } from 'next-intl';
import React from 'react'
import toast from 'react-hot-toast';

export default function RegisterForm() {
    const t = useTranslations();

    const { refetch } = useProfile();

    const { mutate: signIN, isPending: loading } = UseCustomMutation(API_ENDPOINTS.REGISTER);

    const handleSubmit = (values: RegisterFormValues, { setErrors }: FormikHelpers<RegisterFormValues>) => {

        signIN(values,
            {
                onSuccess: async ({data}) => {
                    
                    toast.success(data.message);

                    setAuthCredentials(data?.token, data?.role);
                    
                    refetch();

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
                name: '',
                email: '',
                password: '',
            }}
            validationSchema={YupObject({
                name: requiredSchema(t),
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
                                {t('Full name')}
                                <ErrorMessage name="name" component="p" className="text-red-500 text-xs" />
                            </label>
                            <Input
                                type="name" 
                                name="name" 
                                placeholder={t('Enter your name')}
                                onChange={(e) => setFieldValue('name', e.target.value)}
                                size='large'
                             />
                        </div>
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
                        <div className='text-xs mb-3'>
                            {t('by clicking sign up you agree to the Terms and conditions')}
                        </div>
                        <Button type='submit' size='md' OtherClass='w-full mt-10' loading={loading}>
                            {t('Sign up')}
                        </Button>
                    </Form>
                )}
        </Formik>
    </div>

  )
}

import * as Yup from "yup";

export const YupObject = (schemaObject:any) => Yup.object().shape(schemaObject);

export const phoneSchema = (t:any) => Yup.string().required(t('Phone number is a required field'));
export const emailSchema = (t:any) => Yup.string().required(t('Enter valid email'));
export const requiredSchema = (t:any) => Yup.string().required(t("This field is required"));
export const passwordSchema = (t:any) => Yup.string().min(3,t('password must be at least 3 characters')).required(t('password is required field'));

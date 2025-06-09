import { Switch, Tooltip } from 'antd';
import React from 'react'
import { NewAutoReplyProps, NewAutoReplySettings } from '@/utils/types';
import { FormikHelpers } from 'formik';
import { useTranslations } from 'next-intl';

interface SettingSectionProps {
  formValues: NewAutoReplyProps;
  setFieldValue: FormikHelpers<any>["setFieldValue"];
}

const SettingSection:React.FC<SettingSectionProps> = ({formValues, setFieldValue}) => {
    
    const t = useTranslations();

    const handleDelayChange = (field: keyof NewAutoReplySettings, value: any) => {
        setFieldValue("settings", {
            ...formValues.settings,
            [field]: value,
        });
    };

    return (
        <div className='bg-white p-3 rounded-xl mb-3'>
                <h3 className='text-lg font-light text-zinc-800 flex items-center gap-1 mb-3 uppercase'><i className="ri-equalizer-2-line"></i>{t('Settings')}</h3>
                <div>
                    <span className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                        <Switch
                            size='small'  
                            checked={formValues?.settings?.enable_multi_reply_same_user == 'true'}  
                            onChange={(e) => handleDelayChange("enable_multi_reply_same_user", formValues?.settings?.enable_multi_reply_same_user == 'true' ? 'false' : 'true')}
                        />
                        {t('Reply to the same user multiple times')}
                    </span>
                    <span className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                        <Switch
                            size='small' 
                            checked={formValues?.settings?.enable_reply_to_reply == 'true'}  
                            onChange={(e) => handleDelayChange("enable_reply_to_reply", formValues?.settings?.enable_reply_to_reply == 'true' ? 'false' : 'true')}
                        />
                        {t('Enable reply to replies')}
                        <Tooltip title={t('Allow to reply to users who reply to an existing comment')}>
                            <i className="text-lg text-mainColor ri-information-2-line"></i>
                        </Tooltip>
                    </span>
                </div>    
        </div>
    )
}

export default SettingSection;
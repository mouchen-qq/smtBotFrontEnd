import TextArea from "antd/es/input/TextArea";
import data from '@emoji-mart/data'
import Picker from '@emoji-mart/react'
import { Button, Input, Select, Switch, Tooltip } from "antd";
import { FormikHelpers } from "formik";
import { delayOptions } from '@/data/static/selectOptions';
import { useState, ChangeEvent, MouseEvent, useRef, useEffect } from "react";
import { FaceSmileIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { DelayBetweenReplies, NewAutoReplyProps } from "@/utils/types";
import { useTranslations } from "next-intl";

interface ReplyTextsProps {
  //replies: string[];
  formValues: NewAutoReplyProps;
  setFieldValue: FormikHelpers<any>["setFieldValue"];
  errors?: any;
  touched?: any;
}

const ReplyTexts:React.FC<ReplyTextsProps> = ({formValues, setFieldValue, errors, touched}) => {
   
    const [isFocused, setIsFocused] = useState<string>();
    const [pickerDisplay, isPickerDisplay] = useState<boolean>(false);
    const [pickerPosition, setPickerPosition] = useState<string>();
    const focusedRef = useRef<HTMLDivElement | null>(null);

    const t = useTranslations();

    const replies = formValues.replies || [];
    const handleInputChange = (index: number, event: ChangeEvent<HTMLTextAreaElement>) => {
        const values = [...replies];
        values[index] = event.target.value; 
        setFieldValue('replies', values);
    };

    const inputFocused = (index: number) => {
        setIsFocused(`input-${index}`);
    }

    const handleAddInput = () => {
        setFieldValue('replies', [...replies, ""]);
    };

    const handleDeleteInput = (index: number) => {
        const values = [...replies];
        values.splice(index, 1); 
        setFieldValue('replies', values);
    };

    const displayPicker = (e: MouseEvent<HTMLButtonElement>) => {
        const clickX = e.clientX;
        const clickY = e.clientY; //632
        const { innerHeight } = window;
        
        const pickerHeight = 435;
        
        if ((clickY + pickerHeight) > innerHeight) {
            setPickerPosition('bottom-[26px]')
        }else{
            setPickerPosition('top-[24px]')
        }
        isPickerDisplay(!pickerDisplay);
    }
    const selectedEmote = (emoji: any,index: number) => {
        isPickerDisplay(false);
        const updatedInputs = [...replies];
        updatedInputs[index] = `${replies[index]}${emoji.native}`;
        setFieldValue('replies', updatedInputs);
    }

    const handleDelayChange = (field: keyof DelayBetweenReplies, value: any) => {
        setFieldValue("delay_between_replies", {
            ...formValues.delay_between_replies,
            [field]: value,
        });
    };

    useEffect(() => {
        const handleClickOutside = (e:any) => {
            if (focusedRef.current && !focusedRef.current.contains(e.target as Node)) {
                setIsFocused('');
                isPickerDisplay(false)
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
  return (
    <div>
        <div className='bg-white p-3 rounded-xl mb-3 space-y-2'>
            <h3 className='text-lg font-light text-zinc-800 flex items-center gap-1'><i className="ri-chat-1-fill"></i>{t('Replies')}</h3>
            <div>
                <span className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                    <Switch checked={formValues?.like_comment} onChange={() => setFieldValue('like_comment',!formValues?.like_comment)} />
                    {t('Like Comment')}
                    <i className={`${formValues?.like_comment ? 'text-blue-500' : 'text-zinc-300'} text-lg ri-thumb-up-fill`}></i>
                </span>
                <span className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                    <Switch checked={formValues?.delay_between_replies?.enabled} onChange={(e) => handleDelayChange("enabled", !formValues?.delay_between_replies?.enabled)} />
                    {t('Delay between replies')}
                    <Tooltip title={t('Set a delay between each automated reply to make comments look natural and help avoid potential Facebook restrictions')}>
                        <i className="text-lg text-mainColor ri-information-2-line"></i>
                    </Tooltip>
                </span>
                {formValues?.delay_between_replies?.enabled ? (
                    <div className='mb-3 flex gap-2 items-center'>
                        <Input type="number" min={1} className='w-20 text-center' value={formValues?.delay_between_replies?.value || 1} onChange={(e) => handleDelayChange('value', e.target.value)}/>
                        <Select
                            defaultValue={formValues?.delay_between_replies?.selected || 'seconds'}
                            style={{ width: 140 }}
                            onChange={(value) => handleDelayChange('selected', value)}
                            options={delayOptions(t)}
                        />
                    </div>
                ) : ''}
            </div>
            <span className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                <Switch checked={formValues?.enable_replies} onChange={() => setFieldValue('enable_replies',!formValues?.enable_replies)} />
                {t('Enable Replies')}
            </span>
            {formValues?.enable_replies ? (
                <>
                    <p className="uppercase text-xs text-gray-600 block mb-1">{t('Replies')} 
                        {touched.replies && errors.replies && (
                            <div className="text-red-500 text-sm">{errors.replyText}</div>
                        )}
                    </p>
                    {replies.map((input, index) => (
                    <div key={index} className="flex items-center">
                        
                        <div className="w-full relative">
                            <TextArea 
                                placeholder={t('Make new reply')} 
                                autoSize={{ minRows: 1, maxRows: 6 }} 
                                size="large" 
                                value={input} 
                                onFocus={() => inputFocused(index)} 
                                onChange={(e) => handleInputChange(index, e)}
                            /> 
                            {isFocused == `input-${index}` &&
                                <div className="inline-flex items-center bottom-[-24px] left-0 absolute z-10" ref={focusedRef} >
                                    <button type="button" className="px-1 bg-blue-200 text-gray-700 hover:bg-blue-300 duration-200">
                                        {`{...}`}
                                    </button>
                                    <button type="button" className="px-1 bg-blue-200 text-gray-700 hover:bg-blue-300 duration-200" onClick={displayPicker}>
                                        <FaceSmileIcon className="w-6 h-6" />
                                    </button>
                                    {pickerDisplay && 
                                        <div className={`${pickerPosition} absolute left-[31px]`}>
                                            <Picker 
                                                data={data} 
                                                onEmojiSelect={(emoji:any) => selectedEmote(emoji,index)} 
                                            />
                                        </div>
                                    }
                                    
                                </div>
                            }
                        </div>
                        {replies.length > 1 && (
                        <div className="w-10 text-center">
                            <button type="button" className="bg-red-500 hover:opacity-80 duration-200 p-1 rounded-full text-white flex-none" onClick={() => handleDeleteInput(index)}>
                                <XMarkIcon className="w-4" />
                            </button>
                        </div>
                        )}
                    </div>
                ))}
                <div className="flex items-center justify-start gap-2">
                    <Button onClick={handleAddInput} color="purple" variant="solid" className="flex items-center gap-1 px-1.5 py-1">
                        <PlusIcon className='w-4' />
                        {t('Make new reply')}
                    </Button>
                    <Button color="default" variant="solid" className="flex items-center gap-1 px-1.5 py-1">
                        <i className="ri-ai-generate"></i>
                        {t('Generate replies')}
                    </Button>
                </div>
                </>
            ) : ''}
            
        </div>
    </div>
  );
}

export default ReplyTexts;
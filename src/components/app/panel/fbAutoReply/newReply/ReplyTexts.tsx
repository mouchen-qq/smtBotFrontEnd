import { FaceSmileIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import TextArea from "antd/es/input/TextArea";
import { useState, ChangeEvent, MouseEvent, useRef, useEffect } from "react";
import data from '@emoji-mart/data'
import Picker from '@emoji-mart/react'
import { Button } from "antd";
import { FormikHelpers } from "formik";

interface ReplyTextsProps {
  replies: string[];
  setFieldValue: FormikHelpers<any>["setFieldValue"];
}

const ReplyTexts:React.FC<ReplyTextsProps> = ({replies, setFieldValue}) => {
  const [isFocused, setIsFocused] = useState<string>();
  const [pickerDisplay, isPickerDisplay] = useState<boolean>(false);
  const [pickerPosition, setPickerPosition] = useState<string>();
  const focusedRef = useRef<HTMLDivElement | null>(null);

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
       
        <div className='mb-3 flex gap-2 items-center'>
            <label htmlFor="" className="text-sm">Replies:</label>   
            <Button onClick={handleAddInput} color="purple" variant="solid" className="flex items-center gap-1 px-1.5 py-1">
                <PlusIcon className='w-4' />
                Add reply
            </Button>
            <Button color="default" variant="solid" className="flex items-center gap-1 px-1.5 py-1">
                <i className="ri-ai-generate"></i>
                Generate replies
            </Button>
        </div>
        
        <div className='bg-gray-100 p-2 rounded-xl mb-2'>
            <span className="uppercase text-xs text-gray-600 block mb-1">Replies</span>
            {replies.map((input, index) => (
                <div key={index} className="flex mb-3 items-center">
                    <div className="w-full relative">
                        <TextArea 
                            placeholder="Make new reply" 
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
        </div>
    </div>
  );
}

export default ReplyTexts;
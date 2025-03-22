"use client";
import InputSearch from '@/components/ui/inputs/InputSearch';
import { useFbPostsQuery } from '@/data/fbAutomation/getPage';
import { usePanelContext } from '@/providers/PanelProvider';
import { FACEBOOK_URL } from '@/utils/constants';
import { FbPostItem, NewAutoReplyProps } from '@/utils/types';
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline';
import { Button, Checkbox, Modal, Select } from 'antd';
import { FormikHelpers } from 'formik';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

interface PostSectionProps{
  values: NewAutoReplyProps;
  setFieldValue: FormikHelpers<any>["setFieldValue"];
}

const PostSection:React.FC<PostSectionProps> = ({values, setFieldValue}) => {
  
  const { pageid } = usePanelContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [checkedItems, setCheckedItems] = useState<{ [key: number]: boolean }>({});

  //Api Call
  const fbPostFilter = {
    isModelOpen: isModalOpen,
    page_id: pageid
  }
  const { data:fbPosts, isLoading} = useFbPostsQuery(fbPostFilter);

  useEffect(() => {
      setLoading(isLoading)
  },[fbPosts]);
  
  const showModal = () => {
    setLoading(true)
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const handleTabClick = (index: number) => {
    setActiveTab(index);
  };

  const toggleCheckbox = (id: number) => {
    console.log(id);
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div>
      <div className='mb-3 flex gap-3 items-center '>
          <span className="uppercase text-xs text-gray-600 block flex-none">Posts </span>
          <span className='border-b border-gray-300 w-full'></span>
      </div>
      <div className='mb-3 flex items-center gap-1'>
          <label className='text-sm'>Enable replies to:</label>
          <Select
              defaultValue={values.post_replies}
              style={{ width: 150 }}
              onChange={(value) => setFieldValue("post_replies", value)}
              options={[
                  { value: 'all', label: 'All Posts' },
                  { value: 'specific', label: 'Specific posts' },
              ]}
          />
      </div>
      
      {values.post_replies == 'specific' &&
        <>
            <div>
              <Button type='primary' className='px-3 py-4 mb-3' onClick={showModal}> 
                <PlusIcon className='w-4 h-4'/>
                Add Posts
              </Button>
            <div className='bg-gray-100 p-2 rounded-xl mb-2'>
              <div className='py-3'> 
                No Posts Selected
              </div>
            </div>
          </div>

          <Modal
            open={isModalOpen}
            title="Select Posts"
            onOk={handleOk}
            onCancel={handleCancel}
            //bodyStyle={{ maxHeight: "80vh", overflowY: "auto" }}
            footer={[
              <Button key="submit" type="primary" loading={false} onClick={handleOk}>
                Save
              </Button>,
            ]}
          >
            <div className="mb-5 space-x-5 flex items-center">
              <button
                className={`py-1 flex items-center gap-1 ${activeTab === 0 ? 'text-mainColor border-b-[2px] border-mainColor' : ''}`}
                onClick={() => handleTabClick(0)}
              >
                All Posts
              </button>
              <button
                className={`py-1 flex items-center gap-1 ${activeTab === 1 ? 'text-mainColor border-b-[2px] border-mainColor' : ''}`}
                onClick={() => handleTabClick(1)}
              >
                <i className="ri-links-line"></i>
                Url Post
              </button>
            </div>

          <div className="tab-content">
            {activeTab === 0 && 
              <div className=''>
                <div className='mb-3'>
                  <InputSearch />
                </div>
                {!loading ?
                    fbPosts && fbPosts?.data?.length > 0 ?
                        fbPosts.data.map((fbPost: FbPostItem) => (
                            <div key={fbPost.id} className='' onClick={() => toggleCheckbox(fbPost.id)}>
                              <div className='flex gap-2 py-2 border-b border-zinc-300'>
                                <div className='flex items-center gap-2'>
                                  <Checkbox />
                                  {(fbPost.picture || fbPost.full_picture) ? (
                                  <Link 
                                    href={`${FACEBOOK_URL}/${fbPost.id}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="relative group flex-none w-20 h-20 overflow-hidden rounded-md border border-zinc-300 flex items-center justify-center"
                                  >
                                    {fbPost.status_type === "added_video" && (
                                      <span className="text-white absolute top-1 right-1">
                                        <i className="ri-vidicon-line"></i>
                                      </span>
                                    )}
                                    <img 
                                      src={fbPost.picture || fbPost.full_picture} 
                                      alt="facebook post picture"
                                      className="object-cover w-full h-full"
                                    />
                                    <div className="absolute inset-0 bg-white bg-opacity-80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                      <i className="ri-external-link-line text-xl text-black"></i>
                                    </div>
                                  </Link>
                                ) : (
                                  
                                 <div className='w-20 h-20 flex-none rounded-md border border-zinc-300 flex flex-col justify-center items-center'>
                                    <i className="ri-image-line text-xl text-zinc-400"></i>
                                    <span className='text-zinc-500 text-xs'>No Image</span>
                                 </div>
                                )}
                                </div>
                                
                                <div>
                                  <p className='text-sm'>{fbPost?.message || 'No Text'}</p>
                                  <span className='text-sm text-zinc-500'>{fbPost?.created_time}</span>
                                </div>
                              </div>
                            </div>
                        ))
                        
                    :
                    <> noting found</>

                :
                
                    Array(4).fill(null).map((_,index) => (
                        // <UserFbPagesListSkeleton key={index} />
                        <h3>xaazsaz</h3>
                    ))

                }  
              </div>
            }
            {activeTab === 1 && 
              <div>Content for Tab 2</div>
            }
          </div>
          </Modal>
        </>
      }
    </div>
  )
}
export default PostSection;
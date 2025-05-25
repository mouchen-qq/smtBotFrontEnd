"use client";
import InputSearch from '@/components/ui/inputs/InputSearch';
import { useFbPostsQuery } from '@/data/facebook/getPage';
import { usePanelContext } from '@/providers/PanelProvider';
import { API_ENDPOINTS } from '@/utils/api/endpoints';
import { FACEBOOK_URL } from '@/utils/constants';
import { FbPostItem, NewAutoReplyProps } from '@/utils/types';
import { CheckOutlined, HeartFilled, HeartOutlined, LoadingOutlined } from '@ant-design/icons';
import { PlusIcon } from '@heroicons/react/24/outline';
import { useQueryClient } from '@tanstack/react-query';
import { Button, Checkbox, Modal, Select, Spin } from 'antd';
import { FormikHelpers } from 'formik';
import { useTranslations } from 'next-intl'; 
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react'

interface PostSectionProps{
  formValues: NewAutoReplyProps;
  setFieldValue: FormikHelpers<any>["setFieldValue"];
}

const PostSection:React.FC<PostSectionProps> = ({formValues, setFieldValue}) => {
  
  const t = useTranslations();

  const { accountData } = usePanelContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [searchValue, setSearchValue] = useState<string>("");
  const popoverContentRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  //Api Call
  const fbPostFilter = {
    isModalOpen: isModalOpen,
    page_id: accountData?.tracking,
    search: ''
  }
  const {data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage, refetch, error} = useFbPostsQuery(fbPostFilter);

  const refetchPages = () => {
      queryClient.resetQueries({ queryKey: [`${accountData?.tracking}/${API_ENDPOINTS.FB_POSTS}`] })
  }

  useEffect(() => {
      if (!isModalOpen) {
          refetchPages();
      }
  }, [isModalOpen]);
  
  const showModal = () => setIsModalOpen(true);
  const handleOk = () => setIsModalOpen(false);
  const handleCancel = () => setIsModalOpen(false);
  const handleTabClick = (index: number) => setActiveTab(index);

  const handleCheckboxChange = (post_id: string) => {
    const current = formValues.posts;
    const exists = current.includes(post_id);

    setFieldValue(
      "posts",
      exists
        ? current.filter((id) => id !== post_id)
        : [...current, post_id] 
    );
  }
  const handleScroll = () => {
      if (popoverContentRef.current  && !isFetchingNextPage) {
          const { scrollTop, scrollHeight, clientHeight } = popoverContentRef.current;
          if (scrollTop + clientHeight >= scrollHeight - 100 && hasNextPage && !isFetchingNextPage) {
              fetchNextPage();
          }
      }
  };


  return (
    <div className='flex items-center gap-2 mb-3 bg-white p-3 rounded-xl'>
      <h3 className='text-lg font-light text-zinc-800 flex items-center gap-1'><i className="ri-function-fill"></i>POSTS</h3>
      <Select
          defaultValue={formValues.post_replies}
          style={{ width: 150 }}
          onChange={(value) => setFieldValue("post_replies", value)}
          options={[
              { value: 'all', label: 'All Posts' },
              { value: 'specific', label: 'Specific posts' },
          ]}
      />
      {formValues.post_replies == 'specific' &&
      <>
        <div className='relative flex items-center gap-1'>
          <Button type='primary' className='px-3 py-3' onClick={showModal}> 
            <PlusIcon className='w-4 h-4'/>
            Select Posts
          </Button>
          {formValues.posts.length > 0 && 
            <span className='bg-rose-500 text-white px-1.5 h-5 rounded-full block absolute text-sm -top-3 -right-2'>{Object.values(formValues.posts).filter(Boolean).length}</span>
          }
        </div>

        <Modal
          open={isModalOpen}
          title="Select Posts"
          onOk={handleOk}
          onCancel={handleCancel}
          bodyStyle={{ minHeight: "200px", maxHeight: "500px", overflowY: "hidden" }}
          footer={!isLoading && [
            <Button key="newPost" color="default" variant="outlined" loading={false} icon={<i className="ri-add-line"></i>}>
              <Link href={`${FACEBOOK_URL}/${accountData?.page_id}`} target='_blank'>{t('New post')}</Link>
            </Button>,
            <Button key="loading" color="default" variant="outlined" loading={false} onClick={refetchPages} icon={<i className="ri-restart-line"></i>}>
              {t('Refrech')}
            </Button>,
            <Button key="submit" type="primary" loading={false} onClick={handleOk} icon={<i className="ri-save-line"></i>}>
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

        <div className="tab-content ">
          {activeTab === 0 && 
            <div 
                ref={popoverContentRef}
                onScroll={handleScroll}
                className='overflow-y-auto max-h-[400px] overflow-x-hidden'
              >
              {!isLoading ?
                  data?.pages && data?.pages?.some(page => page?.data?.posts?.length > 0) ? 
                          data.pages.map((page, i) => (
                              page?.data?.posts.map((fbPost: FbPostItem) => (
                                  <div key={fbPost.id} className='' >
                                    <div className='py-2 border-b border-zinc-300'>
                                      <div className='inline-flex items-center gap-2'>
                                        {/* <Checkbox checked={formValues.posts.includes(fbPost?.id)}  onClick={() => handleCheckboxChange(fbPost?.id)}/> */}
                                          <div className='w-[60px] flex-none flex justify-center'>
                                            <Button type={formValues.posts.includes(fbPost?.id) ? 'primary' : 'default'} size="small" onClick={() => handleCheckboxChange(fbPost?.id)}>
                                              {formValues.posts.includes(fbPost?.id) &&
                                                <CheckOutlined />
                                              }
                                              {!formValues.posts.includes(fbPost?.id) && 'check'}
                                            </Button>
                                          </div>
                                          <div>
                                              <Link 
                                                  href={`${FACEBOOK_URL}/${fbPost.id}`} 
                                                  target="_blank" 
                                                  rel="noopener noreferrer"
                                                  className="relative group flex-none w-16 h-16 overflow-hidden rounded-md border border-zinc-300 flex items-center justify-center"
                                                >
                                                  {(fbPost.picture || fbPost.full_picture) ? (
                                                    <>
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
                                                    </>
                                                  ) : (
                                                    <div className='w-16 h-16 flex-none rounded-md border border-zinc-300 flex flex-col justify-center items-center'>
                                                        <i className="ri-image-line text-xl text-zinc-400"></i>
                                                        <span className='text-zinc-500 text-xs'>No Image</span>
                                                    </div>
                                                  )}
                                                  <div className="absolute inset-0 bg-white bg-opacity-80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                                    <i className="ri-external-link-line text-xl text-black"></i>
                                                  </div>
                                                </Link>
                                          </div>
                                          <div className='flex h-full flex-col flex-grow'>
                                            <p className='text-sm'>{fbPost?.message || 'No Text'}</p>
                                            <div className='flex-grow'></div>
                                            <span className='text-xs text-zinc-500'>{fbPost?.created_time}</span>
                                          </div>
                                      </div>
                                    </div>
                                  </div>
                              ))
                          ))
                      :
                      <div className='text-center text-sm py-10'>
                          {t('No posts found')}
                      </div>
                  :
                      <div className='p-5 flex justify-center items-center'>
                          <Spin indicator={<LoadingOutlined spin />} />
                      </div>
              }
              {isFetchingNextPage && 
                  <div className='p-5 flex justify-center items-center'>
                      <Spin indicator={<LoadingOutlined spin />} />
                  </div>
              }
            </div>
          }
          {activeTab === 1 && 
            <div>
              {/* <div className='mb-3'>
                <InputSearch 
                  value={searchValue} 
                  onValueChange={setSearchValue} 
                  placeholder='Search by post url'
                 />
              </div> */}
              soon
            </div>
          }
        </div>
        </Modal>
      </>
      }
    </div>
  )
}
export default PostSection;
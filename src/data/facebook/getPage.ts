"use client";

import ApiCore from "@/utils/api/apiCore";
import { API_ENDPOINTS } from "@/utils/api/endpoints";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

interface FbPostsQueryProps {
  isModalOpen: boolean;
  page_id: number | string | undefined;
  search?: string;
  p_next?: string;
  r_next?: string;
}



const getFbPostsList = async (params: FbPostsQueryProps,pageParam:string) => {

  const url = `${params.page_id}/${API_ENDPOINTS.FB_POSTS}?next=${pageParam}`;
  const { data } = await ApiCore.request(url);
  return data;
}


const useFbPostsQuery = (params: FbPostsQueryProps) => {
  
  return useInfiniteQuery({
    queryKey: [`${params.page_id}/${API_ENDPOINTS.FB_POSTS}`],
    queryFn: ({ pageParam = '' }) => getFbPostsList(params, pageParam),
    initialPageParam: '',
    getNextPageParam: (item) => item?.data?.paging ? item.data?.paging.after : undefined,//
    //enabled: !!params.isModalOpen,
  })
}

export {useFbPostsQuery};
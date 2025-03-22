"use client";

import ApiCore from "@/utils/api/apiCore";
import { API_ENDPOINTS } from "@/utils/api/endpoints";
import { useQuery } from "@tanstack/react-query";

interface FbPostsQueryProps {
  isModelOpen: boolean,
  page_id: number | string | undefined
}

const getFbPostsList = async (params:FbPostsQueryProps) => {

  const {
    page_id
  } = params;

  const url = `${page_id}/${API_ENDPOINTS.FB_POSTS}`;
  const { data } = await ApiCore.request(url);
  return data;
}

const useFbPostsQuery = (params:FbPostsQueryProps) => {
  const { isModelOpen } = params;

  return useQuery({
    queryKey: [API_ENDPOINTS.FB_POSTS, params],
    queryFn: () => getFbPostsList(params),
    enabled: !!isModelOpen
  })
}

export {useFbPostsQuery};
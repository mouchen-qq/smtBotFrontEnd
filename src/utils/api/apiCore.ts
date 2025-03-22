import http from "@/utils/api/http";
import { Method } from "axios";

interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, any>;
  [key: string]: any;
}

class ApiCore {
  async request<T = any>(
    url: string, 
    method: Method = 'get', 
    data: Record<string, any> = {}, 
    options: RequestOptions = {}
  ): Promise<T> {
    if (method === 'get' || method === 'delete') {
      options.params = { ...options.params, ...data };
      return http[method](url, options);
    }
    if (method === 'post') {
      return http[method](url, data, options);
    }
    throw new Error(`Unsupported method: ${method}`);
  }
}

export default new ApiCore();

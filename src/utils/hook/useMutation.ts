import { useMutation, UseMutationResult } from "@tanstack/react-query";
import apiCore from "../api/apiCore";
import { Method } from "axios";
type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface MutationInputs {
    [key: string]: any;
}

interface MutationResponse {
    [key: string]: any;
}

interface MutationError {
    [key: string]: any;
}

const UseCustomMutation = (url:string, method: Method = 'post' ): UseMutationResult<MutationResponse, MutationError, MutationInputs> => {
    return useMutation({
        mutationFn: (data) => {
            return apiCore.request(url, method, data);
        }
    })
}
export default UseCustomMutation;
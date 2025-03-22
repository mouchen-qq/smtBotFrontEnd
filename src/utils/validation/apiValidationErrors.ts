// src/lib/apiUtils.ts
interface ApiErrorResponse {
    response?: {
      status?: number;
      data: {
        errors: Record<string, string[]>;
      };
    };
  }

export const handleApiValidationError = (
        error: ApiErrorResponse,
        setErrors: (errors: Record<string, string>) => void
    ) => {
        if (error.response && error.response.status === 422) {
            const { data } = error.response;
            if (data?.errors) {
            const formattedErrors = Object.keys(data.errors).reduce((acc, field) => {
                acc[field] = data.errors[field].join(', ');
                return acc;
            }, {} as Record<string, string>);
            setErrors(formattedErrors);
            }
        }
};
  
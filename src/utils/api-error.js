/**
 * Utility to parse and format API errors returned by the backend.
 *
 * Backend error format:
 * {
 *   "status": number,
 *   "message": string | Array<{ type: string, msg: string, path: string, location?: string }>,
 *   "statusText": "fail" | "error",
 *   "data": null
 * }
 */

export function handleApiError(error, setError = null) {
  const errorData = error?.response?.data;
  const message = errorData?.message ?? error?.message;

  if (Array.isArray(message)) {
    const errorMessages = [];

    message.forEach((item) => {
      const fieldPath = item.path || item.param || item.field;
      const errorMsg = item.msg || item.message || 'Invalid value';

      errorMessages.push(errorMsg);

      if (setError && fieldPath) {
        setError(fieldPath, {
          type: 'manual',
          message: errorMsg,
        });
      }
    });

    return errorMessages.join(', ');
  }

  if (typeof message === 'string') {
    return message;
  }

  return 'An unexpected error occurred. Please try again.';
}

import { HTTP_STATUS } from "../constants/index.js";

export const successWithData = (
  data,
  message = `Operation is Successfull`,
) => {
  return {
    statusCode: HTTP_STATUS.OK,
    data: data,
    message,
  };
};

export const successWithNoData = (message = `Operation is Successfull`) => {
  return {
    statusCode: HTTP_STATUS.OK,
    message,
  };
};

export const successWithPagination = (
  list,
  totalPages,
  currentPage,
  perPage,
  message = `Operation is Successfull`,
) => {
  return {
    statusCode: HTTP_STATUS.OK,
    data: {
      list,
      totalPages,
      currentPage,
      perPage,
    },
    message,
  };
};

export const errorWithValidation = (list, msg=`Bad Request`) => {
  return {
    statusCode: HTTP_STATUS.BAD_REQUEST,
    messages: list,
    error: msg,
  };
};

export const errorWithUnProcessable = (message) => {
  return {
    statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
    message,
  };
};

export const errorNotFound = (error = '') => {
  return {
    statusCode: HTTP_STATUS.NOT_FOUND,
    error,
    message: `Not Found`,
  };
};

export const errorUnAuthorized = (error = '') => {
  return {
    statusCode: HTTP_STATUS.UNAUTHORIZED,
    error,
    message: `Not Authorized`,
  };
};

export const errorInternalServer = (error = '') => {
  return {
    statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    error,
    message: `Insernal server error`,
  };
};

import { HTTP_STATUS } from "../constants/index";

export const successWithData = (
  data: object,
  message: string = `Operation is Successfull`,
) => {
  return {
    statusCode: HTTP_STATUS.OK,
    data: data,
    message,
  };
};

export const successWithNoData = (message: string = `Operation is Successfull`) => {
  return {
    statusCode: HTTP_STATUS.OK,
    message,
  };
};

export const successWithPagination = (
  list: Array<any>,
  totalCount: number,
  totalPages: number,
  currentPage: number,
  perPage: number,
  message: string = `Operation is Successfull`,
) => {
  return {
    statusCode: HTTP_STATUS.OK,
    data: {
      list,
      totalCount,
      totalPages,
      currentPage,
      perPage,
    },
    message,
  };
};

export const errorWithValidation = (list: any, msg=`Bad Request`) => {
  return {
    statusCode: HTTP_STATUS.BAD_REQUEST,
    messages: list,
    error: msg,
  };
};

export const errorWithUnProcessable = (message: string) => {
  return {
    statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
    message,
  };
};

export const errorNotFound = (error: string = '') => {
  return {
    statusCode: HTTP_STATUS.NOT_FOUND,
    error,
    message: `Not Found`,
  };
};

export const errorUnAuthorized = (error: string = '') => {
  return {
    statusCode: HTTP_STATUS.UNAUTHORIZED,
    error,
    message: `Not Authorized`,
  };
};

export const errorInternalServer = (error: string = '') => {
  return {
    statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    error,
    message: `Insernal server error`,
  };
};

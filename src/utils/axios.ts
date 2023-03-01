// axios.js
import { message, notification } from 'antd';
import axios from 'axios';
import { history } from 'umi';
import data from './data';

// Add a request interceptor
axios.interceptors.request.use(
  (config) => {
    if (
      // config.baseURL === baseApiAddress &&
      !config.headers.Authorization
    ) {
      const token = localStorage.getItem('token');
      if (token) {
        // eslint-disable-next-line no-param-reassign
        config.headers.Authorization = `Bearer ${token}`;
        // config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Add a response interceptor
axios.interceptors.response.use(
  (response) =>
    // Do something with response data
    response,
  (error) => {
    // const { response } = error;
    // const payloadRequest = JSON.parse(response?.config?.data ?? '');
    // if (payloadRequest?.showMes === false) {
    //   return Promise.reject(error);
    // }
    let descriptionError =
      data.error[error?.response?.data?.detail?.errorCode || error?.response?.data?.errorCode] ||
      error?.response?.data?.errorDescription ||
      error?.data?.detail?.message ||
      error?.message;

    switch (descriptionError) {
      case 'NO_DIEM':
        descriptionError = 'Hiện tại điểm của bạn chưa được cập nhật!';
        break;
      case 'NOT_DGGV':
        descriptionError = 'Bạn cần đánh giá giảng viên!';
        break;
      case 'BAD_REQUEST_DA_KHAI_BAO':
        descriptionError = 'Đã khai báo đánh giá!';
        break;
      case 'BAD_REQUEST_CHUA_CO_DIEM':
        descriptionError = 'Hiện tại điểm của bạn chưa được cập nhật!';
        break;
      case 'BAD_REQUEST_NO_ACCESS_DOT':
        descriptionError = 'Không có đợt đánh giá hợp lệ!';
        break;
      case 'BAD_REQUEST_NO_ACCESS_KY_HOC':
        descriptionError = 'Kỳ học không hợp lệ!';
        break;
      case 'BAD_REQUEST_NO_ACCESS_LOP_TIN_CHI':
        descriptionError = 'Lớp tín chỉ không hợp lệ!';
        break;
      default:
        break;
    }

    switch (error?.response?.status) {
      case 400: {
        if (descriptionError !== 'Đã khai báo đánh giá') {
          notification.error({
            message: 'Bad request',
            description: descriptionError,
          });
        }
        break;
      }

      case 401:
        notification.error({
          message: 'Vui lòng đăng nhập lại',
          description: descriptionError,
        });
        localStorage.removeItem('vaiTro');
        localStorage.removeItem('token');
        history.replace({
          pathname: '/user/login',
        });
        break;

      case 403:
        notification.error({
          message: 'Thao tác không được phép',
          description: error?.response?.data?.detail?.message || error.message,
        });
        break;

      case 404:
        notification.error({
          message:
            'Lỗi không tìm thấy dữ liệu, bạn hãy thử f5 refresh lại trình duyệt để cập nhật phiên bản mới nhất.',
          description: descriptionError,
        });
        break;

      case 405:
        notification.error({
          message: 'Truy vấn không được phép',
          description: descriptionError,
        });
        break;

      case 409:
        notification.error({
          message: 'Dữ liệu chưa đúng',
          description: descriptionError,
        });
        break;

      case 500:
        notification.error({
          message: 'Server gặp lỗi',
          description: error?.response?.data?.detail?.message || error.message,
        });
        break;
      case 502:
        notification.error({
          message: 'Server gặp lỗi',
          description: error?.response?.data?.detail?.message || error?.message,
        });
        break;

      default:
        message.error('Gửi file lỗi, vui lòng tải lại file lên');
        break;
    }
    // Do something with response error
    return Promise.reject(error);
  },
);

export default axios;

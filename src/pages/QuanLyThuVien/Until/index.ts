import { uploadFileAndExportPdf } from '@/services/uploadFile';
import axios from 'axios';
import { message, Tag } from 'antd';
import React from 'react';

export const buildUpLoadFile = async (
  record: any,
  values: any,
  name: string,
  name2: string,
  exportPdf: '0' | '1',
  loai: string,
  maDinhDanh: string,
) => {
  if (values?.[name]?.fileList?.[0]?.originFileObj) {
    const response = await uploadFileAndExportPdf({
      file: values?.[name]?.fileList?.[0]?.originFileObj,
      filename: maDinhDanh,
      public: true,
      exportPdf: exportPdf,
      loai: loai,
    });
    // return {
    //   ...response?.data?.data?.urlPdf,
    //   _id: response?.data?.data?.file?.id,
    // };
    return response?.data?.data?.urlPdf;
  } else return values?.[name]?.fileList?.[0]?.url ? record?.[name2] ?? {} : undefined;
};
export const handleRedirectFile = async (link?: string, noRedirect?: boolean) => {
  try {
    if (link) {
      const res = await axios.get(link);
      if (!noRedirect) {
        window.open(res?.data?.data ?? '#');
      } else {
        return res?.data?.data;
      }
    }
  } catch (e) {
    console.log(e);
    message.warn('Đã có lỗi xảy ra');
  }
};
export const renderColor = (val: any) => {
  const color =
    val === 'Đã duyệt'
      ? 'green'
      : val === 'Từ chối'
      ? 'red'
      : val === 'Chưa nộp'
      ? 'yellow'
      : 'blue';
  return color;
};
export function countProcess(curentCount: number, clear: boolean, callback?: (num: number) => any) {
  let count = curentCount;
  const step = [2, 4, 5, 7];
  let step2 = 1;
  if (!clear) {
     setInterval(() => {
      if (step.includes(step2)) {
        count += 10;
      } else {
        count += 5;
      }
      step2 += 1;
      if (count < 90) {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        callback && callback(count);
      } else {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        callback && callback(99);
      }
    }, 2000);
  }
}
export function clearAllInterval() {
  const interval_id = window.setInterval(function(){}, Number.MAX_SAFE_INTEGER);

// Clear any timeout/interval up to that id
  for (let i = 1; i < interval_id; i++) {
    window.clearInterval(i);
  }
}

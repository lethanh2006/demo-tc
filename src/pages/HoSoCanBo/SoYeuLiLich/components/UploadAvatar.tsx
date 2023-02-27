import { message, Upload } from 'antd';
import ImgCrop from 'antd-img-crop';
import type { RcFile, UploadChangeParam, UploadFile } from 'antd/lib/upload';
import React, { useEffect, useState } from 'react';

type UploadFormItemProps = {
  value?: string;
  onChange?: (base64?: string) => void;
};

const UploadAvatar: React.FC<UploadFormItemProps> = ({ value, onChange }) => {
  const [fileList, setFileList] = useState<UploadFile[]>();

  useEffect(() => {
    //////////////////////
    if (value) {
      setFileList([
        {
          uid: 'asd',
          name: 'Ảnh hồ sơ',
          status: 'done',
          url: 'data:image/png;base64,' + value,
        },
      ]);
    } else setFileList([]);
  }, [value]);

  const onPreview = async (file: UploadFile) => {
    let src = file.url as string;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as RcFile);
        reader.onload = () => resolve(reader.result as string);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  };

  const beforeUpload = (file: RcFile) => {
    const isLt2M = file.size / 1024 / 1024 < 5;
    if (!isLt2M) {
      message.error('Tập tin tải lên không được quá 5MB!');
      setFileList([]);
    }

    return isLt2M;
  };

  const handleChange = async (info: UploadChangeParam<UploadFile>) => {
    const file = info.file;
    setFileList([file]);

    if (file?.originFileObj) {
      const base64 = `${Buffer.from(await file.originFileObj?.arrayBuffer()).toString('base64')}`;

      if (onChange) onChange(base64);
    } else if (onChange) onChange('');
  };

  return (
    <ImgCrop rotate aspect={400 / 600} grid modalTitle="Chỉnh sửa" quality={60}>
      <Upload
        maxCount={1}
        listType="picture-card"
        multiple={false}
        onPreview={onPreview}
        fileList={fileList}
        onChange={handleChange}
        beforeUpload={beforeUpload}
        customRequest={({ onSuccess }) => setTimeout(() => onSuccess && onSuccess('ok'), 0)}
      >
        {fileList?.length !== 1 && 'Thêm ảnh'}
      </Upload>
    </ImgCrop>
  );
};
export default UploadAvatar;

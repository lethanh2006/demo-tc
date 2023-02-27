import { UploadOutlined } from '@ant-design/icons';
import { Button, message, Upload } from 'antd';
import type { RcFile, UploadChangeParam, UploadFile } from 'antd/lib/upload';
import { useEffect, useState } from 'react';

type UploadFormItemProps = {
  value?: string;
  onChange?: (base64?: string) => void;
};

const UploadFileMinhChung: React.FC<UploadFormItemProps> = ({ value, onChange }) => {
  const [fileList, setFileList] = useState<any[]>([]);

  useEffect(() => {
    if (value) {
      setFileList([
        {
          uid: 'asd',
          name: 'File minh chứng',
          status: 'done',
        },
      ]);
    } else setFileList([]);
  }, [value]);

  const handleChange = async (info: UploadChangeParam<UploadFile>) => {
    const file = info.fileList?.slice(-1) ?? [];
    setFileList(file);

    if (file[0]?.originFileObj) {
      const base64 = `${Buffer.from(await file[0].originFileObj?.arrayBuffer()).toString(
        'base64',
      )}`;

      if (onChange) onChange(base64);
    } else if (onChange) onChange('');
  };

  const beforeUpload = (file: RcFile) => {
    if (file.type !== 'application/pdf') {
      message.error('Chỉ được nhập file pdf');
      return false;
    }
    const isLt5M = file.size / 1024 / 1024 < 5;

    if (!isLt5M) {
      message.error('Dung lượng file phải nhỏ hơn 5MB!');
    }
    return isLt5M;
  };

  return (
    <Upload
      customRequest={({ onSuccess }) => setTimeout(() => onSuccess && onSuccess('ok'), 0)}
      fileList={fileList}
      onChange={handleChange}
      listType="text"
      accept=".pdf"
      maxCount={1}
      beforeUpload={beforeUpload}
      style={{ marginTop: 24 }}
    >
      <Button icon={<UploadOutlined />}>Tải lên</Button>
    </Upload>
  );
};

export default UploadFileMinhChung;

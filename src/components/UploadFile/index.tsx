import { InboxOutlined } from '@ant-design/icons';
import { Upload } from 'antd';

const { Dragger } = Upload;
interface IProps {
  accept?: string;
  multiple?: boolean;
  name?: string;
  message?: string;
  maxCount?: number,
}
const UploadDocs = (props: IProps) => {

  return (
    <div>
      <Dragger
        customRequest={({ file, onSuccess }) => {
          setTimeout(() => {
            if (onSuccess) onSuccess(file, new XMLHttpRequest());
          }, 0);
        }}
        {...props}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">Nhấn chuột hoặc kéo thả tài liệu để tải lên</p>
        <p className="ant-upload-hint">{props.message}</p>
      </Dragger>
    </div>
  );
};

export default UploadDocs;

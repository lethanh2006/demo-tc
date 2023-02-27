import { Button, Form, Input, message, Upload } from 'antd';
import { useModel } from '@@/plugin-model/useModel';
import { useEffect, useState } from 'react';
import {renderFileList, uploadMultiFile} from '@/utils/utils';
import { IPropsQuestion } from '@/pages/thionline/components/form/question/QuestionType1';
import { UploadOutlined } from '@ant-design/icons';

const QuestionType2 = (props: IPropsQuestion) => {
  const { loadingImage, danhSachCauHoi, setDanhSachCauHoi } = useModel('nganhangcauhoi');
  const [fileList, setFileList] = useState<Record<string, any>[]>([]);
  //===================effect=========================================
  useEffect(() => {
    if (props.isEdit) {
      setFileList(renderFileList(props.tepDinhKem)?.fileList ?? []);
    }
  }, []);
  //===================function=========================================
  const handleChange = async ({ fileList }) => {
    const listFile = fileList?.filter((x) => {
      if (!x.type.includes('image')) {
        message.warn('Định dạng file không hợp lệ. Vui lòng tải lên file hình ảnh');
      } else return x;
    });

    setFileList(listFile);
    const { id } = props;
    const listCauHoi = [...danhSachCauHoi];
    const urlFile=await uploadMultiFile(listFile)
    listCauHoi[id].tepDinhKem = urlFile;
    setDanhSachCauHoi(listCauHoi);
  };
  return (
    <Form layout="vertical">
     <Form.Item>
       <Upload
         fileList={fileList}
         onChange={handleChange}
         action={new Promise((resolve) => resolve({}))}
         customRequest={({ file, onSuccess }) => {
           setTimeout(() => {
             onSuccess('ok');
           }, 0);
         }}
       >
         <Button icon={<UploadOutlined />} loading={loadingImage}>
           Tải ảnh
         </Button>
       </Upload>
     </Form.Item>
      <br />
      <Form.Item label="Câu trả lời">
        <Input placeholder={'Câu trả lời...'} style={{ width: '90%', marginRight: 5 }} disabled />
      </Form.Item>
    </Form>
  );
};
export default QuestionType2;

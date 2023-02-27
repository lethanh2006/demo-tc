import Upload from '@/components/Upload/UploadMultiFile';
import type { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Card, Form } from 'antd';
import { useModel } from 'umi';

const FormImportData = (props: { path: string; title: string; type: ELoaiCongTrinhKhoaHoc }) => {
  const [form] = Form.useForm();
  const { importDataModel, setVisibleFormImport, loading } = useModel('khaibaonckh');
  return (
    <Card title={props?.title}>
      <Form
        form={form}
        onFinish={(values) => {
          if (values?.file?.fileList?.[0])
            importDataModel(
              props.path,
              { file: values?.file?.fileList?.[0]?.originFileObj },
              props.type,
            );
        }}
      >
        <Form.Item rules={[...rules.fileRequired]} label="File Import" name="file">
          <Upload
            otherProps={{
              maxCount: 1,
              accept: '.xlsx',
              multiple: false,
              showUploadList: { showDownloadIcon: false },
            }}
          />
        </Form.Item>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Gửi
          </Button>
          <Button onClick={() => setVisibleFormImport(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormImportData;

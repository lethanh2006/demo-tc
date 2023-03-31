import Upload from '@/components/Upload/UploadMultiFile';
import rules from '@/utils/rules';
import { Button, Form, Modal } from 'antd';
import { useModel } from 'umi';

const ModalImportMucThu = (props: { visible: boolean; setVisible: any }) => {
  const { visible, setVisible } = props;
  const { importMucThuModel, getModel, formSubmiting } = useModel('mucthu');
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    const { urlFile } = values;
    if (urlFile?.fileList?.length && urlFile.fileList[0]?.originfileObj)
      importMucThuModel(urlFile.fileList[0].originFileObj).then(() => {
        setVisible(false);
        getModel();
      });
  };

  return (
    <Modal title="Nhập dữ liệu" visible={visible} onCancel={() => setVisible(false)} footer={null}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Form.Item
          extra={<div>Dung lượng file không quá 8Mb.</div>}
          name="urlFile"
          rules={[...rules.required]}
          label="Danh sách mức thu"
        >
          <Upload
            otherProps={{
              accept: '.xls, .xlsx',
              maxCount: 1,
              multiple: false,
              showUploadList: { showDownloadIcon: false },
            }}
          />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button
            loading={formSubmiting}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            Nhập dữ liệu
          </Button>
          <Button onClick={() => setVisible(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalImportMucThu;

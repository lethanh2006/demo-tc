import { Button, Form, Modal, Select } from 'antd';
import { useEffect, useState } from 'react';
import Upload from '@/components/Upload/UploadMultiFile';
import { useModel } from 'umi';
import rules from '@/utils/rules';

const ModalImportChiTietThu = (props: { visible: boolean; setVisible: any }) => {
  const { visible, setVisible } = props;
  const { danhSach, getDotThuKichHoatModel } = useModel('dotthu');
  const [formSubmiting, setFormSubmiting] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    getDotThuKichHoatModel();
  }, []);

  const onFinish = (values: any) => {
    if (formSubmiting) return;
    setFormSubmiting(true);
  };

  return (
    <Modal title="Nhập dữ liệu" visible={visible} onCancel={() => setVisible(false)} footer={null}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Form.Item name="dotThu" label="Đợt" rules={[...rules.required]}>
          <Select
            placeholder="Chọn đợt thu"
            options={danhSach?.map((item) => ({
              key: item._id,
              value: item._id,
              label: item.tenDot,
            }))}
            optionFilterProp="label"
          />
        </Form.Item>

        <Form.Item
          extra={<div>Dung lượng file không quá 8Mb.</div>}
          name="urlFile"
          label="Danh sách thu"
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

export default ModalImportChiTietThu;

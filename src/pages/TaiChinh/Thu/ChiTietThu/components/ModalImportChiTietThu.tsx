import { Button, Form, Modal, Select } from 'antd';
import { useEffect, useState } from 'react';
import Upload from '@/components/Upload/UploadMultiFile';
import { useModel } from 'umi';
import rules from '@/utils/rules';
import { blobToBase64 } from '@/utils/utils';

const ModalImportChiTietThu = (props: { visible: boolean; setVisible: any }) => {
  const { visible, setVisible } = props;
  const { danhSach: danhSachNguonThu, getNguonThuKichHoatModel } = useModel('nguonthu');
  const { danhSach: danhSachKhoanThu, getAllModel: getAllKhoanThu } = useModel('khoanthu');
  const { danhSach, getDotThuKichHoatModel } = useModel('dotthu');
  const { importChiTietThuModel, getModel } = useModel('chitietthu');
  const [formSubmiting, setFormSubmiting] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    getNguonThuKichHoatModel();
  }, []);

  const onChangeNguonThu = (nguonThu: string) => {
    getAllKhoanThu(false, undefined, { nguonThu });
    form.setFieldsValue({ khoan: undefined, dot: undefined });
  };

  const onChangeKhoanThu = (khoanThu: string) => {
    getDotThuKichHoatModel(khoanThu);
    form.setFieldsValue({ dot: undefined });
  };

  const onFinish = async (values: any) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const { urlFile, ...val } = values;
    const fileBase64 = await blobToBase64(urlFile.fileList[0].originFileObj);
    importChiTietThuModel({ ...val, fileBase64 })
      .then(() => {
        setVisible(false);
        getModel();
      })
      .finally(() => {
        setFormSubmiting(false);
      });
  };

  return (
    <Modal title="Nhập dữ liệu" visible={visible} onCancel={() => setVisible(false)} footer={null}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Form.Item name="nguon" label="Nguồn" rules={[...rules.required]}>
          <Select
            placeholder="Chọn nguồn thu"
            options={danhSachNguonThu?.map((item) => ({
              key: item._id,
              value: item._id,
              label: item.name,
            }))}
            optionFilterProp="label"
            onChange={onChangeNguonThu}
          />
        </Form.Item>

        <Form.Item name="khoan" label="Khoản" rules={[...rules.required]}>
          <Select
            placeholder="Chọn khoản thu"
            options={danhSachKhoanThu?.map((item) => ({
              key: item._id,
              value: item._id,
              label: item.ten,
            }))}
            optionFilterProp="label"
            onChange={onChangeKhoanThu}
          />
        </Form.Item>

        <Form.Item name="dot" label="Đợt" rules={[...rules.required]}>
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
          rules={[...rules.required]}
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

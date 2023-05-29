import rules from '@/utils/rules';
import { Button, Form, Modal, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import ModalKetQuaImportChiTietThu from './ModalKetQuaImportChiTietThu';
import UploadFile from '@/components/Upload/UploadFile';
import { buildUpLoadFile } from '@/services/uploadFile';

const ModalImportChiTietThu = (props: { visible: boolean; setVisible: any; dotThu?: string }) => {
  const { visible, setVisible, dotThu } = props;
  const { importChiTietThuModel, getModel, formSubmiting, dataImport } = useModel('chitietthu');
  const { danhSach, getDotThuKichHoatModel, setFormSubmiting } = useModel('dotthu');
  const [form] = Form.useForm();
  const [visibleResult, setVisibleResult] = useState(false);

  useEffect(() => {
    getDotThuKichHoatModel();
  }, []);

  useEffect(() => {
    form.setFieldsValue({ dot: dotThu });
  }, [dotThu]);

  const onFinish = async (values: any) => {
    setFormSubmiting(true);
    const url = await buildUpLoadFile(values, 'urlFileUpload');
    if (values.urlFile?.fileList?.length)
      importChiTietThuModel(values.dot ?? '', values.urlFile?.fileList?.[0]?.originFileObj).then(
        () => {
          setVisible(false);
          setVisibleResult(true);
          getModel();
          form.resetFields();
          setFormSubmiting(false);
        },
      );
  };

  return (
    <>
      <Modal
        title="Nhập dữ liệu"
        visible={visible}
        onCancel={() => setVisible(false)}
        footer={null}
      >
        <Form onFinish={onFinish} form={form} layout="vertical">
          <Form.Item name="dot" label="Đợt thu">
            <Select
              placeholder="Chọn đợt thu"
              options={danhSach?.map((item) => ({
                key: item._id,
                value: item._id,
                label: item.tenDot,
              }))}
              optionFilterProp="label"
              showSearch
              allowClear
            />
          </Form.Item>

          <Form.Item
            extra={<div>Dung lượng file không quá 8Mb.</div>}
            name="urlFile"
            rules={[...rules.required, ...rules.fileRequired]}
            label="Danh sách thu"
          >
            <UploadFile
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
              type="link"
            >
              Nhập dữ liệu
            </Button>
            <Button onClick={() => setVisible(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Modal>

      {dataImport ? (
        <ModalKetQuaImportChiTietThu
          dataImport={dataImport}
          visible={visibleResult}
          setVisible={setVisibleResult}
        />
      ) : null}
    </>
  );
};

export default ModalImportChiTietThu;

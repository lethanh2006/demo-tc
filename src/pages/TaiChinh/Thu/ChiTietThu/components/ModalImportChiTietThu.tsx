import TableBaseStatic from '@/components/Table/Table';
import Upload from '@/components/Upload/UploadMultiFile';
import { type IColumn } from '@/utils/interfaces';
import rules from '@/utils/rules';
import { Button, Form, Modal, Select, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import columns from './columns';

const ModalImportChiTietThu = (props: { visible: boolean; setVisible: any; dotThu?: string }) => {
  const { visible, setVisible, dotThu } = props;
  const { importChiTietThuModel, getModel, formSubmiting, dataImport } = useModel('chitietthu');
  const { danhSach, getDotThuKichHoatModel } = useModel('dotthu');
  const [form] = Form.useForm();
  const [visibleResult, setVisibleResult] = useState(false);
  const [tabActive, setTabActive] = useState('1');

  useEffect(() => {
    getDotThuKichHoatModel();
  }, []);

  useEffect(() => {
    form.setFieldsValue({ dot: dotThu });
  }, [dotThu]);

  const onFinish = async (values: any) => {
    if (values.urlFile?.fileList?.length)
      importChiTietThuModel(values.dot ?? '', values.urlFile?.fileList?.[0]?.originFileObj).then(
        () => {
          setVisible(false);
          setVisibleResult(true);
          getModel();
          form.resetFields();
        },
      );
  };

  const columnLoi: IColumn<any>[] = [
    {
      title: 'Dòng thứ',
      dataIndex: 'dong',
      width: 60,
      align: 'center',
    },
    {
      title: 'Chi tiết lỗi',
      dataIndex: 'loi',
      width: 350,
      render: (val) => val.map((line: string) => <div key={line}>{line}</div>),
    },
  ];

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

      <Modal
        title="Kết quả xử lý"
        visible={visibleResult}
        okButtonProps={{ hidden: true }}
        onCancel={() => setVisibleResult(false)}
        cancelText="Đóng"
        width={800}
        bodyStyle={{ paddingTop: 0 }}
      >
        <Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
          <Tabs.TabPane key="1" tab="Thành công" />
          <Tabs.TabPane key="2" tab="Không thành công" />
        </Tabs>

        {tabActive === '1' ? (
          <TableBaseStatic
            columns={columns}
            data={dataImport?.danhSachChiTietThu}
            addStt
            otherProps={{ size: 'small', scroll: { x: 1000 } }}
          />
        ) : (
          <TableBaseStatic
            columns={columnLoi}
            data={dataImport?.danhSachLoi}
            addStt
            otherProps={{ size: 'small' }}
          />
        )}
      </Modal>
    </>
  );
};

export default ModalImportChiTietThu;

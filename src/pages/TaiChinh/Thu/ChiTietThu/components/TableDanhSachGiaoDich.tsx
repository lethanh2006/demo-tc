import { ELoaiThanhToan } from '@/services/TaiChinh/constant';
import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import { type IColumn } from '@/utils/interfaces';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { EditOutlined } from '@ant-design/icons';
import { Button, Col, DatePicker, Form, InputNumber, Modal, Row, Table } from 'antd';
import moment from 'moment';
import { useState } from 'react';

const TableDanhSachGiaoDich = (props: any) => {
  const value: ChiTietThu.IThongTinGiaoDich[] = props.value;
  const onChange: (val: ChiTietThu.IThongTinGiaoDich) => any = props.onChange;
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const [form] = Form.useForm();

  const onFinish = (val: ChiTietThu.IThongTinGiaoDich) => {
    onChange(val);
    setVisibleModal(false);
    form.resetFields();
  };

  const columns: IColumn<ChiTietThu.IThongTinGiaoDich>[] = [
    { title: 'STT', dataIndex: 'index', width: 60, align: 'center' },
    {
      title: 'Số tiền',
      dataIndex: 'soTienDaTra',
      width: 80,
      align: 'center',
      render: (val) => inputFormat(val),
    },
    {
      title: 'Thời gian',
      dataIndex: 'thoiGianThucHien',
      width: 120,
      align: 'center',
      render: (val) => moment(val).format('HH:mm DD/MM/YYYY'),
    },
    { title: 'Người thực hiện', dataIndex: ['tacNhanXuLy', 'ten'], width: 120, align: 'center' },
    {
      title: 'Hình thức',
      dataIndex: 'loaiThanhToan',
      width: 120,
      align: 'center',
      render: (val) => ELoaiThanhToan?.[val] ?? '',
    },
    {
      title: 'Thao tác',
      width: 60,
      align: 'center',
      render: (val, rec) => (
        <Button
          icon={<EditOutlined />}
          shape="circle"
          onClick={() => {
            form.setFieldsValue({ ...rec, thoiGianThucHien: moment(rec.thoiGianThucHien) });
            setVisibleModal(true);
          }}
        />
      ),
    },
  ];

  return (
    <Row gutter={[12, 12]}>
      <Col span={24}>
        <Table
          columns={columns.filter((item) => !item.hide)}
          dataSource={value?.map((item, index) => ({ ...item, index: index + 1 }))}
          scroll={{ x: 400 }}
          size="small"
          rowKey={(rec) => rec.ma}
        />
      </Col>

      <Modal
        destroyOnClose
        visible={visibleModal}
        onCancel={() => setVisibleModal(false)}
        footer={null}
        title="Chỉnh sửa"
        width={400}
        bodyStyle={{ paddingTop: 12 }}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="soTienDaTra" label="Số tiền" rules={[...rules.required]}>
            <InputNumber
              placeholder="Số tiền đã trả"
              min={0}
              style={{ width: '100%' }}
              formatter={inputFormat}
              parser={inputParse}
            />
          </Form.Item>

          <Form.Item
            name="thoiGianThucHien"
            label="Thời gian thực hiện"
            rules={[...rules.required]}
          >
            <DatePicker
              placeholder="Thời gian thực hiện"
              style={{ width: '100%' }}
              showTime
              format={'HH:mm DD/MM/YYYY'}
            />
          </Form.Item>

          <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 18 }}>
            <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
              Cập nhật
            </Button>
            <Button onClick={() => setVisibleModal(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Modal>
    </Row>
  );
};

export default TableDanhSachGiaoDich;

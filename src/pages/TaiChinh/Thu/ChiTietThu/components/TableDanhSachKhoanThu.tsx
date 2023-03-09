import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import { type KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { type IColumn } from '@/utils/interfaces';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Col, Form, InputNumber, Modal, Popconfirm, Row, Select, Table } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const TableDanhSachKhoanThu = (props: any) => {
  const value: ChiTietThu.IChiTietKhoanThu[] = props.value;
  const onChange: (data: ChiTietThu.IChiTietKhoanThu[]) => any = props.onChange;
  const {
    getAllModel,
    danhSach: danhSachKhoanThu,
    record: recordKhoanThu,
    setRecord: setRecordKhoanThu,
  } = useModel('khoanthu');
  const {
    danhSach: danhSachMucThu,
    getAllModel: getAllMucThu,
    record: recordMucThu,
    setRecord: setRecordMucThu,
  } = useModel('mucthu');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const [form] = Form.useForm<ChiTietThu.IChiTietKhoanThu>();

  useEffect(() => {
    getAllModel();
  }, []);

  const onFinish = (val: ChiTietThu.IChiTietKhoanThu) => {
    onChange([
      ...value,
      {
        khoanThu: recordKhoanThu ?? ({} as KhoanThu.Record),
        mucThu: recordMucThu,
        soTienPhaiThu: val.soTienPhaiThu,
      },
    ]);
    setVisibleModal(false);
  };

  const onDelete = (rec: any) => {
    const data = [...value];
    data.splice(rec.stt - 1, 1);
    onChange(data);
  };

  const onChangeKhoanThu = (val: string) => {
    setRecordKhoanThu(danhSachKhoanThu?.find((i) => i._id === val));
    getAllMucThu(false, undefined, { khoanThu: val });
    setRecordMucThu(undefined);
    form.setFieldsValue({ mucThu: undefined, soTienPhaiThu: undefined });
  };

  const onChangeMucThu = (val: string) => {
    const mt = danhSachMucThu?.find((i) => i._id === val);
    setRecordMucThu(mt);
    form.setFieldsValue({ soTienPhaiThu: mt?.donGia });
  };

  const columns: IColumn<ChiTietThu.IChiTietKhoanThu>[] = [
    { title: 'STT', dataIndex: 'stt', width: 60, align: 'center' },
    { title: 'Khoản thu', dataIndex: ['khoanThu', 'ten'], width: 120, align: 'center' },
    { title: 'Mức thu', dataIndex: ['mucThu', 'ten'], width: 120, align: 'center' },
    {
      title: 'Số tiền phải thu',
      dataIndex: 'soTienPhaiThu',
      width: 80,
      align: 'center',
      render: (val) => inputFormat(val),
    },
    {
      title: 'Thao tác',
      width: 60,
      align: 'center',
      render: (val, rec) => (
        <>
          <Popconfirm title="Xác nhận xóa mục chi tiết này?" onConfirm={() => onDelete(rec)}>
            <Button icon={<DeleteOutlined />} shape="circle" danger />
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <Row gutter={[12, 12]}>
      <Col span={24}>
        <Button
          size="small"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setVisibleModal(true)}
        >
          Thêm mới
        </Button>
      </Col>
      <Col span={24}>
        <Table
          columns={columns}
          dataSource={value.map((item, index) => ({ ...item, stt: index + 1 }))}
          scroll={{ x: 400 }}
          size="small"
          summary={(data) => {
            let sum = 0;
            data.forEach(({ soTienPhaiThu }) => (sum += soTienPhaiThu));
            return (
              <Table.Summary fixed>
                <Table.Summary.Row>
                  <Table.Summary.Cell index={0} colSpan={3} align="center">
                    Tổng cộng
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={1} align="center">
                    {inputFormat(sum)}
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={2} />
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </Col>

      <Modal
        destroyOnClose
        visible={visibleModal}
        onCancel={() => setVisibleModal(false)}
        footer={null}
        title="Thêm mới"
        width={500}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name={'khoanThu'} label="Khoản thu" rules={[...rules.required]}>
            <Select
              showSearch
              optionFilterProp="label"
              options={danhSachKhoanThu?.map((item) => ({
                key: item._id,
                value: item._id,
                label: item.ma + ' - ' + item.ten,
              }))}
              onChange={onChangeKhoanThu}
              placeholder="Chọn khoản thu"
            />
          </Form.Item>

          {danhSachMucThu?.length ? (
            <Form.Item name={'mucThu'} label="Mức thu" rules={[...rules.required]}>
              <Select
                showSearch
                optionFilterProp="label"
                options={danhSachMucThu?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: item.ma + ' - ' + item.ten,
                }))}
                onChange={onChangeMucThu}
                placeholder="Chọn mức thu"
              />
            </Form.Item>
          ) : null}

          <Form.Item name="soTienPhaiThu" label="Số tiền phải thu" rules={[...rules.required]}>
            <InputNumber
              placeholder="Số tiền phải thu"
              min={0}
              // addonAfter={selectAfter}
              style={{ width: '100%' }}
              formatter={inputFormat}
              parser={inputParse}
              disabled={!!recordMucThu}
            />
          </Form.Item>

          <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 18 }}>
            <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
              Thêm mới
            </Button>
            <Button onClick={() => setVisibleModal(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Modal>
    </Row>
  );
};

export default TableDanhSachKhoanThu;

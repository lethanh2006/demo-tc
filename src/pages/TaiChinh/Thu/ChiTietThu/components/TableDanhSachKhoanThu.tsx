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
  const value: ChiTietThu.IThongTinSanPham[] = props.value ?? [];
  const onChange: (data: ChiTietThu.IThongTinSanPham[]) => any | undefined = props.onChange;
  const {
    danhSach: danhSachNguonThu,
    record: recordNguonThu,
    setRecord: setRecordNguonThu,
    getNguonThuKichHoatModel,
  } = useModel('nguonthu');
  const {
    getAllModel: getAllKhoanThu,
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
  const [form] = Form.useForm<ChiTietThu.IThongTinSanPham>();

  useEffect(() => {
    getNguonThuKichHoatModel();
  }, []);

  const onFinish = (val: ChiTietThu.IThongTinSanPham) => {
    onChange([
      ...value,
      {
        nguonThu: recordNguonThu ?? ({} as NguonThu.Record),
        khoanThu: recordKhoanThu ?? ({} as KhoanThu.Record),
        mucThu: recordMucThu,
        giaTien: val.giaTien ?? 0,
        soLuong: val.soLuong,
        layTuMucThu: !!recordMucThu?._id,
      },
    ]);
    form.resetFields();
    setVisibleModal(false);
  };

  const onDelete = (rec: any) => {
    const data = [...value];
    data.splice(rec.stt - 1, 1);
    onChange(data);
  };

  const onChangeNguonThu = (val: string) => {
    setRecordNguonThu(danhSachNguonThu?.find((i) => i._id === val));
    getAllKhoanThu(false, undefined, { nguonThu: val });
    setRecordKhoanThu(undefined);
    setRecordMucThu(undefined);
    form.setFieldsValue({ khoanThu: undefined, mucThu: undefined, giaTien: undefined });
  };

  const onChangeKhoanThu = (val: string) => {
    setRecordKhoanThu(danhSachKhoanThu?.find((i) => i._id === val));
    getAllMucThu(false, undefined, { khoanThu: val });
    setRecordMucThu(undefined);
    form.setFieldsValue({ mucThu: undefined, giaTien: undefined });
  };

  const onChangeMucThu = (val: string) => {
    const mt = danhSachMucThu?.find((i) => i._id === val);
    setRecordMucThu(mt);
    form.setFieldsValue({ giaTien: mt?.donGia });
  };

  const columns: IColumn<ChiTietThu.IThongTinSanPham>[] = [
    { title: 'STT', dataIndex: 'stt', width: 60, align: 'center' },
    { title: 'Nguồn thu', dataIndex: ['nguonThu', 'name'], width: 100, align: 'center' },
    { title: 'Khoản thu', dataIndex: ['khoanThu', 'ten'], width: 120, align: 'center' },
    { title: 'Mức thu', dataIndex: ['mucThu', 'ten'], width: 120, align: 'center' },
    {
      title: 'Số tiền phải thu',
      dataIndex: 'giaTien',
      width: 80,
      align: 'center',
      render: (val) => inputFormat(val),
    },
    { title: 'Số lượng', dataIndex: 'soLuong', width: 60, align: 'center' },
    {
      title: 'Thao tác',
      width: 60,
      align: 'center',
      hide: !onChange,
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
      {!!onChange ? (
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
      ) : null}
      <Col span={24}>
        <Table
          columns={columns.filter((item) => !item.hide)}
          dataSource={value?.map((item, index) => ({ ...item, stt: index + 1 }))}
          scroll={{ x: 400 }}
          size="small"
          rowKey={(rec) => rec.stt ?? -1}
          summary={(data) => {
            let sum = 0;
            data.forEach(({ giaTien, soLuong }) => (sum += giaTien * soLuong));
            return (
              <Table.Summary fixed>
                <Table.Summary.Row>
                  <Table.Summary.Cell index={0} colSpan={4} align="center">
                    <b>Tổng cộng</b>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={1} align="center">
                    <b>{inputFormat(sum)}</b>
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
        bodyStyle={{ paddingTop: 12 }}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name={'nguonThu'} label="Nguồn thu" rules={[...rules.required]}>
            <Select
              showSearch
              optionFilterProp="label"
              options={danhSachNguonThu?.map((item) => ({
                key: item._id,
                value: item._id,
                label: item.ma + ' - ' + item.name,
              }))}
              onChange={onChangeNguonThu}
              placeholder="Chọn nguồn thu"
            />
          </Form.Item>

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

          <Form.Item name="giaTien" label="Số tiền phải thu" rules={[...rules.required]}>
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

          <Form.Item name="soLuong" label="Số lượng" rules={[...rules.required]}>
            <InputNumber placeholder="Số lượng" min={1} style={{ width: '100%' }} />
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

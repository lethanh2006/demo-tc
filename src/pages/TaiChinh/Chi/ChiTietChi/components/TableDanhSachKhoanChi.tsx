import { type ChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/typings';
import { type KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import { type IColumn } from '@/utils/interfaces';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Col, Form, InputNumber, Modal, Popconfirm, Row, Select, Table } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const TableDanhSachKhoanChi = (props: any) => {
  const value: ChiTietChi.IThongTinSanPham[] = props.value;
  const onChange: (data: ChiTietChi.IThongTinSanPham[]) => any | undefined = props.onChange;
  const {
    danhSach: danhSachNguonChi,
    record: recordNguonChi,
    setRecord: setRecordNguonChi,
    getNguonChiKichHoatModel,
  } = useModel('nguonchi');
  const {
    getAllModel: getAllKhoanChi,
    danhSach: danhSachKhoanChi,
    record: recordKhoanChi,
    setRecord: setRecordKhoanChi,
  } = useModel('khoanchi');
  const {
    danhSach: danhSachMucChi,
    getAllModel: getAllMucChi,
    record: recordMucChi,
    setRecord: setRecordMucChi,
  } = useModel('mucchi');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const [form] = Form.useForm<ChiTietChi.IThongTinSanPham>();

  useEffect(() => {
    getNguonChiKichHoatModel();
  }, []);

  const onFinish = (val: ChiTietChi.IThongTinSanPham) => {
    onChange([
      ...value,
      {
        nguonChi: recordNguonChi ?? ({} as NguonChi.Record),
        khoanChi: recordKhoanChi ?? ({} as KhoanChi.Record),
        mucChi: recordMucChi,
        giaTien: val.giaTien ?? 0,
        soLuong: val.soLuong,
        layTuMucChi: !!recordMucChi?._id,
      },
    ]);
    setVisibleModal(false);
  };

  const onDelete = (rec: any) => {
    const data = [...value];
    data.splice(rec.stt - 1, 1);
    onChange(data);
  };

  const onChangeNguonChi = (val: string) => {
    setRecordNguonChi(danhSachNguonChi?.find((i) => i._id === val));
    getAllKhoanChi(false, undefined, { NguonChi: val });
    setRecordKhoanChi(undefined);
    setRecordMucChi(undefined);
    form.setFieldsValue({ khoanChi: undefined, mucChi: undefined, giaTien: undefined });
  };

  const onChangeKhoanChi = (val: string) => {
    setRecordKhoanChi(danhSachKhoanChi?.find((i) => i._id === val));
    getAllMucChi(false, undefined, { KhoanChi: val });
    setRecordMucChi(undefined);
    form.setFieldsValue({ mucChi: undefined, giaTien: undefined });
  };

  const onChangeMucChi = (val: string) => {
    const mt = danhSachMucChi?.find((i) => i._id === val);
    setRecordMucChi(mt);
    form.setFieldsValue({ giaTien: mt?.donGia });
  };

  const columns: IColumn<ChiTietChi.IThongTinSanPham>[] = [
    { title: 'STT', dataIndex: 'stt', width: 60, align: 'center' },
    { title: 'Nguồn chi', dataIndex: ['nguonChi', 'name'], width: 100, align: 'center' },
    { title: 'Khoản chi', dataIndex: ['khoanChi', 'ten'], width: 120, align: 'center' },
    { title: 'Mức chi', dataIndex: ['mucChi', 'ten'], width: 120, align: 'center' },
    {
      title: 'Số tiền phải chi',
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
            data.forEach(({ giaTien }) => (sum += giaTien ?? 0));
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
          <Form.Item name={'nguonChi'} label="Nguồn chi" rules={[...rules.required]}>
            <Select
              showSearch
              optionFilterProp="label"
              options={danhSachNguonChi?.map((item) => ({
                key: item._id,
                value: item._id,
                label: item.ma + ' - ' + item.name,
              }))}
              onChange={onChangeNguonChi}
              placeholder="Chọn nguồn chi"
            />
          </Form.Item>

          <Form.Item name={'khoanChi'} label="Khoản chi" rules={[...rules.required]}>
            <Select
              showSearch
              optionFilterProp="label"
              options={danhSachKhoanChi?.map((item) => ({
                key: item._id,
                value: item._id,
                label: item.ma + ' - ' + item.ten,
              }))}
              onChange={onChangeKhoanChi}
              placeholder="Chọn khoản chi"
            />
          </Form.Item>

          {danhSachMucChi?.length ? (
            <Form.Item name={'mucChi'} label="Mức chi" rules={[...rules.required]}>
              <Select
                showSearch
                optionFilterProp="label"
                options={danhSachMucChi?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: item.ma + ' - ' + item.ten,
                }))}
                onChange={onChangeMucChi}
                placeholder="Chọn mức chi"
              />
            </Form.Item>
          ) : null}

          <Form.Item name="giaTien" label="Số tiền phải chi" rules={[...rules.required]}>
            <InputNumber
              placeholder="Số tiền phải chi"
              min={0}
              // addonAfter={selectAfter}
              style={{ width: '100%' }}
              formatter={inputFormat}
              parser={inputParse}
              disabled={!!recordMucChi}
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

export default TableDanhSachKhoanChi;

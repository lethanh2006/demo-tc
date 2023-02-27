import FilterDonVi from '@/components/FitlerDonVi';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import type { IColumn } from '@/utils/interfaces';
import { currencyFormat } from '@/utils/utils';
import { Button, Card, Form, Table } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const FormDeTai = (props: { hideFilter?: boolean; onCell?: any }) => {
  const [form] = Form.useForm();
  const { editDeTai, setVisibleFormDeTai, danhSachDeTai, setDanhSachDeTai } =
    useModel('hoidongkhcn');

  const danhSachIdDeTai = danhSachDeTai.map((item) => item._id);
  const [selectionRowKey, setSelectionRowKey] = useState<React.Key[]>([]);
  const [danhSachDeTaiDaChon, setDanhSachDeTaiDaChon] = useState<DeTaiKHCN.Record[]>([]);
  const { danhSach } = useModel('detaikhcn');

  const { record: recordDonVi } = useModel('donvi');

  const columns: IColumn<DeTaiKHCN.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => <div>{val + 1}</div>,
      onCell: props.onCell,
    },

    {
      title: 'Tên đề tài KHCN',
      dataIndex: ['dangKyKhcn', 'ten'],
      width: 250,
      // align: 'center',
      onCell: props.onCell,
    },
    {
      title: 'Chủ trì đề tài',
      dataIndex: ['dangKyKhcn', 'chuTriDeTai', 'ten'],
      width: 200,
      align: 'center',
      onCell: props.onCell,
    },
    {
      title: 'Đơn vị',
      dataIndex: ['dangKyKhcn', 'chuTriDeTai', 'tenDonVi'],
      align: 'center',
      width: 150,
      onCell: props.onCell,
    },
    {
      title: 'Thời gian thực hiện',
      dataIndex: 'dangKyKhcn',
      align: 'center',
      width: 120,
      render: (val: DeTaiKHCN.DangKyKHCN) => (
        <div>
          {moment(val.thoiGianThucHienBatDau).format('MM/YYYY')} -{' '}
          {moment(val.thoiGianThucHienKetThuc).format('MM/YYYY')}
        </div>
      ),
      onCell: props.onCell,
    },

    {
      title: 'Kinh phí dự kiến',
      dataIndex: ['dangKyKhcn', 'kinhPhi'],
      align: 'center',
      width: 150,
      render: (val: DeTaiKHCN.KinhPhiDeXuat) => (
        <div>
          {currencyFormat(val.kinhPhi)} {val.menhGia}
        </div>
      ),
      onCell: props.onCell,
    },
    {
      title: 'Loại đề tài',
      dataIndex: 'loaiDeTai',
      align: 'center',
      width: 120,
      search: 'filterString',
      notRegex: true,
      render: (val, record) => <div>{record.dangKyKhcn.loaiDeTai}</div>,
      onCell: props.onCell,
    },
  ];

  return (
    <Card title={`${editDeTai ? 'Chỉnh sửa' : 'Thêm mới'}`}>
      <Form
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async () => {
          setDanhSachDeTai([...danhSachDeTaiDaChon, ...danhSachDeTai]);
          setVisibleFormDeTai(false);
        }}
        form={form}
      >
        <div>Chọn các đề tài muốn thêm: </div>
        {!props.hideFilter && <FilterDonVi style={{ margin: '8px 0px', width: 220 }} />}
        <Table
          rowSelection={{
            type: 'checkbox',
            selectedRowKeys: selectionRowKey,
            onChange: (selectedRowKeys: React.Key[], selectedRows: DeTaiKHCN.Record[]) => {
              setSelectionRowKey(selectedRowKeys);
              setDanhSachDeTaiDaChon(selectedRows);
            },
            getCheckboxProps: (record: DeTaiKHCN.Record) => ({
              name: record._id,
            }),
          }}
          columns={columns}
          dataSource={danhSach
            .filter(
              (item) =>
                !danhSachIdDeTai.includes(item._id) &&
                (recordDonVi?.id
                  ? item.dangKyKhcn.chuTriDeTai.maDonVi === recordDonVi?.ma_don_vi
                  : true),
            )
            .map((item, index) => ({ ...item, index, key: index }))}
        />
        <br />

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button onClick={() => setVisibleFormDeTai(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormDeTai;

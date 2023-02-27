import Table from '@/components/Table/TableLocalData';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { currencyFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormDonViPhoiHop from './FormDonViPhoiHop';

const TableDonViPhoiHop = (props: { mode: 'view' | 'edit' }) => {
  const {
    setEditDonViPhoiHop,
    setVisibleFormDonViPhoiHop,
    setRecordDonViPhoiHop,
    danhSachDonViPhoiHop,
    setDanhSachDonViPhoiHop,
  } = useModel('khaibaonckh');

  const columns: IColumn<KhaiBaoNCKH.DonViPhoiHop>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên đơn vị',
      dataIndex: 'tenDonVi',
      width: 200,
      align: 'center',
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'diaChi',
      width: 200,
      align: 'center',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'soDienThoai',
      width: 100,
      align: 'center',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      width: 120,
      align: 'center',
    },
    {
      title: 'Tổng kinh phí',
      dataIndex: ['kinhPhi'],
      width: 120,
      align: 'center',
      render: (val: KhaiBaoNCKH.KinhPhi) => (
        <div>
          {currencyFormat(val?.giaTien ?? 0)} {val?.menhGia ?? ''}
        </div>
      ),
    },
    {
      title: 'Các nguồn lực phối hợp khác',
      dataIndex: 'nguonLucPhoiHopKhac',
      width: 200,
      align: 'center',
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.mode === 'view',
      render: (record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setEditDonViPhoiHop(true);
                setVisibleFormDonViPhoiHop(true);
                setRecordDonViPhoiHop(record);
              }}
              size="small"
              shape="circle"
              icon={<EditOutlined />}
              type="primary"
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => {
                const listDonViPhoiHopTemp = [...danhSachDonViPhoiHop];
                listDonViPhoiHopTemp.splice(record.index - 1, 1);
                setDanhSachDonViPhoiHop(listDonViPhoiHopTemp);
              }}
              title="Bạn có chắc chắn muốn xóa?"
            >
              <Button size="small" shape="circle" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <Table
      hasCreateButton={props.mode === 'edit'}
      Form={FormDonViPhoiHop}
      otherProps={{
        pagination: false,
        size: 'small',
      }}
      modelName="khaibaonckh"
      fieldName="DonViPhoiHop"
      columns={columns}
    />
  );
};

export default TableDonViPhoiHop;

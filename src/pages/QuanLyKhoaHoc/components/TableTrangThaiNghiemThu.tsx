import Table from '@/components/Table/TableLocalData';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { ECapNghiemThu } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Tooltip } from 'antd';
import moment from 'moment';
import { useCallback } from 'react';
import { useModel } from 'umi';
import FormTrangThaiNghiemThu from './FormTrangThaiNghiemThu';

const TableTrangThaiNghiemThu = (props: { mode: 'edit' | 'view'; listKetQuaNghiemThu?: any }) => {
  const {
    setEditTrangThaiNghiemThu,
    setVisibleFormTrangThaiNghiemThu,
    visibleFormTrangThaiNghiemThu,
    setRecordTrangThaiNghiemThu,
    danhSachTrangThaiNghiemThu,
    setDanhSachTrangThaiNghiemThu,
  } = useModel('khaibaonckh');

  const handleCancelModal = useCallback(() => {
    setVisibleFormTrangThaiNghiemThu(false);
  }, []);

  const columns: IColumn<KhaiBaoNCKH.NghiemThu>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Thời gian nghiệm thu',
      dataIndex: 'thoiGian',
      width: 100,
      align: 'center',
      render: (val) => <div>{moment(val).format('DD/MM/YYYY')}</div>,
    },
    {
      title: 'Cấp nghiệm thu',
      dataIndex: 'capNghiemThu',
      width: 150,
      align: 'center',
    },
    // {
    //   title: 'Trạng thái',
    //   dataIndex: 'isDungHan',
    //   width: 100,
    //   align: 'center',
    //   render: (val, record) => (
    //     <div>
    //       {record?.capNghiemThu === ECapNghiemThu.CHINH_THUC ? (
    //         <div>{val ? 'Đúng hạn' : 'Quá hạn'}</div>
    //       ) : (
    //         <div />
    //       )}
    //     </div>
    //   ),
    // },
    {
      title: 'Kết quả nghiệm thu',
      dataIndex: 'ketQuaNghiemThu',
      width: 100,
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
              size="small"
              onClick={() => {
                setEditTrangThaiNghiemThu(true);
                setVisibleFormTrangThaiNghiemThu(true);
                setRecordTrangThaiNghiemThu(record);
              }}
              shape="circle"
              icon={<EditOutlined />}
              type="primary"
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => {
                const listTrangThaiNghiemThuTemp = [...danhSachTrangThaiNghiemThu];
                listTrangThaiNghiemThuTemp.splice(record.index - 1, 1);
                setDanhSachTrangThaiNghiemThu(listTrangThaiNghiemThuTemp);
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
    <>
      <Table
        hasCreateButton={props.mode === 'edit'}
        otherProps={{ size: 'small', pagination: false }}
        fieldName="TrangThaiNghiemThu"
        modelName="khaibaonckh"
        columns={columns}
      />
      <Modal
        destroyOnClose
        visible={visibleFormTrangThaiNghiemThu}
        onCancel={handleCancelModal}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <FormTrangThaiNghiemThu listKetQuaNghiemThu={props?.listKetQuaNghiemThu} />
      </Modal>
    </>
  );
};

export default TableTrangThaiNghiemThu;

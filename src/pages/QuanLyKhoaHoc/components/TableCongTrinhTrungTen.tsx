import TableBase from '@/components/Table';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import { ETypeRequestThanhVien } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { CheckOutlined } from '@ant-design/icons';
import { Button, Modal, Tooltip } from 'antd';
import { useCallback, useEffect } from 'react';
import { useModel } from 'umi';
import FormYeuCauThamGia from './FormYeuCauThamGia';

const TableCongTrinhTrungTen = (props: { danhMucNCKH: ELoaiCongTrinhKhoaHoc }) => {
  const { searchCongTrinhTrungByTenModel, page, limit, loading, setRecord } =
    useModel('congtrinhtrungten');
  const { visibleForm, setVisibleForm } = useModel('requestthanhvien');

  const { setDanhSachThanhVien, setTypeList, setVisibleList, record, searchKey, edit } =
    useModel('khaibaonckh');

  const { initialState } = useModel('@@initialState');

  useEffect(() => {
    return () => {
      if (edit) setDanhSachThanhVien(record?.khaiBaoNCKH?.danhSachThanhVien ?? []);
    };
  }, []);

  const onCancelFormRequest = useCallback(() => {
    setVisibleForm(false);
  }, []);

  const columns: IColumn<KhaiBaoNCKH.CongTrinhTrungTen>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 60,
      align: 'center',
    },

    {
      title: 'Tên công trình',
      dataIndex: 'tenSanPhamNCKH',
      width: 250,
      // align: 'center',
    },
     {
      title: 'Mã công trình',
      dataIndex: 'maCongTrinh',
      width: 120,
      align: 'center',
    },
    {
      title: 'Loại công trình',
      dataIndex: 'danhMucNCKH',
      width: 120,
      align: 'center',
    },
    {
      title: 'Danh sách thành viên',
      dataIndex: 'danhSachThanhVien',
      width: 100,
      align: 'center',
      render: (val) => (
        <Button
          onClick={() => {
            setTypeList('ThanhVien');
            setVisibleList(true);
            setDanhSachThanhVien(
              val?.map((item: any) => ({ nguoiKhaiBao: item, vaiTroKhcn: item.vaiTro })),
            );
          }}
          type="link"
        >
          {val.length} thành viên
        </Button>
      ),
    },
    {
      title: 'Yêu cầu tham gia',
      width: 70,
      align: 'center',
      fixed: 'right',
      render: (recordTemp: KhaiBaoNCKH.CongTrinhTrungTen) => {
        const isThanhVien = recordTemp.danhSachThanhVien.find(
          (item) => item?.maDinhDanh === initialState?.currentUser?.ma_dinh_danh,
        )?.maDinhDanh
          ? true
          : false;

        return (
          <Tooltip title={isThanhVien ? 'Bạn đã có trong danh sách thành viên của đề tài này' : ''}>
            <Button
              disabled={isThanhVien}
              onClick={() => {
                setRecord(recordTemp);
                setVisibleForm(true);
              }}
              type="primary"
              shape="circle"
              size="small"
            >
              <CheckOutlined />
            </Button>
          </Tooltip>
        );
      },
    },
  ];

  return (
    <>
      <TableBase
        getData={() => {
          // if (searchKey)
          //   searchCongTrinhTrungByTenModel({
          //     ten: searchKey,
          //     danhMucNCKH: props.danhMucNCKH,
          //     id: record?.khaiBaoNCKH?._id,
          //   });
        }}
        modelName="congtrinhtrungten"
        dependencies={[page, limit, searchKey]}
        loading={loading}
        columns={columns}
        title="Danh sách các công trình trùng"
        otherProps={{scroll: {x: 600}}}
      />
      <Modal
        destroyOnClose
        open={visibleForm}
        onCancel={onCancelFormRequest}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <FormYeuCauThamGia type={ETypeRequestThanhVien.THAM_GIA} />
      </Modal>
    </>
  );
};

export default TableCongTrinhTrungTen;

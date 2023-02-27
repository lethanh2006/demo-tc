import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { EKetQuaDuyet } from '@/utils/constants';
import { ELoaiCongTrinhKhoaHoc, fieldThongKeGeneral, Setting } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { Input, Select, Table } from 'antd';
import { useEffect, useMemo } from 'react';
import { useModel } from 'umi';
import ThongKeCongTrinh from '../Admin/ThongTinTongHop/ThongKeCongTrinh';

const TableGioNCKH = (props: { isView?: boolean }) => {
  const isCaNhan = window.location.pathname.includes('canhan');

  const { getGioNckhMeModel, recordGioNghienCuuKhoaHoc, chuyenVienGetGioNckhModel, loading } =
    useModel('khaibaonckh');

  const { getThongKeCongTrinhMeModel, getThongKeCongTrinhByIdGiangVienModel, dataThongKeGeneral } =
    useModel('quanlykhoahoc');

  const { danhSach, record, setRecord, getAllModel } = useModel('dotkhaibaokhcn');
  const { recordLyLich } = useModel('lylichkhoahoc');
  const { initialState } = useModel('@@initialState');

  const dataSoLuongCongTrinhTheoLoai: { label: ELoaiCongTrinhKhoaHoc; value: number }[] =
    useMemo(() => {
      return dataThongKeGeneral.map((item) => ({
        label: item._id,
        value:
          item.chinhSuaLai + item.chuaTiepNhan + item.daChinhSua + item.duyet + item.khongDuyet,
      }));
    }, [dataThongKeGeneral.length]);

  const dataCongTrinhTheoLoai = useMemo(() => {
    const data: { value: number; label: ELoaiCongTrinhKhoaHoc; type: EKetQuaDuyet }[] = [];

    Object.values(ELoaiCongTrinhKhoaHoc)
      .map((item) => {
        const loaiCongTrinhCoThongKe = dataThongKeGeneral.find(
          (loaiCongTrinh) => loaiCongTrinh._id === item,
        );
        if (loaiCongTrinhCoThongKe?._id) return loaiCongTrinhCoThongKe;
        return {
          chinhSuaLai: 0,
          chuaTiepNhan: 0,
          daChinhSua: 0,
          duyet: 0,
          khongDuyet: 0,
          _id: item,
        };
      })
      .map((item) => {
        Object.keys(item)
          .filter((key) => key !== '_id')
          .map((key) => {
            data.push({
              label: item._id,
              type: fieldThongKeGeneral[key],
              value: item[key],
            });
          });
      });

    return data;
  }, [dataThongKeGeneral.length]);

  useEffect(() => {
    getAllModel(true);
  }, []);

  useEffect(() => {
    if (record?._id && !props.isView) {
      if (!isCaNhan) {
        // chuyenVienGetGioNckhModel(recordLyLich?._id ?? '', record._id);
        getThongKeCongTrinhByIdGiangVienModel(record._id, recordLyLich?.userId ?? '');
      } else {
        // getGioNckhMeModel(record._id);
        getThongKeCongTrinhMeModel(record._id);
      }
    }
  }, [record?._id]);

  const columns: IColumn<KhaiBaoNCKH.GioQuyDoiCongTrinh>[] = [
    {
      title: 'STT',
      align: 'center',
      dataIndex: 'index',
      width: 80,
      render: (val) => <div>{val + 1}</div>,
    },
    {
      title: 'Người khai báo',
      dataIndex: 'tenNguoiKhaiBao',
      width: 150,
      render: (val, recordTemp) => {
        const isTuKhaiBao =
          recordTemp.maDinhDanhNguoiKhaiBao === recordLyLich?.maDinhDanh ||
          recordTemp.maDinhDanhNguoiKhaiBao === initialState?.currentUser?.ma_dinh_danh;
        return (
          <div style={{ color: isTuKhaiBao ? Setting.primaryColor : undefined }}>
            {isTuKhaiBao ? 'Tự khai báo' : val}
          </div>
        );
      },
    },
    {
      title: 'Mã định danh',
      dataIndex: 'maDinhDanhNguoiKhaiBao',
      width: 150,
      align: 'center',
    },
    {
      title: 'Tên công trình',
      dataIndex: 'tenCongTrinh',
      // width: 200,
      // align: 'center',
    },
    {
      title: 'Loại công trình',
      dataIndex: 'loaiCongTrinh',
      width: 200,
      align: 'center',
    },
    {
      title: 'Số giờ',
      dataIndex: ['danhSachGioQuyDoi', 'tongGio', 'soGio'],
      width: 100,
      align: 'center',
      render: (val) => val?.toFixed(2),
    },
    // {
    //   title: 'Thao tác',
    //   width: 80,
    //   align: 'center',
    //   hide: props?.isView === true,
    //   render: (recordGioQuyDoi) => (
    //     <Popconfirm
    //       onConfirm={() => {
    //         setRecordGioNghienCuuKhoaHoc({
    //           ...recordGioNghienCuuKhoaHoc,
    //           gioQuyDoiCongTrinh:
    //             recordGioNghienCuuKhoaHoc?.gioQuyDoiCongTrinh?.filter(
    //               (item) => item.index !== recordGioQuyDoi.index,
    //             ) ?? [],
    //         } as KhaiBaoNCKH.GioNghienCuuKhoaHoc);
    //         message.success('Xóa thành công, bấm nút Lưu để lưu lại các thay đổi');
    //       }}
    //       title="Bạn có chắc chắn muốn xóa?"
    //     >
    //       <Button type="primary" icon={<DeleteOutlined />} shape="circle" size="small" />
    //     </Popconfirm>
    //   ),
    // },
  ];

  return (
    <>
      {props.isView !== true && (
        <Select
          style={{ width: 250, marginBottom: 8, marginRight: 8 }}
          value={record?._id}
          options={danhSach.map((item) => ({ label: item.tenDotKhaiBao, value: item._id }))}
          onChange={(val) => setRecord(danhSach.find((item) => item._id === val))}
        />
      )}
      {/* {isEdit ? (
        <>
          <Button
            onClick={putGioNckhMeModel}
            style={{ marginRight: 8 }}
            type="primary"
            icon={<SaveOutlined />}
          >
            Lưu
          </Button>
          <Button onClick={() => setIsEdit(false)} icon={<CloseOutlined />}>
            Hủy
          </Button>
        </>
      ) : (
        <Button
          onClick={() => {
            setIsEdit(true);
          }}
          type="primary"
          icon={<EditOutlined />}
        >
          Chỉnh sửa
        </Button>
      )} */}
      <h4 style={{ display: 'inline-block', margin: '0 0px 8px 50px', float: 'right' }}>
        Tổng giờ:
        <Input
          style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}
          value={
            recordGioNghienCuuKhoaHoc?.gioQuyDoiCongTrinh
              ?.reduce((pre, later) => {
                return pre + later?.danhSachGioQuyDoi?.tongGio?.soGio ?? 0;
              }, 0)
              .toFixed(2) || 0
          }
          readOnly
          // ref={this.setTableBaseRef}
        />
      </h4>
      <ThongKeCongTrinh
        hideCard
        dataCongTrinhTheoLoai={dataCongTrinhTheoLoai}
        dataSoLuongCongTrinhTheoLoai={dataSoLuongCongTrinhTheoLoai}
      />
      <br />
      <Table
        loading={loading}
        size="small"
        dataSource={
          recordGioNghienCuuKhoaHoc?.gioQuyDoiCongTrinh?.map((item, index) => ({
            ...item,
            index,
          })) ?? []
        }
        columns={columns.filter((item) => item.hide !== true)}
      />
    </>
  );
};

export default TableGioNCKH;

import type { IColumn } from '@/utils/interfaces';
import { currencyFormat, handleLichHoc } from '@/utils/utils';
import { DeleteOutlined } from '@ant-design/icons';
import { Button, Checkbox, Col, Divider, Popconfirm, Result, Row, Table } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import InfoDot from './InfoDot';
import TableDanhSachHocPhan from './TableDanhSachHocPhan';
import TableDanhSachHocPhanDaChon from './TableDanhSachHocPhanDaChon';

const TinChi = (props: {
  danhSachHocPhanKyNay: DangKyTinChi.MonHoc[];
  danhSachHocPhanHocVuot: DangKyTinChi.MonHoc[];
  danhSachHocPhanHocCaiThien: DangKyTinChi.MonHoc[];
  danhSachHocPhanHocLai: DangKyTinChi.MonHoc[];
  danhSachTatCaHocPhan: DangKyTinChi.MonHoc[];
  danhSachHocPhanMien: DangKyTinChi.MonHoc[];
}) => {
  const {
    recordDotTinChi,
    // setCurrent,
    getDotDangKyTinChiByKyHocModel,
    getDSLopDaDangKyByIdDotModel,
    getThongTinKyHocModel,
    getDSLopTinChiByIdDotAndIdMonHocModel,
    setDanhSachLopTinChi,
    danhSachLopTinChi,
    loading,
    danhSachLopDaDangKy,
    getDanhSachHocPhanDangKyTinChiModel,
    setDanhSachLopDaDangKy,
    recordHocPhanCurrent,
    setRecordHocPhanCurrent,
    getPhieuDangKyTinChiByKyHocIdModel,
    recordPhieuDangKyTinChi,
  } = useModel('dangkytinchi');
  const { record } = useModel('kyhoc');

  let tongSoTinChi = 0;
  let tongHocPhi = 0;
  const checkTimeDangKy =
    moment(recordDotTinChi?.ngay_bat_dau_tin_chi).isBefore(moment(new Date())) &&
    moment(new Date()).isBefore(moment(recordDotTinChi?.ngay_ket_thuc_tin_chi));
  danhSachLopDaDangKy?.forEach((item) => {
    tongSoTinChi += item?.soTinChi ?? 0;
    tongHocPhi += item?.hocPhi ?? 0;
  });

  const onCell = (recordHP: DangKyTinChi.MonHoc) => ({
    onClick: async () => {
      setDanhSachLopTinChi([]);
      setRecordHocPhanCurrent(recordHP);
      getDSLopTinChiByIdDotAndIdMonHocModel(recordHP.idHocPhan);
    },
    style: { cursor: 'pointer' },
  });

  const renderCell = (val: string, recordMonHoc: DangKyTinChi.MonHoc) => {
    // const color = recordMonHoc?.trangThaiDangKy === 'Được phép đăng ký' ? '#000000D9' : '#ccc';
    return (
      <div
        style={{
          color:
            recordMonHoc.idHocPhan === recordHocPhanCurrent?.idHocPhan ? '#007EB9' : '#000000D9',
        }}
      >
        {val}
      </div>
    );
  };

  const columns: IColumn<DangKyTinChi.MonHoc>[] = [
    {
      title: 'Học phần',
      dataIndex: 'tenMonHoc',
      width: 200,
      align: 'center',
      onCell,
      render: renderCell,
      search: 'search',
    },
    {
      title: 'Mã học phần',
      dataIndex: 'maMonHoc',
      width: 200,
      align: 'center',
      render: renderCell,
      onCell,
      search: 'search',
    },
    {
      title: 'Số tín chỉ',
      dataIndex: 'soTinChi',
      width: 100,
      align: 'center',
      render: renderCell,
      onCell,
    },
    {
      title: 'Học phí',
      dataIndex: 'hocPhi',
      width: 100,
      align: 'center',
      render: (val, recordMonHoc) => {
        const color = recordMonHoc?.trangThaiDangKy === 'Được phép đăng ký' ? '#000000D9' : '#ccc';
        return (
          <div
            style={{
              color: recordMonHoc.idHocPhan === recordHocPhanCurrent?.idHocPhan ? '#007EB9' : color,
            }}
          >
            {currencyFormat(val)}
          </div>
        );
      },
      onCell,
    },
  ];

  const columnsLopDaChon: IColumn<DangKyTinChi.LopTinChi>[] = [
    {},
    {
      title: 'Học phần',
      dataIndex: 'tenHocPhan',
      width: 200,
      align: 'center',
      search: 'search',
      render: (val) => <div style={{ fontWeight: val === 'Tổng' ? 'bold' : 'normal' }}>{val}</div>,
    },
    {
      title: 'Mã học phần',
      dataIndex: 'maHocPhan',
      width: 200,
      align: 'center',
      search: 'search',
    },
    {
      title: 'Mã lớp',
      dataIndex: 'maLop',
      align: 'center',
      width: 120,
    },

    {
      title: 'Mã nhóm',
      dataIndex: 'maNhom',
      align: 'center',
      width: 120,
    },
    {
      title: 'Số tín chỉ',
      dataIndex: 'soTinChi',
      width: 100,
      align: 'center',
      render: (val, recordLop) => (
        <div style={{ fontWeight: recordLop?.tenHocPhan === 'Tổng' ? 'bold' : 'normal' }}>
          {val}
        </div>
      ),
    },
    {
      title: 'Học phí',
      dataIndex: 'hocPhi',
      width: 200,
      align: 'center',
      render: (val, recordLop) => (
        <div style={{ fontWeight: recordLop?.tenHocPhan === 'Tổng' ? 'bold' : 'normal' }}>
          {currencyFormat(val)}
        </div>
      ),
    },
    {
      title: 'Thao tác',
      width: 80,
      align: 'center',
      render: (recordLop) =>
        recordLop?.idLop ? (
          <Popconfirm
            onConfirm={() => {
              setDanhSachLopDaDangKy(
                danhSachLopDaDangKy?.filter((item) => item.idLop !== recordLop?.idLop),
              );
            }}
            title="Bạn có chắc chắn muốn xóa học phần này? sau khi xóa bạn phải bấm nút lưu để lưu lại các thay đổi"
          >
            <Button size="small" icon={<DeleteOutlined />} type="primary" />
          </Popconfirm>
        ) : (
          <div />
        ),
    },
  ];

  const data = [
    { title: 'Danh sách học phần kỳ này', dataSource: props.danhSachHocPhanKyNay },
    {
      title: 'Danh sách học phần học vượt',
      dataSource: props.danhSachHocPhanHocVuot,
    },
    {
      title: 'Danh sách học phần học lại',
      dataSource: props.danhSachHocPhanHocLai,
    },
    {
      title: 'Danh sách học phần học cải thiện',
      dataSource: props.danhSachHocPhanHocCaiThien,
    },
    {
      title: 'Danh sách học phần được miễn',
      dataSource: props.danhSachHocPhanMien,
    },
  ];

  useEffect(() => {
    getDotDangKyTinChiByKyHocModel(record?.id);
    getThongTinKyHocModel(record?.id);
    getPhieuDangKyTinChiByKyHocIdModel(record?.id);
    return () => {
      setDanhSachLopTinChi([]);
    };
  }, [record?.id]);

  useEffect(() => {
    getDSLopDaDangKyByIdDotModel();
    if (recordDotTinChi?.id) {
      getDanhSachHocPhanDangKyTinChiModel(recordDotTinChi?.id);
      getDSLopTinChiByIdDotAndIdMonHocModel(recordHocPhanCurrent?.idHocPhan);
    }
  }, [recordDotTinChi?.id]);

  const buildLichHoc = (lop: DangKyTinChi.LopTinChi) => {
    return lop?.lichHoc
      ?.sort((a, b) => moment(a.ngayHoc).valueOf() - moment(b.ngayHoc).valueOf())
      ?.map((item) => ({
        ...item,
        tuan: (
          moment(item.ngayGioBatDau).diff(moment(record?.thoi_gian_bat_dau), 'days') / 7
        )?.toFixed(0),
        thu: moment(item.ngayGioBatDau).format('dd'),
      }));
  };

  const danhSachLop: DangKyTinChi.LopTinChi[] = [];

  danhSachLopTinChi?.map((lop: DangKyTinChi.LopTinChi) => {
    danhSachLop.push({
      ...lop,
      lichHoc: buildLichHoc(lop),
    });
  });

  const danhSachLopDaDangKyFinal: DangKyTinChi.LopTinChi[] = [];
  danhSachLopDaDangKy?.map((lop: DangKyTinChi.LopTinChi) => {
    danhSachLopDaDangKyFinal.push(lop);
  });

  const onSelectLopTinChi = async (
    value: { target: { checked: boolean } },
    recordLopTinChi: DangKyTinChi.LopTinChi,
  ) => {
    if (value.target.checked) {
      setDanhSachLopDaDangKy([
        ...danhSachLopDaDangKyFinal?.filter(
          (item) =>
            item.idLop !== recordLopTinChi?.idLop && item?.hocPhanId !== recordLopTinChi?.hocPhanId,
        ),
        { ...recordLopTinChi },
      ]);
    } else {
      setDanhSachLopDaDangKy(
        danhSachLopDaDangKyFinal?.filter(
          (item) =>
            item.idLop !== recordLopTinChi.idLop && item?.hocPhanId !== recordLopTinChi?.hocPhanId,
        ),
      );
    }
  };

  const columnsLopTinChi: IColumn<DangKyTinChi.LopTinChi>[] = [
    {
      title: 'Đăng ký',
      dataIndex: 'soThuTuKyHoc',
      render: (val, recordLopTinChi) => {
        return (
          <Checkbox
            disabled={
              recordLopTinChi?.sinhVienIds?.length === recordLopTinChi?.siSoToiDa ||
              (recordLopTinChi?.isNhom &&
                recordLopTinChi?.sinhVienIds?.length === recordLopTinChi?.siSoToiDaNhom)
            }
            checked={
              danhSachLopDaDangKyFinal?.find(
                (item) =>
                  item.idLop === recordLopTinChi?.idLop && item.idNhom === recordLopTinChi?.idNhom,
              )?.idLop
                ? true
                : false
            }
            onChange={(value) => onSelectLopTinChi(value, recordLopTinChi)}
          />
        );
      },
      width: 100,
      align: 'center',
    },
    {
      title: 'Học phần',
      render: () => <div>{recordHocPhanCurrent?.tenMonHoc}</div>,
      align: 'center',
      // width: 200,
    },
    {
      title: 'Mã lớp',
      dataIndex: 'maLop',
      align: 'center',
      width: 120,
    },

    {
      title: 'Mã nhóm',
      dataIndex: 'maNhom',
      align: 'center',
      width: 120,
    },

    {
      title: 'Sỹ số lớp',
      dataIndex: 'siSoToiDa',
      align: 'center',
      width: 120,
      render: (value, recordLop) => (
        <div>
          {recordLop?.sinhVienIds?.length ?? 0}/{value}
        </div>
      ),
    },
    {
      title: 'Sỹ số nhóm',
      dataIndex: 'siSoToiDaNhom',
      align: 'center',
      width: 120,
      render: (value, recordLop) => {
        {
          return value ? (
            <div>
              {recordLop?.sinhVienIds?.length ?? 0}/{value}
            </div>
          ) : (
            <div />
          );
        }
      },
    },

    {
      title: 'Giảng viên',
      dataIndex: 'tenGiangVien',
      align: 'center',
      render: (val, recordLopTinChi) => (
        <div>{recordLopTinChi?.maGiangVien ? recordLopTinChi.tenGiangVien : ''}</div>
      ),
      // width: 200,
    },
    {
      title: 'Lịch học',
      dataIndex: 'lichHoc',
      align: 'center',
      render: (val: DangKyTinChi.LichHoc[]) => {
        if (!val) return <div>Chưa cập nhật</div>;
        handleLichHoc(val);
        return handleLichHoc(val)?.map((item: DangKyTinChi.LichHoc, index) => {
          return (
            <div style={{ textAlign: 'left' }} key={index}>
              <span>{item?.thu}</span>
              <Divider type="vertical" />
              <span>
                Tiết bắt đầu:{' '}
                {item?.tietBatDau?.toString().length === 1
                  ? `0${item?.tietBatDau}`
                  : item?.tietBatDau}
              </span>
              <Divider type="vertical" />
              <span>
                Tiết kết thúc:{' '}
                {item?.tietKetThuc?.toString()?.length === 1
                  ? `0${item?.tietKetThuc}`
                  : item?.tietKetThuc}
              </span>
              <Divider type="vertical" />
              <span>Tuần: {item.tuan}</span>
            </div>
          );
        });
      },
    },
  ];

  return (
    <div>
      {recordDotTinChi === null && (
        <div>
          <Result
            title="Chưa có đợt đăng ký cho kỳ này"
            // extra={<Button type="primary">Back Home</Button>}
          />
        </div>
      )}
      {recordDotTinChi?.id && (
        <div>
          <>
            <InfoDot
              type="dangkytinchi"
              ngayBatDau={recordDotTinChi.ngay_bat_dau_tin_chi}
              ngayKetThuc={recordDotTinChi.ngay_ket_thuc_tin_chi}
              trangThaiDuyet={recordPhieuDangKyTinChi?.trang_thai_sinh_ma_thanh_toan}
            />
            <Row>
              {checkTimeDangKy && (
                <>
                  <Col xs={24}>
                    {/* <Scrollbars style={{ height: '300px' }}> */}
                    <TableDanhSachHocPhan data={data} columns={columns} />
                    {/* </Scrollbars> */}
                  </Col>

                  {recordHocPhanCurrent?.idHocPhan && (
                    <Col span={24}>
                      <Table
                        loading={loading}
                        pagination={false}
                        title={() => <b>Danh sách lớp tín chỉ</b>}
                        dataSource={danhSachLop}
                        columns={columnsLopTinChi}
                      />
                    </Col>
                  )}
                </>
              )}
              <Col xs={24}>
                <TableDanhSachHocPhanDaChon
                  type="dangkytinchi"
                  checkTime={checkTimeDangKy}
                  danhSachHocPhanDaChon={danhSachLopDaDangKyFinal?.map((item, index) => {
                    return { ...item, index: index + 1 };
                  })}
                  tongSoTinChi={tongSoTinChi}
                  tongHocPhi={tongHocPhi}
                  columns={columnsLopDaChon}
                />
              </Col>
            </Row>
            <br />
          </>
        </div>
      )}
    </div>
  );
};

export default TinChi;

import LineChart from '@/components/Chart/Line';
import TableBaseStatic from '@/components/Table/Table';
import ThacMacDiemComponent from '@/pages/ThacMacDiem';
import { getInfoSinhVien } from '@/services/ant-design-pro/api';
import { sinhVienGetDiemTongKetHienTai } from '@/services/LopTinChi/ketquahoctap';
import type { LopTinChi } from '@/services/LopTinChi/typings';
import type { IColumn } from '@/utils/interfaces';
import { convertNumberScoreToAlphabet } from '@/utils/utils';
import { Card, Col, Row, Tabs, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import ChonHocKyKetQuaHocTap from './ChonHocKyKetQuaHocTap';
import GiaLapDiem from './GiaLapDiem';
import ModalChiTietDiemThanhPhan from './ModalChiTietDiemThanhPhan';

const { Text } = Typography;

const DiemThanhPhanSV = () => {
  const {
    sinhVienGetDiemThanhPhanByHocKyModel,
    danhSachDiemThanhPhanTheoKy,
    loading,
    setRecordDiemTongKet,
    danhSachDiemTongKet,
    sinhVienGetDiemTongKetModel,
  } = useModel('loptinchi');
  const [canhBao, setCanhBao] = useState<string | undefined>(undefined);
  const { record } = useModel('kyhoc');
  const [recordDiemThanhPhan, setRecordDiemThanhPhan] = useState<LopTinChi.DiemThanhPhan>();
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const handleApi = async () => {
      try {
        const res1 = getInfoSinhVien();
        const res = sinhVienGetDiemTongKetHienTai();
        Promise.all([res1, res]).then((values) => {
          switch (values[0].data?.data.nam_ctk) {
            case 1:
              if (values[1].data?.data.diem_tich_luy_thang_4 < 1.2) {
                setCanhBao(
                  'Bạn đang bị cảnh báo loại 1 do có điểm trung bình tích lũy (hệ 4) dưới 1.2',
                );
              }
              break;
            case 2:
              if (values[1].data?.data.diem_tich_luy_thang_4 < 1.4) {
                setCanhBao(
                  'Bạn đang bị cảnh báo loại 1 do có điểm trung bình tích lũy (hệ 4) dưới 1.4',
                );
              }
              break;
            case 3:
              if (values[1].data?.data.diem_tich_luy_thang_4 < 1.6) {
                setCanhBao(
                  'Bạn đang bị cảnh báo loại 1 do có điểm trung bình tích lũy (hệ 4) dưới 1.6',
                );
              }
              break;
            default:
              if (values[1].data?.data.diem_tich_luy_thang_4 < 1.8) {
                setCanhBao(
                  'Bạn đang bị cảnh báo loại 1 do có điểm trung bình tích lũy (hệ 4) dưới 1.8',
                );
              }
              break;
          }
        });
        sinhVienGetDiemTongKetModel().then((response: LopTinChi.DiemTheoKy[]) => {
          const filtered = response.filter(
            (el) => el.ky_hoc.is_ky_chinh && el.diem_tb_chung_hoc_ky_thang_4 < 3,
          );
          if (filtered.length > 0) {
            setCanhBao(
              'Bạn đang bị cảnh báo loại 1 do có điểm trung bình ở 1 học kì chính dưới 1.0',
            );
          }
        });
      } catch (error) {}
    };

    handleApi();
  }, []);

  // Change ky hoc id
  useEffect(() => {
    sinhVienGetDiemThanhPhanByHocKyModel(record?.id);
    if (record?.id) {
      setRecordDiemTongKet(
        danhSachDiemTongKet?.find((item) => item?.ky_nam_hoc_id?.[0] === record?.id),
      );
    }
  }, [record?.id]);

  const onCell = (rec: LopTinChi.DiemThanhPhan) => ({
    onClick: () => {
      setRecordDiemThanhPhan(rec);
      setModalVisible(true);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<LopTinChi.DiemThanhPhan>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      onCell,
    },
    {
      title: 'Tên học phần',
      dataIndex: 'ten_hoc_phan',
      width: 200,
      onCell,
    },
    {
      title: 'Số tín chỉ',
      dataIndex: 'so_tin_chi',
      align: 'center',
      width: 100,
      onCell,
    },
    // {
    //   title: 'Chuyên cần',
    //   dataIndex: 'diem_attendance',
    //   align: 'center',
    //   width: 100,
    // },
    // {
    //   title: 'Bài tập',
    //   dataIndex: 'diem_bai_tap',
    //   align: 'center',
    //   width: 100,
    // },
    // {
    //   title: 'Thực hành',
    //   dataIndex: 'diem_thi_nghiem',
    //   align: 'center',
    //   width: 100,
    // },
    // {
    //   title: 'Kiểm tra',
    //   dataIndex: 'diem_trung_binh_kiem_tra_tren_lop',
    //   align: 'center',
    //   width: 100,
    // },
    {
      title: 'Tổng kết (hệ 10)',
      dataIndex: 'diem_tong_ket',
      align: 'center',
      render: (val, r) => (
        <b style={r.diem_tong_ket < 4 ? { color: 'red' } : {}}>{r.is_danh_gia ? val : '--'}</b>
      ),
      width: 100,
      onCell,
    },
    {
      title: 'Tổng kết (hệ 4)',
      dataIndex: 'diem_tong_ket_thang_4',
      align: 'center',
      render: (val, recordDiem) => (
        <b
          style={
            recordDiem.is_danh_gia ? (recordDiem.diem_tong_ket < 4 ? { color: 'red' } : {}) : {}
          }
        >
          {recordDiem.is_danh_gia
            ? val
              ? val
              : convertNumberScoreToAlphabet(recordDiem?.diem_tong_ket ?? '')[1]
            : '--'}
        </b>
      ),
      width: 100,
      onCell,
    },
    {
      title: 'Tổng kết (dạng chữ)',
      dataIndex: 'diem_tong_ket_dang_chu',
      align: 'center',
      render: (val, recordDiem) => (
        <b
          style={
            recordDiem.is_danh_gia ? (recordDiem.diem_tong_ket < 4 ? { color: 'red' } : {}) : {}
          }
        >
          {recordDiem.is_danh_gia
            ? val
              ? val
              : convertNumberScoreToAlphabet(recordDiem?.diem_tong_ket ?? '')[0]
            : '--'}
        </b>
      ),
      width: 100,
      onCell,
    },
  ];

  return (
    <Row gutter={[8, 8]}>
      {/*<Col xs={24} lg={10}>*/}
      {/*  <Card title="Kết quả học tập" style={{ height: '100%' }}>*/}
      {/*    <ChonHocKyKetQuaHocTap />*/}
      {/*    /!* {canhBao && <Alert message="Cảnh báo" description={canhBao} type="warning" showIcon />} *!/*/}
      {/*  </Card>*/}
      {/*</Col>*/}
      {/*<Col xs={24} lg={14}>*/}
      {/*  <Card title="Điểm trung bình học kỳ qua từng kỳ học">*/}
      {/*    <LineChart*/}
      {/*      height={208}*/}
      {/*      xLabel="Kỳ"*/}
      {/*      yLabel="Điểm"*/}
      {/*      data={danhSachDiemTongKet?.map((item) => ({*/}
      {/*        x: `Kỳ ${item?.ky_hoc?.ten_ky_nam_hoc} (${item?.ky_hoc?.nam_hoc_id?.[1]})`,*/}
      {/*        y: item?.diem_tb_chung_hoc_ky_thang_4,*/}
      {/*      }))}*/}
      {/*    />*/}
      {/*  </Card>*/}
      {/*</Col>*/}
      <Col xs={24} lg={24}>
        <Card bodyStyle={{ paddingTop: 8 }}>
          <>
            <Tabs>
              <Tabs.TabPane tab="Điểm thành phần" key="1">
                <div style={{ marginBottom: '16px' }}>
                  <Text italic>
                    * Lưu ý: Những điểm &#34;--&#34; là do bạn chưa đánh giá giảng viên. Vui lòng
                    đánh giá để xem điểm!
                  </Text>
                </div>
                <TableBaseStatic
                  otherProps={{
                    loading: loading,
                    pagination: false,
                  }}
                  data={danhSachDiemThanhPhanTheoKy?.map((item, index) => ({
                    ...item,
                    index: index + 1,
                  }))}
                  columns={columns}
                />
              </Tabs.TabPane>
              <Tabs.TabPane tab="Thắc mắc điểm" key="2">
                <ThacMacDiemComponent />
              </Tabs.TabPane>
              <Tabs.TabPane tab="Giả lập điểm" key="3">
                <GiaLapDiem />
              </Tabs.TabPane>
            </Tabs>
          </>
        </Card>
      </Col>

      <ModalChiTietDiemThanhPhan
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        dsDiemThanhPhan={recordDiemThanhPhan && [recordDiemThanhPhan]}
      />
    </Row>
  );
};

export default DiemThanhPhanSV;

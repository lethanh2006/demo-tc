import type { LyLichKhoaHoc } from '@/services/LyLichKhoaHoc/typings';
import { thongKeSoLuongCongTrinhTheoLoai } from '@/services/ThongKeNCKH/thongkenckh';
import type { EKetQuaDuyet, ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import { fieldThongKeGeneral } from '@/utils/constants';
import { Col, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import ThongKeCongTrinh from './ThongKeCongTrinh';
import ThongKeNguoiKhaiBao from './ThongKeNguoiKhaiBao';

const ThongTinTongHop = () => {
  const { record: recordDot, getAllModel, danhSach, setRecord } = useModel('dotkhaibaokhcn');

  const { setLoading } = useModel('thongkenckh');

  const [danhSachCongTrinhTheoLoai, setDanhSachCongTrinhTheoLoai] = useState<
    { value: number; label: ELoaiCongTrinhKhoaHoc; type: EKetQuaDuyet }[]
  >([]);

  const [dataSoLuongCongTrinhTheoLoai, setDataSoLuongCongTrinhTheoLoai] = useState<
    { label: ELoaiCongTrinhKhoaHoc; value: number }[]
  >([]);

  const thongKeCongTrinhTheoLoai = async () => {
    if (!recordDot?._id) return;
    setLoading(true);
    const response = await thongKeSoLuongCongTrinhTheoLoai(recordDot._id);
    const data: { label: ELoaiCongTrinhKhoaHoc; type: EKetQuaDuyet; value: number }[] = [];
    setDataSoLuongCongTrinhTheoLoai(
      response?.data?.data?.map((item: LyLichKhoaHoc.ThongKeKhaiBao) => {
        Object.keys(item).map((key) => {
          if (fieldThongKeGeneral[key])
            data.push({
              label: item._id,
              value: item[key],
              type: fieldThongKeGeneral[key],
            });
        });
        const sum = Object.keys(fieldThongKeGeneral).reduce((prev, current) => {
          return prev + item?.[current] ?? 0;
        }, 0);
        return { label: item._id, value: isNaN(sum) ? 0 : sum };
      }),
    );
    setDanhSachCongTrinhTheoLoai(data);
    setLoading(false);
  };

  useEffect(() => {
    thongKeCongTrinhTheoLoai();
  }, [recordDot?._id]);

  useEffect(() => {
    getAllModel(true);
    return () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    };
  }, []);

  return (
    <>
      <div
        style={{
          textAlign: 'center',
          fontSize: 20,
          padding: '16px 24px',
          backgroundColor: '#fff',
          marginBottom: 16,
        }}
      >
        Thống kê nghiên cứu khoa học
        <Select
          value={recordDot?._id}
          onChange={(val) => {
            setRecord(danhSach?.find((item) => item._id === val));
          }}
          style={{ width: 250, marginLeft: 8, fontSize: 20 }}
          options={danhSach.map((item) => ({ label: item.tenDotKhaiBao, value: item._id }))}
        />
      </div>
      <Row>
        <Col xs={24}>
          <ThongKeNguoiKhaiBao />
        </Col>
      </Row>
      <br />
      <ThongKeCongTrinh
        dataCongTrinhTheoLoai={danhSachCongTrinhTheoLoai}
        dataSoLuongCongTrinhTheoLoai={dataSoLuongCongTrinhTheoLoai}
      />
    </>
  );
};

export default ThongTinTongHop;

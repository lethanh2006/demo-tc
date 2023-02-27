import { thongKeSoLuongNguoiKhaiBaoTheoDonVi } from '@/services/ThongKeNCKH/thongkenckh';
import { Card, Select, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import PieChart from './components/PieChart';

const ThongKeNguoiKhaiBao = () => {
  const [condition, setCondition] = useState<any>({});
  const { record: recordDot } = useModel('dotkhaibaokhcn');
  const { loading, setLoading } = useModel('thongkenckh');
  const { getAllDonViModel, danhSach } = useModel('donvi');
  const [danhSachNguoiKhaiBaoTheoDonVi, setDanhSachNguoiKhaiBaoTheoDonVi] = useState<
    { soLuong: number; donVi: string }[]
  >([]);

  const thongKeNguoiKhaiBaoTheoDonVi = async () => {
    if (!recordDot?._id) return;
    setLoading(true);
    const response = await thongKeSoLuongNguoiKhaiBaoTheoDonVi(recordDot._id, condition);
    const data = response?.data?.data ?? [];
    setDanhSachNguoiKhaiBaoTheoDonVi(
      condition?.maDonVi && data?.length === 1
        ? [
            { donVi: 'Đã khai báo', soLuong: data[0].soLuong, tongSo: data[0].tongSo },
            {
              donVi: 'Chưa khai báo',
              soLuong: data[0].tongSo - data[0].soLuong,
              tongSo: data[0].tongSo,
            },
          ]
        : data,
    );
    setLoading(false);
  };

  useEffect(() => {
    getAllDonViModel();
  }, []);

  useEffect(() => {
    thongKeNguoiKhaiBaoTheoDonVi();
  }, [recordDot?._id, condition]);

  return (
    <Spin spinning={loading}>
      <Card
        style={{ height: 640 }}
        title="Giảng viên/Cán bộ đã khai báo"
        bodyStyle={{ padding: 0 }}
      >
        <Select
          allowClear
          onChange={(val) => setCondition({ maDonVi: val })}
          style={{ width: 250, marginTop: 24, marginLeft: 24 }}
          placeholder="Tất cả các đơn vị"
          options={danhSach.map((item) => ({ label: item.ten_don_vi, value: item.ma_don_vi }))}
        />
        <PieChart
          ketQua={danhSachNguoiKhaiBaoTheoDonVi.filter((item) => item.donVi !== null)}
          tong={danhSachNguoiKhaiBaoTheoDonVi
            .filter((item) => item.donVi !== null)
            ?.reduce((pre, current) => pre + current?.soLuong, 0)}
        />
      </Card>
    </Spin>
  );
};

export default ThongKeNguoiKhaiBao;

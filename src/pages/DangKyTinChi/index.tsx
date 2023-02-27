import { Card, Select, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import TinChi from './components/DangKyTinChi';

const DangKyTinChi = () => {
  const {
    getAllKyHocSinhVienModel,
    danhSach,
    record,
    setRecord,
    loading: loadingKyHoc,
  } = useModel('kyhoc');
  const { recordHocPhan, setRecordDotTinChi, loading } = useModel('dangkytinchi');

  useEffect(() => {
    getAllKyHocSinhVienModel();
    return () => {
      setRecordDotTinChi(undefined);
    };
  }, []);

  const danhSachHocPhanKyNay: DangKyTinChi.MonHoc[] = recordHocPhan?.kyHienTai ?? [];
  const danhSachHocPhanHocVuot: DangKyTinChi.MonHoc[] = recordHocPhan?.hocVuot ?? [];
  const danhSachHocPhanHocCaiThien: DangKyTinChi.MonHoc[] = recordHocPhan?.hocCaiThien ?? [];
  const danhSachHocPhanHocLai: DangKyTinChi.MonHoc[] = recordHocPhan?.hocLai ?? [];
  const danhSachHocPhanMien: DangKyTinChi.MonHoc[] = recordHocPhan?.mien ?? [];
  const danhSachTatCaHocPhan = [
    ...danhSachHocPhanHocCaiThien,
    ...danhSachHocPhanHocLai,
    ...danhSachHocPhanKyNay,
    ...danhSachHocPhanHocVuot,
    ...danhSachHocPhanMien,
  ];
  const onChangeKyHoc = async (value: number) => {
    const kyHoc: KyHoc.Record | undefined = danhSach.find(
      (item: KyHoc.Record) => item.id === value,
    );
    setRecord(kyHoc);
  };
  return (
    <Card
      title={
        <>
          Đăng ký tín chỉ
          <Select
            placeholder="Chọn kỳ học"
            onChange={onChangeKyHoc}
            style={{ width: 205, marginLeft: 8 }}
            value={record?.id}
          >
            {danhSach?.map((item) => (
              <Select.Option key={item.id} value={item.id}>
                Kỳ {item.ten_ky_nam_hoc} năm học {item.nam_hoc_id[1]}{' '}
              </Select.Option>
            ))}
          </Select>
        </>
      }
    >
      <Spin spinning={loadingKyHoc || loading}>
        <TinChi
          danhSachHocPhanHocCaiThien={danhSachHocPhanHocCaiThien}
          danhSachHocPhanHocLai={danhSachHocPhanHocLai}
          danhSachHocPhanHocVuot={danhSachHocPhanHocVuot}
          danhSachHocPhanKyNay={danhSachHocPhanKyNay}
          danhSachTatCaHocPhan={danhSachTatCaHocPhan}
          danhSachHocPhanMien={danhSachHocPhanMien}
        />
      </Spin>
    </Card>
  );
};

export default DangKyTinChi;

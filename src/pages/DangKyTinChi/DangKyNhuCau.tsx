import { Card, Result, Select, Steps } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import DangKyNhuCau from './components/DangKyNhuCau';
import ThanhToanDangKyTinChi from './components/ThanhToan';

const DangKyTinChi = () => {
  const { Step } = Steps;

  const {
    getAllKyHocSinhVienModel,
    danhSach,
    record,
    setRecord,
    loading: loadingKyHoc,
  } = useModel('kyhoc');
  const {
    getDanhSachHocPhanDangKyModel,
    current,
    setCurrent,
    recordHocPhan,
    recordPhieuDangKy,
    recordDotNhuCau,
    setRecordDotNhuCau,
  } = useModel('dangkytinchi');

  useEffect(() => {
    getAllKyHocSinhVienModel();
    return () => {
      setCurrent(0);
      setRecordDotNhuCau(undefined);
    };
  }, []);

  useEffect(() => {
    if (record?.id) getDanhSachHocPhanDangKyModel(record?.id);
  }, [record?.id]);

  useEffect(() => {
    if (recordPhieuDangKy?.phieuDangKy?.trang_thai_thanh_toan === true) setCurrent(1);
  }, [recordPhieuDangKy?.phieuDangKy.id]);

  const danhSachHocPhanKyNay: DangKyTinChi.MonHoc[] = recordHocPhan?.kyHienTai ?? [];
  const danhSachHocPhanHocVuot: DangKyTinChi.MonHoc[] = recordHocPhan?.hocVuot ?? [];
  const danhSachHocPhanHocCaiThien: DangKyTinChi.MonHoc[] = recordHocPhan?.hocCaiThien ?? [];
  const danhSachHocPhanHocLai: DangKyTinChi.MonHoc[] = recordHocPhan?.hocLai ?? [];
  const danhSachHocPhanMien: DangKyTinChi.MonHoc[] = recordHocPhan?.mien ?? [];
  const onChangeKyHoc = async (value: number) => {
    const kyHoc: KyHoc.Record | undefined = danhSach.find(
      (item: KyHoc.Record) => item.id === value,
    );
    setRecord(kyHoc);
  };
  return (
    <Card
      loading={loadingKyHoc}
      title={
        <>
          Đăng ký nhu cầu học phần
          <Select
            // disabled={current === 1}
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
      {recordDotNhuCau?.ap_dung_thanh_toan_truc_tuyen &&
        recordPhieuDangKy?.phieuDangKy?.trang_thai_phe_duyet === true && (
          <Steps responsive current={current} onChange={(cur: number) => setCurrent(cur)}>
            <Step title="Bước 1: Đăng ký nhu cầu học phần" />
            <Step title="Bước 2: Thanh toán" />
          </Steps>
        )}
      <br />
      {current === 0 && (
        <DangKyNhuCau
          danhSachHocPhanHocCaiThien={danhSachHocPhanHocCaiThien}
          danhSachHocPhanHocLai={danhSachHocPhanHocLai}
          danhSachHocPhanHocVuot={danhSachHocPhanHocVuot}
          danhSachHocPhanKyNay={danhSachHocPhanKyNay}
          danhSachTatCaHocPhan={[
            ...danhSachHocPhanHocCaiThien,
            ...danhSachHocPhanHocLai,
            ...danhSachHocPhanKyNay,
            ...danhSachHocPhanMien,
            ...danhSachHocPhanHocVuot,
          ]}
          danhSachHocPhanMien={danhSachHocPhanMien}
        />
      )}
      {current === 1 &&
        recordDotNhuCau?.ap_dung_thanh_toan_truc_tuyen &&
        recordPhieuDangKy?.phieuDangKy?.trang_thai_phe_duyet === true && (
          <>
            {recordPhieuDangKy?.phieuDangKy?.id ? (
              <ThanhToanDangKyTinChi />
            ) : (
              <div>
                <Result title="Bạn chưa thực hiện đăng ký nhu cầu học phần" />
              </div>
            )}
          </>
        )}
    </Card>
  );
};

export default DangKyTinChi;

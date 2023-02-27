import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form, Tabs } from 'antd';
import { useModel } from 'umi';
import ThongTinChung from '../../DangKyDeTai/components/ThongTinChung';
import ThongTinThucHienDeTai from '../../DangKyDeTai/components/ThongTinThucHienDeTai';
import ThongTinXetDuyetDeCuong from '../../DangKyDeTai/components/ThongTinXetDuyetDeCuong';
import ThongTinXetDuyetDeTai from '../../DangKyDeTai/components/ThongTinXetDuyetDeTai';
import FormXetDuyetNghiemThu from './ContentFormXetDuyetNghiemThu';

const FormNghiemThu = (props: { type: 'HOI_DONG' | 'SAU_HOI_DONG'; getData?: any }) => {
  const [form] = Form.useForm();
  const {
    record,
    loading,
    setVisibleForm,
    chuyenVienNghiemThuDeTaiSauHoiDongModel,

    chuyenVienPutNghiemThuModel,
  } = useModel('detaikhcn');
  const { danhSachDeTai, setDanhSachDeTai } = useModel('hoidongkhcn');
  return (
    <Card bodyStyle={{ paddingTop: 4 }} title={'Xét duyệt đề cương'}>
      <Form
        form={form}
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          const sanPhamUrl: string[] = await uploadMultiFile(values?.fileSanPham?.fileList ?? []);
          const banGiaiTrinhUrl: string[] = await uploadMultiFile(
            values?.fileBanGiaiTrinh?.fileList ?? [],
          );
          if (props.type === 'HOI_DONG') {
            const payload = {
              ...record,
              xetDuyetKhcnTemp: {
                deTaiId: record?._id,
                ketQuaNghiemThu: {
                  ...values,
                  sanPhamUrl,
                  banGiaiTrinhUrl,
                  fileSanPham: undefined,
                  fileBanGiaiTrinh: undefined,
                },
                ngayDuyet: new Date().toISOString(),
              },
            } as DeTaiKHCN.Record;
            const listDeTaiTemp = [...danhSachDeTai];
            listDeTaiTemp.splice(record?.index ? record.index : 0, 1, payload);
            setDanhSachDeTai(listDeTaiTemp);
          } else {
            if (record) {
              await chuyenVienPutNghiemThuModel(record?._id ?? '', {
                nghiemThuKhcn: {
                  ...values,
                  trangThaiNghiemThu: undefined,
                  comment: undefined,
                  fileSanPham: undefined,
                  fileBanGiaiTrinh: undefined,
                  sanPhamUrl,
                  banGiaiTrinhUrl,
                },
              });
              chuyenVienNghiemThuDeTaiSauHoiDongModel(record?._id ?? '', values, props?.getData);
            }
          }
          setVisibleForm(false);
        }}
      >
        <Tabs defaultActiveKey={EPhaseDeTaiKHCN.NGHIEM_THU}>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.DANG_KY} key={EPhaseDeTaiKHCN.DANG_KY}>
            <ThongTinChung
              fieldNameTrangThai="trangThaiDangKy"
              fieldNameObj="dangKyKhcn"
              fieldNameKhoa="lock"
              record={record}
            />
          </Tabs.TabPane>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.XET_DUYET} key={EPhaseDeTaiKHCN.XET_DUYET}>
            {record && <ThongTinXetDuyetDeTai record={record} />}
          </Tabs.TabPane>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.DE_CUONG} key={EPhaseDeTaiKHCN.DE_CUONG}>
            {record && <ThongTinXetDuyetDeCuong record={record} />}
          </Tabs.TabPane>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.THUC_HIEN} key={EPhaseDeTaiKHCN.THUC_HIEN}>
            {record && <ThongTinThucHienDeTai />}
          </Tabs.TabPane>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.NGHIEM_THU} key={EPhaseDeTaiKHCN.NGHIEM_THU}>
            <h3>Thông tin nghiệm thu</h3>
            {record && <ThongTinThucHienDeTai />}
            <h3>Thông tin xét duyệt sản phẩm nghiệm thu</h3>
            <FormXetDuyetNghiemThu />
          </Tabs.TabPane>
        </Tabs>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {props.type === 'HOI_DONG' ? 'OK' : 'Lưu'}
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormNghiemThu;

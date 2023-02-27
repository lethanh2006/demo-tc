import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { toISOString, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form, Tabs } from 'antd';
import { useModel } from 'umi';
import ThongTinChung from '../../DangKyDeTai/components/ThongTinChung';
import ContentFormDangKyDeTai from './ContentFormDangKyDeTai';
import ContentFormXetDuyetDeTaiSauHoiDong from './ContentFormXetDuyetDeTaiSauHoiDong';

const FormXetDuyetDeTaiSauHoiDong = (props: { getData?: any }) => {
  const [form] = Form.useForm();
  const {
    record,
    loading,
    setVisibleForm,
    danhSachCongTacVien,
    danhSachNoiDungNghienCuu,
    putModel,
    chuyenVienTiepNhanDeTaiSauHoiDongModel,
  } = useModel('detaikhcn');

  return (
    <Card bodyStyle={{ paddingTop: 4 }} title={'Xét duyệt đề cương'}>
      <Form
        form={form}
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          values.dangKyKhcn.thoiGianThucHienBatDau = toISOString(values.thoiGianThucHien[0]);
          values.dangKyKhcn.thoiGianThucHienKetThuc = toISOString(values.thoiGianThucHien[1]);
          values.dangKyKhcn.danhSachCTV = danhSachCongTacVien;
          const attachmentUrl = await uploadMultiFile(values?.attachmentUrl?.fileList ?? []);
          const urlDeXuat = await uploadMultiFile(values?.urlDeXuat?.fileList ?? []);

          const payload = {
            ...values,
            urlDeXuat: undefined,
            dangKyKhcn: {
              ...values.dangKyKhcn,
              mucTieuDeTai: values.dangKyKhcn.mucTieuDeTai.text,
              noiDungDeTai: values.dangKyKhcn.noiDungDeTai.text,
              ketQuaDeTai: values.dangKyKhcn.ketQuaDeTai.text,
              tinhCanThietVaMoi: values.dangKyKhcn?.tinhCanThietVaMoi?.text,
              noiDungNghienCuu: danhSachNoiDungNghienCuu,
              chuTriDeTai: {
                ...(values?.dangKyKhcn?.chuTriDeTai ?? {}),
                ten: values?.chuTriDeTai?.ten,
                maDinhDanh: values?.chuTriDeTai?.maDinhDanh,
              },
              attachmentUrl: attachmentUrl?.[0],
              urlDeXuat: urlDeXuat?.[0],
            },
            loaiChuTri: undefined,
            thoiGianThucHien: undefined,
            ngayDangKy: undefined,
            nguoiDangKy: undefined,
            comment: undefined,
            trangThaiDangKy: undefined,
            attachmentUrl: undefined,
          };
          await putModel(record?._id ?? '', payload, undefined, true);
          chuyenVienTiepNhanDeTaiSauHoiDongModel(record?._id ?? '', values, props?.getData);
          setVisibleForm(false);
        }}
      >
        <Tabs defaultActiveKey={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.DANG_KY} key={EPhaseDeTaiKHCN.DANG_KY}>
            <ThongTinChung
              fieldNameTrangThai="trangThaiDangKy"
              fieldNameObj="dangKyKhcn"
              fieldNameKhoa="lock"
              record={record}
            />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}
            key={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}
          >
            <h3>Thông tin đề tài</h3>
            {record && <ContentFormDangKyDeTai form={form} />}
            <h3>Thông tin xét duyệt đề tài</h3>
            <ContentFormXetDuyetDeTaiSauHoiDong />
          </Tabs.TabPane>
        </Tabs>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {'Lưu'}
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormXetDuyetDeTaiSauHoiDong;

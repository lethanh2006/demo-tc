import { EPhaseDeTaiKHCN, ETrangThaiNopDeCuong } from '@/utils/constants';
import { Button, Card, Form, Tabs } from 'antd';
import { useModel } from 'umi';
import ThongTinChung from '../../DangKyDeTai/components/ThongTinChung';
import ThongTinXetDuyetDeTai from '../../DangKyDeTai/components/ThongTinXetDuyetDeTai';
import ContentFormNopDeCuong from './ContentFormNopDeCuong';
import ContentFormTiepNhanDeCuong from './ContentFormTiepNhanDeCuong';

const FormTiepNhanDeCuong = (props: { getData?: any }) => {
  const [form] = Form.useForm();
  const {
    record,
    loading,
    setVisibleForm,
    danhSachTimelineDeCuong,
    danhSachSanPhamDeCuong,
    danhSachDuToanKinhPhi,
    chuyenVienTiepNhanDeCuongModel,
    chuyenVienPutDeCuongModel,
  } = useModel('detaikhcn');
  return (
    <Card bodyStyle={{ paddingTop: 4 }} title={'Xét duyệt đề cương'}>
      <Form
        form={form}
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          if (record) {
            await chuyenVienPutDeCuongModel(record?._id ?? '', {
              deCuongKhcn: {
                ...values,
                trangThaiDeCuong: undefined,
                comment: undefined,
                timeline: danhSachTimelineDeCuong,
                sanPhamDeCuong: danhSachSanPhamDeCuong,
                duToanKinhPhi: danhSachDuToanKinhPhi,
                soLuocTinhHinhNghienCuuTrongNuoc: values.soLuocTinhHinhNghienCuuTrongNuoc.text,
                soLuocTinhHinhNghienCuuNgoaiNuoc: values.soLuocTinhHinhNghienCuuNgoaiNuoc.text,
                nhuCauThucTeKhaNangApDung: values.nhuCauThucTeKhaNangApDung.text,
              },
            });
            chuyenVienTiepNhanDeCuongModel(
              record?._id ?? '',
              record?.trangThaiNopDeCuong === ETrangThaiNopDeCuong.CHUA_TIEP_NHAN
                ? 'moi'
                : 'chinh-sua',
              {
                trangThaiNopDeCuong: values?.trangThaiNopDeCuong,
                comment: values?.commentNopDeCuong,
              },
              props.getData,
            );
          }
          setVisibleForm(false);
        }}
      >
        <Tabs defaultActiveKey={EPhaseDeTaiKHCN.NOP_DE_CUONG}>
          <Tabs.TabPane tab="Đăng ký" key={EPhaseDeTaiKHCN.DANG_KY}>
            <ThongTinChung
              fieldNameTrangThai="trangThaiDangKy"
              fieldNameObj="dangKyKhcn"
              fieldNameKhoa="lock"
              record={record}
            />
          </Tabs.TabPane>
          <Tabs.TabPane tab="Xét duyệt đăng ký" key={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}>
            {record && <ThongTinXetDuyetDeTai record={record} />}
          </Tabs.TabPane>
          <Tabs.TabPane tab="Nộp đề cương" key={EPhaseDeTaiKHCN.NOP_DE_CUONG}>
            <h3>Thông tin đề cương</h3>
            {record && <ContentFormNopDeCuong record={record} />}
            <h3>Thông tin tiếp nhận đề cương</h3>
            <ContentFormTiepNhanDeCuong />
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

export default FormTiepNhanDeCuong;

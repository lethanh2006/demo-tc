import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { Button, Card, Form, Tabs } from 'antd';
import { useModel } from 'umi';
import ThongTinChung from '../../DangKyDeTai/components/ThongTinChung';
import ThongTinNopDeCuong from '../../DangKyDeTai/components/ThongTinNopDeCuong';
import ThongTinXetDuyetDeTai from '../../DangKyDeTai/components/ThongTinXetDuyetDeTai';
import ContentFormNopDeCuong from './ContentFormNopDeCuong';
import ContentFormXetDuyetDeCuong from './ContentFormXetDuyetDeCuong';

const FormXetDuyetDeCuongSauHoiDong = (props: { getData?: any }) => {
  const [form] = Form.useForm();
  const {
    record,
    loading,
    setVisibleForm,
    danhSachTimelineDeCuong,
    danhSachSanPhamDeCuong,
    danhSachDuToanKinhPhi,
    chuyenVienTiepNhanDeCuongSauHoiDongModel,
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
            chuyenVienTiepNhanDeCuongSauHoiDongModel(record?._id ?? '', values, props?.getData);
          }

          setVisibleForm(false);
        }}
      >
        <Tabs defaultActiveKey={EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG}>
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
            {record && <ThongTinXetDuyetDeTai record={record} />}
          </Tabs.TabPane>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.NOP_DE_CUONG} key={EPhaseDeTaiKHCN.NOP_DE_CUONG}>
            {record && <ThongTinNopDeCuong record={record} />}
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG}
            key={EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG}
          >
            <h3>Thông tin đề cương</h3>
            {record && <ContentFormNopDeCuong record={record} />}
            <h3>Thông tin xét duyệt đề cương</h3>
            <ContentFormXetDuyetDeCuong />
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

export default FormXetDuyetDeCuongSauHoiDong;

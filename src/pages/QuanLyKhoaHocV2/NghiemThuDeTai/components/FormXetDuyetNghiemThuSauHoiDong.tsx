import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form, Tabs } from 'antd';
import { useModel } from 'umi';
import ThongTinChung from '../../DangKyDeTai/components/ThongTinChung';
import ThongTinNopDeCuong from '../../DangKyDeTai/components/ThongTinNopDeCuong';
import ThongTinThucHienDeTai from '../../DangKyDeTai/components/ThongTinThucHienDeTai';
import ThongTinXetDuyetDeCuong from '../../DangKyDeTai/components/ThongTinXetDuyetDeCuong';
import ThongTinXetDuyetDeTai from '../../DangKyDeTai/components/ThongTinXetDuyetDeTai';
import ContentFormXetDuyetNghiemThu from '../../NghiemThuDeTai/components/ContentFormXetDuyetNghiemThu';
import ContentFormThucHienDeTai from '../../ThucHienDeTai/components/ContentFormThucHienDeTai';

const FormXetDuyetNghiemThuSauHoiDong = (props: { getData: any }) => {
  const [form] = Form.useForm();
  const {
    record,
    loading,
    setVisibleForm,
    danhSachTimelineDeCuong,
    danhSachSanPhamDeCuong,
    setLoading,
    chuyenVienPutNghiemThuModel,
    chuyenVienNghiemThuDeTaiSauHoiDongModel,
  } = useModel('detaikhcn');

  return (
    <Card bodyStyle={{ paddingTop: 4 }} title={'Xét duyệt đề cương'}>
      <Form
        form={form}
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          try {
            setLoading(true);
            let index = 0;
            for (const item of values?.timelineUrl ?? []) {
              if (item?.fileList) {
                const urlMinhChungTimeline = await uploadMultiFile(item?.fileList ?? []);
                danhSachTimelineDeCuong[index].sanPhamUrl = urlMinhChungTimeline;
              }
              index += 1;
            }
            index = 0;
            for (const item of values?.sanPhamUrl ?? []) {
              if (item?.fileList) {
                const urlMinhChungSanPham = await uploadMultiFile(item?.fileList ?? []);
                danhSachSanPhamDeCuong[index].sanPhamUrl = urlMinhChungSanPham;
              }
              index += 1;
            }
          } catch (err) {
            setLoading(false);
          }
          const payload: any = {
            deCuongKhcn: {
              ...record?.deCuongKhcn,
              timeline: danhSachTimelineDeCuong,
              sanPhamDeCuong: danhSachSanPhamDeCuong,
            },
          };
          await chuyenVienPutNghiemThuModel(record?._id ?? '', payload, props?.getData);
          chuyenVienNghiemThuDeTaiSauHoiDongModel(record?._id ?? '', values, props?.getData);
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
            {record && <ThongTinXetDuyetDeCuong record={record} />}
          </Tabs.TabPane>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.THUC_HIEN} key={EPhaseDeTaiKHCN.THUC_HIEN}>
            {record && <ThongTinThucHienDeTai record={record} />}
          </Tabs.TabPane>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.NGHIEM_THU} key={EPhaseDeTaiKHCN.NGHIEM_THU}>
            <h3>Thông tin nghiệm thu</h3>
            {record && <ContentFormThucHienDeTai />}
            <h3>Thông tin xét duyệt nghiệm thu</h3>
            <ContentFormXetDuyetNghiemThu />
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

export default FormXetDuyetNghiemThuSauHoiDong;

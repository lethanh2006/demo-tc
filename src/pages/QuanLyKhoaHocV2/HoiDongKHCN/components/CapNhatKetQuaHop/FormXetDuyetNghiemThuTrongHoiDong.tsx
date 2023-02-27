import ThongTinChung from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ThongTinChung';
import ThongTinNopDeCuong from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ThongTinNopDeCuong';
import ThongTinThucHienDeTai from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ThongTinThucHienDeTai';
import ThongTinXetDuyetDeCuong from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ThongTinXetDuyetDeCuong';
import ThongTinXetDuyetDeTai from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ThongTinXetDuyetDeTai';
import ContentFormXetDuyetNghiemThu from '@/pages/QuanLyKhoaHocV2/NghiemThuDeTai/components/ContentFormXetDuyetNghiemThu';
import ContentFormThucHienDeTai from '@/pages/QuanLyKhoaHocV2/ThucHienDeTai/components/ContentFormThucHienDeTai';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form, Tabs } from 'antd';
import { useModel } from 'umi';

const FormXetDuyetNghiemThuTrongHoiDong = () => {
  const [form] = Form.useForm();
  const {
    record,
    loading,
    setVisibleForm,
    danhSachTimelineDeCuong,
    danhSachSanPhamDeCuong,
    setLoading,
  } = useModel('detaikhcn');

  const { danhSachDeTai, setDanhSachDeTai } = useModel('hoidongkhcn');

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
            setLoading(false);
          } catch (err) {
            setLoading(false);
          }

          const payload = {
            ...record,
            xetDuyetKhcnTemp: {
              deTaiId: record?._id,
              ketQuaDeCuong: {
                timeline: danhSachTimelineDeCuong,
                sanPhamDeCuong: danhSachSanPhamDeCuong,
              },
              ketQuaNghiemThu: {
                comment: values?.comment,
              },
              trangThaiNghiemThu: values?.trangThaiNghiemThu,
              ngayDuyet: new Date().toISOString(),
            },
          } as DeTaiKHCN.Record;
          const listDeTaiTemp: any = [...danhSachDeTai];
          listDeTaiTemp.splice(record?.index ? record.index : 0, 1, payload);
          setDanhSachDeTai(listDeTaiTemp);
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

export default FormXetDuyetNghiemThuTrongHoiDong;

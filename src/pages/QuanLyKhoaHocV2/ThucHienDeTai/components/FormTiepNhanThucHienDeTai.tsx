import { EPhaseDeTaiKHCN, ETrangThaiThucHien } from '@/utils/constants';
import { uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form, Tabs } from 'antd';
import { useModel } from 'umi';
import ThongTinChung from '../../DangKyDeTai/components/ThongTinChung';
import ThongTinNopDeCuong from '../../DangKyDeTai/components/ThongTinNopDeCuong';
import ThongTinXetDuyetDeCuong from '../../DangKyDeTai/components/ThongTinXetDuyetDeCuong';
import ThongTinXetDuyetDeTai from '../../DangKyDeTai/components/ThongTinXetDuyetDeTai';
import ContentFormThucHienDeTai from './ContentFormThucHienDeTai';
import ContentFormTiepNhanThucHien from './ContentFormTiepNhanThucHien';

const FormTiepNhanThucHienDeTai = (props: { getData?: any }) => {
  const [form] = Form.useForm();
  const {
    record,
    loading,
    setVisibleForm,
    danhSachTimelineDeCuong,
    danhSachSanPhamDeCuong,
    chuyenVienPutNghiemThuModel,
    setLoading,
    chuyenVienTiepNhanThucHienModel,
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
              // duToanKinhPhi: danhSachDuToanKinhPhi,
            },
          };

          await chuyenVienPutNghiemThuModel(record?._id ?? '', payload);
          chuyenVienTiepNhanThucHienModel(
            record?._id ?? '',
            record?.trangThaiThucHien === ETrangThaiThucHien.CHUA_TIEP_NHAN ? 'moi' : 'chinh-sua',
            {
              trangThaiThucHien: values?.trangThaiThucHien,
              comment: values?.comment,
            },
            props.getData,
          );

          setVisibleForm(false);
        }}
      >
        <Tabs defaultActiveKey={EPhaseDeTaiKHCN.THUC_HIEN}>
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
            <h3>Thông tin minh chứng quá trình thực hiện đề tài</h3>
            {record && <ContentFormThucHienDeTai />}
            <h3>Thông tin xét duyệt đề xuất nghiệm thu</h3>
            {record && <ContentFormTiepNhanThucHien record={record} />}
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

export default FormTiepNhanThucHienDeTai;

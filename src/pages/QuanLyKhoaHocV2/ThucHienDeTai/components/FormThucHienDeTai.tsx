import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form } from 'antd';
import { useModel } from 'umi';
import ContentFormThucHienDeTai from './ContentFormThucHienDeTai';

const FormThucHienDeTai = (props: { getData: any; phase: EPhaseDeTaiKHCN }) => {
  const [form] = Form.useForm();
  const {
    setVisibleFormThucHienDeTai,
    record,
    loading,
    canBoGiangVienUpdateDeCuongModel,
    danhSachSanPhamDeCuong,
    danhSachTimelineDeCuong,
    chuyenVienPutNghiemThuModel,
    setLoading,
    canBoGiangVienUpdateNghiemThuModel,
  } = useModel('detaikhcn');

  return (
    <Card title="Cập nhật quá trình thực hiện đề tài">
      <Form
        scrollToFirstError
        labelCol={{ span: 24 }}
        form={form}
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
          if (props.phase === EPhaseDeTaiKHCN.DANG_KY) {
            if (record?.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NGHIEM_THU) {
              await canBoGiangVienUpdateNghiemThuModel(record?._id ?? '', payload, props.getData);
            } else canBoGiangVienUpdateDeCuongModel(record?._id ?? '', payload, props.getData);
          } else {
            await chuyenVienPutNghiemThuModel(record?._id ?? '', payload, props?.getData);
          }
          setVisibleFormThucHienDeTai(false);
        }}
      >
        <ContentFormThucHienDeTai />
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button loading={loading} onClick={() => setVisibleFormThucHienDeTai(false)}>
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormThucHienDeTai;

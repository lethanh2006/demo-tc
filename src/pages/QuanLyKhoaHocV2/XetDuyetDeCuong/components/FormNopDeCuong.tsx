import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { Button, Card, Form } from 'antd';
import { useModel } from 'umi';
import ContentFormNopDeCuong from './ContentFormNopDeCuong';

const FormNopDeCuong = (props: { getData: any; phase: EPhaseDeTaiKHCN }) => {
  const [form] = Form.useForm();
  const {
    setVisibleFormDeCuong,
    record,
    loading,
    canBoGiangVienUpdateDeCuongModel,
    danhSachSanPhamDeCuong,
    danhSachTimelineDeCuong,
    danhSachDuToanKinhPhi,
    chuyenVienPutDeCuongModel,
  } = useModel('detaikhcn');

  return (
    <Card title="Đề cương">
      <Form
        scrollToFirstError
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const payload = {
            deCuongKhcn: {
              ...record?.deCuongKhcn,
              ...values,
              soLuocTinhHinhNghienCuuTrongNuoc: values.soLuocTinhHinhNghienCuuTrongNuoc.text,
              soLuocTinhHinhNghienCuuNgoaiNuoc: values.soLuocTinhHinhNghienCuuNgoaiNuoc.text,
              nhuCauThucTeKhaNangApDung: values.nhuCauThucTeKhaNangApDung.text,
              timeline: danhSachTimelineDeCuong,
              sanPhamDeCuong: danhSachSanPhamDeCuong,
              duToanKinhPhi: danhSachDuToanKinhPhi,
            },
          };
          if (props.phase === EPhaseDeTaiKHCN.DANG_KY)
            canBoGiangVienUpdateDeCuongModel(record?._id ?? '', payload, props.getData);
          else {
            if (record) chuyenVienPutDeCuongModel(record?._id ?? '', payload, props?.getData);
          }
        }}
      >
        {record && <ContentFormNopDeCuong record={record} />}
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button loading={loading} onClick={() => setVisibleFormDeCuong(false)}>
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormNopDeCuong;

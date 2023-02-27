import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { Button, Card, Form, message } from 'antd';
import { useModel } from 'umi';
import TableKetQuaSauNghiemThu from './TableKetQuaSauNghiemThu';

const FormSauNghiemThu = (props: { getData: any; phase: EPhaseDeTaiKHCN }) => {
  const [form] = Form.useForm();
  const {
    setVisibleFormSauNghiemThu,
    record,
    loading,
    giangVienNopKetQuaSauNghiemThuModel,
    canBoNopKetQuaSauNghiemThuModel,
    danhSachKetQuaSauNghiemThu,
  } = useModel('detaikhcn');

  return (
    <Card title="Sau nghiệm thu">
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const payload: any = {
            ketQua: danhSachKetQuaSauNghiemThu,
          };
          if (props.phase === EPhaseDeTaiKHCN.DANG_KY)
            giangVienNopKetQuaSauNghiemThuModel(record?._id ?? '', payload, props.getData);
          else {
            if (record) canBoNopKetQuaSauNghiemThuModel(record?._id ?? '', payload, props?.getData);
          }
        }}
      >
        <TableKetQuaSauNghiemThu mode="edit" />

        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button
            size="small"
            loading={loading}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            Lưu
          </Button>

          <Button size="small" loading={loading} onClick={() => setVisibleFormSauNghiemThu(false)}>
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormSauNghiemThu;

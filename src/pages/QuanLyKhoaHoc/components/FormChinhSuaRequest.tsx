import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { calculateTitleAndListVaiTro } from '@/utils/utils';
import { Button, Card, Form, message } from 'antd';
import { useModel } from 'umi';
import TableThanhVien from './TableThanhVien';

const FormChinhSuaRequest = (props: { getData: any }) => {
  const [form] = Form.useForm();
  const { recordCongTrinh, putQuanLyKhoaHocModel, danhSachThanhVien, loading, setLoading } =
    useModel('khaibaonckh');
  const { setVisibleForm, record } = useModel('requestthanhvien');
  const { title, listVaiTro } = calculateTitleAndListVaiTro(record);
  return (
    <Card title="Chỉnh sửa">
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async () => {
          const danhSachThanhVienTemp: any = danhSachThanhVien?.map(
            (item: KhaiBaoNCKH.ThanhVien) => ({
              ...item,
              nguoiKhaiBao: item?.nguoiKhaiBao?._id,
            }),
          );
          if (recordCongTrinh) {
            try {
              await putQuanLyKhoaHocModel(recordCongTrinh?._id ?? '', {
                ...recordCongTrinh,
                danhSachThanhVien: danhSachThanhVienTemp,
              });
              message.success('Lưu thành công');
              setLoading(false);
              setVisibleForm(false);
              props.getData();
            } catch (err) {
              setLoading(false);
            }
          }
        }}
      >
        <Form.Item label={title}>
          {record && (
            <TableThanhVien mode="edit" type={record?.danhMucNCKH} listVaiTro={listVaiTro} />
          )}
        </Form.Item>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleForm(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormChinhSuaRequest;

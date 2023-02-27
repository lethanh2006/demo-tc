import { uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form } from 'antd';
import { useModel } from 'umi';
import ContentFormNopNghiemThu from './ContentFormNghiemThuDeTai';

const FormNopNghiemThu = (props: {
  getData: any;
  type: 'DANG_KY' | 'TIEP_NHAN' | 'XET_DUYET' | 'DE_CUONG' | 'NGHIEM_THU' | 'THUC_HIEN';
}) => {
  const [form] = Form.useForm();
  const {
    setVisibleFormNghiemThu,
    record,
    loading,
    canBoGiangVienUpdateNghiemThuModel,
    chuyenVienPutNghiemThuModel,
  } = useModel('detaikhcn');

  return (
    <Card title="Nghiệm thu">
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const sanPhamUrl: string[] = await uploadMultiFile(values?.fileSanPham?.fileList ?? []);
          const banGiaiTrinhUrl: string[] = await uploadMultiFile(
            values?.fileBanGiaiTrinh?.fileList ?? [],
          );
          const payload: any = {
            nghiemThuKhcn: {
              ...record?.nghiemThuKhcn,
              sanPhamUrl,
              banGiaiTrinhUrl,
              fileSanPham: undefined,
              fileBanGiaiTrinh: undefined,
            },
          };
          if (props.type === 'DANG_KY')
            canBoGiangVienUpdateNghiemThuModel(record?._id ?? '', payload, props.getData);
          else {
            if (record) chuyenVienPutNghiemThuModel(record?._id ?? '', payload, props?.getData);
          }
        }}
      >
        {record && <ContentFormNopNghiemThu record={record} />}
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button loading={loading} onClick={() => setVisibleFormNghiemThu(false)}>
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormNopNghiemThu;

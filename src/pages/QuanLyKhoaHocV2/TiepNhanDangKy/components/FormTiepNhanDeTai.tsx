import { ETrangThaiDangKy } from '@/utils/constants';
import { toISOString, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form } from 'antd';
import { useModel } from 'umi';
import ContentFormDangKyDeTai from './ContentFormDangKyDeTai';
import ContentFormTiepNhanDeTai from './ContentFormTiepNhanDeTai';

const FormTiepNhanDeTai = (props: { getData: any }) => {
  const [form] = Form.useForm();

  const {
    setLoading,
    danhSachCongTacVien,
    danhSachNoiDungNghienCuu,
    record,
    chuyenVienTiepNhanDeTaiModel,
    putModel,
    setVisibleForm,
    loading,
  } = useModel('detaikhcn');
  const { record: recordUser } = useModel('user');

  const handleTiepNhanDeTai = async (values: any) => {
    values.dangKyKhcn.thoiGianThucHienBatDau = toISOString(values.thoiGianThucHien[0]);
    values.dangKyKhcn.thoiGianThucHienKetThuc = toISOString(values.thoiGianThucHien[1]);
    values.dangKyKhcn.danhSachCTV = danhSachCongTacVien;
    const attachmentUrl = await uploadMultiFile(values?.attachmentUrl?.fileList ?? []);
    const urlDeXuat = await uploadMultiFile(values?.urlDeXuat?.fileList ?? []);
    const payload = {
      ...values,
      urlDeXuat: undefined,
      dangKyKhcn: {
        ...values.dangKyKhcn,
        mucTieuDeTai: values.dangKyKhcn.mucTieuDeTai.text,
        noiDungDeTai: values.dangKyKhcn.noiDungDeTai.text,
        ketQuaDeTai: values.dangKyKhcn.ketQuaDeTai.text,
        tinhCanThietVaMoi: values.dangKyKhcn?.tinhCanThietVaMoi?.text,
        noiDungNghienCuu: danhSachNoiDungNghienCuu,
        chuTriDeTai: {
          ...(values?.dangKyKhcn?.chuTriDeTai ?? {}),
          ten: values?.chuTriDeTai?.ten || recordUser?.name,
          maDinhDanh: values?.chuTriDeTai?.maDinhDanh || recordUser?.ma_dinh_danh,
        },
        attachmentUrl: attachmentUrl?.[0],
        urlDeXuat: urlDeXuat?.[0],
      },
      loaiChuTri: undefined,
      thoiGianThucHien: undefined,
      ngayDangKy: undefined,
      nguoiDangKy: undefined,
      comment: undefined,
      trangThaiDangKy: undefined,
      attachmentUrl: undefined,
    };
    await chuyenVienTiepNhanDeTaiModel(
      record?._id ?? '',
      record?.trangThaiDangKy === ETrangThaiDangKy.CHUA_TIEP_NHAN ? 'moi' : 'chinh-sua',
      {
        trangThaiDangKy: values?.trangThaiDangKy,
        comment: values?.comment,
      },
    );
    putModel(record?._id ?? '', payload, props.getData);
  };

  return (
    <Card title="Tiếp nhận đề tài">
      <Form
        scrollToFirstError
        labelCol={{ span: 24 }}
        form={form}
        onFinish={(values) => {
          setLoading(true);
          handleTiepNhanDeTai(values);
        }}
      >
        <b style={{ fontSize: 20 }}>Thông tin đăng ký</b>
        <ContentFormDangKyDeTai form={form} />
        <b style={{ fontSize: 20 }}>Thông tin tiếp nhận</b>
        {record && <ContentFormTiepNhanDeTai record={record} />}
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

export default FormTiepNhanDeTai;

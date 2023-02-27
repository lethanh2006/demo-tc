import { EThaoTacDeTai } from '@/utils/constants';
import { toISOString, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import ContentFormDangKyDeTai from './ContentFormDangKyDeTai';

const FormDangKyDeTai = (props: { type: EThaoTacDeTai; getData?: any }) => {
  const {
    edit,
    record,
    loading,
    setVisibleForm,
    danhSachCongTacVien,
    giangVienPutMyDeTaiPhaseDangKyModel,
    postModel,
    setDanhSachCongTacVien,
    setDanhSachDeTaiElasticSearch,
    setLoading,
    danhSachNoiDungNghienCuu,
    putModel,
  } = useModel('detaikhcn');

  const [form] = Form.useForm();

  useEffect(() => {
    return () => {
      setDanhSachCongTacVien([]);
      setDanhSachDeTaiElasticSearch([]);
    };
  }, []);

  const { record: recordUser } = useModel('user');

  const onFinishThemMoiOrChinhSua = async (values: any) => {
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
    if (props.type === EThaoTacDeTai.CHUYEN_VIEN_CHINH_SUA_DE_TAI) {
      putModel(record?._id ?? '', payload, props.getData);
      return;
    }
    if (edit) {
      await giangVienPutMyDeTaiPhaseDangKyModel(record?._id ?? '', payload, props.getData);
      setVisibleForm(false);
    } else {
      postModel(payload, props.getData);
    }
  };

  return (
    <Card
      title={`${
        edit ? 'Chỉnh sửa' : 'Đăng ký'
      } đề tài (${'Mẫu 2 - Đăng ký đề tài'} - Quyết định 338) `}
    >
      <Form
        form={form}
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          setLoading(true);
          onFinishThemMoiOrChinhSua(values);
        }}
      >
        <ContentFormDangKyDeTai form={form} />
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

export default FormDangKyDeTai;

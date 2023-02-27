import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import {
  ELoaiCongTrinhKhoaHoc,
  ELoaiHinhNCKHSV,
  ENgonNgu,
  EVaiTroNCKHSinhVienGV,
} from '@/utils/constants';
import rules from '@/utils/rules';
import { toISOString } from '@/utils/utils';
import {
  Button,
  Card,
  Checkbox,
  Col,
  DatePicker,
  Form,
  Input,
  message,
  Modal,
  Row,
  Select,
  Spin,
} from 'antd';
import moment from 'moment';
import mm from 'moment-timezone';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import TableCongTrinhTrungTen from '../../components/TableCongTrinhTrungTen';
import TableGiaiThuong from '../../components/TableGiaiThuong';
import TableMinhChung from '../../components/TableMinhChung';
import TableSanPham from '../../components/TableSanPham';
import TableThanhVien from '../../components/TableThanhVien';
import TableSinhVienNCKH from './TableSinhVienNCKH';

mm.tz.setDefault('Asia/Ho_Chi_Minh');
const FormNCKHCuaSVHV = (props: { getData: any }) => {
  const [form] = Form.useForm();

  const {
    loading,
    record,
    setVisibleForm,
    edit,
    postKhaiBaoNCKHModel,
    postQuanLyKhoaHocModel,
    putKhaiBaoNCKHModel,
    putQuanLyKhoaHocModel,
    danhSachThanhVien,
    danhSachMinhChung,
    danhSachSanPham,
    danhSachSinhVienNCKH,
    danhSachGiaiThuong,
    setDanhSachThanhVien,
    setDanhSachSanPham,
    setDanhSachMinhChung,
    setDanhSachSinhVienNCKH,
    setDanhSachGiaiThuong,
    setVisibleCongTrinhTrung,
    setSearchKey,
    visibleCongTrinhTrung,
  } = useModel('khaibaonckh');

  const { searchCongTrinhTrungByTenModel, loading: loadingTrungTen } =
    useModel('congtrinhtrungten');

  const { record: recordDotKhaiBao, danhSach } = useModel('dotkhaibaokhcn');
  const [isThamDuGiaiThuongCapDonVi, setIsThamDuGiaiThuongCapDonVi] = useState<boolean>(
    record?.khaiBaoNCKH?.isThamDuGiaiThuongCapDonVi ?? false,
  );

  useEffect(() => {
    return () => {
      setDanhSachGiaiThuong([]);
      setDanhSachThanhVien([]);
      setDanhSachMinhChung([]);
      setDanhSachSanPham([]);
      setDanhSachSinhVienNCKH([]);
    };
  }, []);

  const [loaiHinh, setLoaiHinh] = useState<ELoaiHinhNCKHSV>(
    record?.khaiBaoNCKH?.loaiHinhNCKHSV ?? ELoaiHinhNCKHSV.NCKH,
  );

  const handleForm = async (values: any, isTrung?: boolean) => {
    if (loaiHinh === ELoaiHinhNCKHSV.CUOC_THI_KHAC && danhSachMinhChung.length === 0) {
      message.error('Bắt buộc có minh chứng');
      return;
    }
    values.tenSanPhamNCKH = values?.tenSanPhamNCKH || values?.tenCuocThi;
    values.danhSachNguoiHoc = danhSachSinhVienNCKH?.map((item: KhaiBaoNCKH.ThanhVien) => ({
      ...item,
      nguoiKhaiBao: item?.nguoiKhaiBao?._id,
    }));
    values.danhSachThanhVien = danhSachThanhVien?.map((item) => ({
      ...item,
      nguoiKhaiBao: item?.nguoiKhaiBao?._id,
    }));
    values.giaiThuong = danhSachGiaiThuong;
    values.sanPhamDatDuoc = danhSachSanPham;
    values.thoiGianThucHienBatDau = toISOString(values?.thoiGianTH?.[0]);
    values.thoiGianThucHienKetThuc = toISOString(values?.thoiGianTH?.[1]);
    values.isThamDuGiaiThuongCapDonVi = isThamDuGiaiThuongCapDonVi;
    const payloadPutQuanLyKhoaHoc = {
      ...record?.khaiBaoNCKH,
      ...values,
      danhMucNCKH: ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS,
      thoiGianTH: undefined,
      khaiBaoNCKH: undefined,
    };
    Object.keys(payloadPutQuanLyKhoaHoc)?.map((key) => {
      if (!payloadPutQuanLyKhoaHoc[key]) payloadPutQuanLyKhoaHoc[key] = null;
    });

    const responseCongTrinhKhoaHoc: KhaiBaoNCKH.QuanLyKhoaHoc = !edit
      ? await postQuanLyKhoaHocModel({
          ...values,
          danhMucNCKH: ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS,
          thoiGianTH: undefined,
          khaiBaoNCKH: undefined,
        })
      : await putQuanLyKhoaHocModel(record?.khaiBaoNCKH?._id ?? '', payloadPutQuanLyKhoaHoc);
    if (responseCongTrinhKhoaHoc?._id) {
      const payloadKhaiBaoNCKH = {
        ...(values?.khaiBaoNCKH ?? {}),
        dotKhaiBao: values?.dotKhaiBao,
        minhChung: danhSachMinhChung,
        danhSachSanPhamKhac: danhSachSanPham,
        danhMucNCKH: ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS,
        khaiBaoNCKH: responseCongTrinhKhoaHoc?._id,
        isTrung,
      };
      Object.keys(payloadKhaiBaoNCKH)?.map((key) => {
        if (!payloadKhaiBaoNCKH[key]) payloadKhaiBaoNCKH[key] = null;
      });
      if (!edit) postKhaiBaoNCKHModel(payloadKhaiBaoNCKH, ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS);
      else {
        const isCaNhan = window.location.pathname.includes('canhan');
        putKhaiBaoNCKHModel(
          record?._id ?? '',
          { ...record, ...payloadKhaiBaoNCKH },
          isCaNhan,
          props.getData,
        );
      }
    }
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Spin spinning={loading}>
        <Form
          colon={false}
          labelAlign="left"
          layout="horizontal"
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            setSearchKey(values?.tenSanPhamNCKH);
            const danhSachCongTrinhTrung = await searchCongTrinhTrungByTenModel({
              ten: values?.tenSanPhamNCKH,
              danhMucNCKH: ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS,
              id: record?.khaiBaoNCKH?._id,
            });
            if (danhSachCongTrinhTrung?.length) {
              setVisibleCongTrinhTrung(true);
              return;
            }
            await handleForm(values);
            setVisibleCongTrinhTrung(false);
          }}
          form={form}
        >
          <Row gutter={[10, 0]}>
            <Col md={12}>
              <Form.Item
                name={'dotKhaiBao'}
                label="Đợt khai báo"
                initialValue={record?.dotKhaiBao?._id || recordDotKhaiBao?._id}
                rules={[...rules.required]}
                style={{ marginBottom: 6 }}
              >
                <Select
                  placeholder="Đợt khai báo"
                  options={danhSach?.map((item) => ({
                    label: item.tenDotKhaiBao,
                    value: item._id,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name="loaiHinhNCKHSV"
                label="Loại hình nghiên cứu khoa học sinh viên"
                initialValue={record?.khaiBaoNCKH?.loaiHinhNCKHSV}
                rules={[...rules.required]}
                style={{ marginBottom: 6 }}
              >
                <Select
                  onChange={(val) => setLoaiHinh(val)}
                  placeholder="Chọn loại hình"
                  options={Object.values(ELoaiHinhNCKHSV)?.map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col>
            {loaiHinh === ELoaiHinhNCKHSV.NCKH ? (
              <Col span={24}>
                <Form.Item
                  name="tenSanPhamNCKH"
                  label="Tên đề tài"
                  initialValue={record?.khaiBaoNCKH?.tenSanPhamNCKH}
                  rules={[...rules.required, ...rules.text, ...rules.length(200)]}
                  style={{ marginBottom: 6 }}
                >
                  <Input placeholder="Tên đề tài" />
                </Form.Item>
              </Col>
            ) : (
              <Col span={24}>
                <Form.Item
                  name="tenCuocThi"
                  label="Tên cuộc thi"
                  initialValue={record?.khaiBaoNCKH?.tenCuocThi}
                  rules={[...rules.required, ...rules.text, ...rules.length(200)]}
                  style={{ marginBottom: 6 }}
                >
                  <Input placeholder="Tên cuộc thi" />
                </Form.Item>
              </Col>
            )}
            <Col span={24}>
              <Form.Item
                name={['isThamDuGiaiThuongCapDonVi']}
                initialValue={record?.khaiBaoNCKH?.isThamDuGiaiThuongCapDonVi}
                style={{ marginBottom: 6 }}
              >
                <Checkbox
                  checked={isThamDuGiaiThuongCapDonVi}
                  onChange={(e) => setIsThamDuGiaiThuongCapDonVi(e.target.checked)}
                />{' '}
                Nộp để tham dự giải thưởng cấp đơn vị
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Giảng viên hướng dẫn cùng">
                <TableThanhVien
                  mode="edit"
                  type={ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS}
                  listVaiTro={EVaiTroNCKHSinhVienGV}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Danh sách sinh viên là thành viên chính">
                <TableSinhVienNCKH mode="edit" />
              </Form.Item>
            </Col>

            <Col md={12}>
              <Form.Item
                name="ngonNgu"
                label="Ngôn ngữ"
                initialValue={record?.khaiBaoNCKH?.ngonNgu ?? ENgonNgu.TV}
                rules={[...rules.required, ...rules.text, ...rules.length(200)]}
                style={{ marginBottom: 6 }}
              >
                <Select
                  placeholder="Chọn ngôn ngữ"
                  options={Object.values(ENgonNgu)?.map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name="thoiGianTH"
                label="Thời gian thực hiện"
                initialValue={[
                  record?.khaiBaoNCKH?.thoiGianThucHienBatDau
                    ? moment(record?.khaiBaoNCKH?.thoiGianThucHienBatDau)
                    : undefined,
                  record?.khaiBaoNCKH?.thoiGianThucHienKetThuc
                    ? moment(record?.khaiBaoNCKH?.thoiGianThucHienKetThuc)
                    : undefined,
                ]}
                rules={[...rules.required]}
                style={{ marginBottom: 6 }}
              >
                <DatePicker.RangePicker
                  placeholder={['Từ', 'Đến']}
                  picker="month"
                  format="MM/YYYY"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Danh sách sản phẩm">
                <TableSanPham mode="edit" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Giải thưởng">
                <TableGiaiThuong mode="edit" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label={
                  <div>
                    {loaiHinh === ELoaiHinhNCKHSV.CUOC_THI_KHAC && (
                      <span style={{ fontSize: 16, color: '#ff4d4f', marginRight: 4 }}>*</span>
                    )}
                    Minh chứng
                  </div>
                }
              >
                <TableMinhChung mode="edit" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
            <Button
              loading={loading || loadingTrungTen}
              style={{ marginRight: 8 }}
              htmlType="submit"
              type="primary"
            >
              Lưu
            </Button>
            <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
          </Form.Item>
        </Form>
        <Modal
          width={1000}
          destroyOnClose
          bodyStyle={{ padding: 0 }}
          visible={visibleCongTrinhTrung}
          footer={
            <div>
              <Button
                onClick={() => {
                  setVisibleCongTrinhTrung(false);
                }}
              >
                Quay lại khai báo
              </Button>
              <Button
                onClick={() => {
                  setVisibleCongTrinhTrung(false);
                  setVisibleForm(false);
                }}
                type="primary"
              >
                {' '}
                Hủy
              </Button>
              <Button
                type="primary"
                onClick={async () => {
                  const values = await form.validateFields();
                  await handleForm(values, true);
                  setVisibleCongTrinhTrung(false);
                }}
              >
                Tiếp tục
              </Button>
            </div>
          }
        >
          <TableCongTrinhTrungTen danhMucNCKH={ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS} />
        </Modal>
      </Spin>
    </Card>
  );
};

export default FormNCKHCuaSVHV;

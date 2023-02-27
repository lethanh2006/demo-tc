import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import {
  ECapQuanLy,
  EGiaiDoanKhaiBao,
  EKetQuaNghiemThu,
  ELoaiCongTrinhKhoaHoc,
  ELoaiHinhDeTaiNhiemVu,
  EVaiTroDeTai,
  EVaiTroHuongDanDeTaiSinhVien,
} from '@/utils/constants';
import rules from '@/utils/rules';
import { toISOString, uploadMultiFile } from '@/utils/utils';
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  message,
  Modal,
  Popconfirm,
  Radio,
  Row,
  Select,
  Spin,
} from 'antd';
import moment from 'moment';
import mm from 'moment-timezone';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import TableCongTrinhTrungTen from '../../components/TableCongTrinhTrungTen';
import TableMinhChung from '../../components/TableMinhChung';
import TableThanhVien from '../../components/TableThanhVien';
import TableTrangThaiNghiemThu from '../../components/TableTrangThaiNghiemThu';
import TableSinhVienNCKH from '../../NCKHCuaSinhVienHocVien/components/TableSinhVienNCKH';
import BlockKinhPhi from './BlockKinhPhi';

mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormKhaiBaoNCKH = (props: { getData: any }) => {
  const [form] = Form.useForm();
  const {
    danhSachThanhVien,
    danhSachTrangThaiNghiemThu,
    danhSachDonViPhoiHop,
    danhSachMinhChung,
    danhSachSanPham,
    danhSachGiaiThuong,
    danhSachSinhVienNCKH,
    setDanhSachSinhVienNCKH,
    setDanhSachGiaiThuong,
    setDanhSachSanPham,
    setDanhSachDonViPhoiHop,
    setDanhSachTrangThaiNghiemThu,
    setDanhSachThanhVien,
    setDanhSachMinhChung,
    loading,
    record,
    setVisibleForm,
    postKhaiBaoNCKHModel,
    postQuanLyKhoaHocModel,
    putQuanLyKhoaHocModel,
    putKhaiBaoNCKHModel,
    edit,
    setVisibleCongTrinhTrung,
    setSearchKey,
    visibleCongTrinhTrung,
  } = useModel('khaibaonckh');

  const { searchCongTrinhTrungByTenModel, loading: loadingTrungTen } =
    useModel('congtrinhtrungten');

  const { record: recordDotKhaiBao, danhSach } = useModel('dotkhaibaokhcn');

  const [trangThaiNghiemThu, setTrangThaiNghiemThu] = useState<boolean>(
    record?.khaiBaoNCKH?.trangThaiNghiemThu?.isNghiemThu ?? false,
  );

  const [loaiHinh, setLoaiHinh] = useState<ELoaiHinhDeTaiNhiemVu>(
    record?.khaiBaoNCKH?.loaiHinh ?? ELoaiHinhDeTaiNhiemVu.DTNV,
  );

  useEffect(() => {
    return () => {
      setDanhSachThanhVien([]);
      setDanhSachTrangThaiNghiemThu([]);
      setDanhSachDonViPhoiHop([]);
      setDanhSachMinhChung([]);
      setDanhSachSanPham([]);
      setDanhSachGiaiThuong([]);
      setDanhSachSinhVienNCKH([]);
    };
  }, []);

  const handleForm = async (values: any, isTrung?: boolean) => {
    const minhChungChungNhanKetQuaUrl = await uploadMultiFile(
      values?.minhChungChungNhanKetQuaUrl?.fileList ?? [],
    );

    values.danhSachNguoiHoc = danhSachSinhVienNCKH?.map((item: KhaiBaoNCKH.ThanhVien) => ({
      ...item,
      nguoiKhaiBao: item?.nguoiKhaiBao?._id,
    }));

    values.danhSachThanhVien = danhSachThanhVien?.map((item: KhaiBaoNCKH.ThanhVien) => ({
      ...item,
      nguoiKhaiBao: item?.nguoiKhaiBao?._id,
    }));

    values.giaiThuong = danhSachGiaiThuong;
    values.thoiGianThucHienBatDau = toISOString(values?.thoiGianTH?.[0]);
    values.thoiGianThucHienKetThuc = toISOString(values?.thoiGianTH?.[1]);
    values.thoiGianGiaHan1BatDau = toISOString(values?.thoiGianThucHienGiaHan1?.[0]);
    values.thoiGianGiaHan1KetThuc = toISOString(values?.thoiGianThucHienGiaHan1?.[1]);
    values.thoiGianGiaHan2BatDau = toISOString(values?.thoiGianThucHienGiaHan2?.[0]);
    values.thoiGianGiaHan2KetThuc = toISOString(values?.thoiGianThucHienGiaHan2?.[1]);
    values.soLuongThanhVien = danhSachThanhVien.length;
    values.trangThaiNghiemThu.danhSachNghiemThu = danhSachTrangThaiNghiemThu;
    values.danhSachDonViPhoiHop = danhSachDonViPhoiHop;
    values.minhChungChungNhanKetQuaUrl = minhChungChungNhanKetQuaUrl;
    const payloadPutQuanLyKhoaHoc = {
      ...record?.khaiBaoNCKH,
      ...values,
      danhMucNCKH: ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN,
      thoiGianTH: undefined,
      khaiBaoNCKH: undefined,
      sanPhamDatDuoc: danhSachSanPham,
    };
    Object.keys(payloadPutQuanLyKhoaHoc)?.map((key) => {
      if (!payloadPutQuanLyKhoaHoc[key]) payloadPutQuanLyKhoaHoc[key] = null;
    });
    const responseCongTrinhKhoaHoc: KhaiBaoNCKH.QuanLyKhoaHoc = !edit
      ? await postQuanLyKhoaHocModel({
          ...values,
          sanPhamDatDuoc: danhSachSanPham,
          danhMucNCKH: ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN,
          thoiGianTH: undefined,
          thoiGianThucHienGiaHan1: undefined,
          thoiGianThucHienGiaHan2: undefined,
          khaiBaoNCKH: undefined,
        })
      : await putQuanLyKhoaHocModel(record?.khaiBaoNCKH?._id ?? '', payloadPutQuanLyKhoaHoc);
    if (responseCongTrinhKhoaHoc?._id) {
      const payloadKhaiBaoNCKH = {
        ...(values?.khaiBaoNCKH ?? {}),
        minhChung: danhSachMinhChung,
        dotKhaiBao: values?.dotKhaiBao,
        danhMucNCKH: ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN,
        khaiBaoNCKH: responseCongTrinhKhoaHoc?._id,
        isTrung,
      };
      Object.keys(payloadKhaiBaoNCKH)?.map((key) => {
        if (!payloadKhaiBaoNCKH[key]) payloadKhaiBaoNCKH[key] = null;
      });
      if (!edit) postKhaiBaoNCKHModel(payloadKhaiBaoNCKH, props.getData);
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
    <Card title="Bổ sung nhiệm vụ khoa học và công nghệ">
      <Spin spinning={loading}>
        <Form
          scrollToFirstError
          layout="vertical"
          onFinish={async (values: any) => {
            if (
              values?.trangThaiNghiemThu?.isNghiemThu &&
              danhSachTrangThaiNghiemThu.length === 0
            ) {
              message.error('Bắt buộc nhập thông tin nghiệm thu', 5);
              return;
            }

            setSearchKey(values?.tenSanPhamNCKH);
            const danhSachCongTrinhTrung = await searchCongTrinhTrungByTenModel({
              ten: values?.tenSanPhamNCKH,
              danhMucNCKH: ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN,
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
            <Col span={24} md={12}>
              <Form.Item
                name={'dotKhaiBao'}
                label="Đợt khai báo"
                initialValue={record?.dotKhaiBao?._id || recordDotKhaiBao?._id}
                rules={[...rules.required]}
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
                name="giaiDoan"
                label="Giai đoạn"
                initialValue={record?.khaiBaoNCKH?.giaiDoan ?? EGiaiDoanKhaiBao.TRUOC_TS}
                rules={[...rules.required]}
              >
                <Select
                  placeholder="Giai đoạn"
                  options={Object.values(EGiaiDoanKhaiBao).map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="tenSanPhamNCKH"
                label="Tên đề tài/nhiêm vụ KHCN"
                initialValue={record?.khaiBaoNCKH?.tenSanPhamNCKH}
                rules={[...rules.required, ...rules.text, ...rules.length(300)]}
              >
                <Input.TextArea
                  rows={3}
                  placeholder="Nhập tên đề tài/nhiêm vụ khoa học công nghệ"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="loaiHinh"
                label="Loại hình"
                initialValue={record?.khaiBaoNCKH?.loaiHinh ?? ELoaiHinhDeTaiNhiemVu.DTNV}
                rules={[...rules.required]}
              >
                <Radio.Group
                  onChange={(e) => {
                    setLoaiHinh(e.target.value);
                    form.setFieldsValue({ vaiTroKhcn: undefined });
                  }}
                  options={Object.values(ELoaiHinhDeTaiNhiemVu).map((item) => ({
                    value: item,
                    label: item,
                  }))}
                />
              </Form.Item>
            </Col>
            {loaiHinh !== ELoaiHinhDeTaiNhiemVu.BCCD && (
              <>
                <Col span={24} md={12}>
                  <Form.Item
                    name="maSo"
                    label="Mã số đề tài"
                    initialValue={record?.khaiBaoNCKH?.maSo}
                    rules={[...rules.required, ...rules.text, ...rules.length(30)]}
                  >
                    <Input placeholder="Mã số đề tài" />
                  </Form.Item>
                </Col>

                <Col span={24} md={12}>
                  <Form.Item
                    name="capQuanLy"
                    label="Cấp quản lý"
                    initialValue={record?.khaiBaoNCKH?.capQuanLy}
                    rules={[...rules.required]}
                  >
                    <Select
                      placeholder="Chọn cấp quản lý"
                      style={{ width: '100%' }}
                      options={Object.values(ECapQuanLy).map((item) => ({
                        value: item,
                        label: item,
                      }))}
                    />
                  </Form.Item>
                </Col>
              </>
            )}
            {!edit ? (
              <Col md={12}>
                <Form.Item
                  name="vaiTroKhcn"
                  label="Vai trò"
                  initialValue={record?.khaiBaoNCKH?.vaiTroKhcn ?? EVaiTroDeTai.CNDT}
                  rules={[...rules.required]}
                >
                  <Select
                    disabled={edit}
                    placeholder="Chọn vai trò"
                    options={Object.values(
                      loaiHinh === ELoaiHinhDeTaiNhiemVu.HUONG_DAN_DE_TAI_SINH_VIEN
                        ? EVaiTroHuongDanDeTaiSinhVien
                        : EVaiTroDeTai,
                    ).map((item) => ({
                      value: item,
                      label: item,
                    }))}
                  />
                </Form.Item>
              </Col>
            ) : null}

            <Col span={24} md={12}>
              <Form.Item
                name={['trangThaiNghiemThu', 'isNghiemThu']}
                label="Trạng thái"
                initialValue={record?.khaiBaoNCKH?.trangThaiNghiemThu?.isNghiemThu ?? false}
                rules={[...rules.required]}
              >
                <Radio.Group
                  onChange={(e) => {
                    setTrangThaiNghiemThu(e.target.value);
                  }}
                  options={[
                    { label: 'Đang thực hiện', value: false },
                    { label: 'Đã nghiệm thu', value: true },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={24} sm={12} md={12}>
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
              >
                <DatePicker.RangePicker
                  placeholder={['Từ', 'Đến']}
                  format="MM/YYYY"
                  picker="month"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col span={24} sm={12} md={12}>
              <Form.Item
                name="thoiGianThucHienGiaHan1"
                label="Thời gian gia hạn lần 1"
                initialValue={[
                  record?.khaiBaoNCKH?.thoiGianGiaHan1BatDau
                    ? moment(record?.khaiBaoNCKH?.thoiGianGiaHan1BatDau)
                    : undefined,
                  record?.khaiBaoNCKH?.thoiGianGiaHan1KetThuc
                    ? moment(record?.khaiBaoNCKH?.thoiGianGiaHan1KetThuc)
                    : undefined,
                ]}
                // rules={[...rules.required]}
              >
                <DatePicker.RangePicker
                  placeholder={['Từ', 'Đến']}
                  format="MM/YYYY"
                  picker="month"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col span={24} sm={12} md={12}>
              <Form.Item
                name="thoiGianThucHienGiaHan2"
                label="Thời gian gia hạn lần 2"
                initialValue={[
                  record?.khaiBaoNCKH?.thoiGianGiaHan2BatDau
                    ? moment(record?.khaiBaoNCKH?.thoiGianGiaHan2BatDau)
                    : undefined,
                  record?.khaiBaoNCKH?.thoiGianGiaHan2KetThuc
                    ? moment(record?.khaiBaoNCKH?.thoiGianGiaHan2KetThuc)
                    : undefined,
                ]}
                // rules={[...rules.required]}
              >
                <DatePicker.RangePicker
                  placeholder={['Từ', 'Đến']}
                  format="MM/YYYY"
                  picker="month"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col span={24} md={12}>
              <Form.Item
                rules={[...rules.text, ...rules.length(200)]}
                initialValue={record?.khaiBaoNCKH?.coQuanChuTriNhiemVu}
                label="Đơn vị chủ trì nhiệm vụ"
                name="coQuanChuTriNhiemVu"
              >
                <Input placeholder="Đơn vị chủ trì nhiệm vụ" />
              </Form.Item>
            </Col>

            {trangThaiNghiemThu && (
              <>
                <Col span={24}>
                  <Form.Item label="Thông tin nghiệm thu">
                    <TableTrangThaiNghiemThu
                      listKetQuaNghiemThu={
                        loaiHinh === ELoaiHinhDeTaiNhiemVu.HUONG_DAN_DE_TAI_SINH_VIEN
                          ? EKetQuaNghiemThu
                          : undefined
                      }
                      mode="edit"
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {/* <Col span={24}>
              <Form.Item
                name="a"
                label={<b>Kinh phí thực hiện</b>}
                // rules={[...rules.required]}
                
              >
                <Form.Item
                  initialValue={record?.khaiBaoNCKH?.kinhPhi?.giaTien}
                  labelCol={{ span: 8 }}
                  name={['kinhPhi', 'giaTien']}
                  label="Tổng kinh phí"
                  // rules={[...rules.required]}
                  
                >
                  <InputNumber
                    formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    style={{ width: '100%' }}
                    placeholder="Số tiền"
                    max={10000000000}
                    min={1}
                  />
                </Form.Item>
                <Form.Item
                  initialValue={record?.khaiBaoNCKH?.kinhPhi?.menhGia}
                  labelCol={{ span: 8 }}
                  
                  name={['kinhPhi', 'menhGia']}
                  label="Đơn vị tiền"
                  // rules={[...rules.required]}
                >
                  <AutoComplete
                    options={[{ label: 'đồng', value: 'đồng' }]}
                    placeholder="đồng, ngoại tệ (ghi rõ)"
                  />
                </Form.Item>

                <Form.Item
                  initialValue={record?.khaiBaoNCKH?.kinhPhi?.giaTienNguonNN}
                  labelCol={{ span: 8 }}
                  name={['kinhPhi', 'giaTienNguonNN']}
                  label="Ngân sách nhà nước"
                  
                >
                  <InputNumber
                    formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    style={{ width: '100%' }}
                    placeholder="Số tiền"
                    max={10000000000}
                    min={0}
                  />
                </Form.Item>
                <Form.Item
                  initialValue={record?.khaiBaoNCKH?.kinhPhi?.giaTienNguonNhaTruong}
                  labelCol={{ span: 8 }}
                  name={['kinhPhi', 'giaTienNguonNhaTruong']}
                  label="Nhà trường"
                  
                >
                  <InputNumber
                    formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    style={{ width: '100%' }}
                    placeholder="Số tiền"
                    max={10000000000}
                    min={0}
                  />
                </Form.Item>
                <Form.Item
                  initialValue={record?.khaiBaoNCKH?.kinhPhi?.giaTienNguonToChucDnNgoai}
                  labelCol={{ span: 8 }}
                  name={['kinhPhi', 'giaTienNguonToChucDnNgoai']}
                  label="Tổ chức/doanh nghiệp bên ngoài"
                  
                >
                  <InputNumber
                    formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    style={{ width: '100%' }}
                    placeholder="Số tiền"
                    max={10000000000}
                    min={0}
                  />
                </Form.Item>
                <Form.Item
                  initialValue={record?.khaiBaoNCKH?.kinhPhi?.giaTienNguonCaNhanNgoai}
                  labelCol={{ span: 8 }}
                  name={['kinhPhi', 'giaTienNguonCaNhanNgoai']}
                  label="Cá nhân bên ngoài"
                  
                >
                  <InputNumber
                    formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    style={{ width: '100%' }}
                    placeholder="Số tiền"
                    max={10000000000}
                    min={0}
                  />
                </Form.Item>
                <Form.Item
                  initialValue={record?.khaiBaoNCKH?.kinhPhi?.giaTienNguonKhac}
                  labelCol={{ span: 8 }}
                  name={['kinhPhi', 'giaTienNguonKhac']}
                  label="Khác"
                  
                >
                  <InputNumber
                    formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    style={{ width: '100%' }}
                    placeholder="Số tiền"
                    max={10000000000}
                    min={0}
                  />
                </Form.Item>
              </Form.Item>
            </Col> */}

            {/* <Col span={24}>
              <Form.Item
                label={
                  <b>Thông tin đăng ký kết quả nghiên cứu với Cục Công nghệ Thông tin Quốc gia</b>
                }
                rules={[...rules.required]}
                
              >
                <BlockChungNhanKetQua />
              </Form.Item>
            </Col> */}
            {/* <Col span={24}>
              <Form.Item label="Đơn vị phối hợp thực hiện">
                <TableDonViPhoiHop mode="edit" />
              </Form.Item>
            </Col> */}
            <Col span={24}>
              <Form.Item label="Danh sách thành viên">
                <TableThanhVien
                  mode="edit"
                  type={ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN}
                  listVaiTro={
                    loaiHinh === ELoaiHinhDeTaiNhiemVu.HUONG_DAN_DE_TAI_SINH_VIEN
                      ? EVaiTroHuongDanDeTaiSinhVien
                      : EVaiTroDeTai
                  }
                  addNewButton="Thêm mới thành viên"
                />
              </Form.Item>
            </Col>

            {loaiHinh === ELoaiHinhDeTaiNhiemVu.HUONG_DAN_DE_TAI_SINH_VIEN && (
              <Col span={24}>
                <Form.Item label="Danh sách sinh viên tham gia thực hiện">
                  <TableSinhVienNCKH mode="edit" />
                </Form.Item>
              </Col>
            )}

            {/* <Col span={24}>
              <Form.Item label="Sản phẩm đạt được">
                <TableSanPham mode="edit" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Giải thưởng">
                <TableGiaiThuong mode="edit" />
              </Form.Item>
            </Col> */}
            <Col span={24}>
              <Form.Item
                label={
                  <div>
                    Minh chứng <b>(bắt buộc đối với các đề tài không thuộc PTIT chủ trì)</b>
                  </div>
                }
              >
                <TableMinhChung
                  mode="edit"
                  footer="Minh chứng có thể là: thuyết minh, đề cương, quyết định hội đồng nghiệm thu, biên bản nghiệm thu, chứng nhận hoàn thành đề tài..."
                />
              </Form.Item>
            </Col>
            {trangThaiNghiemThu && (
              <Col span={24}>
                <Form.Item label={<b>Kinh phí thực hiện</b>}>
                  <BlockKinhPhi notRequired fieldName="khenThuong" />
                </Form.Item>
              </Col>
            )}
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
          open={visibleCongTrinhTrung}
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
              <Popconfirm
                title={
                  <div style={{ maxWidth: 300 }}>
                    Bạn phải chắc chắn công trình vừa khai báo hoàn toàn không trùng khớp so với các
                    gợi ý mà hệ thống đã đưa ra. Hệ thống hoàn toàn không khuyến khích khai báo
                    trùng. Nếu không, vui lòng bấm vào nút <b>Yêu cầu tham gia</b> ở công trình
                    tương ứng để được thêm vào danh sách thành viên của công trình.
                  </div>
                }
                onConfirm={async () => {
                  const values = await form.validateFields();
                  await handleForm(values, true);
                  setVisibleCongTrinhTrung(false);
                }}
              >
                <Button type="primary">Tiếp tục</Button>
              </Popconfirm>
            </div>
          }
        >
          <TableCongTrinhTrungTen danhMucNCKH={ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN} />
        </Modal>
      </Spin>
    </Card>
  );
};

export default FormKhaiBaoNCKH;

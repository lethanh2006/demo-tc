import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import {
  ECapQuanLy,
  EGiaiDoanKhaiBao,
  ELoaiCongTrinhKhoaHoc,
  EPhamViBaiBao,
  EVaiTroBaiBao,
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
  InputNumber,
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
import TableMinhChung from '../../components/TableMinhChung';
import TableThanhVien from '../../components/TableThanhVien';

mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormBaiVietHoiThaoKhoaHoc = (props: { getData: any }) => {
  const [form] = Form.useForm();

  const {
    loading,
    record,
    setVisibleForm,
    edit,
    setVisibleCongTrinhTrung,
    danhSachThanhVien,
    setDanhSachThanhVien,
    setDanhSachMinhChung,
    postKhaiBaoNCKHModel,
    putKhaiBaoNCKHModel,
    postQuanLyKhoaHocModel,
    putQuanLyKhoaHocModel,
    danhSachMinhChung,
    setSearchKey,
    visibleCongTrinhTrung,
    // danhSachCongTrinh,
  } = useModel('khaibaonckh');
  const [phamVi, setPhamVi] = useState<EPhamViBaiBao>(
    record?.khaiBaoNCKH?.phamVi ?? EPhamViBaiBao.QUOC_TE,
  );
  const { searchCongTrinhTrungByTenModel, loading: loadingTrungTen } =
    useModel('congtrinhtrungten');

  const [isTinhDiemTheoQuyDinhHDCDGSNN, setIsTinhDiemTheoQuyDinhHDCDGSNN] = useState<boolean>(
    record?.khaiBaoNCKH?.isTinhDiemTheoQuyDinhHDCDGSNN ?? false,
  );

  const [isPhanBien, setIsPhanBien] = useState<boolean>(record?.khaiBaoNCKH?.isPhanBien ?? false);
  const [isBaoCaoTaiHNHT, setIsBaoCaoTaiHNHT] = useState<boolean>(
    record?.khaiBaoNCKH?.isBaoCaoTaiHNHT ?? false,
  );
  const { record: recordDotKhaiBao, danhSach } = useModel('dotkhaibaokhcn');

  useEffect(() => {
    return () => {
      setDanhSachThanhVien([]);
      setDanhSachMinhChung([]);
    };
  }, []);

  const handleForm = async (values: any, isTrung?: boolean) => {
    values.danhSachThanhVien = danhSachThanhVien?.map((item: KhaiBaoNCKH.ThanhVien) => ({
      ...item,
      nguoiKhaiBao: item?.nguoiKhaiBao?._id,
    }));

    values.thoiGianToChuc = values.thoiGianToChuc ? toISOString(values.thoiGianToChuc) : undefined;
    values.thoiGianXuatBan = values.thoiGianXuatBan
      ? toISOString(values.thoiGianXuatBan)
      : undefined;

    const payloadPutQuanLyKhoaHoc = {
      ...record?.khaiBaoNCKH,
      ...values,
      isPhanBien: isTinhDiemTheoQuyDinhHDCDGSNN ? true : isPhanBien,
      isBaoCaoTaiHNHT,
      isTinhDiemTheoQuyDinhHDCDGSNN,
      danhMucNCKH: ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC,
      khaiBaoNCKH: undefined,
    };
    Object.keys(payloadPutQuanLyKhoaHoc)?.map((key) => {
      if (!payloadPutQuanLyKhoaHoc[key]) payloadPutQuanLyKhoaHoc[key] = null;
    });
    const responseCongTrinhKhoaHoc: KhaiBaoNCKH.QuanLyKhoaHoc = !edit
      ? await postQuanLyKhoaHocModel({
          ...values,
          isPhanBien: isTinhDiemTheoQuyDinhHDCDGSNN ? true : isPhanBien,
          isBaoCaoTaiHNHT,
          isTinhDiemTheoQuyDinhHDCDGSNN,
          danhMucNCKH: ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC,
          khaiBaoNCKH: undefined,
        })
      : await putQuanLyKhoaHocModel(record?.khaiBaoNCKH?._id ?? '', payloadPutQuanLyKhoaHoc);
    if (responseCongTrinhKhoaHoc?._id) {
      const payloadKhaiBaoNCKH = {
        ...(values?.khaiBaoNCKH ?? {}),
        dotKhaiBao: values?.dotKhaiBao,
        minhChung: danhSachMinhChung,
        danhMucNCKH: ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC,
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
    <Card title="Bổ sung bài viết hội thảo khoa học">
      <Spin spinning={loading}>
        <Form
          scrollToFirstError
          layout="vertical"
          onFinish={async (values) => {
            if (
              (edit && values?.soLuongThanhVien !== danhSachThanhVien.length) ||
              (!edit && values?.soLuongThanhVien !== danhSachThanhVien.length + 1)
            ) {
              message.error('Danh sách tác giả chưa đúng với số lượng tác giả đã khai');
              return;
            }
            setSearchKey(values?.tenSanPhamNCKH);
            const danhSachCongTrinhTrung = await searchCongTrinhTrungByTenModel({
              ten: values?.tenSanPhamNCKH,
              danhMucNCKH: ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC,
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
            <Col xs={24} md={12}>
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
                label="Tên bài viết"
                initialValue={record?.khaiBaoNCKH?.tenSanPhamNCKH}
                rules={[...rules.required, ...rules.text, ...rules.length(400)]}
              >
                <Input.TextArea rows={2} placeholder="Tên bài viết hội thảo khoa học" />
              </Form.Item>
            </Col>
            <Col xs={24} md={24}>
              <Form.Item
                name={'soLuongThanhVien'}
                label="Số tác giả"
                initialValue={
                  record?.khaiBaoNCKH?.soLuongThanhVien ??
                  record?.khaiBaoNCKH?.danhSachThanhVien?.length
                }
                rules={[...rules.required, ...rules.number()]}
              >
                <InputNumber
                  min={1}
                  max={60}
                  placeholder="Nhập số lượng"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col md={8}>
              <Form.Item
                name="isBaoCaoTaiHNHT"
                initialValue={record?.khaiBaoNCKH?.isBaoCaoTaiHNHT ?? true}
                rules={[...rules.required]}
              >
                <Checkbox
                  checked={isBaoCaoTaiHNHT}
                  onChange={(e) => setIsBaoCaoTaiHNHT(e.target.checked)}
                >
                  Được báo cáo tại hội nghị hội thảo
                </Checkbox>
              </Form.Item>
            </Col>
            <Col md={4}>
              <Form.Item
                name="isPhanBien"
                initialValue={record?.khaiBaoNCKH?.isPhanBien ?? false}
                rules={[...rules.required]}
              >
                <Checkbox checked={isPhanBien} onChange={(e) => setIsPhanBien(e.target.checked)}>
                  Có phản biện
                </Checkbox>
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name={['isTinhDiemTheoQuyDinhHDCDGSNN']}
                initialValue={record?.khaiBaoNCKH?.isTinhDiemTheoQuyDinhHDCDGSNN}
              >
                <Checkbox
                  checked={isTinhDiemTheoQuyDinhHDCDGSNN}
                  onChange={(e) => setIsTinhDiemTheoQuyDinhHDCDGSNN(e.target.checked)}
                >
                  Được tính điểm theo quy định của HĐCDGSNN
                </Checkbox>
              </Form.Item>
            </Col>
            {isTinhDiemTheoQuyDinhHDCDGSNN && (
              <Col span={24}>
                <Form.Item
                  name="tenNganhDuocTinhDiem"
                  label="Ngành tính điểm của HĐGSNN"
                  initialValue={record?.khaiBaoNCKH?.tenNganhDuocTinhDiem}
                  rules={[...rules.required, ...rules.text, ...rules.length(400)]}
                >
                  <Input placeholder="Nhập tên ngành" />
                </Form.Item>
              </Col>
            )}
            <Col span={24}>
              <Form.Item
                name="tenHoiThao"
                label="Tên hội thảo"
                initialValue={record?.khaiBaoNCKH?.tenHoiThao}
                rules={[...rules.required, ...rules.text, ...rules.length(400)]}
              >
                <Input.TextArea rows={1} placeholder="Nhập tên hội thảo" />
              </Form.Item>
            </Col>
            {!edit ? (
              <Col md={8}>
                <Form.Item
                  name="vaiTroKhcn"
                  label="Vai trò"
                  initialValue={record?.khaiBaoNCKH?.vaiTroKhcn ?? EVaiTroBaiBao.TAC_GIA_DAU}
                  rules={[...rules.required]}
                >
                  <Select
                    placeholder="Chọn vai trò"
                    options={[
                      EVaiTroBaiBao.TAC_GIA_DAU,
                      EVaiTroBaiBao.TAC_GIA_LH,
                      EVaiTroBaiBao.DONG_TG,
                    ].map((item) => ({
                      value: item,
                      label: item,
                    }))}
                  />
                </Form.Item>
              </Col>
            ) : null}

            <Col xs={24} md={8}>
              <Form.Item
                name={'phamVi'}
                label="Phân loại"
                initialValue={record?.khaiBaoNCKH?.phamVi ?? EPhamViBaiBao.QUOC_TE}
                rules={[...rules.required]}
              >
                <Select
                  onChange={(val) => {
                    setPhamVi(val);
                  }}
                  placeholder="Chọn phân loại"
                  options={Object.values(EPhamViBaiBao)?.map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col>
            {phamVi === EPhamViBaiBao.TRONG_NUOC && (
              <Col md={8}>
                <Form.Item
                  label="Cấp quản lý"
                  name={['capQuanLy']}
                  initialValue={record?.khaiBaoNCKH?.capQuanLy}
                  rules={[...rules.required]}
                >
                  <Select
                    placeholder="Cấp quản lý"
                    options={[ECapQuanLy.BO_NGANH_TINH, ECapQuanLy.TRUONG].map((item) => ({
                      label: item,
                      value: item,
                    }))}
                  />
                </Form.Item>
              </Col>
            )}
            {/* <Col md={8}>
              <Form.Item
                name={'soLuongThanhVien'}
                label="Số lượng thành viên"
                initialValue={record?.khaiBaoNCKH?.soLuongThanhVien}
                rules={[...rules.required, ...rules.number()]}
              >
                <InputNumber
                  min={1}
                  max={60}
                  placeholder="Nhập số lượng"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col> */}

            <Col md={phamVi === EPhamViBaiBao.QUOC_TE ? 8 : 24}>
              <Form.Item
                name={['thoiGianToChuc']}
                label="Thời gian tổ chức"
                initialValue={
                  record?.khaiBaoNCKH?.thoiGianToChuc
                    ? moment(record?.khaiBaoNCKH?.thoiGianToChuc)
                    : undefined
                }
                rules={[...rules.required]}
              >
                <DatePicker
                  style={{ width: '100%' }}
                  format="DD/MM/YYYY"
                  placeholder="DD/MM/YYYY"
                />
              </Form.Item>
            </Col>
            {/* <Col span={24}>
              <Form.Item
                name="loaiBaiVietHoiThao"
                label="Loại bài viết"
                initialValue={record?.khaiBaoNCKH?.loaiBaiVietHoiThao}
                rules={[...rules.required]}
                
              >
                <Select
                  showSearch
                  placeholder="Loại bài viết"
                  options={Object.values(ELoaiBaiVietHoiThao).map((item) => ({
                    value: item,
                    label: item,
                  }))}
                />
              </Form.Item>
            </Col> */}
            <Col span={24}>
              <Form.Item
                extra={
                  <small>
                    Nếu có nhiều đơn vị tổ chức, giữa tên các đơn vị cách nhau bằng dấu phẩy
                  </small>
                }
                name="donViToChuc"
                label="Đơn vị tổ chức"
                initialValue={record?.khaiBaoNCKH?.donViToChuc}
                rules={[...rules.required, ...rules.text, ...rules.length(400)]}
              >
                <Input.TextArea rows={1} placeholder="Đơn vị tổ chức hội thảo" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="diaDiemToChuc"
                label="Địa điểm tổ chức"
                initialValue={record?.khaiBaoNCKH?.diaDiemToChuc}
                rules={[...rules.required, ...rules.text, ...rules.length(400)]}
              >
                <Input placeholder="Địa điểm tổ chức hội thảo" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="tenKyYeuHoiThao"
                label="Tên kỷ yếu hội thảo"
                initialValue={record?.khaiBaoNCKH?.tenKyYeuHoiThao}
                rules={[...rules.required, ...rules.text, ...rules.length(400)]}
              >
                <Input placeholder="Tên kỷ yếu hội thảo" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="tenNhaXb"
                label="NXB kỷ yếu"
                initialValue={record?.khaiBaoNCKH?.tenNhaXb}
                rules={[...rules.text, ...rules.length(400)]}
              >
                <Input placeholder="Tên Nhà xuất bản kỷ yếu hội thảo" />
              </Form.Item>
            </Col>

            <Col span={12} md={8}>
              <Form.Item
                name="isbn"
                label="ISBN"
                initialValue={record?.khaiBaoNCKH?.isbn}
                rules={[...rules.text, ...rules.length(400)]}
              >
                <Input placeholder="Số xuất bản (ISBN) của hội thảo" />
              </Form.Item>
            </Col>

            <Col span={12} md={8}>
              <Form.Item
                name={['thoiGianXuatBan']}
                label="Thời gian xuất bản"
                initialValue={
                  record?.khaiBaoNCKH?.thoiGianXuatBan
                    ? moment(record?.khaiBaoNCKH?.thoiGianXuatBan)
                    : undefined
                }
              >
                <DatePicker
                  picker="month"
                  style={{ width: '100%' }}
                  format="MM/YYYY"
                  placeholder="MM/YYYY"
                />
              </Form.Item>
            </Col>

            <Col md={8}>
              <Form.Item
                name={['trang']}
                label="Trang"
                initialValue={record?.khaiBaoNCKH?.trang}
                rules={[...rules.text, ...rules.length(50)]}
              >
                <Input
                  prefix={phamVi === EPhamViBaiBao.QUOC_TE ? 'pp.' : 'tr'}
                  placeholder="Từ trang... - đến trang..."
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="tuongUngDeTaiNCKH"
                label={'Tương ứng với đề tài NCKH (nếu có)'}
                initialValue={record?.khaiBaoNCKH?.tuongUngDeTaiNCKH}
                rules={[...rules.text, ...rules.length(500)]}
              >
                <Input placeholder="Nhập tên đề tài Nghiên cứu khoa học" />
                {/* <Select
                  placeholder="Chọn đề tài"
                  options={danhSachCongTrinh?.map((item) => ({
                    label: item.tenSanPhamNCKH,
                    value: item._id,
                  }))}
                /> */}
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Danh sách tác giả">
                <TableThanhVien
                  mode="edit"
                  type={ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC}
                  listVaiTro={EVaiTroBaiBao}
                  addNewButton="Thêm tác giả"
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                label={
                  <div>
                    Minh chứng <b>(Bắt buộc đối với các hội thảo không do PTIT tổ chức)</b>
                  </div>
                }
              >
                <TableMinhChung mode="edit" footer={'Minh chứng là toàn văn bài báo được đăng'} />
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
          <TableCongTrinhTrungTen danhMucNCKH={ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC} />
        </Modal>
      </Spin>
    </Card>
  );
};

export default FormBaiVietHoiThaoKhoaHoc;

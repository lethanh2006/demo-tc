import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import {
  ECapQuanLyTapChi,
  EGiaiDoanKhaiBao,
  ELoaiCongTrinhKhoaHoc,
  ELoaiTapChiQuocTe,
  EPhamViBaiBao,
  EVaiTroBaiBao,
  EXepLoaiTapChi,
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

const FormBaiBaoKhoaHoc = (props: { getData: any }) => {
  const [form] = Form.useForm();
  const {
    loading,
    record,
    setVisibleForm,
    edit,
    danhSachThanhVien,
    // danhSachCongTrinh,
    postKhaiBaoNCKHModel,
    putKhaiBaoNCKHModel,
    postQuanLyKhoaHocModel,
    putQuanLyKhoaHocModel,
    danhSachMinhChung,
    setDanhSachMinhChung,
    setDanhSachThanhVien,
    setDanhSachSanPham,
    setVisibleCongTrinhTrung,
    setSearchKey,
    visibleCongTrinhTrung,
  } = useModel('khaibaonckh');

  const { searchCongTrinhTrungByTenModel, loading: loadingTrungTen } =
    useModel('congtrinhtrungten');

  const { record: recordDotKhaiBao, danhSach } = useModel('dotkhaibaokhcn');
  const [phamVi, setPhamVi] = useState<EPhamViBaiBao>(
    record?.khaiBaoNCKH?.phamVi ?? EPhamViBaiBao.QUOC_TE,
  );
  const [isTinhDiemTheoQuyDinhHDCDGSNN, setIsTinhDiemTheoQuyDinhHDCDGSNN] = useState<boolean>(
    record?.khaiBaoNCKH?.isTinhDiemTheoQuyDinhHDCDGSNN ?? false,
  );
  const [giayChapNhanDang, setGiayChapNhanDang] = useState<boolean>(
    record?.khaiBaoNCKH?.giayChapNhanDang ?? false,
  );
  const [isPhanBien, setIsPhanBien] = useState<boolean>(record?.khaiBaoNCKH?.isPhanBien ?? false);
  const [dangKyHoTroKinhPhi, setDangKyHoTroKinhPhi] = useState<boolean>(
    record?.khaiBaoNCKH?.dangKyHoTroKinhPhi ?? false,
  );

  useEffect(() => {
    return () => {
      setDanhSachThanhVien([]);
      setDanhSachMinhChung([]);
      setDanhSachSanPham([]);
    };
  }, []);

  const handleForm = async (values: any, isTrung?: boolean) => {
    values.danhSachThanhVien = danhSachThanhVien?.map((item: KhaiBaoNCKH.ThanhVien) => ({
      ...item,
      nguoiKhaiBao: item?.nguoiKhaiBao?._id,
    }));
    values.thoiGianXuatBan = values.thoiGianXuatBan
      ? toISOString(values.thoiGianXuatBan)
      : undefined;
    const payloadPutQuanLyKhoaHoc = {
      ...record?.khaiBaoNCKH,
      ...values,
      isTinhDiemTheoQuyDinhHDCDGSNN,
      isPhanBien: isTinhDiemTheoQuyDinhHDCDGSNN ? true : isPhanBien,
      dangKyHoTroKinhPhi,
      giayChapNhanDang,
      danhMucNCKH: ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC,
      khaiBaoNCKH: undefined,
    };
    Object.keys(payloadPutQuanLyKhoaHoc)?.map((key) => {
      if (!payloadPutQuanLyKhoaHoc[key]) payloadPutQuanLyKhoaHoc[key] = null;
    });
    const responseCongTrinhKhoaHoc: KhaiBaoNCKH.QuanLyKhoaHoc = !edit
      ? await postQuanLyKhoaHocModel({
          ...values,
          isTinhDiemTheoQuyDinhHDCDGSNN,
          isPhanBien: isTinhDiemTheoQuyDinhHDCDGSNN ? true : isPhanBien,
          dangKyHoTroKinhPhi,
          giayChapNhanDang,
          danhMucNCKH: ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC,
          khaiBaoNCKH: undefined,
        })
      : await putQuanLyKhoaHocModel(record?.khaiBaoNCKH?._id ?? '', payloadPutQuanLyKhoaHoc);
    if (responseCongTrinhKhoaHoc?._id) {
      const payloadKhaiBaoNCKH = {
        ...(values?.khaiBaoNCKH ?? {}),
        dotKhaiBao: values?.dotKhaiBao,
        minhChung: danhSachMinhChung,
        danhMucNCKH: ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC,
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

  const ThoiGianXuatBan = () => {
    return (
      <>
        {giayChapNhanDang ? (
          <>
            <Col md={phamVi === EPhamViBaiBao.QUOC_TE ? 12 : 10}>
              <Form.Item
                extra="Ghi theo giấy chấp nhận đăng (vd: số 4 hoặc tháng 11)"
                name="namChapNhanDang"
                label="Thời gian hoặc số báo dự kiến đăng"
                initialValue={record?.khaiBaoNCKH?.namChapNhanDang}
                rules={[...rules.text]}
              >
                <Input placeholder="Thời gian hoặc số báo dự kiến đăng" />
              </Form.Item>
            </Col>
            <Col md={phamVi === EPhamViBaiBao.QUOC_TE ? 12 : 7}>
              <Form.Item
                extra="Ghi theo giấy chấp nhận đăng"
                name="namCnd"
                label="Năm chấp nhận đăng"
                initialValue={record?.khaiBaoNCKH?.namCnd}
                rules={[...rules.required, ...rules.number(2030, new Date().getFullYear(), false)]}
              >
                <Input placeholder="Năm chấp nhận đăng" />
              </Form.Item>
            </Col>
          </>
        ) : (
          <Col md={phamVi === EPhamViBaiBao.QUOC_TE ? 12 : 17}>
            <Form.Item
              name={['thoiGianXuatBan']}
              label="Thời gian xuất bản"
              initialValue={edit ? moment(record?.khaiBaoNCKH?.thoiGianXuatBan) : undefined}
              rules={[...rules.required]}
            >
              <DatePicker
                picker="month"
                style={{ width: '100%' }}
                format="MM/YYYY"
                placeholder="MM/YYYY"
              />
            </Form.Item>
          </Col>
        )}
      </>
    );
  };

  const NhaXuatBan = () => (
    <Col md={phamVi === EPhamViBaiBao.QUOC_TE ? 12 : 24}>
      <Form.Item
        name={['tenNhaXb']}
        label="Nhà xuất bản"
        initialValue={record?.khaiBaoNCKH?.tenNhaXb}
        rules={[...rules.text, ...rules.length(300)]}
      >
        <Input placeholder="Nhà xuất bản" />
      </Form.Item>
    </Col>
  );

  const ISSN = () => (
    <Col md={phamVi === EPhamViBaiBao.QUOC_TE ? 12 : 24}>
      <Form.Item
        name={['issn']}
        label="ISSN"
        initialValue={record?.khaiBaoNCKH?.issn}
        rules={[...rules.required, ...rules.text, ...rules.length(100)]}
      >
        <Input placeholder="ISSN" />
      </Form.Item>
    </Col>
  );

  const TapSoTrang = () => {
    return (
      <>
        {!giayChapNhanDang && (
          <>
            <Col md={8}>
              <Form.Item
                name={['tap']}
                label="Tập"
                initialValue={record?.khaiBaoNCKH?.tap}
                rules={[...rules.text, ...rules.length(50)]}
              >
                <Input prefix={phamVi === EPhamViBaiBao.QUOC_TE ? 'Vol.' : 'Tập'} placeholder="" />
              </Form.Item>
            </Col>
            <Col md={8}>
              <Form.Item
                name={['so']}
                label="Số"
                initialValue={record?.khaiBaoNCKH?.so}
                rules={[
                  ...(phamVi === EPhamViBaiBao.QUOC_TE ? [] : rules.required),
                  ...rules.text,
                  ...rules.length(20),
                ]}
              >
                <Input prefix={phamVi === EPhamViBaiBao.QUOC_TE ? 'No.' : 'Số'} placeholder="" />
              </Form.Item>
            </Col>
            <Col md={8}>
              <Form.Item
                name={['trang']}
                label="Trang"
                initialValue={record?.khaiBaoNCKH?.trang}
                rules={[
                  ...(phamVi === EPhamViBaiBao.QUOC_TE ? [] : rules.required),
                  ...rules.text,
                  ...rules.length(50),
                ]}
              >
                <Input prefix={'tr'} placeholder="Từ trang... - đến trang..." />
              </Form.Item>
            </Col>
          </>
        )}
      </>
    );
  };

  return (
    <Card title="Bổ sung bài báo khoa học">
      <Spin spinning={loading}>
        <Form
          scrollToFirstError
          layout="vertical"
          onFinish={async (values: any) => {
            if (danhSachMinhChung.length === 0) {
              message.error('Bắt buộc có minh chứng');
              return;
            }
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
              danhMucNCKH: ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC,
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
                label="Tên bài báo"
                initialValue={record?.khaiBaoNCKH?.tenSanPhamNCKH}
                rules={[...rules.required, ...rules.text, ...rules.length(400)]}
              >
                <Input.TextArea rows={2} placeholder="Nhập tên bài báo tạp chí khoa học" />
              </Form.Item>
            </Col>
            <Col xs={24} md={24}>
              <Form.Item
                name={'soLuongThanhVien'}
                label="Số tác giả"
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
            </Col>
            <Col md={6}>
              <Form.Item
                name={['giayChapNhanDang']}
                initialValue={record?.khaiBaoNCKH?.giayChapNhanDang}
              >
                <Checkbox
                  checked={giayChapNhanDang}
                  onChange={(e) => setGiayChapNhanDang(e.target.checked)}
                >
                  Giấy chấp nhận đăng
                </Checkbox>
              </Form.Item>
            </Col>
            <Col md={6}>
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
                  <Input placeholder="Tên ngành" />
                </Form.Item>
              </Col>
            )}
            <Col xs={24} md={edit ? 24 : 12}>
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
            {!edit ? (
              <Col xs={24} md={12}>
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

            <Col span={24}>
              <Form.Item
                name={['tenTapChi']}
                label="Tên tạp chí"
                initialValue={record?.khaiBaoNCKH?.tenTapChi}
                rules={[...rules.required, ...rules.text, ...rules.length(300)]}
              >
                <Input placeholder="Tên tạp chí" />
              </Form.Item>
            </Col>
            {phamVi === EPhamViBaiBao.QUOC_TE ? (
              <>
                <Col span={24}>
                  <Form.Item
                    name="dangKyHoTroKinhPhi"
                    initialValue={record?.khaiBaoNCKH?.dangKyHoTroKinhPhi ?? false}
                    rules={[...rules.required]}
                  >
                    <Checkbox
                      checked={dangKyHoTroKinhPhi}
                      onChange={(e) => setDangKyHoTroKinhPhi(e.target.checked)}
                    >
                      Đăng ký hỗ trợ kinh phí
                    </Checkbox>
                  </Form.Item>
                </Col>

                <ThoiGianXuatBan />
                <NhaXuatBan />
                <TapSoTrang />
                <ISSN />
                <Col md={12}>
                  <Form.Item
                    name="loaiTapChi"
                    label="Loại tạp chí"
                    initialValue={record?.khaiBaoNCKH?.loaiTapChi}
                    rules={[...rules.required]}
                  >
                    <Select
                      showSearch
                      placeholder="Loại tạp chí"
                      options={Object.values(ELoaiTapChiQuocTe).map((item) => ({
                        value: item,
                        label: item,
                      }))}
                    />
                  </Form.Item>
                </Col>
                <Col md={8}>
                  <Form.Item
                    name="xepLoaiTapChi"
                    label="Xếp loại"
                    initialValue={record?.khaiBaoNCKH?.xepLoaiTapChi}
                    // rules={[...rules.required]}
                  >
                    <Select
                      allowClear
                      showSearch
                      placeholder="Xếp loại bài báo"
                      options={Object.values(EXepLoaiTapChi).map((item) => ({
                        value: item,
                        label: item,
                      }))}
                    />
                  </Form.Item>
                </Col>
                <Col md={8}>
                  <Form.Item
                    name="chiSoIF"
                    label="Chỉ số IF"
                    initialValue={record?.khaiBaoNCKH?.chiSoIF}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0.0"
                      min={0}
                      step={0.1}
                      max={100000000000}
                    />
                  </Form.Item>
                </Col>
                <Col md={8}>
                  <Form.Item
                    name="chiSoTrichDan"
                    label="Chỉ số trích dẫn"
                    initialValue={record?.khaiBaoNCKH?.chiSoTrichDan}
                  >
                    <Input placeholder="Chỉ số trích dẫn bài báo" />
                  </Form.Item>
                </Col>
              </>
            ) : (
              <>
                <Col xs={24} md={7}>
                  <Form.Item
                    label="Cấp quản lý"
                    name={['capQuanLy']}
                    initialValue={record?.khaiBaoNCKH?.capQuanLy ?? ECapQuanLyTapChi.NGANH}
                    rules={[...rules.required]}
                  >
                    <Select
                      placeholder="Cấp quản lý"
                      options={[ECapQuanLyTapChi.NGANH, ECapQuanLyTapChi.TRUONG].map((item) => ({
                        label: item,
                        value: item,
                      }))}
                    />
                  </Form.Item>
                </Col>
                <ThoiGianXuatBan />
                <NhaXuatBan />
                <TapSoTrang />
                <ISSN />
              </>
            )}

            <Col span={24}>
              <Form.Item
                name="url"
                label="Link bài báo/DOI"
                initialValue={record?.khaiBaoNCKH?.url}
                rules={[...(phamVi === EPhamViBaiBao.QUOC_TE ? rules.required : [])]}
              >
                <Input placeholder="Link bài báo/DOI" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                extra="Ghi cấp quản lý và mã số đề tài"
                name="tuongUngDeTaiNCKH"
                label={'Tương ứng với đề tài NCKH (nếu có)'}
                initialValue={record?.khaiBaoNCKH?.tuongUngDeTaiNCKH}
                rules={[...rules.text, ...rules.length(500)]}
              >
                <Input placeholder="Tương ứng với đề tài NCKH" />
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
              <Form.Item label="Minh chứng">
                <TableMinhChung
                  mode="edit"
                  footer={
                    phamVi === EPhamViBaiBao.QUOC_TE
                      ? 'Minh chứng là toàn văn bài báo đã đăng, minh chứng tạp chí thuộc danh mục ISI/Scopus và chỉ số xếp loại Q(1-4)'
                      : 'Minh chứng là: Bìa, mục lục, toàn văn bài báo đã đăng'
                  }
                />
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
          <TableCongTrinhTrungTen danhMucNCKH={ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC} />
        </Modal>
      </Spin>
    </Card>
  );
};

export default FormBaiBaoKhoaHoc;

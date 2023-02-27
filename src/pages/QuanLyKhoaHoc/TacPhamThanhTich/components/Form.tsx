import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import {
  ECapGiaiThuongTacPhamThanhTich,
  EGiaiDoanKhaiBao,
  ELoaiCongTrinhKhoaHoc,
  ELoaiTacPhamThanhTich,
  ELoaiThanhTich,
  EVaiTroKHCN,
} from '@/utils/constants';
import rules from '@/utils/rules';
import { toISOString } from '@/utils/utils';
import { Button, Card, Col, DatePicker, Form, Input, Modal, Row, Select, Spin } from 'antd';
import moment from 'moment';
import mm from 'moment-timezone';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import TableCongTrinhTrungTen from '../../components/TableCongTrinhTrungTen';
import TableMinhChung from '../../components/TableMinhChung';
import TableThanhVien from '../../components/TableThanhVien';
mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormTacPhamThanhTich = (props: { getData: any }) => {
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
  } = useModel('khaibaonckh');
  const { searchCongTrinhTrungByTenModel, loading: loadingTrungTen } =
    useModel('congtrinhtrungten');
  const { record: recordDotKhaiBao, danhSach } = useModel('dotkhaibaokhcn');
  const [loai, setLoai] = useState<string>(
    record?.khaiBaoNCKH?.loai ?? ELoaiTacPhamThanhTich.TAC_PHAM,
  );

  const [loaiThanhTich, setLoaiThanhTich] = useState<string>(
    record?.khaiBaoNCKH?.loaiThanhTich ?? ELoaiThanhTich.HUAN_LUYEN,
  );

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
    values.namNhan = values?.namNhan ? Number(values?.namNhan) : undefined;
    values.vaiTroKhcn = EVaiTroKHCN.GV_HD_CHINH;
    values.tenSanPhamNCKH = values?.tenSanPhamNCKH ?? values.tenGiaiDau;
    if (values.thoiGianHuanLuyen) {
      values.thoiGianHuanLuyenTuNgay = toISOString(values?.thoiGianHuanLuyen?.[0]);
      values.thoiGianHuanLuyenDenNgay = toISOString(values?.thoiGianHuanLuyen?.[1]);
    }

    const payloadPutQuanLyKhoaHoc = {
      ...record?.khaiBaoNCKH,
      ...values,
      danhMucNCKH: ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH,
      khaiBaoNCKH: undefined,
    };
    Object.keys(payloadPutQuanLyKhoaHoc)?.map((key) => {
      if (!payloadPutQuanLyKhoaHoc[key]) payloadPutQuanLyKhoaHoc[key] = null;
    });
    const responseCongTrinhKhoaHoc: KhaiBaoNCKH.QuanLyKhoaHoc = !edit
      ? await postQuanLyKhoaHocModel({
          ...values,
          danhMucNCKH: ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH,
          khaiBaoNCKH: undefined,
        })
      : await putQuanLyKhoaHocModel(record?.khaiBaoNCKH?._id ?? '', payloadPutQuanLyKhoaHoc);
    if (responseCongTrinhKhoaHoc?._id) {
      const payloadKhaiBaoNCKH = {
        ...(values?.khaiBaoNCKH ?? {}),
        dotKhaiBao: values?.dotKhaiBao,
        minhChung: danhSachMinhChung,
        danhMucNCKH: ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH,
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

  const CapGiaiThuong = () => (
    <Col span={12}>
      <Form.Item
        name="capGiaiThuongTPTT"
        label="Cấp giải thưởng"
        initialValue={record?.khaiBaoNCKH?.capGiaiThuongTPTT}
        rules={[...rules.text, ...rules.required]}
      >
        <Select
          options={[
            ECapGiaiThuongTacPhamThanhTich.QUOC_TE,
            ECapGiaiThuongTacPhamThanhTich.QUOC_GIA,
            ECapGiaiThuongTacPhamThanhTich.KHU_VUC,
            ECapGiaiThuongTacPhamThanhTich.BO_NGANH,
            ECapGiaiThuongTacPhamThanhTich.TRUONG,
          ].map((item) => ({
            label: item,
            value: item,
          }))}
          placeholder="-- Chọn cấp --"
        />
      </Form.Item>
    </Col>
  );

  const GiaiThuongDatDuoc = () => (
    <Col md={12}>
      <Form.Item
        name="datGiai"
        label={'Giải thưởng đạt được'}
        initialValue={record?.khaiBaoNCKH?.datGiai}
        rules={[...rules.required, ...rules.text, ...rules.length(400)]}
      >
        <Input placeholder="Giải thưởng đạt được (VD: Giải Nhất, Nhì...)" />
      </Form.Item>
    </Col>
  );

  const NoiDung = () => (
    <Col span={24}>
      <Form.Item
        extra={
          loaiThanhTich === ELoaiThanhTich.HUAN_LUYEN ? (
            <small>VD: Huấn luyện/hướng dẫn ... thi đấu đạt giải thưởng</small>
          ) : (
            <small>Ghi nội dung thi đấu</small>
          )
        }
        name="noiDungThanhTich"
        label={'Nội dung'}
        initialValue={record?.khaiBaoNCKH?.noiDungThanhTich}
        rules={[...rules.required, ...rules.text, ...rules.length(400)]}
      >
        <Input.TextArea rows={2} placeholder="Nội dung" />
      </Form.Item>
    </Col>
  );

  const NamNhan = () => (
    <Col md={12}>
      <Form.Item
        name="namNhan"
        label={'Năm nhận'}
        initialValue={record?.khaiBaoNCKH?.namNhan}
        rules={[...rules.required, ...rules.number(2023, 2010)]}
      >
        <Input placeholder="Năm nhận giải thưởng" />
      </Form.Item>
    </Col>
  );

  const CoQuanCongNhan = () => (
    <Col span={12}>
      <Form.Item
        name="coQuanToChucCongNhan"
        label="Cơ quan/tổ chức công nhận"
        initialValue={record?.khaiBaoNCKH?.coQuanToChucCongNhan}
        rules={[...rules.required, ...rules.text, ...rules.length(400)]}
      >
        <Input.TextArea rows={1} placeholder="Cơ quan/tổ chức công nhận" />
      </Form.Item>
    </Col>
  );

  let listVaiTro: any =
    loai === ELoaiTacPhamThanhTich.TAC_PHAM
      ? [EVaiTroKHCN.TGC, EVaiTroKHCN.DTG]
      : [EVaiTroKHCN.GV_HD_CHINH, EVaiTroKHCN.DONG_GV_HD];
  if (
    loai === ELoaiTacPhamThanhTich.THANH_TICH &&
    loaiThanhTich === ELoaiThanhTich.THAM_GIA_THI_DAU
  )
    listVaiTro = [EVaiTroKHCN.VAN_DONG_VIEN];

  return (
    <Card title="Bổ sung tác phẩm nghệ thuật, thành tích huấn luyện, thi đấu thể dục thể thao đạt giải thưởng quốc gia, quốc tế">
      <Spin spinning={loading}>
        <Form
          scrollToFirstError
          layout="vertical"
          onFinish={async (values) => {
            setSearchKey(values?.tenSanPhamNCKH ?? '');
            const danhSachCongTrinhTrung = await searchCongTrinhTrungByTenModel({
              ten: values?.tenSanPhamNCKH ?? '',
              danhMucNCKH: ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH,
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
            <Col md={edit ? 24 : 12}>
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
            <Col md={12}>
              <Form.Item
                name="loai"
                label="Phân loại"
                initialValue={record?.khaiBaoNCKH?.loai ?? ELoaiTacPhamThanhTich.TAC_PHAM}
                rules={[...rules.required]}
                style={{ marginBottom: 0 }}
              >
                <Select
                  onChange={(val) => {
                    setLoai(val);
                    form.setFieldsValue({
                      vaiTroKhcn: undefined,
                    });
                  }}
                  options={Object.values(ELoaiTacPhamThanhTich).map((item) => ({
                    value: item,
                    label: item,
                  }))}
                />
              </Form.Item>
            </Col>

            {!edit && listVaiTro ? (
              <Col md={12}>
                <Form.Item
                  name="vaiTroKhcn"
                  label="Vai trò"
                  initialValue={record?.khaiBaoNCKH?.vaiTroKhcn ?? listVaiTro?.[0]}
                  rules={[...rules.required]}
                >
                  <Select
                    placeholder="Chọn vai trò"
                    options={listVaiTro.map((item: string) => ({
                      value: item,
                      label: item,
                    }))}
                  />
                </Form.Item>
              </Col>
            ) : null}

            {loai === ELoaiTacPhamThanhTich.TAC_PHAM && (
              <>
                <Col span={24}>
                  <Form.Item
                    name="tenSanPhamNCKH"
                    label={'Tên tác phẩm'}
                    initialValue={record?.khaiBaoNCKH?.tenSanPhamNCKH}
                    rules={[...rules.required, ...rules.text, ...rules.length(400)]}
                  >
                    <Input.TextArea rows={2} placeholder={'Tên tác phẩm'} />
                  </Form.Item>
                </Col>
                <Col md={24}>
                  <Form.Item
                    name="loaiHinhTacPham"
                    label={'Loại hình tác phẩm'}
                    initialValue={record?.khaiBaoNCKH?.loaiHinhTacPham}
                    rules={[...rules.required]}
                  >
                    <Input placeholder="Loại hình tác phẩm (VD: Phim, ảnh,...)" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    name="tenGiaiThuongTPTT"
                    label={'Tên giải thưởng'}
                    initialValue={record?.khaiBaoNCKH?.tenGiaiThuongTPTT}
                    rules={[...rules.required, ...rules.text, ...rules.length(200)]}
                  >
                    <Input placeholder="Giải thưởng" />
                  </Form.Item>
                </Col>
                <CapGiaiThuong />
                <CoQuanCongNhan />
                <GiaiThuongDatDuoc />
                <NamNhan />
              </>
            )}

            {loai === ELoaiTacPhamThanhTich.THANH_TICH && (
              <>
                <Col span={6}>
                  <Form.Item
                    name="loaiThanhTich"
                    label="Loại thành tích"
                    initialValue={record?.khaiBaoNCKH?.loaiThanhTich ?? ELoaiThanhTich.HUAN_LUYEN}
                    rules={[...rules.required]}
                    style={{ marginBottom: 0 }}
                  >
                    <Select
                      onChange={(val) => {
                        setLoaiThanhTich(val);
                        form.setFieldsValue({
                          vaiTroKhcn: undefined,
                        });
                      }}
                      options={Object.values(ELoaiThanhTich).map((item) => ({
                        value: item,
                        label: item,
                      }))}
                    />
                  </Form.Item>
                </Col>
                <Col md={18}>
                  <Form.Item
                    name="tenGiaiDau"
                    label={'Tên giải đấu/Cuộc thi'}
                    initialValue={record?.khaiBaoNCKH?.tenGiaiDau}
                    rules={[...rules.required, ...rules.text, ...rules.length(400)]}
                  >
                    <Input placeholder="Tên giải đấu/Cuộc thi" />
                  </Form.Item>
                </Col>
                {/* {loaiThanhTich === ELoaiThanhTich.THAM_GIA_THI_DAU && <CapGiaiThuong />} */}
                <NoiDung />
                {loaiThanhTich === ELoaiThanhTich.HUAN_LUYEN && (
                  <Col span={24}>
                    <Form.Item
                      name="thoiGianHuanLuyen"
                      label="Thời gian huấn luyện/hướng dẫn"
                      initialValue={[
                        record?.khaiBaoNCKH?.thoiGianHuanLuyenTuNgay
                          ? moment(record?.khaiBaoNCKH?.thoiGianHuanLuyenTuNgay)
                          : undefined,
                        record?.khaiBaoNCKH?.thoiGianHuanLuyenDenNgay
                          ? moment(record?.khaiBaoNCKH?.thoiGianHuanLuyenDenNgay)
                          : undefined,
                      ]}
                      rules={[...rules.required]}
                    >
                      <DatePicker.RangePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
                    </Form.Item>
                  </Col>
                )}
                <GiaiThuongDatDuoc />
                <CapGiaiThuong />
                <NamNhan />
                <CoQuanCongNhan />
              </>
            )}

            {/* {loai === ELoaiTacPhamThanhTich.TAC_PHAM && ( */}
            <Col span={24}>
              <Form.Item label="Danh sách tác giả">
                <TableThanhVien
                  mode="edit"
                  type={ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH}
                  listVaiTro={listVaiTro}
                  addNewButton="Thêm tác giả"
                />
              </Form.Item>
            </Col>
            {/* )} */}

            <Col span={24}>
              <Form.Item label="Minh chứng">
                <TableMinhChung
                  mode="edit"
                  footer="Minh chứng có thể là: giấy chứng nhận, bằng khen..."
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
          <TableCongTrinhTrungTen danhMucNCKH={ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH} />
        </Modal>
      </Spin>
    </Card>
  );
};

export default FormTacPhamThanhTich;

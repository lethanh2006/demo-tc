import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import {
  EDoiTuongHuongDanNCS,
  EGiaiDoanKhaiBao,
  ELoaiCongTrinhKhoaHoc,
  ETrangThaiHuongDanNCS,
  EVaiTroKHCN,
} from '@/utils/constants';
import rules from '@/utils/rules';
import { toISOString } from '@/utils/utils';
import { Button, Card, Col, DatePicker, Form, Input, Modal, Radio, Row, Select, Spin } from 'antd';
import moment from 'moment';
import mm from 'moment-timezone';
import { useEffect } from 'react';
import { useModel } from 'umi';
import TableCongTrinhTrungTen from '../../components/TableCongTrinhTrungTen';
import TableMinhChung from '../../components/TableMinhChung';
import TableThanhVien from '../../components/TableThanhVien';

mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormHuongDanNCS = (props: { getData: any }) => {
  const [form] = Form.useForm();

  const {
    loading,
    record,
    setVisibleForm,
    edit,
    setVisibleCongTrinhTrung,
    danhSachThanhVien,
    setDanhSachMinhChung,
    setDanhSachThanhVien,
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

  useEffect(() => {
    return () => {
      setDanhSachMinhChung([]);
      setDanhSachThanhVien([]);
    };
  }, []);

  const handleForm = async (values: any, isTrung?: boolean) => {
    values.danhSachThanhVien = danhSachThanhVien?.map((item: KhaiBaoNCKH.ThanhVien) => ({
      ...item,
      nguoiKhaiBao: item?.nguoiKhaiBao?._id,
    }));

    values.thoiGianHuongDanBatDau = toISOString(values?.thoiGianHD?.[0]);
    values.thoiGianHuongDanKetThuc = toISOString(values?.thoiGianHD?.[1]);

    const payloadPutQuanLyKhoaHoc = {
      ...record?.khaiBaoNCKH,
      ...values,
      thoiGianHD: undefined,
      danhMucNCKH: ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS,
      khaiBaoNCKH: undefined,
    };
    Object.keys(payloadPutQuanLyKhoaHoc)?.map((key) => {
      if (!payloadPutQuanLyKhoaHoc[key]) payloadPutQuanLyKhoaHoc[key] = null;
    });
    const responseCongTrinhKhoaHoc: KhaiBaoNCKH.QuanLyKhoaHoc = !edit
      ? await postQuanLyKhoaHocModel({
          ...values,
          tenSanPhamNCKH: values?.hoTenHocVien,
          danhMucNCKH: ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS,
          khaiBaoNCKH: undefined,
        })
      : await putQuanLyKhoaHocModel(record?.khaiBaoNCKH?._id ?? '', payloadPutQuanLyKhoaHoc);
    if (responseCongTrinhKhoaHoc?._id) {
      const payloadKhaiBaoNCKH = {
        ...(values?.khaiBaoNCKH ?? {}),
        dotKhaiBao: values?.dotKhaiBao,
        minhChung: danhSachMinhChung,
        danhMucNCKH: ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS,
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
    <Card title="Bổ sung Hướng dẫn Nghiên cứu sinh/Học viên cao học">
      <Spin spinning={loading}>
        <Form
          scrollToFirstError
          layout="vertical"
          onFinish={async (values) => {
            setSearchKey(values?.tenSanPhamNCKH);
            const danhSachCongTrinhTrung = values?.tenSanPhamNCKH
              ? await searchCongTrinhTrungByTenModel({
                  ten: values?.tenSanPhamNCKH,
                  danhMucNCKH: ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS,
                  id: record?.khaiBaoNCKH?._id,
                })
              : [];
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
            <Col md={12}>
              <Form.Item
                name="hoTenHocVien"
                label="Họ và tên học viên"
                initialValue={record?.khaiBaoNCKH?.hoTenHocVien}
                rules={[...rules.required, ...rules.ten]}
              >
                <Input placeholder="Họ và tên học viên" />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name="doiTuong"
                label="Đối tượng"
                initialValue={record?.khaiBaoNCKH?.doiTuong ?? EDoiTuongHuongDanNCS.NCS}
                rules={[...rules.required]}
              >
                <Radio.Group
                  options={Object.values(EDoiTuongHuongDanNCS).map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col>

            {!edit && (
              <Col md={12}>
                <Form.Item
                  name="vaiTroKhcn"
                  label="Trách nhiệm hướng dẫn"
                  initialValue={record?.khaiBaoNCKH?.vaiTroKhcn ?? EVaiTroKHCN.GV_HD_CHINH}
                  rules={[...rules.required]}
                >
                  <Select
                    placeholder="Chọn trách nhiệm"
                    options={[EVaiTroKHCN.GV_HD_CHINH, EVaiTroKHCN.DONG_GV_HD].map((item) => ({
                      value: item,
                      label: item,
                    }))}
                  />
                </Form.Item>
              </Col>
            )}

            {/* <Col md={12}>
              <Form.Item
                name="trachNghiemHD"
                label="Trách nhiệm Hướng dẫn"
                initialValue={record?.khaiBaoNCKH?.trachNghiemHD ?? ETrachNhiemHuongDan.CHINH}
                rules={[...rules.required]}
              >
                <Radio.Group
                  options={Object.values(ETrachNhiemHuongDan).map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col> */}
            <Col md={12}>
              <Form.Item
                name="trangThai"
                label="Trạng thái"
                initialValue={
                  record?.khaiBaoNCKH?.trangThai ?? ETrangThaiHuongDanNCS.DANG_HUONG_DAN
                }
                rules={[...rules.required]}
              >
                <Radio.Group
                  options={Object.values(ETrangThaiHuongDanNCS).map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={edit ? 12 : 24}>
              <Form.Item
                name="thoiGianHD"
                label="Thời gian hướng dẫn"
                initialValue={[
                  record?.khaiBaoNCKH?.thoiGianHuongDanBatDau
                    ? moment(record?.khaiBaoNCKH?.thoiGianHuongDanBatDau)
                    : undefined,
                  record?.khaiBaoNCKH?.thoiGianHuongDanKetThuc
                    ? moment(record?.khaiBaoNCKH?.thoiGianHuongDanKetThuc)
                    : undefined,
                ]}
                rules={[...rules.required]}
              >
                <DatePicker.RangePicker style={{ width: '100%' }} picker="month" format="MM/YYYY" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="coSoDaoTao"
                label="Cơ sở đào tạo"
                initialValue={record?.khaiBaoNCKH?.coSoDaoTao}
                rules={[...rules.required, ...rules.text, ...rules.length(200)]}
              >
                <Input.TextArea placeholder="Cơ sở đào tạo" rows={2} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Danh sách người hướng dẫn">
                <TableThanhVien
                  mode="edit"
                  type={ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS}
                  listVaiTro={[EVaiTroKHCN.GV_HD_CHINH, EVaiTroKHCN.DONG_GV_HD]}
                  addNewButton="Thêm người hướng dẫn"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label={<div>Minh chứng</div>}>
                <TableMinhChung
                  mode="edit"
                  footer="Minh chứng có thể là: quyết định giao, quyết định công nhận, bằng ..."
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
          <TableCongTrinhTrungTen danhMucNCKH={ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS} />
        </Modal>
      </Spin>
    </Card>
  );
};

export default FormHuongDanNCS;

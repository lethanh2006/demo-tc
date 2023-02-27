import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { EGiaiDoanKhaiBao, ELoaiCongTrinhKhoaHoc, EVaiTroBangSangChe } from '@/utils/constants';
import rules from '@/utils/rules';
import { toISOString } from '@/utils/utils';
import { Button, Card, Col, DatePicker, Form, Input, Modal, Row, Select, Spin } from 'antd';
import moment from 'moment';
import mm from 'moment-timezone';
import { useEffect } from 'react';
import { useModel } from 'umi';
import TableCongTrinhTrungTen from '../../components/TableCongTrinhTrungTen';
import TableMinhChung from '../../components/TableMinhChung';
import TableThanhVien from '../../components/TableThanhVien';
mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormBangSangChe = (props: { getData: any }) => {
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

    values.ngayCap = toISOString(values.ngayCap);

    const payloadPutQuanLyKhoaHoc = {
      ...record?.khaiBaoNCKH,
      ...values,
      danhMucNCKH: ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE,
      khaiBaoNCKH: undefined,
    };
    Object.keys(payloadPutQuanLyKhoaHoc)?.map((key) => {
      if (!payloadPutQuanLyKhoaHoc[key]) payloadPutQuanLyKhoaHoc[key] = null;
    });
    const responseCongTrinhKhoaHoc: KhaiBaoNCKH.QuanLyKhoaHoc = !edit
      ? await postQuanLyKhoaHocModel({
          ...values,
          danhMucNCKH: ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE,
          khaiBaoNCKH: undefined,
        })
      : await putQuanLyKhoaHocModel(record?.khaiBaoNCKH?._id ?? '', payloadPutQuanLyKhoaHoc);
    if (responseCongTrinhKhoaHoc?._id) {
      const payloadKhaiBaoNCKH = {
        ...(values?.khaiBaoNCKH ?? {}),
        dotKhaiBao: values?.dotKhaiBao,
        minhChung: danhSachMinhChung,
        danhMucNCKH: ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE,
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
    <Card title="Bổ sung bằng độc quyền sáng chế, giải pháp hữu ích">
      <Spin spinning={loading}>
        <Form
          scrollToFirstError
          layout="vertical"
          onFinish={async (values) => {
            setSearchKey(values?.tenSanPhamNCKH);
            const danhSachCongTrinhTrung = await searchCongTrinhTrungByTenModel({
              ten: values?.tenSanPhamNCKH,
              danhMucNCKH: ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE,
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
                label="Tên bằng độc quyền sáng chế, giải pháp hữu ích"
                initialValue={record?.khaiBaoNCKH?.tenSanPhamNCKH}
                rules={[...rules.required, ...rules.text, ...rules.length(400)]}
              >
                <Input.TextArea
                  rows={2}
                  placeholder="Tên bằng độc quyền sáng chế, giải pháp hữu ích"
                />
              </Form.Item>
            </Col>

            <Col md={8}>
              <Form.Item
                name={['ngayCap']}
                label="Ngày cấp / Ngày dự kiến cấp"
                initialValue={
                  record?.khaiBaoNCKH?.ngayCap ? moment(record?.khaiBaoNCKH?.ngayCap) : undefined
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

            <Col md={16}>
              <Form.Item
                name="tenCoQuanCap"
                label="Tên cơ quan cấp"
                initialValue={record?.khaiBaoNCKH?.tenCoQuanCap}
                rules={[...rules.required, ...rules.text, ...rules.length(400)]}
              >
                <Input.TextArea rows={1} placeholder="Tên cơ quan cấp" />
              </Form.Item>
            </Col>
            {!edit ? (
              <Col md={24}>
                <Form.Item
                  name="vaiTroKhcn"
                  label="Vai trò"
                  initialValue={record?.khaiBaoNCKH?.vaiTroKhcn ?? EVaiTroBangSangChe.TAC_GIA_CHINH}
                  rules={[...rules.required]}
                >
                  <Select
                    placeholder="Chọn vai trò"
                    options={[EVaiTroBangSangChe.TAC_GIA_CHINH, EVaiTroBangSangChe.CTV].map(
                      (item) => ({
                        value: item,
                        label: item,
                      }),
                    )}
                  />
                </Form.Item>
              </Col>
            ) : null}

            <Col span={24}>
              <Form.Item label="Danh sách tác giả">
                <TableThanhVien
                  mode="edit"
                  type={ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE}
                  listVaiTro={EVaiTroBangSangChe}
                  addNewButton="Thêm tác giả"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Minh chứng">
                <TableMinhChung
                  mode="edit"
                  footer="Minh chứng có thể là: đơn chấp thuận, giấy chứng nhận, xác nhận đăng..."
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
          <TableCongTrinhTrungTen danhMucNCKH={ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE} />
        </Modal>
      </Spin>
    </Card>
  );
};

export default FormBangSangChe;

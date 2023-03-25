import { EDinhKy, EDoiTuongApDung, EMaDoiTuongApDung } from '@/services/TaiChinh/constant';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormItem = (props: any) => {
  const [form] = Form.useForm();
  const { khoanThu: khoanThuCoDinh } = props;
  const { record, setVisibleForm, edit, postModel, putModel, getModel } = useModel('mucthu');
  const {
    getAllModel: getModelKhoanThu,
    danhSach: danhSachKhoanThu,
    record: recordKhoanThu,
    setRecord: setRecordKhoanThu,
  } = useModel('khoanthu');
  const {
    getAllNamHocModel,
    getAllLopTinChiModel,
    getAllLopHanhChinhModel,
    getAllNganhModel,
    getAllKhoaModel,
    getAllHocKyModel,
    getAllHinhThucDaoTaoModel,
    getAllNienKhoaModel,
  } = useModel('odoo');
  const [danhSachNamHoc, setDanhSachNamHoc] = useState<OdooObject.INamHoc[]>([]);
  const [danhSachHeDaoTao, setDanhSachHeDaoTao] = useState<OdooObject.IHinhThucDaoTao[]>([]);
  const [danhSachNienKhoa, setDanhSachNienKhoa] = useState<OdooObject.IKhoaSinhVien[]>([]);
  const [danhSachNganh, setDanhSachNganh] = useState<OdooObject.INganh[]>([]);
  const [danhSachKhoa, setDanhSachKhoa] = useState<OdooObject.IKhoa[]>([]);
  const [danhSachHocKy, setDanhSachHocKy] = useState<OdooObject.IHocKy[]>([]);
  const [danhSachLopHanhChinh, setDanhSachLopHanhChinh] = useState<OdooObject.ILopHanhChinh[]>([]);
  const [danhSachLopTinChi, setDanhSachLopTinChi] = useState<OdooObject.ILopTinChi[]>([]);
  const [formSubmiting, setFormSubmiting] = useState(false);
  const [donViTienTe, setDonViTienTe] = useState<string>();

  const onChangeKhoanThu = (value: string) => {
    const kt = danhSachKhoanThu?.find((item) => item._id === value);
    setRecordKhoanThu(kt);
    if (kt?.dinhKy === EDinhKy.NAM_HOC && !danhSachNamHoc.length)
      getAllNamHocModel(['id', 'ten_nam_hoc']).then(setDanhSachNamHoc);
    else if (kt?.dinhKy === EDinhKy.HOC_KY && !danhSachHocKy.length)
      getAllHocKyModel(['id', 'ma_ky_nam_hoc']).then(setDanhSachHocKy);

    const loc = kt?.thuocTinhLoc;
    if (loc?.includes(EMaDoiTuongApDung.LOP_TIN_CHI) && !danhSachLopTinChi.length)
      getAllLopTinChiModel(['id', 'ma_lop']).then(setDanhSachLopTinChi);
    if (loc?.includes(EMaDoiTuongApDung.LOP_HANH_CHINH) && !danhSachLopHanhChinh.length)
      getAllLopHanhChinhModel(['id', 'ten_lop_hanh_chinh']).then(setDanhSachLopHanhChinh);
    if (loc?.includes(EMaDoiTuongApDung.NGANH) && !danhSachNganh.length)
      getAllNganhModel(['id', 'name']).then(setDanhSachNganh);
    if (loc?.includes(EMaDoiTuongApDung.KHOA) && !danhSachKhoa.length)
      getAllKhoaModel(['id', 'ten_don_vi', 'ma_don_vi']).then(setDanhSachKhoa);
    if (loc?.includes(EMaDoiTuongApDung.NIEN_KHOA) && !danhSachNienKhoa.length)
      getAllNienKhoaModel(['id', 'ten_hien_thi']).then(setDanhSachNienKhoa);
    if (loc?.includes(EMaDoiTuongApDung.HINH_THUC_DAO_TAO) && !danhSachHeDaoTao.length)
      getAllHinhThucDaoTaoModel(['id', 'ten_hinh_thuc_dao_tao']).then(setDanhSachHeDaoTao);
  };

  useEffect(() => {
    getModelKhoanThu();
  }, []);

  useEffect(() => {
    setDonViTienTe(record?.donViTienTe ?? 'VNĐ');
    if (record?.khoanThu?._id || khoanThuCoDinh)
      onChangeKhoanThu(khoanThuCoDinh ?? record?.khoanThu._id);
    else setRecordKhoanThu(undefined);
  }, [record?._id]);

  const onFinish = async (values: MucThu.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...values,
      kichHoat: true,
      donViTienTe,
    };

    if (edit) {
      putModel(record?._id ?? '', payload, () => getModel({ khoanThu: khoanThuCoDinh })).finally(
        () => setFormSubmiting(false),
      );
    } else
      postModel(payload, () => getModel({ khoanThu: khoanThuCoDinh })).finally(() =>
        setFormSubmiting(false),
      );
  };

  const selectAfter = (
    <Select
      value={donViTienTe}
      onChange={(value) => setDonViTienTe(value)}
      style={{ width: 80 }}
      options={['VNĐ', 'USD'].map((item) => ({ key: item, value: item, label: item }))}
    />
  );

  const selectDoiTuongApDung = (maDoiTuongApDung: EMaDoiTuongApDung) => {
    return (
      <Col md={12} key={maDoiTuongApDung}>
        <Form.Item
          name={['loc', maDoiTuongApDung]}
          label={EDoiTuongApDung[maDoiTuongApDung]}
          rules={[...rules.required]}
          initialValue={record?.loc?.[maDoiTuongApDung]}
        >
          <Select
            placeholder={`Chọn ${EDoiTuongApDung[maDoiTuongApDung].toLowerCase()}`}
            showSearch
            optionFilterProp="label"
            options={
              maDoiTuongApDung === EMaDoiTuongApDung.LOP_TIN_CHI
                ? danhSachLopTinChi.map((item) => ({
                    key: item.id,
                    value: item.id.toString(),
                    label: item.ma_lop,
                  }))
                : maDoiTuongApDung === EMaDoiTuongApDung.LOP_HANH_CHINH
                ? danhSachLopHanhChinh.map((item) => ({
                    key: item.id,
                    value: item.id.toString(),
                    label: item.ten_lop_hanh_chinh,
                  }))
                : maDoiTuongApDung === EMaDoiTuongApDung.NGANH
                ? danhSachNganh.map((item) => ({
                    key: item.id,
                    value: item.id.toString(),
                    label: item.name?.[1],
                  }))
                : maDoiTuongApDung === EMaDoiTuongApDung.KHOA
                ? danhSachKhoa.map((item) => ({
                    key: item.id,
                    value: item.id.toString(),
                    label: item.ma_don_vi + ' - ' + item.ten_don_vi,
                  }))
                : maDoiTuongApDung === EMaDoiTuongApDung.HINH_THUC_DAO_TAO
                ? danhSachHeDaoTao.map((item) => ({
                    key: item.id,
                    value: item.id.toString(),
                    label: item.ten_hinh_thuc_dao_tao,
                  }))
                : maDoiTuongApDung === EMaDoiTuongApDung.NIEN_KHOA
                ? danhSachNienKhoa.map((item) => ({
                    key: item.id,
                    value: item.id.toString(),
                    label: item.ten_hien_thi,
                  }))
                : undefined
            }
          />
        </Form.Item>
      </Col>
    );
  };

  const selectDinhKy = (dinhKy: EDinhKy) => (
    <Form.Item
      name={['metadata', dinhKy]}
      initialValue={record?.metadata?.[dinhKy]}
      label={dinhKy}
      rules={[...rules.required]}
    >
      <Select
        options={
          dinhKy === EDinhKy.NAM
            ? _.range(2023, 2033).map((item) => ({
                key: item,
                value: item,
                label: item,
              }))
            : dinhKy === EDinhKy.QUY
            ? _.range(1, 5).map((item) => ({
                key: item,
                value: item,
                label: item,
              }))
            : dinhKy === EDinhKy.THANG
            ? _.range(1, 13).map((item) => ({
                key: item,
                value: item,
                label: item,
              }))
            : dinhKy === EDinhKy.NAM_HOC
            ? danhSachNamHoc.map((item) => ({
                key: item.id,
                value: item.id,
                label: item.ten_nam_hoc,
              }))
            : danhSachHocKy.map((item) => ({
                key: item.id,
                value: item.id,
                label: item.ma_ky_nam_hoc,
              }))
        }
        placeholder={`Chọn ${dinhKy?.toLowerCase()}`}
        showSearch
        optionFilterProp="label"
      />
    </Form.Item>
  );

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col md={12}>
            <Form.Item
              name="ten"
              label="Tên mức thu"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
              initialValue={record?.ten}
            >
              <Input placeholder="Tên mức thu" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              name="ma"
              label="Mã mức thu"
              rules={[...rules.required, ...rules.text, ...rules.length(20)]}
              initialValue={record?.ma}
            >
              <Input placeholder="Mã mức thu" />
            </Form.Item>
          </Col>

          <Col md={12}>
            <Form.Item
              name="donGia"
              label="Mức thu"
              rules={[...rules.required]}
              initialValue={record?.donGia}
            >
              <InputNumber
                placeholder="Mức thu"
                min={0}
                max={1000000000000}
                addonAfter={selectAfter}
                style={{ width: '100%' }}
                formatter={inputFormat}
                parser={inputParse}
              />
            </Form.Item>
          </Col>

          <Col md={12}>
            <Form.Item
              name="khoanThu"
              label="Khoản thu"
              rules={[...rules.required]}
              initialValue={khoanThuCoDinh ?? record?.khoanThu?._id}
            >
              <Select
                options={danhSachKhoanThu?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: item.ma + ' - ' + item.ten,
                }))}
                onChange={onChangeKhoanThu}
                placeholder="Chọn khoản thu"
                disabled={!!khoanThuCoDinh}
                showSearch
                optionFilterProp="label"
              />
            </Form.Item>
          </Col>
        </Row>

        {recordKhoanThu?.dinhKy ? (
          <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
            <Col span={24}>
              <b>Định kỳ</b>
            </Col>
            <Col md={12}>{selectDinhKy(recordKhoanThu.dinhKy)}</Col>
          </Row>
        ) : null}

        {recordKhoanThu?.thuocTinhLoc ? (
          <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
            <Col span={24}>
              <b>Đối tượng áp dụng</b>
            </Col>
            {Object.entries(EMaDoiTuongApDung).map(([val, item]) =>
              recordKhoanThu?.thuocTinhLoc?.includes(item) ? selectDoiTuongApDung(item) : null,
            )}
          </Row>
        ) : null}

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button
            loading={formSubmiting}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            {!edit ? 'Thêm mức thu' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormItem;

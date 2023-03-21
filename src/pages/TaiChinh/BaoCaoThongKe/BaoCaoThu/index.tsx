import { EKieuHienThi } from '@/services/TaiChinh/constant';
import { getExportThongKeThu, getTongHopThu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import { tienVietNam } from '@/utils/utils';
import { ExportOutlined } from '@ant-design/icons';
import { Button, Col, DatePicker, Form, Row, Select } from 'antd';
import fileDownload from 'js-file-download';
import _ from 'lodash';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import BaoCaoThuTheoDichVu from './BaoCaoThuTheoDichVu';
import BaoCaoThuTheoNgay from './BaoCaoThuTheoNgay';
import BaoCaoThuTheoTrangThai from './BaoCaoThuTheoTrangThai';

const BaoCaoThu = () => {
  const { setFilterParams, filterParams } = useModel('thongketaichinh');
  const { danhSach: danhSachNguonThu, getNguonThuKichHoatModel } = useModel('nguonthu');
  const { danhSach: danhSachKhoanThu, getAllModel: getAllKhoanThu } = useModel('khoanthu');
  const { danhSach: danhSachDotThu, getAllModel: getAllDotThu } = useModel('dotthu');
  const [dataTongHop, setDataTongHop] = useState<{ tongPhaiThu: number; tongDaThu: number }>();
  const [form] = Form.useForm<ThongKeTaiChinh.TFilterBaoCao>();
  const currentYear = moment().year();

  const getParams = (values: ThongKeTaiChinh.TFilterBaoCao) => {
    const { thoiGian, kieuHienThi, ...val } = values;
    const params = {
      ...filterParams,
      ...val,
      thoiGianBatDau: thoiGian?.[0].toISOString(),
      thoiGianKetThuc: thoiGian?.[1].toISOString(),
    };
    setFilterParams(params);
    return params;
  };

  const onFinish = () => {
    form.validateFields().then((values) => {
      const params = getParams(values);
      getTongHopThu(params).then((response) => {
        setDataTongHop(response.data?.data);
      });
    });
  };

  useEffect(() => {
    getNguonThuKichHoatModel();
    onFinish();
  }, []);

  const onExport = () => {
    form.validateFields().then((values) => {
      const params = getParams(values);
      getExportThongKeThu(params).then((response) => {
        fileDownload(response.data, 'Thống kê thu.xlsx');
      });
    });
  };

  const onChangeNam = (nam: any) => {
    if (filterParams?.kieuHienThi === EKieuHienThi.NGAY && !nam)
      setFilterParams({ ...filterParams, kieuHienThi: EKieuHienThi.NAM });
    onFinish();
  };

  const onChangeNguonThu = (nguonThu: any) => {
    if (nguonThu) {
      getAllKhoanThu(false, undefined, { nguonThu });
    }
    form.setFieldsValue({ khoan: undefined, dot: undefined });
    onFinish();
  };

  const onChangeKhoanThu = (khoanThu: any) => {
    if (khoanThu) {
      form.setFieldsValue({ dot: undefined });
    }
    getAllDotThu(false, undefined, { khoanThu });
    onFinish();
  };

  return (
    <>
      <Form form={form} layout="vertical">
        <Row style={{ gap: 8, marginBottom: 16 }}>
          <Form.Item name="nam" label="" initialValue={currentYear}>
            <Select
              options={_.range(2023, currentYear + 1).map((y) => ({ key: y, value: y, label: y }))}
              optionFilterProp="label"
              style={{ width: 100 }}
              allowClear
              onChange={onChangeNam}
            />
          </Form.Item>
          <Form.Item name="nguon" label="">
            <Select
              options={danhSachNguonThu?.map((y) => ({
                key: y._id,
                value: y._id,
                label: y.ma + ' - ' + y.name,
              }))}
              optionFilterProp="label"
              style={{ width: 250 }}
              placeholder="Chọn nguồn thu"
              onChange={onChangeNguonThu}
              allowClear
            />
          </Form.Item>
          <Form.Item name="khoan" label="">
            <Select
              options={danhSachKhoanThu?.map((y) => ({
                key: y._id,
                value: y._id,
                label: y.ma + ' - ' + y.ten,
              }))}
              optionFilterProp="label"
              style={{ width: 250 }}
              placeholder="Chọn khoản thu"
              onChange={onChangeKhoanThu}
              allowClear
            />
          </Form.Item>
          <Form.Item name="dot" label="">
            <Select
              options={danhSachDotThu?.map((y) => ({
                key: y._id,
                value: y._id,
                label: y.tenDot,
              }))}
              optionFilterProp="label"
              style={{ width: 250 }}
              placeholder="Chọn đợt thu"
              onChange={onChangeNam}
              allowClear
            />
          </Form.Item>
          <Form.Item name="thoiGian" label="">
            <DatePicker.RangePicker
              format={'DD/MM/YYYY'}
              style={{ width: 250 }}
              onChange={(values) => onChangeNam(values?.[0])}
              allowClear
            />
          </Form.Item>

          <Button type="primary" icon={<ExportOutlined />} onClick={onExport}>
            Xuất thống kê
          </Button>
        </Row>
      </Form>

      <Row gutter={[16, 16]}>
        <Col span={24}>
          Tổng phải thu: <b>{tienVietNam(dataTongHop?.tongPhaiThu ?? 0)}</b>
          <br />
          Tổng đã thu: <b>{tienVietNam(dataTongHop?.tongDaThu ?? 0)}</b>
        </Col>

        <Col span={24}>
          <BaoCaoThuTheoNgay />
        </Col>
        <Col span={24}>
          <BaoCaoThuTheoDichVu />
        </Col>
        <Col span={24}>
          <BaoCaoThuTheoTrangThai />
        </Col>
      </Row>
    </>
  );
};

export default BaoCaoThu;

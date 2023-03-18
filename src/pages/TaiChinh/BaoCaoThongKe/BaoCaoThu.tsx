import ColumnChart from '@/components/Chart/Column';
import { EKieuHienThi, KieuHienThi } from '@/services/TaiChinh/constant';
import { getExportThongKeThu, getTongHopThu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import { tienVietNam } from '@/utils/utils';
import { ExportOutlined, FilterOutlined } from '@ant-design/icons';
import { Button, Col, DatePicker, Empty, Form, Row, Select, Spin } from 'antd';
import fileDownload from 'js-file-download';
import _ from 'lodash';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const BaoCaoThu = () => {
  const { getThongKeThuModel, record, loading } = useModel('thongketaichinh');
  const { danhSach: danhSachNguonThu, getNguonThuKichHoatModel } = useModel('nguonthu');
  const { danhSach: danhSachKhoanThu, getAllModel: getAllKhoanThu } = useModel('khoanthu');
  const { danhSach: danhSachDotThu, getAllModel: getAllDotThu } = useModel('dotthu');
  const [dataTongHop, setDataTongHop] = useState<{ tongPhaiThu: number; tongDaThu: number }>();
  const [kieuHienThi, setKieuHienThi] = useState(EKieuHienThi.NAM);
  const [form] = Form.useForm<ThongKeTaiChinh.TFilterBaoCaoThu>();
  const currentYear = moment().year();

  useEffect(() => {
    form.setFieldsValue({ nam: currentYear });
    getNguonThuKichHoatModel();
  }, []);

  const onFinish = async (values: ThongKeTaiChinh.TFilterBaoCaoThu) => {
    const { thoiGian, ...val } = values;
    const params = {
      ...val,
      thoiGianBatDau: thoiGian?.[0],
      thoiGianKetThuc: thoiGian?.[1],
      kieuHienThi,
    };
    getTongHopThu(params).then((response) => {
      setDataTongHop(response.data?.data);
    });
    await getThongKeThuModel(params);
  };

  const onExport = () => {
    form.validateFields().then((values) => {
      const { thoiGian, ...val } = values;
      const params = {
        ...val,
        thoiGianBatDau: thoiGian?.[0],
        thoiGianKetThuc: thoiGian?.[1],
        kieuHienThi,
      };
      getExportThongKeThu(params).then((response) => {
        fileDownload(response.data, 'Thống kê thu.xlsx');
      });
    });
  };

  const onChangeNguonThu = (nguonThu: any) => {
    if (nguonThu) {
      getAllKhoanThu(false, undefined, { nguonThu });
      form.setFieldsValue({ khoan: undefined, dot: undefined });
    }
  };

  const onChangeKhoanThu = (khoanThu: any) => {
    if (khoanThu) {
      getAllDotThu(false, undefined, { khoanThu });
      form.setFieldsValue({ dot: undefined });
    }
  };

  const onChangeKieuHienThi = (val: EKieuHienThi) => {
    setKieuHienThi(val);
    form.validateFields().then((values) => {
      const { thoiGian, ...val1 } = values;
      getThongKeThuModel({
        ...val1,
        thoiGianBatDau: thoiGian?.[0],
        thoiGianKetThuc: thoiGian?.[1],
        kieuHienThi: val,
      });
    });
  };

  return (
    <>
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Row style={{ gap: 8, marginBottom: 16 }}>
          <Form.Item name="nam" label="">
            <Select
              options={_.range(2023, currentYear + 1).map((y) => ({ key: y, value: y, label: y }))}
              optionFilterProp="label"
              style={{ width: 100 }}
              allowClear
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
          <Form.Item name="khoanThu" label="">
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
          <Form.Item name="dotThu" label="">
            <Select
              options={danhSachDotThu?.map((y) => ({
                key: y._id,
                value: y._id,
                label: y.tenDot,
              }))}
              optionFilterProp="label"
              style={{ width: 250 }}
              placeholder="Chọn đợt thu"
              allowClear
            />
          </Form.Item>
          <Form.Item name="thoiGian" label="">
            <DatePicker.RangePicker format={'DD/MM/YYYY'} style={{ width: 250 }} allowClear />
          </Form.Item>
          <Button htmlType="submit" type="primary" icon={<FilterOutlined />}>
            Thống kê
          </Button>
          <Button icon={<ExportOutlined />} onClick={onExport}>
            Xuất thống kê
          </Button>
        </Row>
      </Form>

      <Row gutter={[16, 16]}>
        <Col span={24} md={12}>
          Tổng phải thu: <b>{tienVietNam(dataTongHop?.tongPhaiThu ?? 0)}</b>
          <br />
          Tổng đã thu: <b>{tienVietNam(dataTongHop?.tongDaThu ?? 0)}</b>
        </Col>
        <Col span={24} md={12} style={{ textAlign: 'right' }}>
          <Select
            options={Object.entries(EKieuHienThi).map(([val, item]) => ({
              key: val,
              value: item,
              label: 'Xem theo ' + KieuHienThi[item],
            }))}
            value={kieuHienThi}
            style={{ width: 200, textAlign: 'left' }}
            onChange={(val) => onChangeKieuHienThi(val)}
          />
        </Col>

        <Col span={24}>
          <Spin spinning={loading}>
            {record?.duLieu.length ? (
              <ColumnChart
                height={500}
                xLabel={record?.tenTrucX}
                yLabel={record?.tenTrucY}
                data={record?.duLieu?.map((item) => ({ x: item.ten, y: item.giaTri })) ?? []}
              />
            ) : (
              <Empty description="Không có dữ liệu thống kê" style={{ margin: '32px 0' }} />
            )}
          </Spin>
        </Col>
      </Row>
    </>
  );
};

export default BaoCaoThu;

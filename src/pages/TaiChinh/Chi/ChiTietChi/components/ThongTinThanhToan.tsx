import TableDanhSachGiaoDich from '@/pages/TaiChinh/Thu/ChiTietThu/components/TableDanhSachGiaoDich';
import { ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { EditOutlined } from '@ant-design/icons';
import { Button, Card, Col, DatePicker, Descriptions, Form, InputNumber, Row, Tabs } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import TableDanhSachKhoanChi from './TableDanhSachKhoanChi';

const ThongTinThanhToan = (props: { setVisible: any }) => {
  const { setVisible } = props;
  const { record, putChiTietChiModel, getByIdModel, getModel } = useModel('chitietchi');
  const [activeTab, setActiveTab] = useState('1');
  const [form] = Form.useForm<ChiTietThu.IThongTinGiaoDich>();

  const onFinish = (val: ChiTietThu.IThongTinGiaoDich) => {
    putChiTietChiModel(
      record?.ma ?? '',
      {
        soTien: val.soTienDaTra,
        thoiGianGiaoDich: val.thoiGianThucHien,
      },
      false,
    ).then(() => {
      getModel();
      getByIdModel(record?._id ?? '');
    });
  };

  return (
    <Card title="Thông tin thanh toán">
      <Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
        <Col span={24}>
          <b>Trạng thái:</b>{' '}
          {record?.trangThai ? ETrangThaiThanhToan?.[record.trangThai] : <i>Đang cập nhật</i>}
        </Col>
        <Col span={24}>
          <b>Họ và tên:</b> {record?.khachHang?.hoTen ?? <i>Đang cập nhật</i>}
        </Col>
      </Row>

      <Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
        <Col span={8}>
          <b>Khoa/viện:</b>
        </Col>
        <Col span={8}>
          <b>Vai trò:</b>
        </Col>
        <Col span={8}>
          <b>Học hàm:</b>
        </Col>
        <Col span={8}>
          <b>Học vị:</b>
        </Col>
        <Col span={8}>
          <b>Khóa:</b>
        </Col>
        <Col span={8}>
          <b>Ngành:</b>
        </Col>
        <Col span={8}>
          <b>Tên lớp:</b>
        </Col>
        <Col span={8}>
          <b>Năm học:</b>
        </Col>
        <Col span={8}>
          <b>Học kỳ:</b>
        </Col>
      </Row>

      <Form form={form} onFinish={onFinish} layout="vertical">
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Số tiền phải chi">
            {inputFormat(record?.soTienPhaiChi ?? 0)}
          </Descriptions.Item>
          <Descriptions.Item label="Số tiền đã chi">
            {inputFormat(record?.soTienDaChi ?? 0)}
          </Descriptions.Item>
          <Descriptions.Item label="Số tiền còn lại phải chi">
            {inputFormat(record?.soTienConLai ?? 0)}
          </Descriptions.Item>
          <Descriptions.Item label="Số tiền hoàn trả">
            {inputFormat(record?.soTienHoanTra ?? 0)}
          </Descriptions.Item>
          <Descriptions.Item label="Thanh toán">
            <Form.Item name="soTienDaTra" label="" rules={[...rules.required]}>
              <InputNumber
                placeholder="Số tiền thanh toán"
                min={0}
                style={{ width: '100%' }}
                formatter={inputFormat}
                parser={inputParse}
              />
            </Form.Item>
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian thanh toán">
            <Form.Item name="thoiGianThucHien" label="" rules={[...rules.required]}>
              <DatePicker
                placeholder="Thời gian thanh toán"
                style={{ width: '100%' }}
                showTime
                format={'HH:mm DD/MM/YYYY'}
              />
            </Form.Item>
          </Descriptions.Item>
        </Descriptions>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
          <Button htmlType="submit" icon={<EditOutlined />} type="primary">
            Cập nhật thông tin thanh toán
          </Button>
        </div>
      </Form>

      <Tabs activeKey={activeTab} onChange={(tab) => setActiveTab(tab)}>
        <Tabs.TabPane key={'1'} tab="Chi tiết" />
        <Tabs.TabPane key={'2'} tab="Lịch sử thanh toán" />
      </Tabs>
      {activeTab === '1' ? (
        <TableDanhSachKhoanChi value={record?.danhSachSanPhamChi ?? []} />
      ) : (
        <TableDanhSachGiaoDich value={record?.danhSachGiaoDich ?? []} onChange={onFinish} />
      )}

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
        <Button onClick={() => setVisible(false)}>Đóng</Button>
      </div>
    </Card>
  );
};

export default ThongTinThanhToan;

import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Row, Select, Input, Tooltip, message } from 'antd';
import { PlusOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import moment from 'moment';
import BlockHocPhan from './BlockHocPhan';
import { useEffect, useState } from 'react';
import './style.less';
import { currencyFormat } from '@/utils/utils';

const FormComponent = () => {
  const [form] = Form.useForm();
  const {
    loading,
    visibleForm,
    setVisibleForm,
    donDangKy,
    postDangKySachEdModel,
    getMyDangKySachEdModel,
    getDangKySachPriceModel,
  } = useModel('dangkysached');
  const { recordDot } = useModel('dotdangkyed');
  const { initialState } = useModel('@@initialState');
  const { currentUser } = initialState;
  const [price6Thang, setPrice6Thang] = useState<number>(0);
  const [price12Thang, setPrice12Thang] = useState<number>(0);
  const [loaiTaiKhoanEd, setLoaiTaiKhoanEd] = useState<string>('undefined');

  useEffect(() => {
    getDangKySachPriceModel('6Thang').then((res: number) => {
      setPrice6Thang(res);
    });
    getDangKySachPriceModel('12Thang').then((res: number) => {
      setPrice12Thang(res);
    });
  }, [price6Thang, price12Thang]);

  return (
    <div>
      <Card loading={loading} title="Thêm mới">
        <Form
          layout="vertical"
          form={form}
          onFinish={async (values) => {
            values = {
              ...values,
              dotDangKy: recordDot?._id,
              nam: Number(moment().format('YYYY')),
              hoTen: currentUser?.name,
              email: currentUser?.email,
              maSv: currentUser?.ma_dinh_danh,
              loaiTaiKhoanEd:
                values.loaiTaiKhoanEd !== 'undefined' ? values.loaiTaiKhoanEd : undefined,
            };
            if (values.hocPhanDangKy.length === 0 && values.loaiTaiKhoanEd === undefined) {
              message.info('Loại tài khoản ED và học phần đăng ký không được bỏ trống cả hai!');
            } else {
              postDangKySachEdModel(values).then(() => {
                getMyDangKySachEdModel(recordDot?._id ?? '');
                setPrice6Thang(0);
                setPrice12Thang(0);
              });
              form.resetFields();
            }
          }}
        >
          <Row gutter={[12, 12]}>
            <Col xs={24} md={24} lg={12} xl={12}>
              <Form.Item
                name="hinhThucDaoTaoId"
                label="Hình thức đào tạo"
                rules={[...rules.required]}
                initialValue={donDangKy?.hinhThucDaoTaoId ?? undefined}
              >
                <Select placeholder="Hình thức đào tạo">
                  <Select.Option value={8}>Đại học chính quy</Select.Option>
                  <Select.Option value={6}>Vừa học vừa làm</Select.Option>
                  <Select.Option value={5}>Bồi dưỡng ngắn hạn</Select.Option>
                  <Select.Option value={7}>Đại học từ xa</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={24} lg={12} xl={12}>
              <Form.Item
                name="maLopHanhChinh"
                label="Mã lớp hành chính"
                rules={[...rules.required, ...rules.text]}
                initialValue={donDangKy?.maLopHanhChinh}
              >
                <Input placeholder="Mã lớp hành chính" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={[12, 12]}>
            <Col xs={24} md={24} lg={12} xl={12}>
              <Form.Item
                name="ngaySinh"
                label="Ngày sinh"
                rules={[...rules.required, ...rules.ngaySinh]}
                initialValue={donDangKy?.ngaySinh ? moment(donDangKy?.ngaySinh) : undefined}
              >
                <DatePicker style={{ width: '100%' }} format="DD-MM-YYYY" placeholder="Ngày sinh" />
              </Form.Item>
            </Col>
            <Col xs={24} md={24} lg={12} xl={12}>
              <Form.Item
                name="loaiTaiKhoanEd"
                label="Loại tài khoản ED"
                initialValue={donDangKy?.loaiTaiKhoanEd ?? undefined}
              >
                <Select
                  placeholder="Loại tài khoản ED"
                  onChange={(value) => setLoaiTaiKhoanEd(value)}
                >
                  <Select.Option value="6Thang">6 Tháng</Select.Option>
                  <Select.Option value="12Thang">12 Tháng</Select.Option>
                  <Select.Option value="undefined">Không đăng ký tài khoản</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Form.List name="hocPhanDangKy" initialValue={donDangKy?.hocPhanDangKy ?? []}>
              {(fields, { add, remove }) => {
                return (
                  <>
                    {fields.map((field, index) => (
                      <Card
                        bodyStyle={{ padding: '8px 24px', width: '100%', marginTop: '1rem' }}
                        title={
                          <>
                            <div style={{ float: 'left' }}>Học phần {index + 1}</div>
                            <Tooltip title="Xóa">
                              <CloseCircleOutlined
                                style={{ float: 'right', marginTop: 4, marginLeft: 8 }}
                                onClick={() => remove(field.name)}
                              />
                            </Tooltip>
                          </>
                        }
                      >
                        <BlockHocPhan field={{ ...field }} />
                      </Card>
                    ))}
                    <Form.Item style={{ width: '100%', marginTop: '1rem' }}>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        block
                        icon={<PlusOutlined />}
                        style={{ width: '100%' }}
                      >
                        Thêm học phần
                      </Button>
                    </Form.Item>
                  </>
                );
              }}
            </Form.List>
          </Row>

          <Row>
            <Col xs={24} md={24} lg={12} xl={12}>
              <Form.Item style={{ marginBottom: 0 }}>
                <Button
                  loading={loading}
                  style={{ marginRight: 8 }}
                  htmlType="submit"
                  type="primary"
                >
                  Tạo
                </Button>

                <Button
                  onClick={() => {
                    setVisibleForm(false);
                    form.resetFields();
                  }}
                >
                  Đóng
                </Button>
              </Form.Item>
            </Col>
            <Col xs={24} md={24} lg={12} xl={12}>
              <h3 style={{ color: 'red', marginTop: '5px' }}>
                Tổng tiền:
                {loaiTaiKhoanEd === '6Thang'
                  ? currencyFormat(price6Thang)
                  : loaiTaiKhoanEd === '12Thang'
                  ? currencyFormat(price12Thang)
                  : 0}{' '}
                VNĐ
              </h3>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default FormComponent;

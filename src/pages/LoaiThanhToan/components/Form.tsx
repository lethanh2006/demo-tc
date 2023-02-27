/* eslint-disable no-param-reassign */
import rules from '@/utils/rules';
import { Button, Card, Form, Input, Select } from 'antd';
import { useState } from 'react';
import { useAccess, useModel } from 'umi';

const FormLoaiThanhToan = () => {
  const [form] = Form.useForm();
  const access = useAccess();
  const { loading, record, setVisibleForm, edit, putLoaiThanhToanModel, postLoaiThanhToanModel } =
    useModel('loaithanhtoan');
  const { danhSachHinhThucDaoTao } = useModel('lophanhchinh');
  const [phamVi, setPhamVi] = useState<string>(record?.phamVi ?? '');
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values: LoaiThanhToan.Record) => {
          // eslint-disable-next-line no-underscore-dangle
          if (edit) putLoaiThanhToanModel({ id: record._id, data: { ...record, ...values } });
          else postLoaiThanhToanModel({ ...values, editable: true });
        }}
        form={form}
      >
        <Form.Item
          name="loaiThanhToan"
          label="Loại thanh toán"
          rules={[...rules.required, ...rules.text]}
          initialValue={record?.loaiThanhToan}
        >
          <Input placeholder="Loại thanh toán" />
        </Form.Item>
        <Form.Item
          name="dinhKy"
          label="Định kỳ"
          rules={[...rules.required]}
          initialValue={record?.dinhKy}
        >
          <Select placeholder="Định kỳ">
            {[
              'Theo đợt',
              'Hàng tháng',
              'Hàng quý',
              '6 tháng',
              'Hàng năm',
              'Theo kỳ học',
              'Theo năm học',
            ].map((item: string) => (
              <Select.Option key={item} value={item}>
                {item}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        {(access.admin || access.nhanVien) && (
          <>
            <Form.Item
              initialValue={record?.phamVi}
              rules={[...rules.required]}
              name="phamVi"
              label="Phạm vi"
            >
              <Select onChange={(val: string) => setPhamVi(val)} placeholder="Phạm vi">
                {['Tất cả', 'Hình thức đào tạo'].map((item) => (
                  <Select.Option key={item} value={item}>
                    {item}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

            {phamVi === 'Hình thức đào tạo' && (
              <Form.Item
                initialValue={record?.hinhThucDaoTaoId}
                rules={[...rules.required]}
                name="hinhThucDaoTaoId"
                label="Hình thức đào tạo"
              >
                <Select placeholder="Hình thức đào tạo">
                  {danhSachHinhThucDaoTao?.map((item) => (
                    <Select.Option key={item.id} value={item.id}>
                      {item.ten_hinh_thuc_dao_tao}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            )}
          </>
        )}

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {!edit ? 'Thêm mới' : 'Lưu'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormLoaiThanhToan;

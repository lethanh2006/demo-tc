import { ECapNghiemThu, EKetQuaNghiemThu } from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Card, DatePicker, Form, Select } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const FormTrangThaiNghiemThu = (props: { listKetQuaNghiemThu: any }) => {
  const [form] = Form.useForm();

  const {
    recordTrangThaiNghiemThu,
    setVisibleFormTrangThaiNghiemThu,
    editTrangThaiNghiemThu,
    danhSachTrangThaiNghiemThu,
    setDanhSachTrangThaiNghiemThu,
  } = useModel('khaibaonckh');

  const [capNghiemThu, setCapNghiemThu] = useState<ECapNghiemThu | undefined>(
    recordTrangThaiNghiemThu?.capNghiemThu,
  );

  return (
    <Card
      title={
        editTrangThaiNghiemThu
          ? 'Chỉnh sửa trạng thái nghiệm thu'
          : 'Thêm mới trạng thái nghiệm thu'
      }
    >
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listTrangThaiNghiemThuTemp = [...danhSachTrangThaiNghiemThu];
          if (!editTrangThaiNghiemThu) {
            listTrangThaiNghiemThuTemp.push({ ...values });
          } else
            listTrangThaiNghiemThuTemp.splice(
              recordTrangThaiNghiemThu?.index ? recordTrangThaiNghiemThu.index - 1 : 0,
              1,
              {
                ...values,
              },
            );
          setDanhSachTrangThaiNghiemThu(listTrangThaiNghiemThuTemp);
          setVisibleFormTrangThaiNghiemThu(false);
        }}
      >
        <Form.Item
          name={['thoiGian']}
          label="Thời gian nghiệm thu"
          rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={
            recordTrangThaiNghiemThu?.thoiGian
              ? moment(recordTrangThaiNghiemThu.thoiGian)
              : undefined
          }
        >
          <DatePicker
            disabledDate={(cur) => moment(cur).isAfter()}
            placeholder="Thời gian nghiệm thu"
            format="DD/MM/YYYY"
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          initialValue={recordTrangThaiNghiemThu?.capNghiemThu}
          style={{ marginBottom: 6 }}
          name={['capNghiemThu']}
          label="Cấp nghiệm thu"
          rules={[...rules.required]}
        >
          <Select
            onChange={(val) => setCapNghiemThu(val)}
            placeholder="Cấp nghiệm thu"
            options={Object.values(ECapNghiemThu).map((item) => ({ label: item, value: item }))}
          />
        </Form.Item>
        {/* {capNghiemThu === ECapNghiemThu.CHINH_THUC && (
          <Form.Item
            name={['isDungHan']}
            label="Trạng thái nghiệm thu"
            initialValue={recordTrangThaiNghiemThu?.isDungHan}
            rules={[...rules.required]}
            style={{ marginBottom: 6 }}
          >
            <Select
              allowClear
              placeholder="Trạng thái nghiệm thu"
              options={[
                { label: 'Đúng hạn', value: true },
                { label: 'Quá hạn', value: false },
              ]}
            />
          </Form.Item>
        )} */}
        <Form.Item
          style={{ marginBottom: 6 }}
          name={['ketQuaNghiemThu']}
          label="Kết quả nghiệm thu"
          initialValue={recordTrangThaiNghiemThu?.ketQuaNghiemThu}
          rules={[...rules.required]}
        >
          <Select
            placeholder="Kết quả nghiệm thu"
            options={Object.values(
              props.listKetQuaNghiemThu || [EKetQuaNghiemThu.DAT, EKetQuaNghiemThu.KHONG_DAT],
            ).map((item) => ({
              label: item,
              value: item,
            }))}
          />
        </Form.Item>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormTrangThaiNghiemThu(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormTrangThaiNghiemThu;

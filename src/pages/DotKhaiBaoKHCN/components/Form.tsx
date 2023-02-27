import { ELoaiDotKhaiBaoKHCN } from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Card, DatePicker, Form, Input, Select } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const FormDotKhaiBaoKHCN = () => {
  const [form] = Form.useForm();
  const { loading, setVisibleForm, postModel, edit, record, putModel, getModel } =
    useModel('dotkhaibaokhcn');
  const [type, setType] = useState<ELoaiDotKhaiBaoKHCN | undefined>(record?.thoiGian?.type);
  // const [chot, setChot] = useState<boolean>(record?.chot ?? false);
  const styleDatePicker = {
    width: '100%',
  };
  const renderDatePicker = () => {
    if (!type) return <div />;
    let datePickerElement = <div />;
    let name: string | string[] = '';
    let initialValue;

    switch (type) {
      case ELoaiDotKhaiBaoKHCN.MOC_THOI_GIAN_NAM: {
        initialValue = moment(new Date(record?.thoiGian?.year ?? 2022, 1, 1));
        name = 'year';

        datePickerElement = <DatePicker style={styleDatePicker} picker="year" />;
        break;
      }
      case ELoaiDotKhaiBaoKHCN.MOC_THOI_GIAN_NGAY: {
        name = 'date';
        datePickerElement = <DatePicker format={'DD/MM/YYYY'} style={styleDatePicker} />;
        initialValue = moment(record?.thoiGian?.date);
        break;
      }
      case ELoaiDotKhaiBaoKHCN.TU_NAM_DEN_NAM: {
        name = 'time';
        datePickerElement = <DatePicker.RangePicker style={styleDatePicker} picker="year" />;
        initialValue = [
          moment(new Date(record?.thoiGian?.startYear ?? 2022, 1, 1)),
          moment(new Date(record?.thoiGian?.endYear ?? 2022, 1, 1)),
        ];
        break;
      }
      case ELoaiDotKhaiBaoKHCN.TU_NGAY_DEN_NGAY: {
        name = 'time';
        datePickerElement = (
          <DatePicker.RangePicker format="HH:mm DD/MM/YYYY" showTime style={styleDatePicker} />
        );
        initialValue = [moment(record?.thoiGian?.startDate), moment(record?.thoiGian?.endDate)];
        break;
      }
    }
    return (
      <Form.Item
        label="Thời gian"
        name={name}
        initialValue={initialValue}
        rules={[...rules.required]}
      >
        {datePickerElement}
      </Form.Item>
    );
  };

  const handleRequestData = (values: any) => {
    switch (values?.thoiGian?.type) {
      case ELoaiDotKhaiBaoKHCN.MOC_THOI_GIAN_NAM: {
        values.thoiGian.year = +values?.year?.format('YYYY');
        break;
      }
      case ELoaiDotKhaiBaoKHCN.MOC_THOI_GIAN_NGAY: {
        values.thoiGian.date = values?.date;
        break;
      }
      case ELoaiDotKhaiBaoKHCN.TU_NAM_DEN_NAM: {
        const arrTime = values?.time ?? [];
        values.thoiGian.startYear = +arrTime?.[0]?.format('YYYY');
        values.thoiGian.endYear = +arrTime?.[1]?.format('YYYY');
        break;
      }
      case ELoaiDotKhaiBaoKHCN.TU_NGAY_DEN_NGAY: {
        const arrTime = values?.time ?? [];
        values.thoiGian.startDate = arrTime?.[0];
        values.thoiGian.endDate = arrTime?.[1];
        break;
      }
    }
  };

  const getData = () => {
    getModel(undefined, 'pageable');
  };

  return (
    <Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} đợt khai báo`}>
      <Form
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          handleRequestData(values);
          if (edit) {
            putModel(record?._id ?? '', { ...record, ...values, time: undefined }, getData);
          } else postModel({ ...values, time: undefined }, getData);
        }}
        form={form}
      >
        <Form.Item
          initialValue={record?.tenDotKhaiBao}
          name="tenDotKhaiBao"
          label="Tên đợt khai báo"
          rules={[...rules.required, ...rules.length(200)]}
        >
          <Input placeholder="Nhập tên đợt" />
        </Form.Item>

        <Form.Item
          initialValue={record?.thoiGian?.type}
          name={['thoiGian', 'type']}
          label="Loại"
          rules={[...rules.required]}
        >
          <Select
            onChange={(val) => setType(val)}
            options={Object.values(ELoaiDotKhaiBaoKHCN).map((item) => ({
              label: item,
              value: item,
            }))}
            placeholder="Chọn loại"
          />
        </Form.Item>

        {renderDatePicker()}
        {/* <Form.Item name={'chot'} initialValue={record?.chot ?? false}>
          <Checkbox
            checked={chot}
            onChange={(e) => {
              setChot(e.target.checked);
            }}
          />{' '}
          Chốt danh sách khai báo
        </Form.Item> */}
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormDotKhaiBaoKHCN;

import rules from '@/utils/rules';
import { AutoComplete, Form, InputNumber } from 'antd';
import { useModel } from 'umi';

const BlockKinhPhi = (props: { fieldName: string; notRequired?: boolean }) => {
  const { record } = useModel('khaibaonckh');
  return (
    <>
      <Form.Item
        initialValue={record?.khaiBaoNCKH?.[props.fieldName]?.giaTien}
        labelCol={{ span: 8 }}
        name={[props.fieldName, 'giaTien']}
        label="Tổng kinh phí"
        rules={props?.notRequired ? [] : [...rules.required]}
        style={{ marginBottom: 6 }}
      >
        <InputNumber
          formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          style={{ width: '100%' }}
          placeholder="Số tiền"
          max={10000000000}
          min={1}
        />
      </Form.Item>
      <Form.Item
        initialValue={record?.khaiBaoNCKH?.[props.fieldName]?.menhGia}
        labelCol={{ span: 8 }}
        style={{ marginBottom: 6 }}
        name={[props.fieldName, 'menhGia']}
        label="Đơn vị tiền"
        rules={props?.notRequired ? [] : [...rules.required]}
      >
        <AutoComplete
          options={[{ label: 'đồng', value: 'đồng' }]}
          placeholder="đồng, ngoại tệ (ghi rõ)"
        />
      </Form.Item>

      {/* <Form.Item
        initialValue={record?.khaiBaoNCKH?.[props.fieldName]?.loaiNganSach}
        labelCol={{ span: 8 }}
        style={{ marginBottom: 6 }}
        name={[props.fieldName, 'loaiNganSach']}
        label="Nguồn kinh phí"
        rules={props?.notRequired ? [] : [...rules.required]}
      >
        <Select
          placeholder="Nguồn kinh phí"
          options={Object.values(ELoaiNganSach).map((item) => ({ label: item, value: item }))}
        />
      </Form.Item> */}
    </>
  );
};

export default BlockKinhPhi;

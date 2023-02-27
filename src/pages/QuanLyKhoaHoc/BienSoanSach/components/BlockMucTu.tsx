import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Form, InputNumber, Select } from 'antd';
import { useModel } from 'umi';

const BlockMucTu = (props: { field: { name: number; key: number; isListField?: boolean } }) => {
  const { danhSachUser } = useModel('khaibaonckh');
  const { postLyLichKhoaHocModel } = useModel('lylichkhoahoc');

  return (
    <>
      <Form.Item
        labelCol={{ span: 8 }}
        name={[props.field.name, 'idTacGia']}
        label="Tác giả"
        rules={[...rules.required]}
        style={{ marginBottom: 6 }}
      >
        <Select
          onChange={(val: string) => {
            postLyLichKhoaHocModel({ userId: val });
          }}
          filterOption={(value, option: any) => {
            return includes(option?.label, value);
          }}
          showSearch
          placeholder="Tìm kiếm thành viên theo họ và tên"
          options={danhSachUser?.map((item) => ({
            value: item._id,
            label: item.hoTen,
          }))}
        />
      </Form.Item>
      <Form.Item
        labelCol={{ span: 8 }}
        name={[props.field.name, 'mucTu']}
        label="Mục từ"
        rules={[...rules.required]}
        style={{ marginBottom: 6 }}
      >
        <InputNumber min={0} max={1000000000} placeholder="Mục từ" />
      </Form.Item>
    </>
  );
};

export default BlockMucTu;

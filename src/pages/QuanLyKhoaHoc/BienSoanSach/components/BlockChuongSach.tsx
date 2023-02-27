import { ELoaiChuongSach } from '@/utils/constants';
import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Form, Input, Select } from 'antd';
import { useModel } from 'umi';

const BlockChuongSach = (props: {
  field: { name: number; key: number; isListField?: boolean };
}) => {
  const { danhSachThanhVien } = useModel('khaibaonckh');

  return (
    <>
      <Form.Item
        labelCol={{ span: 8 }}
        name={[props.field.name, 'tenChuong']}
        label="Tên chương"
        rules={[...rules.required]}
        style={{ marginBottom: 6 }}
      >
        <Input placeholder="Tên chương" />
      </Form.Item>
      <Form.Item
        labelCol={{ span: 8 }}
        name={[props.field.name, 'loaiChuongSach']}
        label="Loại"
        rules={[...rules.required]}
        style={{ marginBottom: 6 }}
      >
        <Select
          placeholder="Loại"
          options={Object.values(ELoaiChuongSach)?.map((item) => ({ value: item, label: item }))}
        />
      </Form.Item>
      <Form.Item
        labelCol={{ span: 8 }}
        name={[props.field.name, 'danhSachDongTacGia']}
        label="Danh sách tác giả"
        rules={[...rules.required]}
        style={{ marginBottom: 6 }}
      >
        <Select
          mode="multiple"
          notFoundContent="Bạn chưa khai báo tác giả nào"
          filterOption={(value, option: any) => {
            return includes(option?.label, value);
          }}
          showSearch
          placeholder="Tìm kiếm thành viên theo họ và tên"
          options={danhSachThanhVien?.map((item) => ({
            value: item._id,
            label: item.hoVaTen,
          }))}
        />
      </Form.Item>
    </>
  );
};

export default BlockChuongSach;

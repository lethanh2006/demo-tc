import { ELoaiChuongSach } from '@/utils/constants';
import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Button, Card, Checkbox, Form, Input, Select } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const FormChuongSach = () => {
  const [form] = Form.useForm();

  const {
    danhSachThanhVien,
    recordChuongSach,
    setVisibleFormChuongSach,
    editChuongSach,
    danhSachChuongSach,
    setDanhSachChuongSach,
  } = useModel('khaibaonckh');

  const [isXuatBanQuocTe, setIsXuatBanQuocTe] = useState<boolean>(
    recordChuongSach?.isXuatBanQuocTe ?? false,
  );

  return (
    <Card title={editChuongSach ? 'Chỉnh sửa chương sách' : 'Thêm mới chương sách'}>
      <Form
        layout="vertical"
        form={form}
        onFinish={async (values) => {
          const listChuongSachTemp = [...danhSachChuongSach];
          if (!editChuongSach) {
            listChuongSachTemp.push({ ...values, isXuatBanQuocTe });
          } else
            listChuongSachTemp.splice(recordChuongSach?.index ? recordChuongSach.index - 1 : 0, 1, {
              ...values,
              isXuatBanQuocTe,
            });
          setDanhSachChuongSach(listChuongSachTemp);
          setVisibleFormChuongSach(false);
        }}
      >
        <Form.Item
          initialValue={recordChuongSach?.tenChuong}
          name={['tenChuong']}
          label="Tên chương"
          rules={[...rules.required, ...rules.text, ...rules.length(400)]}
        >
          <Input placeholder="Tên chương" />
        </Form.Item>
        <Form.Item
          initialValue={recordChuongSach?.loaiChuongSach}
          name={['loaiChuongSach']}
          label="Loại"
          rules={[...rules.required]}
          style={{ marginBottom: 12 }}
        >
          <Select
            placeholder="Loại"
            options={Object.values(ELoaiChuongSach)?.map((item) => ({ value: item, label: item }))}
          />
        </Form.Item>
        <Form.Item name={['isTuXuatBan']} initialValue={isXuatBanQuocTe}>
          <Checkbox
            checked={isXuatBanQuocTe}
            onChange={(e) => setIsXuatBanQuocTe(e.target.checked)}
          >
            Chương sách xuất bản quốc tế
          </Checkbox>
        </Form.Item>
        <Form.Item
          initialValue={recordChuongSach?.danhSachDongTacGia}
          name={['danhSachDongTacGia']}
          label="Danh sách tác giả"
          rules={[...rules.required]}
        >
          <Select
            mode="multiple"
            notFoundContent="Bạn chưa khai báo tác giả nào hoặc không có tác giả nào có vai trò là thành viên"
            filterOption={(value, option: any) => {
              return includes(option?.label, value);
            }}
            showSearch
            placeholder="Tìm kiếm thành viên theo họ và tên"
            options={danhSachThanhVien
              // ?.filter((item) => item.vaiTroKhcn?.includes(EVaiTroKHCN.TV))
              ?.map((item) => ({
                value: item.nguoiKhaiBao?._id,
                label: `${item.nguoiKhaiBao?.hoVaTen} (${item.vaiTroKhcn})`,
              }))}
          />
        </Form.Item>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormChuongSach(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormChuongSach;

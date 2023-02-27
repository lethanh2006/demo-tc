import { ETrangThaiNghiemThu } from '@/utils/constants';
import rules from '@/utils/rules';
import { Form, Input, Select } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const ContentFormXetDuyetNghiemThu = () => {
  const [typeTiepNhan, setTypeTiepNhan] = useState<ETrangThaiNghiemThu>(
    ETrangThaiNghiemThu.YEU_CAU_CHINH_SUA,
  );

  const { record } = useModel('detaikhcn');

  return (
    <div>
      <Form.Item
        initialValue={record?.xetDuyetKhcnTemp?.trangThaiNghiemThu || record?.trangThaiNghiemThu}
        rules={[...rules.required]}
        name="trangThaiNghiemThu"
        label="Trạng thái xét duyệt"
      >
        <Select
          onChange={(val) => setTypeTiepNhan(val)}
          placeholder="Chọn trạng thái"
          options={Object.values(ETrangThaiNghiemThu)
            .filter((item) => item !== ETrangThaiNghiemThu.CHUA_DUYET)
            .map((item) => ({
              label: item,
              value: item,
            }))}
        />
      </Form.Item>
      <Form.Item
        initialValue={
          record?.xetDuyetKhcnTemp?.ketQuaNghiemThu?.comment || record?.nghiemThuKhcn?.comment
        }
        rules={
          [ETrangThaiNghiemThu.YEU_CAU_CHINH_SUA, ETrangThaiNghiemThu.KHONG_DUYET].includes(
            typeTiepNhan,
          )
            ? [...rules.text, ...rules.required]
            : [...rules.text]
        }
        name="comment"
        label="Ghi chú"
      >
        <Input.TextArea placeholder="Ghi chú" />
      </Form.Item>
    </div>
  );
};

export default ContentFormXetDuyetNghiemThu;

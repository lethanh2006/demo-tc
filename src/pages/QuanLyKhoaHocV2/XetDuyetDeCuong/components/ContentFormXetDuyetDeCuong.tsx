import { ETrangThaiXetDuyetDeCuong } from '@/utils/constants';
import rules from '@/utils/rules';
import { Form, Input, Select } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const ContentFormXetDuyetDeCuong = () => {
  const [typeTiepNhan, setTypeTiepNhan] = useState<ETrangThaiXetDuyetDeCuong>(
    ETrangThaiXetDuyetDeCuong.YEU_CAU_CHINH_SUA,
  );

  const { record } = useModel('detaikhcn');

  return (
    <div>
      <Form.Item
        initialValue={
          record?.xetDuyetKhcnTemp?.trangThaiXetDuyetDeCuong || record?.trangThaiXetDuyetDeCuong
        }
        rules={[...rules.required]}
        name="trangThaiXetDuyetDeCuong"
        label="Trạng thái xét duyệt"
      >
        <Select
          onChange={(val) => setTypeTiepNhan(val)}
          placeholder="Chọn trạng thái"
          options={Object.values(ETrangThaiXetDuyetDeCuong)
            .filter((item) => item !== ETrangThaiXetDuyetDeCuong.CHUA_DUYET)
            .map((item) => ({
              label: item,
              value: item,
            }))}
        />
      </Form.Item>
      <Form.Item
        initialValue={
          record?.xetDuyetKhcnTemp?.ketQuaDeCuong?.comment || record?.deCuongKhcn?.comment
        }
        rules={
          [
            ETrangThaiXetDuyetDeCuong.KHONG_DUYET,
            ETrangThaiXetDuyetDeCuong.YEU_CAU_CHINH_SUA,
          ].includes(typeTiepNhan)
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

export default ContentFormXetDuyetDeCuong;

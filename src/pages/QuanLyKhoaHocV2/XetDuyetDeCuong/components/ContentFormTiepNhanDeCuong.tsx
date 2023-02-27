import { ETrangThaiNopDeCuong } from '@/utils/constants';
import rules from '@/utils/rules';
import { Form, Input, Select } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const ContentFormTiepNhanDeCuong = () => {
  const [typeTiepNhan, setTypeTiepNhan] = useState<ETrangThaiNopDeCuong>(
    ETrangThaiNopDeCuong.YEU_CAU_CHINH_SUA,
  );

  const { record } = useModel('detaikhcn');

  return (
    <div>
      <Form.Item
        initialValue={record?.trangThaiNopDeCuong}
        rules={[...rules.required]}
        name="trangThaiNopDeCuong"
        label="Trạng thái tiếp nhận"
      >
        <Select
          onChange={(val) => setTypeTiepNhan(val)}
          placeholder="Chọn trạng thái"
          options={Object.values(ETrangThaiNopDeCuong)
            .filter((item) => item !== ETrangThaiNopDeCuong.CHUA_TIEP_NHAN)
            .map((item) => ({
              label: item,
              value: item,
            }))}
        />
      </Form.Item>
      <Form.Item
        initialValue={record?.commentNopDeCuong}
        rules={
          [ETrangThaiNopDeCuong.KHONG_TIEP_NHAN, ETrangThaiNopDeCuong.YEU_CAU_CHINH_SUA].includes(
            typeTiepNhan,
          )
            ? [...rules.text, ...rules.required]
            : [...rules.text]
        }
        name="commentNopDeCuong"
        label="Ghi chú"
      >
        <Input.TextArea placeholder="Ghi chú" />
      </Form.Item>
    </div>
  );
};

export default ContentFormTiepNhanDeCuong;

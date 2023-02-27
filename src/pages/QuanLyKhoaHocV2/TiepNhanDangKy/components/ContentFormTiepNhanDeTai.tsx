import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { ETrangThaiDangKy } from '@/utils/constants';
import rules from '@/utils/rules';
import { Form, Input, Select } from 'antd';
import { useState } from 'react';

const ContentFormTiepNhanDeTai = (props: { record: DeTaiKHCN.Record }) => {
  const [typeTiepNhan, setTypeTiepNhan] = useState<ETrangThaiDangKy>(
    ETrangThaiDangKy.YEU_CAU_CHINH_SUA,
  );

  return (
    <div>
      <Form.Item
        initialValue={props.record.trangThaiDangKy}
        rules={[...rules.required]}
        name="trangThaiDangKy"
        label="Trạng thái tiếp nhận"
      >
        <Select
          onChange={(val) => setTypeTiepNhan(val)}
          placeholder="Chọn trạng thái"
          options={Object.values(ETrangThaiDangKy)
            .filter((item) => item !== ETrangThaiDangKy.CHUA_TIEP_NHAN)
            .map((item) => ({
              label: item,
              value: item,
            }))}
        />
      </Form.Item>
      <Form.Item
        initialValue={props.record.dangKyKhcn.comment}
        rules={
          [ETrangThaiDangKy.YEU_CAU_CHINH_SUA, ETrangThaiDangKy.KHONG_DUOC_TIEP_NHAN].includes(
            typeTiepNhan,
          )
            ? [...rules.text, ...rules.required]
            : [...rules.text]
        }
        name="comment"
        label="Ghi chú tiếp nhận"
      >
        <Input.TextArea placeholder="Ghi chú tiếp nhận" />
      </Form.Item>
    </div>
  );
};

export default ContentFormTiepNhanDeTai;

import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { ETrangThaiThucHien } from '@/utils/constants';
import rules from '@/utils/rules';
import { Form, Input, Select } from 'antd';
import { useState } from 'react';

const ContentFormTiepNhanThucHien = (props: { record: DeTaiKHCN.Record }) => {
  const [typeTiepNhan, setTypeTiepNhan] = useState<ETrangThaiThucHien>(
    ETrangThaiThucHien.YEU_CAU_CHINH_SUA,
  );

  return (
    <div>
      <Form.Item
        initialValue={props.record.trangThaiThucHien}
        rules={[...rules.required]}
        name="trangThaiThucHien"
        label="Trạng thái tiếp nhận"
      >
        <Select
          onChange={(val) => setTypeTiepNhan(val)}
          placeholder="Chọn trạng thái"
          options={Object.values(ETrangThaiThucHien)
            .filter((item) => item !== ETrangThaiThucHien.CHUA_TIEP_NHAN)
            .map((item) => ({
              label: item,
              value: item,
            }))}
        />
      </Form.Item>
      <Form.Item
        initialValue={props.record.commentThucHien}
        rules={
          [ETrangThaiThucHien.YEU_CAU_CHINH_SUA, ETrangThaiThucHien.KHONG_TIEP_NHAN].includes(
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

export default ContentFormTiepNhanThucHien;

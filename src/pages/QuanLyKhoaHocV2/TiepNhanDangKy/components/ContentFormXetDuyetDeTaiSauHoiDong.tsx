import { ETrangThaiXetDuyetDangKy, Setting } from '@/utils/constants';
import rules from '@/utils/rules';
import { Form, Input, Select, Tag } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const ContentFormXetDuyetDeTaiSauHoiDong = () => {
  const { record } = useModel('detaikhcn');

  const [typeTiepNhan, setTypeTiepNhan] = useState<ETrangThaiXetDuyetDangKy>(
    ETrangThaiXetDuyetDangKy.YEU_CAU_CHINH_SUA,
  );

  return (
    <>
      <Form.Item
        rules={[...rules.required]}
        name={['trangThaiXetDuyetDangKy']}
        label="Trạng thái xét duyệt"
        initialValue={record?.trangThaiXetDuyetDangKy}
      >
        <Select
          onChange={(val) => setTypeTiepNhan(val)}
          placeholder="Chọn trạng thái"
          options={Object.values(ETrangThaiXetDuyetDangKy)
            .filter((item) => ![ETrangThaiXetDuyetDangKy.CHUA_DUYET].includes(item))
            .map((item) => ({
              label: item,
              value: item,
            }))}
        />
      </Form.Item>
      <div style={{ marginBottom: 20 }}>
        Biên bản riêng:{' '}
        {record?.xetDuyetKhcn?.bienBanXetDuyetUrl?.length ? (
          <>
            {record?.xetDuyetKhcn?.bienBanXetDuyetUrl?.map((item, index) => (
              <a key={item} href={item} target="_blank" rel="noreferrer">
                <Tag style={{ marginTop: 8 }} color={Setting.primaryColor}>{`Xem tập tin ${
                  index + 1
                }  `}</Tag>
              </a>
            ))}
          </>
        ) : (
          <span>Chưa có</span>
        )}
      </div>

      <Form.Item
        initialValue={
          record?.xetDuyetKhcn?.comment || record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.comment
        }
        rules={
          [
            ETrangThaiXetDuyetDangKy.YEU_CAU_CHINH_SUA,
            ETrangThaiXetDuyetDangKy.KHONG_DUYET,
          ].includes(typeTiepNhan)
            ? [...rules.text, ...rules.required]
            : [...rules.text]
        }
        name={['comment']}
        label="Ghi chú"
      >
        <Input.TextArea placeholder="Ghi chú" />
      </Form.Item>

      <div style={{ marginBottom: 20 }}>
        Quyết định giao:{' '}
        {record?.xetDuyetKhcn?.quyetDinhGiaoUrl ? (
          <a
            key={record?.xetDuyetKhcn?.quyetDinhGiaoUrl}
            href={record?.xetDuyetKhcn?.quyetDinhGiaoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Tag style={{ marginTop: 8 }} color={Setting.primaryColor}>
              Xem tập tin
            </Tag>
          </a>
        ) : (
          <span>Chưa có</span>
        )}
      </div>
    </>
  );
};

export default ContentFormXetDuyetDeTaiSauHoiDong;

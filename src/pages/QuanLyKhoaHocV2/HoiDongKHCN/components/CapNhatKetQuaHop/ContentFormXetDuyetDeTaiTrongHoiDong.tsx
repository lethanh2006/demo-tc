import Upload from '@/components/Upload/UploadMultiFile';
import { EMenhGia, ETrangThaiXetDuyetDangKy } from '@/utils/constants';
import rules from '@/utils/rules';
import { renderFileList } from '@/utils/utils';
import { Col, Form, Input, InputNumber, Row, Select } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const ContentFormXetDuyetDeTaiTrongHoiDong = () => {
  const { record } = useModel('detaikhcn');

  const [typeTiepNhan, setTypeTiepNhan] = useState<ETrangThaiXetDuyetDangKy | undefined>(
    record?.xetDuyetKhcnTemp?.trangThaiXetDuyetDangKy || record?.trangThaiXetDuyetDangKy,
  );

  const trangThaiXetDuyet =
    record?.xetDuyetKhcnTemp?.trangThaiXetDuyetDangKy || record?.trangThaiXetDuyetDangKy;

  return (
    <Row gutter={[10, 0]}>
      <Col md={8}>
        <Form.Item
          rules={[...rules.required]}
          initialValue={
            record?.xetDuyetKhcn?.kinhPhi?.kinhPhi ||
            record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.kinhPhi?.kinhPhi
          }
          name={['ketQuaXetDuyet', 'kinhPhi', 'kinhPhi']}
          label="Kinh phí"
        >
          <InputNumber
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            style={{ width: '100%' }}
            placeholder="Mức kinh phí"
            max={1000000000000}
            min={0}
          />
        </Form.Item>
      </Col>
      <Col md={8}>
        <Form.Item
          initialValue={
            record?.xetDuyetKhcn?.kinhPhi?.menhGia ||
            record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.kinhPhi?.menhGia ||
            EMenhGia.VNĐ
          }
          // rules={[...rules.required]}
          name={['ketQuaXetDuyet', 'kinhPhi', 'menhGia']}
          label="Đơn vị"
        >
          <Select
            placeholder="Chọn đơn vị"
            options={Object.values(EMenhGia).map((item) => ({
              label: item,
              value: item,
            }))}
          />
        </Form.Item>
      </Col>
      <Col md={8}>
        <Form.Item
          rules={[...rules.required]}
          name={['trangThaiXetDuyetDangKy']}
          label="Trạng thái xét duyệt"
          initialValue={
            trangThaiXetDuyet &&
            [ETrangThaiXetDuyetDangKy.DUYET, ETrangThaiXetDuyetDangKy.YEU_CAU_CHINH_SUA].includes(
              trangThaiXetDuyet,
            )
              ? trangThaiXetDuyet
              : undefined
          }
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
      </Col>
      <Col xs={24}>
        <Form.Item
          initialValue={renderFileList(
            record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.bienBanXetDuyetUrl ||
              record?.xetDuyetKhcn?.bienBanXetDuyetUrl ||
              [],
          )}
          label="Biên bản riêng"
          name="bienBanXetDuyetUrl"
        >
          <Upload
            otherProps={{
              maxCount: 5,
              multiple: true,
              accept: 'pdf, PDF, doc, docx',
              showUploadList: { showDownloadIcon: false },
            }}
            limit={5}
          />
        </Form.Item>
      </Col>
      <Col xs={24}>
        <Form.Item
          initialValue={
            record?.xetDuyetKhcn?.commentHoiDong ||
            record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.commentHoiDong
          }
          rules={
            typeTiepNhan &&
            [
              ETrangThaiXetDuyetDangKy.YEU_CAU_CHINH_SUA,
              ETrangThaiXetDuyetDangKy.KHONG_DUYET,
            ].includes(typeTiepNhan)
              ? [...rules.text, ...rules.required]
              : [...rules.text]
          }
          name={['ketQuaXetDuyet', 'commentHoiDong']}
          label="Ghi chú"
        >
          <Input.TextArea placeholder="Ghi chú" />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default ContentFormXetDuyetDeTaiTrongHoiDong;

import Upload from '@/components/Upload/UploadMultiFile';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { EMenhGia } from '@/utils/constants';
import rules from '@/utils/rules';
import { renderFileListUrl } from '@/utils/utils';
import { Col, DatePicker, Form, Input, InputNumber, Row, Select } from 'antd';
import moment from 'moment';

const BlockThoiGianKinhPhi = (props: { record?: DeTaiKHCN.Record }) => {
  const { record } = props;

  return (
    <>
      <Row gutter={[10, 0]}>
        <Col md={8}>
          {' '}
          <Form.Item
            rules={[...rules.required]}
            initialValue={
              record?.dangKyKhcn?.thoiGianThucHienBatDau
                ? [
                    moment(record?.dangKyKhcn.thoiGianThucHienBatDau),
                    moment(record?.dangKyKhcn.thoiGianThucHienKetThuc),
                  ]
                : undefined
            }
            name="thoiGianThucHien"
            label="Thời gian thực hiện"
          >
            <DatePicker.RangePicker
              picker="month"
              style={{ width: '100%' }}
              format="MM/YYYY"
              placeholder={['Từ', 'đến']}
            />
          </Form.Item>
        </Col>
        <Col md={8}>
          <Form.Item
            rules={[...rules.required]}
            initialValue={record?.dangKyKhcn.kinhPhi.kinhPhi}
            name={['dangKyKhcn', 'kinhPhi', 'kinhPhi']}
            label="Kinh phí đề xuất"
          >
            <InputNumber
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              style={{ width: '100%' }}
              placeholder="Kinh phí"
              max={1000000000000}
              min={0}
            />
          </Form.Item>
        </Col>
        <Col md={8}>
          <Form.Item
            initialValue={record?.dangKyKhcn.kinhPhi.menhGia || EMenhGia.VNĐ}
            rules={[...rules.required]}
            name={['dangKyKhcn', 'kinhPhi', 'menhGia']}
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
        <Col xs={24} sm={12}>
          <Form.Item
            initialValue={renderFileListUrl(record?.dangKyKhcn?.urlDeXuat ?? '')}
            // rules={[...rules.fileRequired]}
            label="File nội dung đề xuất (nếu có)"
            name="urlDeXuat"
          >
            <Upload
              otherProps={{
                maxCount: 1,
                multiple: true,
                showUploadList: { showDownloadIcon: false },
                accept: 'application/pdf, .doc, .docx',
              }}
              limit={1}
            />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item
            initialValue={renderFileListUrl(record?.dangKyKhcn?.attachmentUrl ?? '')}
            // rules={[...rules.fileRequired]}
            label="File đính kèm khác (nếu có)"
            name="attachmentUrl"
          >
            <Upload
              otherProps={{
                maxCount: 1,
                multiple: true,
                showUploadList: { showDownloadIcon: false },
                accept: 'application/pdf, .doc, .docx',
              }}
              limit={1}
            />
          </Form.Item>
        </Col>

        <Col xs={24}>
          <Form.Item
            initialValue={record?.dangKyKhcn?.ghiChu ?? ''}
            rules={[...rules.text]}
            label="Ghi chú (nếu có)"
            name={['dangKyKhcn', 'ghiChu']}
          >
            <Input.TextArea placeholder="Ghi chú" />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
};

export default BlockThoiGianKinhPhi;

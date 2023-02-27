import { ELoaiDeTai, EMucDoDeTai } from '@/utils/constants';
import rules from '@/utils/rules';
import { checkDotTrongThoiGian } from '@/utils/utils';
import { Button, Col, Descriptions, Form, Input, message, Modal, Row, Select } from 'antd';

import moment from 'moment';
import type { FormInstance } from 'rc-field-form';
import { useState } from 'react';
import { useModel } from 'umi';
import FormDeTaiCD from './FormDeTaiCD';
import TableDeTaiTrung from './TableDeTaiTrung';

const { Item } = Descriptions;

const ContentFormDangKyDeTai = (props: { form: FormInstance }) => {
  const {
    edit,
    record,
    searchDeTaiTheoTenModel,
    setDanhSachDeTaiElasticSearch,
    visibleTableDeTaiTrung,
    setVisibleTableDeTaiTrung,
  } = useModel('detaikhcn');

  const { record: recordDotDangKy } = useModel('dotdangkydetaikhoahoc');
  const { danhSach } = useModel('dotdangkydetaikhoahoc');
  const [loaiDeTai, setLoaiDeTai] = useState(record?.dangKyKhcn?.loaiDeTai);
  const onCancelTableDeTaiTrung = () => {
    setVisibleTableDeTaiTrung(false);
  };
  return (
    <>
      <Row gutter={[10, 0]}>
        {edit && (
          <>
            {(record?.dangKyKhcn.comment ||
              record?.xetDuyetKhcn.commentHoiDong ||
              record?.xetDuyetKhcn.comment ||
              record?.xetDuyetKhcn.commentQuyetDinhGiaoUrl) && (
              <Col span={24}>
                <Descriptions size="small" bordered>
                  {record?.dangKyKhcn?.comment && (
                    <Item label={<b>Ghi chú tiếp nhận</b>} span={3}>
                      {record?.dangKyKhcn?.comment}
                    </Item>
                  )}
                  {record?.xetDuyetKhcn?.commentHoiDong && (
                    <Item label={<b>Ghi chú xét duyệt</b>} span={3}>
                      {record?.xetDuyetKhcn?.commentHoiDong}
                    </Item>
                  )}
                  {record?.xetDuyetKhcn?.comment && (
                    <Item label={<b>Ghi chú xét duyệt sau hội đồng</b>} span={3}>
                      {record?.xetDuyetKhcn?.comment}
                    </Item>
                  )}
                  {record?.xetDuyetKhcn?.commentQuyetDinhGiaoUrl && (
                    <Item label={<b>Ghi chú quyết định giao</b>} span={3}>
                      {record?.xetDuyetKhcn?.commentQuyetDinhGiaoUrl}
                    </Item>
                  )}
                </Descriptions>
                <br />
              </Col>
            )}
            <Col md={12}>
              <Form.Item
                rules={[...rules.required]}
                initialValue={
                  record?.nguoiTao
                    ? `${record?.nguoiTao.maDinhDanh} - ${record?.nguoiTao.ten}`
                    : undefined
                }
                name="nguoiDangKy"
                label="Người đăng ký"
              >
                <Input placeholder="Người đăng ký" disabled />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                rules={[...rules.required]}
                initialValue={
                  record?.createdAt ? moment(record?.createdAt).format('DD/MM/YYYY') : undefined
                }
                name="ngayDangKy"
                label="Ngày đăng ký"
              >
                <Input disabled />
              </Form.Item>
            </Col>
          </>
        )}

        <Col md={12}>
          <Form.Item
            initialValue={record?.dotDangKyId || recordDotDangKy?._id}
            name="dotDangKyId"
            rules={[...rules.required]}
            label="Đợt đăng ký/kế hoạch đề tài"
          >
            <Select placeholder="Chọn đợt đăng ký">
              {danhSach
                .filter((item) => {
                  const isTrongThoiGianDangKy = checkDotTrongThoiGian(
                    item,
                    ['ngayBatDauDangKy', 'ngayKetThucDangKy'],
                    recordDotDangKy,
                  );
                  return isTrongThoiGianDangKy;
                })
                .map((item) => {
                  return (
                    <Select.Option value={item._id} key={item._id}>
                      {item.ten}
                    </Select.Option>
                  );
                })}
            </Select>
          </Form.Item>
        </Col>
        <Col md={12}>
          <Form.Item
            initialValue={record?.dangKyKhcn.loaiDeTai}
            rules={[...rules.required]}
            name={['dangKyKhcn', 'loaiDeTai']}
            label="Loại đề tài"
          >
            <Select
              onChange={(val) => setLoaiDeTai(val)}
              placeholder="Chọn loại đề tài"
              options={Object.values(ELoaiDeTai).map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </Form.Item>
        </Col>
        {loaiDeTai === ELoaiDeTai.C && (
          <Col span={24}>
            <Form.Item
              initialValue={record?.dangKyKhcn?.mucDoDeTai}
              name={['dangKyKhcn', 'mucDoDeTai']}
              label="Là đề tài?"
            >
              <Select
                allowClear
                placeholder="Là đề tài?"
                options={Object.values(EMucDoDeTai).map((item) => ({
                  label: item,
                  value: item,
                }))}
              />
            </Form.Item>
          </Col>
        )}
      </Row>

      <Form.Item
        initialValue={record?.dangKyKhcn.ten}
        rules={[...rules.required, ...rules.text, ...rules.length(255)]}
        name={['dangKyKhcn', 'ten']}
        label={
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            <div>Tên nhiệm vụ KHCN</div>
            <div>
              <Button
                onClick={async () => {
                  const tenNhiemVu = props.form.getFieldValue(['dangKyKhcn', 'ten'])?.trim();
                  if (tenNhiemVu) searchDeTaiTheoTenModel(tenNhiemVu);
                  else {
                    setDanhSachDeTaiElasticSearch([]);
                    message.error('Hãy nhập tên nhiệm vụ');
                  }
                }}
                type="primary"
                size="small"
              >
                Kiểm tra đề tài trùng
              </Button>
            </div>
          </div>
        }
      >
        <Input placeholder="Tên nhiệm vụ" />
      </Form.Item>
      <FormDeTaiCD />
      <Modal
        width={1000}
        title="Danh sách các đề tài tương tự đã có trong hệ thống"
        onCancel={onCancelTableDeTaiTrung}
        visible={visibleTableDeTaiTrung}
        footer={
          <Button type="primary" onClick={onCancelTableDeTaiTrung}>
            OK
          </Button>
        }
      >
        <TableDeTaiTrung />
      </Modal>
    </>
  );
};

export default ContentFormDangKyDeTai;

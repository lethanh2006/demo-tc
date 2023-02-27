import Upload from '@/components/Upload/UploadMultiFile';
import TableDeTai from '@/pages/QuanLyKhoaHocV2/HoiDongKHCN/components/CapNhatKetQuaHop/TableDeTai';
import { ETrangThaiDangKy, ETrangThaiXetDuyetDangKy } from '@/utils/constants';
import rules from '@/utils/rules';
import { includes, renderFileListUrlWithName, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Col, Form, message, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormQuyetDinhGiao = (props: { getData: any }) => {
  const { edit, loading, setVisibleForm, record, postModel, putModel, setLoading } =
    useModel('quyetdinhgiao');
  const { danhSach, record: recordDot } = useModel('dotdangkydetaikhoahoc');
  const { danhSach: danhSachDonVi } = useModel('donvi');
  const { getModel, setDanhSach } = useModel('detaikhcn');
  const { danhSachDeTai, setDanhSachDeTai } = useModel('hoidongkhcn');
  const [form] = Form.useForm();
  const [idDotDangKy, setIdDotDangKy] = useState<string>(
    record?.dotDangKyId || recordDot?._id || '',
  );
  const [idDonVi, setIdDonVi] = useState<number | undefined>(record?.idDonVi);

  useEffect(() => {
    if (idDotDangKy && idDonVi) {
      getModel(
        {
          dotDangKyId: idDotDangKy,
          trangThaiXetDuyetDangKy: ETrangThaiXetDuyetDangKy.DUYET,
          trangThaiDangKy: ETrangThaiDangKy.DUOC_TIEP_NHAN,
          quyetDinhGiaoId: { $exists: false },
          idDonVi: idDonVi?.toString(),
        },
        'pageable',
      );
    }
  }, [idDotDangKy, idDonVi]);

  useEffect(() => {
    return () => {
      setDanhSach([]);
      setDanhSachDeTai([]);
    };
  }, []);

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          if (danhSachDeTai.length === 0) {
            message.error(
              'Chưa có đề tài nào trong quyết định giao này, hãy thêm ít nhất 1 đề tài',
              5,
            );
            return;
          }
          let urlQuyetDinhGiao;
          try {
            setLoading(true);
            urlQuyetDinhGiao = await uploadMultiFile(values?.urlQuyetDinhGiao?.fileList ?? []);
          } catch (err) {
            setLoading(false);
            message.error('Đã có lỗi trong quá trình upload file Quyết định giao');
          }
          const payload = {
            ...values,
            urlQuyetDinhGiao: urlQuyetDinhGiao?.[0],
            deTaiIds: danhSachDeTai.map((item) => item._id),
          };
          if (edit) putModel(record?._id ?? '', payload, props.getData);
          else postModel(payload, props.getData);
        }}
      >
        <Row gutter={[8, 0]}>
          <Col xs={24} md={12}>
            <Form.Item
              rules={[...rules.required]}
              name="dotDangKyId"
              label="Đợt đăng ký"
              initialValue={record?.dotDangKyId || recordDot?._id}
            >
              <Select
                onChange={(val) => setIdDotDangKy(val)}
                options={danhSach.map((item) => ({ label: item.ten, value: item._id }))}
                placeholder="Đợt đăng ký"
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              rules={[...rules.required]}
              name="idDonVi"
              label="Đơn vị"
              initialValue={record?.idDonVi}
            >
              <Select
                onChange={(val) => {
                  setIdDonVi(val);
                }}
                showSearch
                filterOption={(value, option) => includes(option?.label ?? '', value)}
                options={danhSachDonVi.map((item) => ({
                  label: `${item.ma_don_vi} - ${item.ten_don_vi}`,
                  value: item.id,
                }))}
                placeholder="Đơn vị"
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              initialValue={renderFileListUrlWithName(
                record?.urlQuyetDinhGiao ?? '',
                'QuyetDinhGiao',
              )}
              label="Quyết định giao"
              name="urlQuyetDinhGiao"
              rules={[...rules.fileRequired]}
            >
              <Upload
                otherProps={{
                  maxCount: 1,
                  accept: '.pdf, .doc, .docx',
                  multiple: false,
                  showUploadList: { showDownloadIcon: false },
                }}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <div>Danh sách đề tài</div>
            <TableDeTai hideFilter mode="quyetdinhgiao" fieldName="DeTai" modelName="hoidongkhcn" />
            <br />
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {'Lưu'}
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormQuyetDinhGiao;

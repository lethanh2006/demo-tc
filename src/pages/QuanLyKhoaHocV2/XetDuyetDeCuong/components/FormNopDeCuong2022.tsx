// Form này chỉ dùng cho năm 2022

import Upload from '@/components/Upload/UploadMultiFile';
import rules from '@/utils/rules';
import { renderFileListUrlWithName, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Col, Form, Row } from 'antd';
import { useModel } from 'umi';

const FormNopDeCuong2022 = (props: { getData: any }) => {
  const [form] = Form.useForm();
  const { record, giangVienUploadDeCuongModel, setVisibleFormDeCuong, loading, setLoading } =
    useModel('detaikhcn');

  return (
    <Card title="Đề cương">
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          let scanDeCuong;
          let hopDong;
          try {
            setLoading(true);
            scanDeCuong = await uploadMultiFile(values?.scanDeCuong?.fileList ?? []);
            hopDong = await uploadMultiFile(values?.hopDong?.fileList ?? []);
          } catch (err) {
            setLoading(false);
            return;
          }

          giangVienUploadDeCuongModel(
            record?._id ?? '',
            {
              scanDeCuong: scanDeCuong?.[0],
              hopDong: hopDong?.[0],
            },
            props.getData,
          );
        }}
      >
        <Row>
          <Col xs={24}>
            <Form.Item
              initialValue={renderFileListUrlWithName(
                record?.deCuongKhcn?.scanDeCuong ?? '',
                'ScanDeCuong',
              )}
              rules={[...rules.fileRequired]}
              label="Bản scan Đề cương"
              name="scanDeCuong"
            >
              <Upload
                otherProps={{
                  maxCount: 1,
                  multiple: true,
                  showUploadList: { showDownloadIcon: false },
                  accept: 'application/pdf, doc, docx',
                }}
                limit={1}
              />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              initialValue={renderFileListUrlWithName(
                record?.deCuongKhcn?.hopDong ?? '',
                'HopDong',
              )}
              rules={[...rules.fileRequired]}
              label="Hợp đồng"
              name="hopDong"
            >
              <Upload
                otherProps={{
                  maxCount: 1,
                  multiple: true,
                  showUploadList: { showDownloadIcon: false },
                  accept: 'application/pdf, doc, docx',
                }}
                limit={1}
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button loading={loading} onClick={() => setVisibleFormDeCuong(false)}>
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormNopDeCuong2022;

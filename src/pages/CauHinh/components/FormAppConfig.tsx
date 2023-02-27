import Upload from '@/components/Upload/UploadMultiFile';
import { EKeyCauHinh } from '@/utils/constants';
import rules from '@/utils/rules';
import { renderFileList, uploadMultiFile } from '@/utils/utils';
import { Button, Col, Form, Input, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormAppConfig = () => {
  const { putSettingModel, loading, record } = useModel('setting');
  const [color, setColor] = useState(record?.value?.mainColor);
  const [form] = Form.useForm();

  useEffect(() => {
    form.resetFields();
    setColor(record?.value?.mainColor);
  }, [record?.key]);
  return (
    <Form
      labelCol={{ span: 24 }}
      onFinish={async (values) => {
        const logo = await uploadMultiFile(values?.logo?.fileList ?? []);
        const background = await uploadMultiFile(values?.background?.fileList ?? []);
        putSettingModel({
          key: EKeyCauHinh.APP_CONFIG,
          data: { ...record, value: { ...values, logo, background } },
        });
      }}
      form={form}
    >
      <Row gutter={[12, 12]}>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={renderFileList(record?.value?.logo ? [record.value.logo] : [])}
            rules={[...rules.fileRequired]}
            name="logo"
            label="Logo"
          >
            <Upload
              otherProps={{
                maxCount: 1,
                accept: '.jpg, .png, .jpeg',
                showUploadList: { showDownloadIcon: false },
              }}
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            rules={[...rules.fileRequired]}
            initialValue={renderFileList(
              record?.value?.background ? [record.value.background] : [],
            )}
            name="background"
            label="Background"
          >
            <Upload
              otherProps={{
                maxCount: 1,
                accept: '.jpg, .png, .jpeg',
                showUploadList: { showDownloadIcon: false },
              }}
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={record?.value?.mainColor}
            rules={[...rules.required, ...rules.text]}
            name="mainColor"
            label="Color"
          >
            <Input
              onChange={(e) => {
                setColor(e.target.value);
              }}
              placeholder="Color"
              prefix={<div style={{ width: 20, height: 20, backgroundColor: color }} />}
            />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
        <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
          Lưu
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormAppConfig;

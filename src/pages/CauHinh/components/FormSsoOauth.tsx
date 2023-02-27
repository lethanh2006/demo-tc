import { EKeyCauHinh } from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Col, Form, Input, Radio, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormSsoOauth = () => {
  const { putSettingModel, loading, record } = useModel('setting');
  const [color, setColor] = useState(record?.value?.mobile?.buttonColor);
  const [form] = Form.useForm();

  useEffect(() => {
    form.resetFields();
    setColor(record?.value?.mobile?.buttonColor);
  }, [record?.key]);

  return (
    <Form
      labelCol={{ span: 24 }}
      onFinish={async (values) => {
        putSettingModel({
          key: EKeyCauHinh.SSO_OAUTH_2,
          data: { ...record, value: { ...record?.value, mobile: values } },
        });
      }}
      form={form}
    >
      <Row gutter={[12, 12]}>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={record?.value?.mobile?.enable ?? true}
            name="enable"
            label="Sử dụng"
          >
            <Radio.Group
              options={[
                { value: true, label: 'Có' },
                { value: false, label: 'Không' },
              ]}
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={record?.value?.mobile?.clientId}
            rules={[...rules.required, ...rules.text]}
            name="clientId"
            label="ClientId"
          >
            <Input placeholder="ClientId" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={record?.value?.mobile?.name}
            rules={[...rules.required, ...rules.text]}
            name="name"
            label="Tên"
          >
            <Input placeholder="Tên" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={12}>
          <Form.Item
            initialValue={record?.value?.mobile?.buttonColor}
            rules={[...rules.required, ...rules.text]}
            name="buttonColor"
            label="Màu nút"
          >
            <Input
              onChange={(e) => {
                setColor(e.target.value);
              }}
              placeholder="Màu nút"
              prefix={<div style={{ width: 20, height: 20, backgroundColor: color }} />}
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={12}>
          <Form.Item
            initialValue={record?.value?.mobile?.issuer}
            rules={[...rules.required, ...rules.text]}
            name={'issuer'}
            label="Issuer"
          >
            <Input placeholder="Issuer" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={24}>
          <Form.Item
            initialValue={record?.value?.mobile?.authorizationEndpoint}
            rules={[...rules.required, ...rules.text]}
            name={'authorizationEndpoint'}
            label="AuthorizationEndpoint"
          >
            <Input placeholder="AuthorizationEndpoint" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={24}>
          <Form.Item
            initialValue={record?.value?.mobile?.tokenEndpoint}
            rules={[...rules.required, ...rules.text]}
            name={'tokenEndpoint'}
            label="TokenEndpoint"
          >
            <Input placeholder="TokenEndpoint" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={24}>
          <Form.Item
            initialValue={record?.value?.mobile?.revocationEndpoint}
            rules={[...rules.required, ...rules.text]}
            name={'revocationEndpoint'}
            label="RevocationEndpoint"
          >
            <Input placeholder="RevocationEndpoint" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={24}>
          <Form.Item
            initialValue={record?.value?.mobile?.introspectionEndpoint}
            rules={[...rules.required, ...rules.text]}
            name={'introspectionEndpoint'}
            label="IntrospectionEndpoint"
          >
            <Input placeholder="IntrospectionEndpoint" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={24}>
          <Form.Item
            initialValue={record?.value?.mobile?.userinfoEndpoint}
            rules={[...rules.required, ...rules.text]}
            name={'userinfoEndpoint'}
            label="UserinfoEndpoint"
          >
            <Input placeholder="UserinfoEndpoint" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={24}>
          <Form.Item
            initialValue={record?.value?.mobile?.endSessionEndpoint}
            rules={[...rules.required, ...rules.text]}
            name={'endSessionEndpoint'}
            label="EndSessionEndpoint"
          >
            <Input placeholder="EndSessionEndpoint" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={24}>
          <Form.Item
            initialValue={record?.value?.mobile?.jwksUri}
            rules={[...rules.required, ...rules.text]}
            name={'jwksUri'}
            label="JwksUri"
          >
            <Input placeholder="JwksUri" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={24}>
          <Form.Item
            initialValue={record?.value?.mobile?.resetCredentialEndpoint}
            rules={[...rules.required, ...rules.text]}
            name={'resetCredentialEndpoint'}
            label="ResetCredentialEndpoint"
          >
            <Input placeholder="ResetCredentialEndpoint" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={24}>
          <Form.Item
            initialValue={record?.value?.mobile?.changePasswordEndpoint}
            rules={[...rules.required, ...rules.text]}
            name={'changePasswordEndpoint'}
            label="ChangePasswordEndpoint"
          >
            <Input placeholder="ChangePasswordEndpoint" />
          </Form.Item>
        </Col>
      </Row>
      <b>FieldMap</b>
      <Row gutter={[12, 12]}>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={record?.value?.mobile?.fieldMap?.username ?? 'preferred_username'}
            rules={[...rules.required, ...rules.text]}
            name={['fieldMap', 'username']}
            label="Username"
          >
            <Input placeholder="Username" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={record?.value?.mobile?.fieldMap?.email ?? 'email'}
            rules={[...rules.required, ...rules.text]}
            name={['fieldMap', 'email']}
            label="Email"
          >
            <Input placeholder="Email" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={record?.value?.mobile?.fieldMap?.fullname ?? 'name'}
            rules={[...rules.required, ...rules.text]}
            name={['fieldMap', 'fullname']}
            label="Full name"
          >
            <Input placeholder="Full name" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={record?.value?.mobile?.fieldMap?.familyName ?? 'family_name'}
            rules={[...rules.required, ...rules.text]}
            name={['fieldMap', 'familyName']}
            label="Family Name"
          >
            <Input placeholder="Family Name" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12} xl={8}>
          <Form.Item
            initialValue={record?.value?.mobile?.fieldMap?.givenName ?? 'given_name'}
            rules={[...rules.required, ...rules.text]}
            name={['fieldMap', 'givenName']}
            label="GivenName"
          >
            <Input placeholder="GivenName" />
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

export default FormSsoOauth;

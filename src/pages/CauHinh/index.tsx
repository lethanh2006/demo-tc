import { EKeyCauHinh } from '@/utils/constants';
import { Card, Collapse } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormAppConfig from './components/FormAppConfig';
import FormSsoOauth from './components/FormSsoOauth';

const { Panel } = Collapse;

const CauHinh = () => {
  const { getSettingByKeyModel } = useModel('setting');

  const [key, setKey] = useState<EKeyCauHinh>(EKeyCauHinh.APP_CONFIG);

  useEffect(() => {
    getSettingByKeyModel(key);
  }, [key]);

  return (
    <Card title="Cấu hình">
      <Collapse
        onChange={(value: any) => {
          setKey(value);
        }}
        accordion
      >
        <Panel header="Cấu hình ứng dụng mobile" key="APP_CONFIG">
          <FormAppConfig />
        </Panel>
        <Panel header="SSO OAuth 2" key="SSO_OAUTH_2">
          <FormSsoOauth />
        </Panel>
      </Collapse>
    </Card>
  );
};

export default CauHinh;

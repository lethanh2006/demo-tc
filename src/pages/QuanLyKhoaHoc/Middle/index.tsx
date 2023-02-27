import { getInfo, loginWithPrivateToken } from '@/services/ant-design-pro/api';
import data from '@/utils/data';
import { message, Spin } from 'antd';
import queryString from 'query-string';
import { useEffect } from 'react';
import { history, useIntl, useModel } from 'umi';

const Middle = () => {
  // const intl = useIntl();
  const { initialState, setInitialState } = useModel('@@initialState');
  const intl = useIntl();
  const handleRole = async (role: { accessToken: string; user: Login.Profile }) => {
    const defaultloginSuccessMessage = intl.formatMessage({
      id: 'pages.login.success',
      defaultMessage: 'success',
    });
    localStorage.setItem('token', role?.accessToken);
    localStorage.setItem('vaiTro', role?.user?.vaiTro.toString());
    const info = await getInfo();

    setInitialState({
      ...initialState,
      currentUser: info?.data?.data ?? {},
    });
    message.success(defaultloginSuccessMessage);
    history.push(data?.path?.[role?.user?.vaiTro] ?? '/');
  };
  const loginOldSlink = async () => {
    const parsed: any = queryString.parse(window.location.search);
    localStorage.setItem('privateToken', parsed?.token ?? '');
    const msg = await loginWithPrivateToken({ access_token: parsed?.token });
    if (msg.status === 201) {
      handleRole(msg?.data);
    } else history.push('/user/login');
  };
  useEffect(() => {
    loginOldSlink();
  }, []);

  return (
    <Spin spinning>
      <div />
    </Spin>
  );
};

export default Middle;

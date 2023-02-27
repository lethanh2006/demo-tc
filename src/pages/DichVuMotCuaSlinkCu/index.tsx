import { getPrivateToken } from '@/services/ant-design-pro/api';
import { useEffect } from 'react';

const DichVuMotCuaCu = () => {
  const getToken = async () => {
    const response = await getPrivateToken();
    window.open(`https://ptit.aisenote.com/user/login?token=${response?.data?.data}`);
  };

  useEffect(() => {
    getToken();
  }, []);

  return <div>Đang chuyển trang...</div>;
};

export default DichVuMotCuaCu;

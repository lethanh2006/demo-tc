import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { Card } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import TableDeTai from '../TiepNhanDangKy/components/TableDeTai';

const DangKyDeTai = () => {
  const {
    giangVienGetMyDeTaiPageableModel,
    condition: conditionDeTai,
    page,
    limit,
  } = useModel('detaikhcn');
  const { record: recordDotDangKy } = useModel('dotdangkydetaikhoahoc');
  const { getUserModel, condition } = useModel('user');

  useEffect(() => {
    getUserModel({
      pageParam: 1,
      limitParam: 50,
      vaiTroParam: 'nhan_vien',
      containsThinhGiang: false,
    });
  }, [condition]);

  const getData = () => {
    giangVienGetMyDeTaiPageableModel(
      {
        ...conditionDeTai,
        dotDangKyId: recordDotDangKy?._id,
      },
      'pageable',
      page,
      limit,
      { createdAt: -1 },
    );
  };

  return (
    <Card title="Danh sách đề tài">
      <TableDeTai phase={EPhaseDeTaiKHCN.DANG_KY} getData={getData} />
    </Card>
  );
};

export default DangKyDeTai;

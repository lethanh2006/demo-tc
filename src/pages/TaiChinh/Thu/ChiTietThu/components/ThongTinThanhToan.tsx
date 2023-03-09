import React from 'react';
import { useModel } from 'umi';

const ThongTinThanhToan = () => {
  const { record } = useModel('chitietthu');

  return <div>ThongTinThanhToan</div>;
};

export default ThongTinThanhToan;

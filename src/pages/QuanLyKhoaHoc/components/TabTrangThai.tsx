import { EKetQuaDuyet, MapKeyFieldThongKeGeneral } from '@/utils/constants';
import { Tabs } from 'antd';
import { useModel } from 'umi';

const TabTrangThai = () => {
  const { setCondition, condition } = useModel('khaibaonckh');
  const { dataThongKeGeneral } = useModel('quanlykhoahoc');
  const tong = dataThongKeGeneral?.[0]
    ? Object.values(dataThongKeGeneral?.[0]).reduce((pre, current) => {
        const currentValue = typeof current === 'number' ? current : 0;
        return pre + currentValue;
      }, 0)
    : 0;
  return (
    <Tabs
      activeKey={condition?.ketQuaDuyet ?? 'Tất cả'}
      onChange={(key) => {
        setCondition({ ...condition, ketQuaDuyet: key === 'Tất cả' ? undefined : key });
      }}
      style={{ marginTop: '-16px' }}
      items={[
        { key: 'Tất cả', label: `Tất cả (${tong})`, tabKey: 'Tất cả' },
        ...Object.values(EKetQuaDuyet).map((item) => ({
          key: item,
          label: `${item} (${dataThongKeGeneral?.[0]?.[MapKeyFieldThongKeGeneral[item]] ?? 0})`,
          tabKey: item,
        })),
      ]}
    />
  );
};

export default TabTrangThai;

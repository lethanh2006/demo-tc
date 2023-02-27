import { Column } from '@ant-design/plots';

const ColumnChart = (props: { data: { label: any; type: any; value: any }[] }) => {
  const config: any = {
    data: props?.data ?? [],
    xField: 'label',
    yField: 'value',
    seriesField: 'type',
    isGroup: 'true',
    columnStyle: {
      radius: [20, 20, 0, 0],
    },
  };
  return <Column {...config} />;
};

export default ColumnChart;

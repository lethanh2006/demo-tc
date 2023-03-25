import { Column } from '@ant-design/charts';

const ColumnChart = (props: {
  data: { x: any; y: any }[];
  xLabel?: string;
  yLabel?: string;
  height?: number;
}) => {
  return (
    <Column
      height={props?.height ?? 300}
      forceFit
      data={props.data}
      xField="x"
      yField="y"
      color="#007EB9"
      xAxis={{
        label: {
          autoHide: true,
          autoRotate: true,
          style: {
            fontSize: 12,
          },
        },
        visible: true,
        title: {
          visible: false,
        },
      }}
      columnSize={30}
      yAxis={{
        label: {
          formatter: (name) => new Intl.NumberFormat('vi-VN').format(Number.parseInt(name)),
          autoRotate: true,
        },
        visible: true,
        title: {
          visible: false,
        },
      }}
      scrollbar={{
        type: 'horizontal',
      }}
      tooltip={{
        formatter: (...args) => ({
          name: props.yLabel,
          value: new Intl.NumberFormat('vi-VN').format(args[1]),
        }),
      }}
      title={{
        visible: true,
        text: props.yLabel ?? 'Số lượng',
        style: {
          fontSize: 14,
          fontFamily: "'Segoe UI', sans-serif",
        },
      }}
      meta={{
        y: {
          alias: props?.yLabel ?? 'Số lượng',
        },
      }}
      onReady={(plot: any) => {
        plot.on('element:click', (evt: any) => {
          const { x, y } = evt;
          const { xField } = plot.options;
          const tooltipData = plot.chart.getTooltipItems({ x, y });
          console.log(tooltipData);
        });
      }}
    />
  );
};

export default ColumnChart;

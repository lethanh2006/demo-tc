import DataSet from '@antv/data-set';
import { Axis, Chart, Coord, Geom, Guide, Label, Legend, Tooltip } from 'bizcharts';

const Donut = (props: { ketQua: { donVi: string; soLuong: number }[]; tong: number }) => {
  const { DataView } = DataSet;
  const { Html } = Guide;
  const dv = new DataView();
  dv.source(props?.ketQua ?? []).transform({
    type: 'percent',
    field: 'soLuong',
    dimension: 'donVi',
    as: 'percent',
  });
  const cols = {
    percent: {
      formatter: (val: number) => {
        return ' ';
      },
    },
  };
  return (
    <div>
      <Chart height={500} data={dv} scale={cols} forceFit>
        <Coord type={'theta'} radius={0.6} innerRadius={0.7} />
        <Axis name="percent" />
        <Legend offsetY={-45} position="bottom" />
        <Tooltip
          showTitle={false}
          itemTpl='<li><span style="background-color:{color};" class="g2-tooltip-marker"></span>{name}: {value}</li>'
        />
        <Guide>
          <Html
            position={['50%', '50%']}
            html={`<div style="color:#8c8c8c;font-size:1.16em;text-align: center;width: 10em;"><span style="color:#262626;font-size:1.5em">${props.tong}</span>người</div>`}
            alignX="middle"
            alignY="middle"
          />
        </Guide>
        <Geom
          type="intervalStack"
          position="percent"
          color="donVi"
          tooltip={[
            'donVi*percent',
            (donVi) => {
              return {
                name: donVi,
                value: `${props?.ketQua?.find((item) => item.donVi === donVi)?.soLuong ?? 0} người`,
              };
            },
          ]}
          style={{
            lineWidth: 1,
            stroke: '#fff',
          }}
        >
          <Label
            content="percent"
            formatter={(val, donVi) => {
              return `${donVi.point.donVi}: ${val}`;
            }}
          />
        </Geom>
      </Chart>
    </div>
  );
};

export default Donut;

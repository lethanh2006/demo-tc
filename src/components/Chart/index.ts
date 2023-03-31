export * from './ColumnChart';
export * from './LineChart';
export * from './DonutChart';

export type DataChartType = {
  id?: string;
  title?: string;
  xAxis: string[];
  yAxis: number[];
  yLabel: string;
  height?: number;
  type?: 'bar' | 'area';
  colors?: string[];
};

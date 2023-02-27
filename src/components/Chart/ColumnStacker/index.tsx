import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Column } from '@ant-design/plots';

import { each, groupBy } from '@antv/util';

const ColumnStacker = (props: { data: { groupValue: any; value: any; type: any }[] }) => {
  // 也可以在项目中直接使用 lodash
  // const annotations: { type: string; position: any[]; content: string; style: any; offsetY: number; }[] = [];
  // each(groupBy(props.data, 'groupValue'), (values, k) => {
  //   const value = values.reduce((a: any, b: { value: any; }) => a + b.value, 0);
  //   annotations.push({
  //     type: 'text',
  //     position: [k, value],
  //     content: `${value}`,
  //     style: {
  //       textAlign: 'center',
  //       fontSize: 14,
  //       fill: '#007EB9',
  //       fontWeight:600,zIndex:10000
  //     },
  //     offsetY: -10,
  //   });
  // });
  const config = {
    data: props.data,
    isStack: true,
    xField: 'groupValue',
    yField: 'value',
    seriesField: 'type',
    height: 300,
    label: {
      position: 'middle',
      // 'top', 'bottom', 'middle'
      // 可配置附加的布局方法
      layout: [
        // 柱形图数据标签位置自动调整
        {
          type: 'interval-adjust-position',
        }, // 数据标签防遮挡
        {
          type: 'interval-hide-overlap',
        }, // 数据标签文颜色自动调整
        {
          type: 'adjust-color',
        },
      ],
    },
    maxColumnWidth: 80,
    // 使用 annotation （图形标注）来展示：总数的 label
    // annotations,
  };

  return <Column {...config} />;
};
export default ColumnStacker;

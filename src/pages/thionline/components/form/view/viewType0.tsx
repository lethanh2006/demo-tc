import { Pie } from '@ant-design/charts';
import React from 'react';
const ViewType0 = () => {
  const { cauHoi, cauTraLoi, tongHop } = this.props.value;
  let posKhac = 0;
  cauTraLoi.map(({ isKhac }, index) => {
    if (isKhac) posKhac = index; // vi tri cau khac
  });

  // khoi tao du lieu
  const data = cauTraLoi.map(({ luaChon }) => ({
    x: luaChon,
    y: 0,
  }));

  tongHop.map(({ cauTraLoi: text, soNguoiChon }) => {
    cauTraLoi.map(({ luaChon }, index) => {
      if (text === luaChon) data[index].y += soNguoiChon;
    });
  });
  return (
    <React.Fragment>
      <h3 style={{ marginBottom: 10 }}>Câu hỏi: {cauHoi}</h3>
      <Pie
        hasLegend={cauTraLoi.length < 9}
        title={cauHoi}
        subTitle={'Tổng số'}
        total={() => (
          <span
            dangerouslySetInnerHTML={{
              __html: data.reduce((pre, now) => now.y + pre, 0),
            }}
          />
        )}
        data={data}
        valueFormat={(val) => <span dangerouslySetInnerHTML={{ __html: val }} />}
        height={294}
      />
    </React.Fragment>
  );
};
export default ViewType0;

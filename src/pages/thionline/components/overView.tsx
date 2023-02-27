import DemoPie from '@/components/Chart/Pie';
import { useModel } from '@@/plugin-model/useModel';
import React, { useEffect, useState } from 'react';
import { history } from '@@/core/history';
import { reqGetNganHangCauHoi } from '@/models/nganhangcauhoi';
import { Term } from '@/models/danhsachhocphan';
import {Card, Col, Divider, Row, Table, Typography} from 'antd';
import {DataStatistic} from "@/models/khoikienthuc";
interface Iprops {
  dataRecord: Term;
  tabUpdate?: number;
}

const OverView = (props: Iprops) => {
  const { listKhoiKienThucTheoMon, getKhoiKienThucByIdData,satistic } = useModel('khoikienthuc');
  const { getCauHoiModel, dataDanhSachCauHoi, setMaMonHoc } = useModel('nganhangcauhoi');
  const [loaiDeThi] = useState<string>('Thi');
  const [dataStatistic, setDataStatistic] = useState<DataStatistic[]>([]);
  const [dataStatisticObject, setDataStatisticObject] = useState<any[]>([]);
  useEffect(() => {
    if (props.dataRecord) {
      getKhoiKienThucByIdData(props.dataRecord.ma_hoc_phan_moi);
    }
  }, [props.tabUpdate]);
  // useEffect(() => {
  //   if (props.dataRecord.ma_hoc_phan_moi) {
  //     setMaMonHoc(props.dataRecord.ma_hoc_phan_moi as string);
  //     const obj: reqGetNganHangCauHoi = {
  //       maMonHoc: props.dataRecord.ma_hoc_phan_moi as string,
  //       loaiCauHoi: loaiDeThi,
  //       page: 1,
  //       limit: 90,
  //     };
  //     getCauHoiModel(obj);
  //   }
  // }, [history, loaiDeThi, props.tabUpdate]);
  useEffect(() => {
    setDataStatisticObject([]);
    if (listKhoiKienThucTheoMon.length > 0) {
      calSumByKhoiKienThuc();
      calSumByCauHoiDe('cauDe');
    }
  }, [listKhoiKienThucTheoMon]);
  const calSumByKhoiKienThuc = () => {
    let arrSum: DataStatistic[] = [];
    listKhoiKienThucTheoMon.forEach((value) => {
      arrSum.push({
        name: value.a.khoiKienThuc,
        count: +value.cauKho + +value.cauRatKho + +value.cauDe + +value.cauTrungBinh,
      });
    });
    setDataStatistic(arrSum);
  };
  const calSumByCauHoiDe = (dataSort: 'cauDe' | 'cauKho' | 'cauTrungBinh' | 'cauRatKho') => {
    let count: number = 0;
    listKhoiKienThucTheoMon.forEach((value) => {
      count += value[`${dataSort}`];
    });
    let arrObj: any[] = [...dataStatisticObject];
     const arr1 =arrObj.filter((item)=>{
      return item[`${dataSort}`]?.name
    })
    if (arr1.length===0){
      let obj = {
        [dataSort]: {
          name: dataSort,
          count: count,
        },
      };
      arrObj.push(obj);
    }

    setDataStatisticObject(arrObj);
  };
  return (
    <Row>
      <Col xs={24} lg={12}>
        <Card
          bordered={false}
          bodyStyle={{ padding: 0 }}
          title=""
        >
          <DemoPie
            height={350}
            hideLegend
            hideLabel
            data={dataStatistic?.map((item) => ({
              x: item?.name || 'Đang cập nhật',
              y: item?.count,
            }))}
          />
          <div style={{display:'flex',justifyContent:'center'}}>
            <p style={{fontSize:'16px',fontWeight:"bold"}}>Thống kê câu hỏi theo khối kiến thức</p>
          </div>
        </Card>
      </Col>
      <Col xs={24} lg={12}>
        <Card bordered={false} bodyStyle={{ padding: 0 }} title="">
          <DemoPie
            height={350}
            hideLegend
            hideLabel
            data={satistic?.map((item:any) => ({
              x: item?.name || 'Đang cập nhật',
              y: item.count,
            }))}
          />
         <div style={{display:'flex',justifyContent:'center'}}>
           <p style={{fontSize:'16px',fontWeight:"bold"}}>Thống kế câu theo độ khó</p>
         </div>
        </Card>
      </Col>
      <Col span={24}>
        <Card bordered={false}>
          <Table
            columns={[
              {
                title: 'STT',
                dataIndex: 'index',
                align: 'center',
                width: 80,
              },
              {
                title: 'Tên khối kiến thức',
                dataIndex: 'a',
                align: 'center',
                width: 200,
                render: (val) => (
                  <Typography.Paragraph
                    ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
                  >
                    {val.khoiKienThuc}
                  </Typography.Paragraph>
                ),
              },
              {
                title: 'Câu dễ',
                dataIndex: 'cauDe',
                align: 'center',

              },
              {
                title: 'Câu trung bình',
                dataIndex: 'cauTrungBinh',
                align: 'center',

              },
              {
                title: 'Câu khó',
                dataIndex: 'cauKho',
                align: 'center',
              },
              {
                title: 'Câu rất khó',
                dataIndex: 'cauRatKho',
                align: 'center',

              },
            ]}
            dataSource={listKhoiKienThucTheoMon?.map((item, index) => ({ ...item, index: index + 1 }))}
          />
        </Card>
      </Col>
    </Row>
  );
};
export default OverView;

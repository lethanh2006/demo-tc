import {Card, Descriptions, Image} from 'antd';
import { useModel } from 'umi';
import moment from 'moment';

const ViewBanner = () => {
  const { record } = useModel('bannerpcoffee');
  return (
    <>
      <Descriptions bordered>
        <Descriptions.Item label="Tên banner">{record?.tenBanner}</Descriptions.Item>
        <Descriptions.Item label="Thời gian">
          {moment(record?.thoiGianBatDau).format('DD/MM/YYYY')}-
          {moment(record?.thoiGianKetThuc).format('DD/MM/YYYY')}
        </Descriptions.Item>
        <Descriptions.Item label="Đối tượng">
          {record?.loaiDoiTuong?.map((val) => {
            return val;
          })}
        </Descriptions.Item>
        <Descriptions.Item label="Mô tả">{record?.moTa}</Descriptions.Item>
        {/*<Descriptions.Item label="Chi tiết">  <div*/}
        {/*  dangerouslySetInnerHTML={{ __html: record?.chiTiet?.text || '' }}*/}
        {/*  style={{ width: '100%', overflowX: 'auto' }}*/}
        {/*/></Descriptions.Item>*/}
      </Descriptions>
      <Card title="Chi tiết" headStyle={{ backgroundColor: '#fafafa', fontWeight: 400 }}>
        <div
          dangerouslySetInnerHTML={{ __html: record?.chiTiet?.text || '' }}
          style={{ width: '100%', overflowX: 'auto' }}
        />
      </Card>
      <Card title="Danh sách ảnh đính kèm" headStyle={{backgroundColor:'#fafafa',fontWeight:400}}>
        <div style={{marginTop:"16px"}}>
          {record?.listUrlAnhBanner?.map((val) => {
            return (<Image width={200} src={val} />);
          })}
        </div>
      </Card>
    </>
  );
};
export default ViewBanner;

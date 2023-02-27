import { Card, Descriptions } from 'antd';
interface IProps {
  record: any;
}
const ViewRankingMember = (props: IProps) => {
  return (
    <>
      <Card title="Chi tiết hạng thành viên">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '16px',
          }}
        >
          {props.record?.urlAnh && (
            <div
              style={{
                width: '50%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <img
                src={props.record?.urlAnh}
                style={{ width: '80%', borderRadius: '16px', marginRight: '16px', height: '300px' }}
              />
              <b>Mặt trước</b>
            </div>
          )}
          {props.record?.urlAnhMatSau && (
            <div
              style={{
                width: '50%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <img
                src={props.record?.urlAnhMatSau}
                style={{ width: '80%', borderRadius: '16px', height: '300px' }}
              />
              <b>Mặt sau</b>
            </div>
          )}
        </div>
        <Descriptions bordered>
          <Descriptions.Item label="Tên hạng">{props.record?.hangThe}</Descriptions.Item>
          <Descriptions.Item label="Khuyến mại">{props.record?.khuyenMai}%</Descriptions.Item>
          <Descriptions.Item label="Khoản điểm">{props.record?.diemLonHon}</Descriptions.Item>
          <Descriptions.Item label="Ghi chú">{props.record?.ghiChu}</Descriptions.Item>
        </Descriptions>
        <Card title="Mô tả" headStyle={{ backgroundColor: '#fafafa', fontWeight: 400 }}>
          <div
            dangerouslySetInnerHTML={{ __html: props.record?.moTa?.text || '' }}
            style={{ width: '100%', overflowX: 'auto' }}
          />
        </Card>
      </Card>
    </>
  );
};
export default ViewRankingMember;

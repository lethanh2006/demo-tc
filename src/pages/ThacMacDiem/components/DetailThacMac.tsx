import {Descriptions, Tag} from 'antd';
import { useModel } from 'umi';

const DetailThacMac = () => {
  const { record } = useModel('thacmacdiem');
  return (
    <>
      <div style={{ fontSize: 16, marginBottom: 12, fontWeight: 'bold' }}>Thắc mắc</div>
      <Descriptions bordered column={2} >
        <Descriptions.Item label="Người gửi">{record?.hoTenNguoiThacMac ?? ''}</Descriptions.Item>
        <Descriptions.Item label="Mã sinh viên">{record?.userCode ?? ''}</Descriptions.Item>
        <Descriptions.Item label="Học kỳ">{record?.maKyHoc ?? ''}</Descriptions.Item>
        <Descriptions.Item label="Học phần">{record?.tenHocPhan ?? ''}</Descriptions.Item>
        <Descriptions.Item span={24} label="File đính kèm">
          {record?.urlDinhKem?.map((item, index) => (
            <a key={item} href={item} target="_blank" rel="noreferrer">
              <Tag color={"red"}>File {index + 1}</Tag>
            </a>
          ))}
        </Descriptions.Item>
        <Descriptions.Item span={24} label="Nội dung thắc mắc">
          {record?.noiDung ?? ''}
        </Descriptions.Item>
      </Descriptions>
      {record.daDuyet && (
        <>
          <div style={{ fontSize: 16, marginBottom: 12, marginTop: 24, fontWeight: 'bold' }}>
            Trả lời
          </div>
          <Descriptions bordered  column={1}>
            <Descriptions.Item label="Người trả lời">
              {record?.hoTenNguoiDuyet ?? ''}
            </Descriptions.Item>
            <Descriptions.Item  label="Câu trả lời">
              {record?.noiDungDuyet ?? ''}
            </Descriptions.Item>
          </Descriptions>
        </>
      )}
      {/* <b style={{ fontSize: 16 }}>Điểm thành phần</b>
      <Table dataSource={[]} /> */}
    </>
  );
};

export default DetailThacMac;

import { Card, Col, Row, Table, Typography } from 'antd';
interface Iprops {
  listKhoiKienThuc: any;
  handleSelectKhoiKienThuc?: (record: any) => void;
}

const OverViewCTD = (props: Iprops) => {
  const onCell = (record: any) => ({
    onClick: () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      props.handleSelectKhoiKienThuc && props.handleSelectKhoiKienThuc(record);
    },
    style: { cursor: 'pointer' },
  });
  return (
    <Row>
      <Col span={24}>
        <Card bordered={false}>
          <Table
            columns={[
              {
                title: 'STT',
                dataIndex: 'index',
                align: 'center',
                width: 80,
                onCell,
              },
              {
                title: 'Tên khối kiến thức',
                dataIndex: 'a',
                align: 'center',
                width: 200,
                onCell,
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
                onCell,
              },
              {
                title: 'Câu trung bình',
                dataIndex: 'cauTrungBinh',
                align: 'center',
                onCell,
              },
              {
                title: 'Câu khó',
                dataIndex: 'cauKho',
                align: 'center',
                onCell,
              },
              {
                title: 'Câu rất khó',
                dataIndex: 'cauRatKho',
                align: 'center',
                onCell,
              },
            ]}
            dataSource={props.listKhoiKienThuc?.map((item: any, index: number) => ({
              ...item,
              index: index + 1,
            }))}
          />
        </Card>
      </Col>
    </Row>
  );
};
export default OverViewCTD;

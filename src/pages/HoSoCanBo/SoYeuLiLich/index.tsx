import { Card, Col, Divider, Row, Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import CardEdit from './CardEdit';
import CardInfo from './CardInfo';
import './components/styles.less';
import ToolButtons from './components/ToolButtons';

const SoYeuLiLich = () => {
  const { nhanSuDraftList } = useModel('hosocanbo');
  const lastestDraft = nhanSuDraftList?.[0];

  return (
    <Card
      title={
        <>
          Sơ yếu lý lịch nhân sự
          <div style={{ float: 'right', fontWeight: 400 }}>
            <Tag>
              Cập nhật lần cuối:{' '}
              {lastestDraft
                ? moment(lastestDraft?.thoi_gian_cap_nhat)
                    .add(7, 'hours')
                    .format('HH:mm DD/MM/YYYY')
                : ''}
            </Tag>
          </div>
        </>
      }
    >
      <Row gutter={[12, 12]}>
        <Col span={24} lg={{ span: 8, push: 16 }} xxl={{ span: 6, push: 18 }}>
          <CardInfo />
        </Col>

        <Col span={24} lg={{ span: 16, pull: 8 }} xxl={{ span: 18, pull: 6 }}>
          <ToolButtons />
          <Divider />
          <CardEdit />
        </Col>
      </Row>
    </Card>
  );
};

export default SoYeuLiLich;

/* eslint-disable no-underscore-dangle */
import type { BieuMau } from '@/services/BieuMau/typings';
import { Button, Card, Divider, Form, Table } from 'antd';
import { useModel } from 'umi';
import GridChoice from './ThongKeType/GridChoice';
import MultipleChoice from './ThongKeType/MultipleChoice';
import NumericChoice from './ThongKeType/NumericChoice';
import SingleChoice from './ThongKeType/SingleChoice';

const ThongKe = () => {
  const { loading, thongKe } = useModel('bieumau');
  const { setVisibleForm } = useModel('dot');

  const renderThongKe = (question: any) => {
    let questionEleMent = <div />;
    // const recordDapAn = record?.danhSachTraLoi?.find((item) => item.idCauHoi === question._id);
    if (question.loai === 'SingleChoice' && question?.soLuongTraLoi > 0)
      questionEleMent = (
        <SingleChoice ketQua={question.ketQua} tong={question?.soLuongTraLoi ?? 0} />
      );
    else if (question.loai === 'MultipleChoice' || question.loai === 'DropdownMenu')
      questionEleMent = <MultipleChoice ketQua={question.ketQua} />;
    // else if (question.loai === 'Text') questionEleMent = <Text />;
    else if (question.loai === 'GridMultipleChoice' || question.loai === 'GridSingleChoice')
      questionEleMent = <GridChoice ketQua={question.ketQua} />;
    else if (question.loai === 'NumericRange')
      questionEleMent = <NumericChoice ketQua={question.ketQua} />;
    else if (question.loai === 'Text') {
      questionEleMent = (
        <Table
          columns={[
            { title: 'STT', dataIndex: 'index', align: 'center', width: 80 },
            {
              title: 'Câu trả lời',
              dataIndex: 'traLoiText',
            },
          ]}
          dataSource={
            question?.ketQua?.map((item: any, index: number) => ({ ...item, index: index + 1 })) ??
            []
          }
        />
      );
    }

    return (
      <div key={question?._id}>
        <div>
          <b>
            {question.batBuoc && <span style={{ color: '#dc3545' }}>*</span>}{' '}
            {question.noiDungCauHoi}
          </b>
        </div>
        <div>
          <b>Số lượt trả lời: {question.soLuongTraLoi}</b>
        </div>
        <div>{questionEleMent}</div>
        <br />
        <Divider type="horizontal" />
      </div>
    );
  };
  return (
    <Card loading={loading} title="Thống kê kết quả">
      <h3>
        <b>{thongKe?.tieuDe}</b>
      </h3>

      <p>{thongKe?.moTa}</p>
      <div>
        {thongKe?.thongKeKhoi?.map((item: BieuMau.ThongKeKhoi) => (
          <>
            <Card key={item._id} hoverable>
              <div>{item.tieuDe}</div>
              <div>{item.moTa}</div>
              <div>
                {item.thongKeCauHoi?.map((cauHoi: BieuMau.ThongKeCauHoi) => renderThongKe(cauHoi))}
              </div>
            </Card>
            <br />
          </>
        ))}
      </div>
      <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
        <Button
          type="primary"
          onClick={() => {
            setVisibleForm(false);
          }}
        >
          Đóng
        </Button>
      </Form.Item>
    </Card>
  );
};

export default ThongKe;

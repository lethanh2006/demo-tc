import { Button, Card, Checkbox, Radio, Table, Typography } from 'antd';
import { dataResCaThi } from '@/models/quanlycathi';
import React from 'react';
import { DiffOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import moment from 'moment';
import {useCheckAccess} from "@/utils/utils";
interface IProps {
  handleSinhDeThi: () => void;
  dataSelect: dataResCaThi[];
  isDisable: boolean;
}
const ViewSinhDe = (props: IProps) => {
  const { dataDeThi } = useModel('quanlycathi');
  const canSinhDe= useCheckAccess('thi-online-ca-thi-de:create-de');
  const renderLoaiCauTraLoi = (index: number) => {
    switch (index) {
      case 0:
        return 'A'
        break
      case 1:
        return 'B'
        break
      case 2:
        return 'C'
        break
      case 3:
        return 'D'
        break
      default:
        return 'A'
    }
  }
  const columnsDeThi = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: '70px',
    },
    {
      title: 'Loại',
      dataIndex: 'noiDung',
      align: 'center',
      search: 'search',
      width: '100px',
      render: (val: any) => {
        return <>{val.loai === 3 ? 'Tự luận' : 'Trắc nghiệm'}</>;
      },
    },
    {
      title: 'Câu hỏi',
      dataIndex: 'noiDung',
      align: 'center',
      // ellipsis: true,
      render: (val: any, record: any) => {
        if (record?.tepDinhKem?.length > 0) {
          return (
            <div>
              <Typography.Paragraph
                ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
              >
                <div dangerouslySetInnerHTML={{ __html: val.cauHoi }} />
              </Typography.Paragraph>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                {record?.tepDinhKem?.map((x: string, i) => (
                  // <img
                  //   key={x}
                  //   src={x}
                  //   alt=""
                  //   style={{ width: '250px', marginBottom: '8px', padding: '10px' }}
                  // />
                  <a
                    className="ant-btn-primary ant-btn"
                    href={x}
                    target={'_blank'}
                    rel="noreferrer"
                  >
                    Xem ảnh {i + 1}
                  </a>
                ))}
              </div>
            </div>
          );
        }

        return (
          <Typography.Paragraph
            ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
          >
            {val.isCauPhucTap ? (
              <div dangerouslySetInnerHTML={{ __html: val.cauHoi }} />
            ) : (
              val.cauHoi
            )}
          </Typography.Paragraph>
        );
      },
    },
    {
      title: 'Đáp án',
      ellipsis: true,
      dataIndex: 'noiDung',
      align: 'left',
      width: '300px',
      render: (val: any, record: any) => {
        // @ts-ignore
        return val.cauTraLoi?.map((item: any, ind: any) => {
          if (record?.noiDung?.loai === 0 || record?.noiDung?.loai === 10) {
            return (
              <p>
                <Radio checked={item?.isCorrect}>{renderLoaiCauTraLoi(ind)} : {item?.luaChon}</Radio>
              </p>
            );
          }
          if (record?.noiDung?.loai === 1) {
            return (
              <p>
                <Checkbox checked={item?.isCorrect}>{renderLoaiCauTraLoi(ind)} : {item?.luaChon}</Checkbox>
              </p>
            );
          }
          if (
            record?.noiDung?.loai === 4 ||
            record?.noiDung?.loai === 5 ||
            record?.noiDung?.loai === 9
          ) {
            return (
              <p>
                $[{ind}]: {item?.luaChon}
              </p>
            );
          }
        });
      },
    },
  ];
  return (
    <>
      <Button
        style={{ marginBottom: '16px' }}
        icon={<DiffOutlined />}
        type="primary"
        onClick={() => props.handleSinhDeThi()}
        disabled={props.isDisable||!canSinhDe}
      >
        Sinh đề thi
      </Button>
      <Table
        // loading={isLoading}
        columns={columnsDeThi}
        dataSource={dataDeThi.noiDungDe?.map((val, i) => {
          return { ...val, index: i + 1 };
        })}
        pagination={{
          position: ['bottomRight'],
          showSizeChanger: true,
          pageSizeOptions: ['10', '25', '50', '100'],
          // showTotal: (tongSo: number) => {
          //   return <div>Tổng số: {tongSo}</div>;
          // },
        }}
      />
    </>
  );
};
export default ViewSinhDe;

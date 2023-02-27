import { Button, Card, Checkbox, Form, Modal, Radio, Select, Tag } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { EyeOutlined } from '@ant-design/icons';
import { useModel, useAccess } from 'umi';
import { dataReqCaThi, dataResCaThi } from '@/models/quanlycathi';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import TableBase from '@/components/Table';
import ReviewCaThi from "@/pages/Quanlicathi/components/reviewCaThi";

const Quanlicathi = () => {
  const { getCaThiModel, page, limit, loading, listMaMon, getMaMonModel, condition, setCondition } =
    useModel('xemcathi');
  const { courses, getCoursesData, getDanhSachMonData } = useModel('danhsachhocphan');
  const { admin } = useAccess();
  const [form] = Form.useForm();
  const [visibleViewCaThi, setVisibleViewCaThi] = useState<boolean>(false);
  const [dataViewCaThi, setDataViewCaThi] = useState<dataResCaThi>();
  const [currentKyHoc, setCurrentKyHoc] = useState<string>();
  useEffect(() => {
    console.log('admin', admin);
  }, []);
  const { initialState } = useModel('@@initialState');
  const { currentUser } = initialState;
  useEffect(() => {
    if (courses.length === 0) {
      getCoursesData(currentUser.hinh_thuc_dao_tao_id);
      getDanhSachMonData();
    }
  }, [currentUser]);
  useEffect(() => {
    getMaMonModel();
  }, []);

  const handleReviewCaThi = (record: any) => {
    console.log('c',record)
    setVisibleViewCaThi(true);
    setDataViewCaThi(record);
  };
  const renderLast = (record: any) => {
    return (
      <>
        <Button
          disabled={
            moment().isBefore(moment(new Date(record.ngayGioThi)))
            // moment(new Date(record.ngayGioThi), 'HH:mm DD/MM/YYYY').diff(
            //   moment(new Date(), 'HH:mm DD/MM/YYYY'),
            //   'hours',
            // ) > 0 && moment(new Date(record.ngayGioThiKetThuc)).diff(new Date()) > 0
          }
          type="primary"
          shape="circle"
          icon={<EyeOutlined />}
          onClick={() => handleReviewCaThi(record)}
          title="Xem ca thi"
        />
      </>
    );
  };
  const columns = [
    {
      title: 'STT',
      dataIndex: 'index',
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Tên ca thi',
      dataIndex: 'tenDe',
      align: 'center',
    },
    {
      title: 'Phòng thi',
      align: 'center',
      dataIndex: 'phongThi',
      render: (data) => data,
    },
    {
      title: 'Mã kỳ học',
      align: 'center',
      dataIndex: 'maKyHoc',
      search:'search'
    },
    {
      title: 'Mã môn học',
      align: 'center',
      dataIndex: 'maMonHoc',
      search:'search'
    },
    {
      title: 'Thời gian bắt đầu',
      align: 'center',
      dataIndex: 'ngayGioThi',
      render: (date) => <span>{moment(date).format('hh:mm DD/MM/YYYY')}</span>,
    },
    // {
    //   title: 'Trạng thái',
    //   dataIndex: 'trangThai',
    // },
    {
      title: 'Thời gian kết thúc',
      align: 'center',
      dataIndex: 'ngayGioThiKetThuc',
      render: (date) => <span>{moment(date).format('hh:mm DD/MM/YYYY')}</span>,
    },
    {
      title: 'Trạng thái',
      align: 'center',
      dataIndex: 'ngayGioThi',
      render: (date, record) => {
        if (moment(new Date(date)).diff(new Date()) > 0) {
          return <Tag color="#2db7f5">Chưa diễn ra</Tag>;
        } else {
          if (moment(new Date(record.ngayGioThiKetThuc)).diff(new Date()) > 0) {
            return <Tag color="#87d068">Đang diễn ra</Tag>;
          } else {
            return <Tag color="default">Đã kết thúc</Tag>;
          }
        }
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      render: renderLast,
    },
  ];
  const columnsDeThi = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: '70px',
    },
    {
      title: 'Câu hỏi',
      dataIndex: 'noiDung',
      align: 'center',
      ellipsis: true,
      //  width: '150px',
      render: (val: any, record: any) => {
        if (record?.tepDinhKem?.length > 0) {
          return (
            <div>
              <div dangerouslySetInnerHTML={{ __html: val.cauHoi }} />
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {record?.tepDinhKem?.map((x: string) => (
                  <img
                    key={x}
                    src={x}
                    alt=""
                    style={{ width: '250px', marginBottom: '8px', padding: '10px' }}
                  />
                ))}
              </div>
            </div>
          );
        }

        return <div dangerouslySetInnerHTML={{ __html: val.cauHoi }} />;
      },
    },
    {
      title: 'Đáp án',
      ellipsis: true,
      dataIndex: 'noiDung',
      align: 'left',
      // width: '150px',
      render: (val: any, record: any) => {
        // @ts-ignore
        return val.cauTraLoi?.map((item: any, ind: any) => {
          if (record?.noiDung?.loai === 0 || record?.noiDung?.loai === 10) {
            return (
              <p>
                <Radio checked={item?.isCorrect}>{item?.luaChon}</Radio>
              </p>
            );
          }
          if (record?.noiDung?.loai === 1) {
            return (
              <p>
                <Checkbox checked={item?.isCorrect}>{item?.luaChon}</Checkbox>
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
  const onCloseViewCaThi = () => {
    setVisibleViewCaThi(false);
  };
  const handleChangeKyHoc = (value: string) => {
    setCurrentKyHoc(value);
    if (value && value !== 'ALL') {
      setCondition({ ...condition, maKyHoc: value });
    } else {
      delete condition.maKyHoc;
      setCondition({ ...condition });
    }
  };
  const handleChangeMonHoc = (value: string) => {
    setCurrentKyHoc(value);
    if (value && value !== 'ALL') {
      setCondition({ ...condition, maMonHoc: value });
    } else {
      delete condition.maMonHoc;
      setCondition({ ...condition });
    }
  };
  return (
    <>
      <TableBase
        title={'Quản lý ca thi'}
        modelName={'xemcathi'}
        columns={columns}
        getData={getCaThiModel}
        loading={loading}
        dependencies={[page, limit, condition]}
      >
      </TableBase>
      <Modal
        width={'70%'}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={visibleViewCaThi}
        closable={true}
        onCancel={onCloseViewCaThi}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: '20px' }}
      >
        <ReviewCaThi type={'member'} dataViewCaThi={dataViewCaThi as dataResCaThi} />
      </Modal>
    </>
  );
};
export default Quanlicathi;

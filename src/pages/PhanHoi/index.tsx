/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { Select, Typography } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormGuiPhanHoi from './components/FormGuiPhanHoi';

const PhanHoi = () => {
  const {
    loading,
    page,
    limit,
    setDaTraLoi,
    daTraLoi,
    vaiTro,
    condition,
    getPhanHoiUserModel,
    setDanhSach,
  } = useModel('phanhoi');

  const { getAllDonViModel } = useModel('donvi');

  useEffect(() => {
    getAllDonViModel();
    return () => {
      setDanhSach([]);
    };
  }, []);

  const columns: IColumn<PhanHoi.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Người gửi',
      dataIndex: 'hoTenNguoiPhanHoi',
      align: 'center',
      width: 170,
    },
    {
      title: 'Người trả lời',
      dataIndex: 'hoTenNguoiTraLoi',
      align: 'center',
      width: 150,
      hide: !daTraLoi,
    },
    {
      title: 'Câu hỏi',
      dataIndex: 'noiDungPhanHoi',
      align: 'left',
      width: 200,
      render: (val) => (
        <Typography.Paragraph
          style={{ marginBottom: 0 }}
          ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
        >
          {val}
        </Typography.Paragraph>
      ),
    },
    {
      title: 'File đính kèm',
      dataIndex: 'urlFileCauHoi',
      align: 'center',
      render: (val) =>
        val ? (
          <a href={val} target="_blank" rel="noreferrer">
            File đính kèm
          </a>
        ) : (
          ''
        ),
      width: 200,
    },
    {
      title: 'Câu trả lời',
      dataIndex: 'noiDungTraLoi',
      align: 'left',
      hide: !daTraLoi,
      // width: 200,
    },
    {
      title: 'Ngày gửi',
      dataIndex: 'thoiGianHoi',
      align: 'center',
      render: (val) => <div>{moment(val).format('HH:mm DD/MM/YYYY')}</div>,
      width: 150,
    },
  ];

  const onChangeTrangThai = (value: string) => {
    const isAnswer = value === 'Đã trả lời';
    setDaTraLoi(isAnswer);
  };

  return (
    <TableBase
      scroll={{ x: 900 }}
      columns={columns}
      getData={getPhanHoiUserModel}
      loading={loading}
      hascreate
      dependencies={[vaiTro, daTraLoi, page, limit, condition]}
      modelName="phanhoi"
      title="Phản hồi"
      Form={FormGuiPhanHoi}
    >
      <Select
        placeholder="Lọc theo trạng thái"
        onChange={onChangeTrangThai}
        value={daTraLoi ? 'Đã trả lời' : 'Chưa trả lời'}
        style={{ width: 220, marginBottom: 8, marginRight: 8 }}
      >
        {['Đã trả lời', 'Chưa trả lời']?.map((item) => (
          <Select.Option key={item} value={item}>
            {item}
          </Select.Option>
        ))}
      </Select>
    </TableBase>
  );
};

export default PhanHoi;

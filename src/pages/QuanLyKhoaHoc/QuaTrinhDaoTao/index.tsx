import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import { EditOutlined } from '@ant-design/icons';
import { Button, Modal, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';

const QuaTrinhDaoTao = (props: { isView?: boolean }) => {
  const { recordLyLich, setVisibleFormQuaTrinhDaoTao, visibleFormQuaTrinhDaoTao } =
    useModel('lylichkhoahoc');
  const [recordQuaTrinh, setRecordQuaTrinh] = useState<QuaTrinhDaoTao.ChiTietQuaTrinh>();

  const columns: IColumn<LyLichKhoaHoc.QuaTrinhDaoTao>[] = [
    {
      title: 'Bậc đào tạo',
      dataIndex: 'bacDaoTao',
      align: 'center',
      width: 150,
    },
    {
      title: 'Nơi đào tạo',
      dataIndex: 'noiDaoTao',
      align: 'center',
      width: 150,
    },
    {
      title: 'Chuyên môn',
      dataIndex: 'chuyenMon',
      align: 'center',
      width: 150,
    },
    {
      title: 'Năm tốt nghiệp',
      dataIndex: 'namTotNghiep',
      align: 'center',
      width: '150px',
    },
    {
      title: 'Tác vụ',
      align: 'center',
      width: 120,
      hide: props?.isView,
      render: (recordQTDT: QuaTrinhDaoTao.ChiTietQuaTrinh) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setVisibleFormQuaTrinhDaoTao(true);
                setRecordQuaTrinh(recordQTDT);
              }}
              type="primary"
              size="small"
              style={{ marginLeft: 5, marginBottom: 5 }}
            >
              <EditOutlined />
            </Button>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <Table
        otherProps={{ size: 'small', pagination: false }}
        data={[
          { ...recordLyLich?.quaTrinhDaoTao?.daiHoc, bacDaoTao: 'Đại học', name: 'daiHoc' },
          { ...recordLyLich?.quaTrinhDaoTao?.thacSi, bacDaoTao: 'Thạc sỹ', name: 'thacSi' },
          { ...recordLyLich?.quaTrinhDaoTao?.tienSi, bacDaoTao: 'Tiến sỹ', name: 'tienSi' },
          {
            ...recordLyLich?.quaTrinhDaoTao?.thucTapSinhKh,
            bacDaoTao: 'Thực tập sinh khoa học',
            name: 'thucTapSinhKh',
          },
        ]}
        columns={columns?.filter((item) => item?.hide !== true)}
      />
      <Modal
        destroyOnClose
        visible={visibleFormQuaTrinhDaoTao}
        onCancel={() => {
          setVisibleFormQuaTrinhDaoTao(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <Form recordQuaTrinh={recordQuaTrinh} />
      </Modal>
    </>
  );
};

export default QuaTrinhDaoTao;

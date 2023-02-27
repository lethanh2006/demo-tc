import { useModel } from '@@/plugin-model/useModel';
import { ColumnsType } from 'antd/lib/table';
import { DataLogs, dataResCaThi } from '@/models/quanlycathi';
import moment from 'moment';
import TableBase from '@/components/Table';
import { Button, Descriptions, Divider, message, Modal, Tag } from 'antd';
import { exportDiem, getDeThi } from '@/services/CaThi/cathi';
import FileDownload from 'js-file-download';
import { useState } from 'react';
import { BookOutlined, DownloadOutlined, EyeOutlined, StarOutlined } from '@ant-design/icons';
import ViewDeThi from '@/pages/Quanlicathi/components/viewDeThi';

interface Iprops {
  idCaThi: string;
  dataViewCaThi: dataResCaThi;
}
const ViewPoint = (props: Iprops) => {
  const { getDiemModel, loading, page, limit, condition } = useModel('xemdiem');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [visibleDiem, setVisibleDiem] = useState<boolean>();
  const [visibleExam, setVisibleExam] = useState<boolean>();
  const [dataView, setDataView] = useState<any>();
  const [dataDeThi, setDataDeThi] = useState<any>();
  const [loadingDeThi, setLoadingDeThi] = useState<boolean>(false);
  const handleSeenPoint = (record: any) => {
    console.log('record', record);
    setVisibleDiem(true);
    setDataView(record);
    // setVisibleDiem(true);
    // const data: { cond: { nganHangDeId: string; ma_dinh_danh: string } } = {
    //   cond: {
    //     nganHangDeId: props.idCaThi,
    //     ma_dinh_danh: record.maDinhDanh,
    //   },
    // };
    // getDiemModel(data);
  };
  const handleSeenExam = async (record: any) => {
    console.log('recorddd', record);
    setDataView(record);
    setVisibleExam(true);
    setLoadingDeThi(true);
    const res = await getDeThi(props.idCaThi ?? '', record.ma_dinh_danh ?? '');
    console.log('resss', res);
    if (res) {
      setDataDeThi(res?.data?.data);
    }
    setLoadingDeThi(false);
  };
  const renderLast = (record: any) => {
    return (
      <>
        {/*<Button*/}
        {/*  // disabled={!canEdit || !checkAllow('THAO_TAC_SUA_KHAO_SAT')}*/}
        {/*  type="primary"*/}
        {/*  shape="circle"*/}
        {/*  icon={<EyeOutlined />}*/}
        {/*  onClick={() => handleSeenPoint(record)}*/}
        {/*  title="Xem điểm"*/}
        {/*/>*/}
        {/*<Divider type="vertical" />*/}
        <Button
          type="primary"
          shape="circle"
          icon={<EyeOutlined />}
          onClick={() => handleSeenExam(record)}
          title="Xem chi tiết"
        />
      </>
    );
  };
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      render: (text:any) => <span>{text}</span>,
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'ma_dinh_danh',
      align: 'center',
      search: 'search',
      render: (info:any) => <span>{info}</span>,
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      align: 'center',
      search: 'search',
      render: (info:any) => <span>{info}</span>,
    },
    {
      title: 'Số câu trả lời đúng',
      align: 'center',
      dataIndex: 'soCauDung',
    },
    {
      title: 'Tổng số câu',
      align: 'center',
      dataIndex: 'tongSoCau',
    },
    {
      title: 'Trạng thái',
      align: 'center',
      dataIndex: 'trangThai',
      render: (val:any) => {
        let color = val === 'Đang chấm' ? 'blue' : val === 'Chưa chấm' ? 'yellow' : 'green';
        return <Tag color={color}>{val}</Tag>;
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      fixed: 'right',
      render: (val: any, recordVal: any) => renderLast(recordVal),
    },
  ];
  const exportDiemThi = async (idCaThi: string) => {
    const res = await exportDiem(idCaThi);
    if (res) {
      if (res.status === 200) {
        // setLinkExport(res?.data)
        FileDownload(
          res.data,
          `Diem-${props.dataViewCaThi?.tenDe}-${moment(props.dataViewCaThi?.ngayGioThi).format(
            'HH:mm DD/MM/YYYY',
          )}.xlsx`,
        );
        message.success('Xuất kết quả thi thành công');
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    }
  };
  const handleExport = () => {
    exportDiemThi(props.idCaThi);
  };
  return (
    <>
      <TableBase
        otherProps={{size:'small'}}
        modelName={'xemdiem'}
        columns={columns}
        getData={() => getDiemModel(props.idCaThi)}
        loading={loading}
        // title={'Danh sách điểm'}
        dependencies={[page, limit, condition]}
        border={false}
      >
        {moment().isAfter(moment(props.dataViewCaThi.ngayGioThiKetThuc)) && (
          <Button
            size={'small'}
            icon={<DownloadOutlined />}
            loading={isLoading}
            type={'default'}
            onClick={() => handleExport()}
          >
            Xuất kết quả thi
          </Button>
        )}
      </TableBase>
      <Modal
        width={1000}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={visibleDiem}
        closable={true}
        onCancel={() => {
          setVisibleDiem(false);
        }}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: 0 }}
      >
        <Descriptions title="Kết quả thi" bordered>
          <Descriptions.Item label="Họ tên">{dataView?.hoTen}</Descriptions.Item>
          <Descriptions.Item label="Mã sinh viên">{dataView?.ma_dinh_danh}</Descriptions.Item>
          <Descriptions.Item label="Trạng thái">{dataView?.trangThai}</Descriptions.Item>
          <Descriptions.Item label="Số câu chưa chấm">{dataView?.soCauChuaCham}</Descriptions.Item>
          <Descriptions.Item label="Số câu đúng">{dataView?.soCauDung}</Descriptions.Item>
          <Descriptions.Item label="Số câu sai">{dataView?.soCauSai}</Descriptions.Item>
          <Descriptions.Item label="Tổng số câu">{dataView?.tongSoCau}</Descriptions.Item>
        </Descriptions>
      </Modal>
      <Modal
        width={1000}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={visibleExam}
        closable={true}
        onCancel={() => {
          setVisibleExam(false);
        }}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: 0 }}
      >
        <ViewDeThi
          dataView={dataView}
          record={dataDeThi}
          loading={loadingDeThi}
          handleClose={() => {
            setVisibleExam(false);
          }}
        />
      </Modal>
    </>
  );
};
export default ViewPoint;

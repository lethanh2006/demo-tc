import { Card } from 'antd';
import { useModel } from 'umi';
import TableGioNCKH from '../../components/TableThongKeGioNCKH';

const GioNCKH = () => {
  const { xacNhanTongGioNCKHModel, getGioNckhMeModel, recordGioNghienCuuKhoaHoc } =
    useModel('khaibaonckh');
  const { record } = useModel('dotkhaibaokhcn');

  const handleConfirm = () => {
    if (record?._id && recordGioNghienCuuKhoaHoc?._id)
      xacNhanTongGioNCKHModel(recordGioNghienCuuKhoaHoc?._id ?? '', () =>
        getGioNckhMeModel(record?._id),
      );
  };

  const isDaXacNhan = recordGioNghienCuuKhoaHoc?.daXacNhan;
  return (
    <Card title="Thống kê số lượng công trình NCKH">
      <TableGioNCKH />
      {/* <div style={{ textAlign: 'center', marginTop: 8 }}>
        <Popconfirm
          disabled={isDaXacNhan}
          onConfirm={handleConfirm}
          title={'Bạn có chắc chắn xác nhận?'}
        >
          <Tooltip title={isDaXacNhan ? 'Bạn đã thực hiện xác nhận rồi' : ''}>
            <Button disabled={isDaXacNhan} icon={<CheckOutlined />} type="primary">
              Xác nhận
            </Button>
          </Tooltip>
        </Popconfirm>
      </div> */}
    </Card>
  );
};

export default GioNCKH;

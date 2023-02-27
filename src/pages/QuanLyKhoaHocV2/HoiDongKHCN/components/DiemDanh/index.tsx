import { ETrangThaiDiemDanhHoiDongQLKH } from '@/utils/constants';
import { Button, Form, Popconfirm, Spin, Tooltip } from 'antd';
import { useModel } from 'umi';
import BlockInfoDaDiemDanh from './BlocInfoDaDiemDanh';
import TableDiemDanh from './TableDiemDanh';

const DiemDanh = (props: { getData: any; isNguoiTao: boolean }) => {
  const [form] = Form.useForm();

  const {
    record,
    loading,
    setVisibleFormCapNhatKetQuaHop,
    diemDanhModel,
    danhSachThanhVienHoiDong,
    getByIdModel,
    setCurrentStep,
  } = useModel('hoidongkhcn');

  const soLuongCoMat = danhSachThanhVienHoiDong.filter(
    (item) => item.trangThaiDiemDanh === ETrangThaiDiemDanhHoiDongQLKH.CO_MAT,
  ).length;
  const soLuongVangCoPhep = danhSachThanhVienHoiDong.filter(
    (item) => item.trangThaiDiemDanh === ETrangThaiDiemDanhHoiDongQLKH.VANG_CO_PHEP,
  ).length;

  const soLuongVangKhongPhep = danhSachThanhVienHoiDong.filter(
    (item) => item.trangThaiDiemDanh === ETrangThaiDiemDanhHoiDongQLKH.VANG_KHONG_PHEP,
  ).length;

  const handleDiemDanh = async () => {
    if (record) {
      await diemDanhModel(
        record?._id,
        {
          danhSachThanhVien: danhSachThanhVienHoiDong.map((item) => ({
            ...item,
            color: undefined,
          })),
        },
        props.getData,
      );
      getByIdModel(record._id);
      setCurrentStep(1);
    }
  };

  return (
    <Form
      style={{
        marginTop: 10,
        minWidth: 300,
        margin: '0 auto',
      }}
      form={form}
    >
      <Spin spinning={loading}>
        {record?.daDiemDanh === true && (
          <>
            <BlockInfoDaDiemDanh record={record} />
            <br />
          </>
        )}
        <TableDiemDanh />
      </Spin>
      <br />
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Popconfirm
          disabled={record?.daKetThuc}
          onConfirm={handleDiemDanh}
          title={
            <div>
              <div>
                <b>Tổng số:</b> {record?.danhSachThanhVien.length}
              </div>
              <div>
                <b>Số lượng có mặt:</b> {soLuongCoMat}
              </div>
              <div>
                <b>Số lượng vắng có phép:</b> {soLuongVangCoPhep}
              </div>
              <div>
                <b>Số lượng vắng không phép:</b> {soLuongVangKhongPhep}
              </div>

              <div>Bạn có chắc chắn muốn điểm danh?</div>
            </div>
          }
        >
          <Tooltip
            title={
              record?.daKetThuc || !props.isNguoiTao
                ? 'Cuộc họp đã kết thúc hoặc bạn không phải là người tạo ra hội đồng này'
                : ''
            }
          >
            <Button
              disabled={record?.daKetThuc || !props.isNguoiTao}
              style={{ marginRight: 8 }}
              size="small"
              loading={loading}
              type="primary"
            >
              Điểm danh
            </Button>
          </Tooltip>
        </Popconfirm>
        <Button size="small" onClick={() => setVisibleFormCapNhatKetQuaHop(false)}>
          Đóng
        </Button>
      </div>
    </Form>
  );
};

export default DiemDanh;

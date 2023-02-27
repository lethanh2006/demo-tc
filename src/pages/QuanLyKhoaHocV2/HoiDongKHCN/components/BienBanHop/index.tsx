import TitleBieuMauHop from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/TitleBieuMau';
import { EChucVuHoiDong, ETrangThaiDiemDanhHoiDongQLKH } from '@/utils/constants';
import { Button, Descriptions, Form, Tooltip } from 'antd';

import TinyEditor from '@/components/TinyEditor/Tiny';
import rules from '@/utils/rules';
import moment from 'moment';
import { useModel } from 'umi';

const BienBanHop = (props: { getData: any; isNguoiTao: boolean }) => {
  const { record, setVisibleFormCapNhatKetQuaHop, putModel, getByIdModel, setCurrentStep } =
    useModel('hoidongkhcn');
  const [form] = Form.useForm();

  const disabled = record?.daKetThuc || !props.isNguoiTao;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <TitleBieuMauHop title="BIÊN BẢN HỌP" />
      <Descriptions column={{ xs: 2, sm: 2, md: 4, lg: 4, xl: 4, xxl: 4 }} title="Thông tin chung">
        <Descriptions.Item span={4} label={'Cuộc họp bắt đầu vào lúc'}>
          <i>{moment(record?.thoiGianBatDau).format('HH [giờ] mm [phút] [ngày] DD/MM/YYYY')}</i>
        </Descriptions.Item>
        <Descriptions.Item span={4} label={'Thành phần tham dự'}>
          {record?.danhSachThanhVien
            .map((item) => `${item.ten} - ${item?.chucVuHoiDong ?? ''}`)
            .join(', ')}
        </Descriptions.Item>
        <Descriptions.Item span={2} label={'Chủ tịch'}>
          {record?.danhSachThanhVien.find((item) => item.chucVuHoiDong === EChucVuHoiDong.CHU_TICH)
            ?.ten ?? ''}
        </Descriptions.Item>
        <Descriptions.Item span={2} label={'Thư ký'}>
          {record?.danhSachThanhVien.find((item) => item.chucVuHoiDong === EChucVuHoiDong.THU_KY)
            ?.ten ?? ''}
        </Descriptions.Item>
      </Descriptions>
      <Descriptions
        column={{ xs: 2, sm: 2, md: 4, lg: 4, xl: 4, xxl: 4 }}
        title="Thông tin điểm danh"
      >
        <Descriptions.Item span={2} label={'Tổng số đảng viên'}>
          {record?.danhSachThanhVien?.length} đồng chí
        </Descriptions.Item>
        <Descriptions.Item span={2} label={'Số lượng đảng viên có mặt'}>
          {
            record?.danhSachThanhVien?.filter(
              (item) => item.trangThaiDiemDanh === ETrangThaiDiemDanhHoiDongQLKH.CO_MAT,
            ).length
          }{' '}
          đồng chí
        </Descriptions.Item>
        <Descriptions.Item span={2} label={'Số lượng đảng viên vắng có phép'}>
          {' '}
          {
            record?.danhSachThanhVien?.filter(
              (item: any) => item.trangThaiDiemDanh === ETrangThaiDiemDanhHoiDongQLKH.VANG_CO_PHEP,
            ).length
          }{' '}
          đồng chí
        </Descriptions.Item>
        <Descriptions.Item span={2} label={'Số lượng đảng viên vắng không phép'}>
          {' '}
          {
            record?.danhSachThanhVien?.filter(
              (item: any) =>
                item.trangThaiDiemDanh === ETrangThaiDiemDanhHoiDongQLKH.VANG_KHONG_PHEP,
            ).length
          }{' '}
          đồng chí
        </Descriptions.Item>
      </Descriptions>
      <h1
        style={{
          fontSize: '20px',
          marginBottom: '20px',
          textAlign: 'center',
          marginTop: '20px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
        }}
      >
        Nội dung cuộc họp
      </h1>
      <Form
        layout="vertical"
        form={form}
        onFinish={async (values) => {
          if (record) {
            await putModel(
              record?._id ?? '',
              { ...record, noiDungHop: values?.noiDungHop?.text ?? '' },
              props.getData,
            );
            getByIdModel(record._id);
            setCurrentStep(2);
          }
        }}
      >
        <Form.Item
          name="noiDungHop"
          initialValue={{
            text: record?.noiDungHop ?? '',
          }}
          rules={[...rules.textEditor]}
        >
          <TinyEditor height={450} />
        </Form.Item>

        <Descriptions>
          <Descriptions.Item span={2} label={'Cuộc họp kết thúc vào lúc'}>
            <i>
              {record?.daKetThuc
                ? moment(record?.thoiGianKetThuc).format('HH [giờ] mm [phút] [ngày] DD/MM/YYYY')
                : ''}
            </i>
          </Descriptions.Item>
        </Descriptions>
        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          <div style={{ textAlign: 'center' }}>
            <div>
              <b>CHỦ TỊCH</b>
            </div>
            <div>
              <i>(Ký, ghi rõ họ tên)</i>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div>
              <b>THƯ KÝ</b>
            </div>
            <div>
              <i>(Ký, ghi rõ họ tên)</i>
            </div>
          </div>
        </div>
        <br />
        <br />

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Tooltip
            title={
              disabled
                ? 'Cuộc họp đã kết thúc hoặc bạn không phải là người tạo ra cuộc họp này'
                : ''
            }
          >
            <Button
              style={{ marginRight: 8 }}
              size="small"
              disabled={disabled}
              type="primary"
              htmlType="submit"
            >
              Lưu biên bản
            </Button>
            <Button size="small" onClick={() => setVisibleFormCapNhatKetQuaHop(false)}>
              Đóng
            </Button>
          </Tooltip>
        </div>
      </Form>
    </div>
  );
};

export default BienBanHop;

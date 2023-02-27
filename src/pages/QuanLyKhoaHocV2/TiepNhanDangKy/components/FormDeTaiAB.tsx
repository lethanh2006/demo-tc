import TinyEditor from '@/components/TinyEditor/Tiny';
import { Form } from 'antd';
import { useModel } from 'umi';
import BlockChuTriNhiemVu from './BlockChuTriNhiemVu';
import BlockMucTieuNoiDungKetQua from './BlockMucTieuNoiDungKetQua';
import BlockThoiGianKinhPhi from './BlockThoiGianKinhPhi';
import TableCongTacVien from './TableCongTacVien';

const FormDeTaiAB = () => {
  const { record } = useModel('detaikhcn');

  return (
    <>
      <Form.Item
        style={{ marginBottom: 0 }}
        name="chuTriNhiemVu"
        label={
          <div>
            <span style={{ color: '#ff4d4f' }}>*</span> Chủ trì nhiệm vụ KHCN:
          </div>
        }
      >
        <BlockChuTriNhiemVu
          hideSelectLoaiChuTri
          loaiChuTri={1}
          record={record?.dangKyKhcn?.chuTriDeTai}
        />
      </Form.Item>

      <Form.Item
        initialValue={{ text: record?.dangKyKhcn.tinhCanThietVaMoi }}
        name={['dangKyKhcn', 'tinhCanThietVaMoi']}
        label="Tính cần thiết và tính mới"
      >
        <TinyEditor height={250} />
      </Form.Item>
      <BlockMucTieuNoiDungKetQua record={record} />
      <div>Danh sách thành viên</div>
      <TableCongTacVien mode="edit" modelName="detaikhcn" fieldName="CongTacVien" />
      <BlockThoiGianKinhPhi record={record} />
    </>
  );
};

export default FormDeTaiAB;

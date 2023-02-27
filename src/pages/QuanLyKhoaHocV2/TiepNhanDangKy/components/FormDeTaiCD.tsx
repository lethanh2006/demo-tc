import TinyEditor from '@/components/TinyEditor/Tiny';
import rules from '@/utils/rules';
import { Form, Input } from 'antd';
import { useModel } from 'umi';
import TableTimelineDeCuong from '../../XetDuyetDeCuong/components/TableTimeline';
import BlockChuTriNhiemVu from './BlockChuTriNhiemVu';
import BlockMucTieuNoiDungKetQua from './BlockMucTieuNoiDungKetQua';
import BlockThoiGianKinhPhi from './BlockThoiGianKinhPhi';
import TableCongTacVien from './TableCongTacVien';

const FormDeTaiCD = () => {
  const { record } = useModel('detaikhcn');

  return (
    <div>
      <BlockMucTieuNoiDungKetQua record={record} />
      <Form.Item
        rules={[...rules.text, ...rules.length(255)]}
        initialValue={record?.dangKyKhcn?.thuocLinhVuc}
        name={['dangKyKhcn', 'thuocLinhVuc']}
        label={
          <span>
            Thuộc lĩnh vực <i>(ghi lĩnh vực nghiên cứu)</i>
          </span>
        }
      >
        <Input placeholder="Thuộc lĩnh vực" />
      </Form.Item>
      <Form.Item
        rules={[...rules.text, ...rules.length(255)]}
        initialValue={record?.dangKyKhcn?.donViChuTri}
        name={['dangKyKhcn', 'donViChuTri']}
        label="Đơn vị chủ trì nhiệm vụ NCKH"
      >
        <Input placeholder="Đơn vị chủ trì" />
      </Form.Item>
      <Form.Item
        rules={[...rules.text, ...rules.length(255)]}
        initialValue={record?.dangKyKhcn?.coQuanQuanLy}
        name={['dangKyKhcn', 'coQuanQuanLy']}
        label="Cơ quan quản lý nhiệm vụ KHCN"
      >
        <Input placeholder="Cơ quan quản lý" />
      </Form.Item>
      <Form.Item
        rules={[...rules.text, ...rules.length(255)]}
        initialValue={record?.dangKyKhcn?.coQuanPhoiHop}
        name={['dangKyKhcn', 'coQuanPhoiHop']}
        label="Cơ quan phối hợp thực hiện nhiệm vụ KHCN"
      >
        <Input placeholder="Cơ quan phối hợp" />
      </Form.Item>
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

      <div>Danh sách thành viên</div>
      <TableCongTacVien mode="edit" modelName="detaikhcn" fieldName="CongTacVien" />

      <Form.Item
        initialValue={{ text: record?.dangKyKhcn?.tinhCanThietVaMoi ?? '' }}
        rules={[...rules.textEditor]}
        name={['dangKyKhcn', 'tinhCanThietVaMoi']}
        label="Sự cần thiết nghiên cứu, yêu cầu thực tế, khả năng áp dụng"
      >
        <TinyEditor height={250} />
      </Form.Item>
      <BlockThoiGianKinhPhi record={record} />
      <div>Nội dung nghiên cứu và nhu cầu kinh phí thực hiện tương ứng</div>
      <TableTimelineDeCuong phase="DeCuong" mode="edit" type="NoiDungNghienCuu" />
      <br />
    </div>
  );
};

export default FormDeTaiCD;

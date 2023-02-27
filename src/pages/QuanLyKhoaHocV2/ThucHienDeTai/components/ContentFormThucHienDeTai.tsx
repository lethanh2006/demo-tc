import { EDangSanPham, MapKeyDangSanPham } from '@/utils/constants';
import { Button, Modal } from 'antd';
import TableSanPhamDeCuong from '../../XetDuyetDeCuong/components/TableSanPhamDeCuong';
import TableTimelineDeCuong from '../../XetDuyetDeCuong/components/TableTimeline';

const ContentFormThucHienDeTai = () => {
  return (
    <>
      <div>
        Kết quả sản phẩm (Liệt kê đầy đủ kết quả đề tài KHCN thuộc các{' '}
        <Button
          onClick={() => {
            Modal.info({
              title: 'Dạng sản phẩm',
              content: (
                <ul>
                  {Object.values(EDangSanPham).map((item) => (
                    <li key={item}>- {MapKeyDangSanPham[item]}</li>
                  ))}
                </ul>
              ),
            });
          }}
          style={{ padding: 0 }}
          type="link"
        >
          dạng sản phẩm I, II, III
        </Button>
        )
      </div>
      <TableSanPhamDeCuong phase="DeCuong" mode="upload" />
      <br />
      <div>Tiến độ thực hiện theo từng giai đoạn (chỉ dành cho cấp Nhà nước)</div>
      <TableTimelineDeCuong phase="DeCuong" type="TimelineDeCuong" mode="upload" />
      <br />
    </>
  );
};

export default ContentFormThucHienDeTai;

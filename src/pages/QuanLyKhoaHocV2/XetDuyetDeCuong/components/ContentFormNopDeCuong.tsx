import TinyEditor from '@/components/TinyEditor/Tiny';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { EDangSanPham, MapKeyDangSanPham } from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Form, Modal } from 'antd';
import TableDuToanKinhPhi from './TableDuToanKinhPhi';
import TableSanPhamDangI from './TableSanPhamDangI';
import TableSanPhamDangII from './TableSanPhamDangII';
import TableSanPhamDeCuong from './TableSanPhamDeCuong';
import TableTimelineDeCuong from './TableTimeline';

const ContentFormNopDeCuong = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  return (
    <>
      <Form.Item
        initialValue={{
          text:
            record?.xetDuyetKhcnTemp?.ketQuaDeCuong?.soLuocTinhHinhNghienCuuTrongNuoc ||
            record?.deCuongKhcn?.soLuocTinhHinhNghienCuuTrongNuoc,
        }}
        rules={[...rules.textEditor]}
        name={'soLuocTinhHinhNghienCuuTrongNuoc'}
        label="Sơ lược tình hình nghiên cứu trong nước"
      >
        <TinyEditor height={250} />
      </Form.Item>
      <Form.Item
        initialValue={{
          text:
            record?.xetDuyetKhcnTemp?.ketQuaDeCuong?.soLuocTinhHinhNghienCuuNgoaiNuoc ||
            record?.deCuongKhcn?.soLuocTinhHinhNghienCuuNgoaiNuoc,
        }}
        rules={[...rules.textEditor]}
        name={'soLuocTinhHinhNghienCuuNgoaiNuoc'}
        label="Sơ lược tình hình nghiên cứu ngoài nước"
      >
        <TinyEditor height={250} />
      </Form.Item>
      <Form.Item
        initialValue={{
          text:
            record?.xetDuyetKhcnTemp?.ketQuaDeCuong?.nhuCauThucTeKhaNangApDung ||
            record?.deCuongKhcn?.nhuCauThucTeKhaNangApDung,
        }}
        rules={[...rules.textEditor]}
        name={'nhuCauThucTeKhaNangApDung'}
        label="Nhu cầu thực tế và khả năng áp dụng kết quả đề tài KHCN"
      >
        <TinyEditor height={250} />
      </Form.Item>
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
      <TableSanPhamDeCuong phase="DeCuong" mode="edit" />
      <br />
      <div>Yêu cầu kỹ thuật, chi tiết chất lượng đối với sản phẩm (dạng I)</div>
      <TableSanPhamDangI />
      <br />
      <div>Yêu cầu khoa học, kinh tế xã hội đối với sản phẩm (dạng II, III)</div>
      <TableSanPhamDangII />
      <br />
      <div>Tiến độ thực hiện theo từng giai đoạn</div>
      <TableTimelineDeCuong phase="DeCuong" type="TimelineDeCuong" mode="edit" />
      <br />
      <div>Dự toán kinh phí theo các khoản chi</div>
      <TableDuToanKinhPhi mode="edit" />
      <br />
    </>
  );
};

export default ContentFormNopDeCuong;

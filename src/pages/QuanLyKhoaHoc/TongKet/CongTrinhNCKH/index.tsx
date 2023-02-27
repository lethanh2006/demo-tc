import { ExportOutlined } from '@ant-design/icons';
import { Button, Card, Collapse, Select, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import BaiBaoTapChiKH from '../components/BaiBaoTapChiKH';
import BangSangChe from '../components/BangSangChe';
import BaoCaoHoiNghiHoiThao from '../components/BaoCaoHoiNghiHoiThao';
import DeTaiNCKH from '../components/DeTaiNCKH';
import HuongDanNCS from '../components/HuongDanNCS';
import TacPhamThanhTich from '../components/TacPhamThanhTich';
import VietGiaoTrinh from '../components/VietGiaoTrinh';

const { Panel } = Collapse;

const TongKetCongTrinhNCKH = (props: {
  type?: string;
  recordGiangVien?: QuanLyKhoaHoc.GiangVienKhaiBao;
}) => {
  const { getTongKetByUserModel, record, year, setYear, loading, exportCongTrinhNCKHByNamModel } =
    useModel('quanlykhoahoc');

  useEffect(() => {
    if (props.type !== 'admin') getTongKetByUserModel();
  }, [year]);

  return (
    <Card
      title={
        props.type === 'admin'
          ? `${
              props?.recordGiangVien?.hoTenNguoiKhaiBao ?? ''
            } - Thống kê các công trình nghiên cứu khoa học năm ${year}`
          : 'Tổng kết các công trình nghiên cứu khoa học'
      }
    >
      {props.type !== 'admin' && (
        <>
          <Select
            value={year}
            onChange={(val) => {
              setYear(val);
            }}
            style={{ width: 120, marginRight: 8, marginBottom: 24 }}
          >
            {[2021, 2022].map((item) => (
              <Select.Option value={item} key={item}>
                Năm {item}
              </Select.Option>
            ))}
          </Select>
          <Button
            disabled={
              record?.baiBaoKhoaHoc?.length === 0 &&
              record?.nhiemVuKHCN?.length === 0 &&
              record?.sachPhucVuDaoTao?.length === 0
            }
            onClick={exportCongTrinhNCKHByNamModel}
            loading={loading}
            type="primary"
            icon={<ExportOutlined />}
          >
            Xuất Excel
          </Button>
        </>
      )}
      <Spin spinning={loading}>
        <Collapse defaultActiveKey={['1', '2', '3', '4', '5', '6', '7']} ghost>
          <Panel header={<b>I. Biên soạn sách</b>} key="1">
            <VietGiaoTrinh data={record?.sachPhucVuDaoTao ?? []} />
          </Panel>
          <br />
          <Panel header={<b>II. Đề tài Nghiên cứu khoa học/Báo cáo chuyên đề</b>} key="2">
            <DeTaiNCKH data={record?.nhiemVuKHCN ?? []} />
          </Panel>
          <br />
          <Panel header={<b>III. Bài báo đăng trên Tạp chí Khoa học</b>} key="3">
            <BaiBaoTapChiKH
              data={record?.baiBaoKhoaHoc?.filter((item) => item.loaiBaiBao !== 'Hội nghị') ?? []}
            />
          </Panel>
          <br />
          <Panel header={<b>IV. Báo cáo tại Hội nghị, Hội thảo</b>} key="4">
            <BaoCaoHoiNghiHoiThao
              data={record?.baiBaoKhoaHoc?.filter((item) => item.loaiBaiBao !== 'Tạp chí') ?? []}
            />
          </Panel>
          <br />
          <Panel header={<b>V. Hướng dẫn nghiên cứu sinh, học viên cao học</b>} key="5">
            <HuongDanNCS data={record?.huongDanNcsHvch ?? []} />
          </Panel>
          <br />
          <Panel header={<b>VI. Bằng độc quyền sáng chế, giải pháp hữu ích</b>} key="6">
            <BangSangChe data={record?.bangDocQuyenGiaiPhap ?? []} />
          </Panel>
          <br />
          <Panel
            header={
              <b>
                VII. Tác phẩm nghệ thuật, thành tích huấn luyện, thi đấu thể dục thể thao đạt giải
                thưởng quốc gia, quốc tế
              </b>
            }
            key="7"
          >
            <TacPhamThanhTich data={record?.tacPhamThanhTich ?? []} />
          </Panel>
        </Collapse>
      </Spin>
    </Card>
  );
};

export default TongKetCongTrinhNCKH;

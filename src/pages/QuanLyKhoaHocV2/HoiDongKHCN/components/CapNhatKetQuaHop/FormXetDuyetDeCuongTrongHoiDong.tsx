import ThongTinChung from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ThongTinChung';
import ThongTinNopDeCuong from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ThongTinNopDeCuong';
import ThongTinXetDuyetDeTai from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ThongTinXetDuyetDeTai';
import ContentFormNopDeCuong from '@/pages/QuanLyKhoaHocV2/XetDuyetDeCuong/components/ContentFormNopDeCuong';
import ContentFormXetDuyetDeCuong from '@/pages/QuanLyKhoaHocV2/XetDuyetDeCuong/components/ContentFormXetDuyetDeCuong';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { Button, Card, Form, Tabs } from 'antd';
import { useModel } from 'umi';

const FormXetDuyetDeCuongTrongHoiDong = () => {
  const [form] = Form.useForm();
  const {
    record,
    loading,
    setVisibleForm,
    danhSachTimelineDeCuong,
    danhSachSanPhamDeCuong,
    danhSachDuToanKinhPhi,
  } = useModel('detaikhcn');

  const { danhSachDeTai, setDanhSachDeTai } = useModel('hoidongkhcn');

  return (
    <Card bodyStyle={{ paddingTop: 4 }} title={'Xét duyệt đề cương'}>
      <Form
        form={form}
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          const payload = {
            ...record,
            xetDuyetKhcnTemp: {
              deTaiId: record?._id,
              ketQuaDeCuong: {
                ...values,
                timeline: danhSachTimelineDeCuong,
                sanPhamDeCuong: danhSachSanPhamDeCuong,
                duToanKinhPhi: danhSachDuToanKinhPhi,
                soLuocTinhHinhNghienCuuTrongNuoc: values.soLuocTinhHinhNghienCuuTrongNuoc.text,
                soLuocTinhHinhNghienCuuNgoaiNuoc: values.soLuocTinhHinhNghienCuuNgoaiNuoc.text,
                nhuCauThucTeKhaNangApDung: values.nhuCauThucTeKhaNangApDung.text,
              },
              trangThaiXetDuyetDeCuong: values?.trangThaiXetDuyetDeCuong,
              ngayDuyet: new Date().toISOString(),
            },
          } as DeTaiKHCN.Record;
          const listDeTaiTemp = [...danhSachDeTai];
          listDeTaiTemp.splice(record?.index ? record.index : 0, 1, payload);
          setDanhSachDeTai(listDeTaiTemp);
          setVisibleForm(false);
        }}
      >
        <Tabs defaultActiveKey={EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG}>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.DANG_KY} key={EPhaseDeTaiKHCN.DANG_KY}>
            <ThongTinChung
              fieldNameTrangThai="trangThaiDangKy"
              fieldNameObj="dangKyKhcn"
              fieldNameKhoa="lock"
              record={record}
            />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}
            key={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}
          >
            {record && <ThongTinXetDuyetDeTai record={record} />}
          </Tabs.TabPane>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.NOP_DE_CUONG} key={EPhaseDeTaiKHCN.NOP_DE_CUONG}>
            {record && <ThongTinNopDeCuong record={record} />}
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG}
            key={EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG}
          >
            <h3>Thông tin đề cương</h3>
            {record && <ContentFormNopDeCuong record={record} />}
            <h3>Thông tin xét duyệt đề cương</h3>
            <ContentFormXetDuyetDeCuong />
          </Tabs.TabPane>
        </Tabs>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {'Lưu'}
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormXetDuyetDeCuongTrongHoiDong;

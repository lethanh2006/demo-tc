import ThongTinChung from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ThongTinChung';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form, Tabs } from 'antd';
import { useModel } from 'umi';
import ContentFormXetDuyetDeTaiTrongHoiDong from './ContentFormXetDuyetDeTaiTrongHoiDong';

const FormXetDuyetDeTaiTrongHoiDong = () => {
  const [form] = Form.useForm();

  const { record, setVisibleForm, setLoading, loading } = useModel('detaikhcn');

  const { danhSachDeTai, setDanhSachDeTai } = useModel('hoidongkhcn');

  return (
    <Card bodyStyle={{ paddingTop: 4 }} title={'Xét duyệt đề tài'}>
      <Form
        form={form}
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          if (!values.ketQuaXetDuyet) {
            setVisibleForm(false);
            return;
          }
          setLoading(true);
          let bienBanXetDuyetUrl: string[] = [];
          try {
            bienBanXetDuyetUrl = await uploadMultiFile(values?.bienBanXetDuyetUrl?.fileList ?? []);
          } catch (err) {
            setLoading(false);
          }
          const payload = {
            ...record,
            xetDuyetKhcnTemp: {
              deTaiId: record?._id,
              ketQuaXetDuyet: {
                ...values.ketQuaXetDuyet,
                bienBanXetDuyetUrl,
              },
              trangThaiXetDuyetDangKy: values?.trangThaiXetDuyetDangKy,
              ngayDuyet: new Date().toISOString(),
            },
          } as DeTaiKHCN.Record;
          const listDeTaiTemp = [...danhSachDeTai];
          listDeTaiTemp.splice(record?.index ? record.index : 0, 1, payload);
          setDanhSachDeTai(listDeTaiTemp);
          setVisibleForm(false);
          setLoading(false);
        }}
      >
        <Tabs defaultActiveKey={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}>
          <Tabs.TabPane tab="Đăng ký" key={EPhaseDeTaiKHCN.DANG_KY}>
            <ThongTinChung
              fieldNameTrangThai="trangThaiDangKy"
              fieldNameObj="dangKyKhcn"
              fieldNameKhoa="lock"
              record={record}
            />
            <div style={{ textAlign: 'center' }}>
              <Button
                onClick={() => setVisibleForm(false)}
                loading={loading}
                style={{ marginRight: 8 }}
                type="primary"
              >
                {'OK'}
              </Button>

              <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
            </div>
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}
            key={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}
          >
            <ContentFormXetDuyetDeTaiTrongHoiDong />
            <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
              <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
                {'OK'}
              </Button>

              <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
            </Form.Item>
          </Tabs.TabPane>
        </Tabs>
      </Form>
    </Card>
  );
};

export default FormXetDuyetDeTaiTrongHoiDong;

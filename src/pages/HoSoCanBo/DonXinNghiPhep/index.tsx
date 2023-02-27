import {
  getDonXinNghiPhep,
  getNhanSuByMaDinhDanh,
  postDonXinNghiPhep,
} from '@/services/HoSoCanBo/hosocanbo';
import type { IColumn } from '@/utils/interfaces';
import { Button, Card, Col, Form, message, Modal, Row, Table, Typography } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormItem from './FormItem';

const DonXinNghiPhep = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [danhSach, setDanhSach] = useState<NhanSu.IDonXinNghiPhep[]>();
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [nhanSuPreview, setNhanSuPreview] = useState<NhanSu.IRecordPreview>();
  const [form] = Form.useForm();
  const { initialState } = useModel('@@initialState');
  const [visibleDon, setVisibleDon] = useState<boolean>(false);
  const [record, setRecord] = useState<NhanSu.IDonXinNghiPhep>();

  const fetch = async (preview?: NhanSu.IRecordPreview) => {
    await getDonXinNghiPhep(preview?.id ?? nhanSuPreview?.id ?? 0).then((res) => {
      setDanhSach(
        res.data?.data?.map((item: any, index: any) => ({
          index: index + 1,
          key: index,
          ...item,
        })),
      );
    });
  };

  const initFetch = async () => {
    const ma_dinh_danh =
      initialState?.currentUser?.ma_dinh_danh ??
      initialState?.currentUser?.odooProfile?.maDinhDanh ??
      '';
    // const ma_dinh_danh = 'TDN0000001';
    await getNhanSuByMaDinhDanh(ma_dinh_danh).then(async (response) => {
      const data: NhanSu.IRecordPreview[] = response.data?.data ?? [];
      setNhanSuPreview(data[0]);
      fetch(data[0]);
    });
  };

  useEffect(() => {
    initFetch();
  }, []);

  const onCell = (record: NhanSu.IDonXinNghiPhep) => ({
    onClick: () => {
      setRecord(record);
      setVisibleDon(true);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<NhanSu.IDonXinNghiPhep>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 60,
      align: 'center',
      onCell,
    },
    {
      title: 'Từ ngày',
      dataIndex: 'tu_ngay',
      render: (text) =>
        text && moment(moment.utc(text, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD/MM/YYYY'),
      width: 120,
      align: 'center',
      onCell,
    },
    {
      title: 'Đến ngày',
      dataIndex: 'den_ngay',
      render: (text) =>
        text && moment(moment.utc(text, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD/MM/YYYY'),
      width: 120,
      align: 'center',
      onCell,
    },
    {
      title: 'Ghi chú',
      dataIndex: 'ghi_chu',
      width: 300,
      render: (val) => (
        <Typography.Paragraph
          ellipsis={{ rows: 3, expandable: true, symbol: <span>Xem tiếp</span> }}
        >
          {val}
        </Typography.Paragraph>
      ),
      onCell,
    },
    {
      title: 'Ngày gửi đơn',
      dataIndex: 'create_date',
      render: (text) =>
        text &&
        moment(moment.utc(text, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD/MM/YYYY HH:mm:ss'),
      width: 120,
      align: 'center',
      onCell,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trang_thai_phe_duyet',
      render: (text) =>
        text === '-1' ? 'Không phê duyệt' : text === '1' ? 'Đã phê duyệt' : 'Chưa phê duyệt',
      align: 'center',
      width: 100,
      onCell,
    },
  ];

  const onFinish = async () => {
    if (formSubmitting) return;

    form
      .validateFields()
      .then(async ({ thoi_gian, ...values }) => {
        setFormSubmitting(true);
        await postDonXinNghiPhep({
          ...{
            nhan_su_id: nhanSuPreview?.id ?? 0,
            tu_ngay: moment(thoi_gian?.[0]).startOf('day'),
            den_ngay: moment(thoi_gian?.[1]).startOf('day'),
          },
          ...values,
        })
          .then((response) => {
            message.success('Thêm mới thành công');
            fetch();
            setModalVisible(false);
          })
          .catch((error) => console.log(error));
        form.resetFields();
      })
      .finally(() => setFormSubmitting(false));
  };

  let ngayNghi = moment(record?.den_ngay).diff(moment(record?.tu_ngay), 'days');
  const demNgayNghi = Number(ngayNghi) + 1;

  return (
    <Card title="Đơn xin nghỉ phép">
      <Row gutter={[12, 12]}>
        <Col>
          <Button
            type="primary"
            onClick={() => {
              setModalVisible(true);
            }}
          >
            Thêm mới
          </Button>
        </Col>
        <Col span={24}>
          <Table dataSource={danhSach} columns={columns} />
        </Col>
      </Row>

      <Modal
        title={'Thêm mới'}
        width={700}
        visible={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        onOk={onFinish}
        okButtonProps={{ loading: formSubmitting }}
      >
        <Form form={form}>
          <FormItem initialState={initialState} />
        </Form>
      </Modal>

      <Modal
        title="Chi tiết đơn"
        width={700}
        visible={visibleDon}
        onCancel={() => {
          setVisibleDon(false);
          setRecord({} as NhanSu.IDonXinNghiPhep);
        }}
        footer={[
          <Button
            type="primary"
            onClick={() => {
              setVisibleDon(false);
              setRecord({} as NhanSu.IDonXinNghiPhep);
            }}
          >
            Đóng
          </Button>,
        ]}
      >
        <div className="don-xin-nghi-phep">
          <div className="title--container">
            <h2>
              <b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b>
            </h2>
            <h3>
              <b>Độc lập - Tự do - Hạnh phúc</b>
            </h3>
            <p>
              <i>
                Hà Nội, ngày {moment().format('DD')} tháng {moment().format('MM')} năm{' '}
                {moment().format('YYYY')}
              </i>
            </p>
          </div>
          <div className="content--container">
            <h1 className="title--text">
              <b>ĐƠN XIN NGHỈ PHÉP NĂM {`${new Date().getFullYear()}`}</b>
            </h1>
            <div>
              <div style={{ display: 'flex' }}>
                <p style={{ marginRight: '30px' }}>Kính gửi:</p> &nbsp;
                <div>
                  <p>-Lãnh đạo Học viện</p>
                  <p>- Phòng Tổ chức Cán bộ - Lao động</p>
                </div>
              </div>
              <p>Họ tên người đề nghị: {initialState?.currentUser?.name}</p>
              <p>Chức vụ: {record?.chuc_vu}</p>
              <p>Loại HĐLĐ (nếu có): {record?.loai_hdld ?? ''}</p>
              <p>Đơn vị công tác: {record?.don_vi_cong_tac ?? ''}</p>
              <p>
                Đề nghị được nghỉ phép năm {moment(record?.tu_ngay).format('YYYY')}:{' '}
                {moment(record?.tu_ngay).format('DD-MM') ?? undefined} đến &nbsp;
                {moment(record?.den_ngay).format('DD-MM') ?? undefined} ({`${demNgayNghi} ngày`})
              </p>
              <p>Lý do nghỉ phép: {record?.ghi_chu ?? ''}</p>
              <p>Rất mong Lãnh đạo phòng, ban tạo điều kiện giúp đỡ.</p>
              <p>Tôi xin chân thành cảm ơn!</p>
              <div className="space-around">
                <p>
                  <b>Ý kiến của trưởng đơn vị</b>
                </p>
                <p>
                  <b>Người đề nghị</b>
                </p>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </Card>
  );
};

export default DonXinNghiPhep;

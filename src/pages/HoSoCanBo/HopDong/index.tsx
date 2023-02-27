import PDFViewer from '@/components/PDFViewer';
import {
  getAllHopDong,
  getDetailHopDong,
  getNhanSuByMaDinhDanh,
} from '@/services/HoSoCanBo/hosocanbo';
import type { IColumn } from '@/utils/interfaces';
import { b64toBlob } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Card, Checkbox, Col, Descriptions, Modal, Row, Table } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const HopDong = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [danhSach, setDanhSach] = useState<NhanSu.IHopDong[]>();
  const [record, setRecord] = useState<NhanSu.IHopDong>();
  const [nhanSuPreview, setNhanSuPreview] = useState<NhanSu.IRecordPreview>();
  const [loading, setLoading] = useState(true);
  const { initialState } = useModel('@@initialState');

  const fetch = async (preview?: NhanSu.IRecordPreview) => {
    await getAllHopDong(preview?.id ?? nhanSuPreview?.id ?? 0)
      .then((res) => {
        setDanhSach(
          res.data?.data?.map((item: any, index: any) => ({
            index: index + 1,
            key: index,
            ...item,
          })),
        );
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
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

  const onCell = (rec: NhanSu.IHopDong) => ({
    onClick: async () => {
      setLoading(true);
      await getDetailHopDong(rec.id)
        .then((response) => {
          setRecord(response.data?.data?.[0]);
          setModalVisible(true);
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<NhanSu.IHopDong>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 60,
      align: 'center',
      onCell,
    },
    {
      title: 'Số hợp đồng',
      dataIndex: 'so_hop_dong',
      width: 100,
      align: 'center',
      onCell,
    },
    {
      title: 'Loại hợp đồng',
      dataIndex: 'loai_hop_dong',
      width: 100,
      align: 'center',
      onCell,
    },
    {
      title: 'Ngày ký',
      dataIndex: 'ngay_ky',
      render: (text) =>
        text && moment(moment.utc(text, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD/MM/YYYY'),
      width: 80,
      align: 'center',
      onCell,
    },
    {
      title: 'Thời hạn',
      dataIndex: 'thoi_han',
      width: 100,
      align: 'center',
      onCell,
    },
    {
      title: 'Từ ngày',
      dataIndex: 'tu_ngay',
      render: (text) =>
        text && moment(moment.utc(text, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD/MM/YYYY'),
      width: 80,
      align: 'center',
      onCell,
    },
    {
      title: 'Đến ngày',
      dataIndex: 'den_ngay',
      render: (text) =>
        text && moment(moment.utc(text, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD/MM/YYYY'),
      width: 80,
      align: 'center',
      onCell,
    },
    {
      title: 'Đang áp dụng',
      dataIndex: 'co_phai_hop_dong_dang_ap_dung',
      width: 60,
      render: (check) => <Checkbox checked={check} />,
      align: 'center',
      onCell,
    },
  ];

  return (
    <Card title="Hợp đồng lao động">
      <Row gutter={[12, 12]}>
        <Col span={24}>
          <Table dataSource={danhSach} columns={columns} scroll={{ x: 700 }} loading={loading} />
        </Col>
      </Row>

      <Modal
        title={'Chi tiết hợp đồng'}
        visible={modalVisible}
        onCancel={() => {
          setModalVisible(false);
        }}
        onOk={() => {
          setModalVisible(false);
        }}
        cancelButtonProps={{ hidden: true }}
        width={1000}
        bodyStyle={{ padding: 0 }}
      >
        <Descriptions bordered column={{ xs: 1, md: 2, lg: 3 }}>
          <Descriptions.Item label="Số hợp đồng">{record?.so_hop_dong}</Descriptions.Item>
          <Descriptions.Item label="Loại hợp đồng">{record?.loai_hop_dong}</Descriptions.Item>
          <Descriptions.Item label="Đối tượng theo hợp đồng">
            {record?.doi_tuong_theo_hop_dong}
          </Descriptions.Item>
          <Descriptions.Item label="Đang áp dụng">
            <Checkbox checked={record?.co_phai_hop_dong_dang_ap_dung} />
          </Descriptions.Item>

          <Descriptions.Item label="Ngày ký">
            {record?.ngay_ky &&
              moment(moment.utc(record?.ngay_ky, 'YYYY-MM-DD HH:mm:ss').toDate()).format(
                'DD/MM/YYYY',
              )}
          </Descriptions.Item>
          <Descriptions.Item label="Người ký">{record?.nguoi_ky}</Descriptions.Item>
          <Descriptions.Item label="Thời hạn">{record?.thoi_han}</Descriptions.Item>
          <Descriptions.Item label="Từ ngày">
            {record?.tu_ngay &&
              moment(moment.utc(record?.tu_ngay, 'YYYY-MM-DD HH:mm:ss').toDate()).format(
                'DD/MM/YYYY',
              )}
          </Descriptions.Item>
          <Descriptions.Item label="Đến ngày">
            {record?.den_ngay &&
              moment(moment.utc(record?.den_ngay, 'YYYY-MM-DD HH:mm:ss').toDate()).format(
                'DD/MM/YYYY',
              )}
          </Descriptions.Item>
        </Descriptions>

        {record?.check_file_minh_chung && (
          <Row style={{ padding: 16 }}>
            <Col span={24}>
              <h4>File hợp đồng</h4>
              <Button
                icon={<DownloadOutlined />}
                onClick={() => {
                  const data = b64toBlob(record?.file_minh_chung, 'application/pdf');
                  if (data) fileDownload(data, `Hợp đồng nhân sự - ${record.so_hop_dong}.pdf`);
                }}
              >
                Tải xuống
              </Button>
            </Col>
            <Col span={24}>
              <PDFViewer
                data={b64toBlob(record?.file_minh_chung, 'application/pdf')}
                scale={1}
                pagination
              />
            </Col>
          </Row>
        )}
      </Modal>
    </Card>
  );
};

export default HopDong;

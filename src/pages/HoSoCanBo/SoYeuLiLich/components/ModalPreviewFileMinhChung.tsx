import PDFViewer from '@/components/PDFViewer';
import type { PathFileMinhChung } from '@/services/HoSoCanBo/hosocanbo';
import { getFileMinhChung } from '@/services/HoSoCanBo/hosocanbo';
import { b64toBlob } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Col, message, Modal, Row } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';

const ModalPreviewFileMinhChung = (props: {
  path: PathFileMinhChung;
  id: number;
  fileName?: string;
  visible: boolean;
  setVisible: any;
}) => {
  const { path, id, fileName, visible, setVisible } = props;
  const [data, setData] = useState<any>();

  const fetchData = async () => {
    await getFileMinhChung(path, id).then((response) => {
      if (!response.data?.data[0].file_minh_chung) {
        message.error('Không tải được file');
        setVisible(false);
      } else {
        // Convert from base64...
        const blob = b64toBlob(response.data?.data[0].file_minh_chung, 'application/pdf');
        if (blob) setData(blob);
      }
    });
  };

  useEffect(() => {
    if (visible && id !== 0) fetchData();
  }, [id, visible]);

  const downloadFile = () => {
    if (data) fileDownload(data, `${fileName ?? 'File minh chứng'}.pdf`);
  };

  return (
    <Modal
      title={
        <>
          File minh chứng
          <a onClick={downloadFile} style={{ marginLeft: 8 }}>
            <DownloadOutlined />
            Tải xuống
          </a>
        </>
      }
      visible={visible}
      onCancel={() => setVisible(false)}
      cancelText="Đóng"
      okButtonProps={{ hidden: true }}
      width={1000}
    >
      <Row>
        <Col span={24}>
          <PDFViewer data={data} scale={1} pagination />
        </Col>
      </Row>
    </Modal>
  );
};

export default ModalPreviewFileMinhChung;

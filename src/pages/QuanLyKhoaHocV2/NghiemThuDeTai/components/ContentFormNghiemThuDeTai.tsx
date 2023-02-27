import Upload from '@/components/Upload/UploadMultiFile';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import rules from '@/utils/rules';
import { renderFileList } from '@/utils/utils';
import { Form } from 'antd';

const ContentFormNghiemThuDeTai = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  return (
    <>
      {' '}
      <Form.Item
        rules={[...rules.fileRequired]}
        name="fileSanPham"
        label="Sản phẩm"
        initialValue={renderFileList(
          record?.nghiemThuKhcn?.sanPhamUrl ||
            record?.xetDuyetKhcnTemp?.ketQuaNghiemThu?.sanPhamUrl ||
            [],
        )}
      >
        <Upload
          otherProps={{
            maxCount: 5,
            accept: '.pdf, .PDF',
            multiple: true,
            showUploadList: { showDownloadIcon: false },
          }}
        />
      </Form.Item>
      <Form.Item
        rules={[...rules.fileRequired]}
        name="fileBanGiaiTrinh"
        label="Bản giải trình"
        initialValue={renderFileList(
          record?.nghiemThuKhcn?.banGiaiTrinhUrl ||
            record?.xetDuyetKhcnTemp?.ketQuaNghiemThu?.banGiaiTrinhUrl ||
            [],
        )}
      >
        <Upload
          otherProps={{
            maxCount: 5,
            accept: '.pdf, .PDF',
            multiple: true,
            showUploadList: { showDownloadIcon: false },
          }}
        />
      </Form.Item>
    </>
  );
};

export default ContentFormNghiemThuDeTai;

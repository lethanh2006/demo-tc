import Upload from '@/components/Upload/UploadMultiFile';
import rules from '@/utils/rules';
import { renderFileList } from '@/utils/utils';
import { DatePicker, Form, Input } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

const BlockChungNhanKetQua = () => {
  const { record } = useModel('khaibaonckh');
  return (
    <>
      <Form.Item
        initialValue={record?.khaiBaoNCKH?.maSoChungNhanKetQua}
        labelCol={{ span: 8 }}
        name={['maSoChungNhanKetQua']}
        label="Mã số chứng nhận KQ"
        rules={[...rules.text]}
        style={{ marginBottom: 6 }}
      >
        <Input placeholder="Mã số" />
      </Form.Item>
      <Form.Item
        initialValue={
          record?.khaiBaoNCKH?.thoiGianChungNhanKetQua
            ? moment(record?.khaiBaoNCKH?.thoiGianChungNhanKetQua)
            : undefined
        }
        labelCol={{ span: 8 }}
        style={{ marginBottom: 6 }}
        name={['thoiGianChungNhanKetQua']}
        label="Thời gian chứng nhận KQ"
      >
        <DatePicker
          placeholder={'Thời gian chứng nhận'}
          format="MM/YYYY"
          picker="month"
          style={{ width: '100%' }}
        />
      </Form.Item>
      <Form.Item
        labelCol={{ span: 8 }}
        style={{ marginBottom: 6 }}
        name={['minhChungChungNhanKetQuaUrl']}
        label="File minh chứng"
        // rules={[...rules.fileRequired]}
        initialValue={renderFileList(record?.khaiBaoNCKH?.minhChungChungNhanKetQuaUrl ?? [])}
      >
        <Upload
          otherProps={{
            maxCount: 5,
            accept: '.pdf, .doc, .docx, image/png, .jpg',
            multiple: false,
            showUploadList: { showDownloadIcon: false },
          }}
        />
      </Form.Item>
    </>
  );
};

export default BlockChungNhanKetQua;

import Upload from '@/components/Upload/UploadMultiFile';
import { renderFileListUrlWithName, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form } from 'antd';
import { useModel } from 'umi';

const FormImportBienBan = (props: { onCancel: any }) => {
  const [form] = Form.useForm();
  const { putModel, record, setLoading, loading } = useModel('dotdangkydetaikhoahoc');
  return (
    <Card title="Biên bản họp hội đồng">
      <Form
        form={form}
        onFinish={async (values) => {
          setLoading(true);
          let bienBanHopXetDuyet;
          try {
            bienBanHopXetDuyet = await uploadMultiFile(values?.file?.fileList ?? []);
          } catch (err) {
            setLoading(false);
            return;
          }
          await putModel(record?._id ?? '', {
            ...record,
            bienBanHopXetDuyet: bienBanHopXetDuyet?.[0],
          });
          props.onCancel();
        }}
      >
        <Form.Item
          initialValue={renderFileListUrlWithName(record?.bienBanHopXetDuyet ?? '', 'BienBanHop')}
          label="Biên bản họp hội đồng"
          name="file"
        >
          <Upload
            otherProps={{
              maxCount: 1,
              accept: '.doc, .docx, .pdf',
              multiple: false,
              showUploadList: { showDownloadIcon: false },
            }}
          />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Import
          </Button>
          <Button onClick={() => props.onCancel()}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormImportBienBan;

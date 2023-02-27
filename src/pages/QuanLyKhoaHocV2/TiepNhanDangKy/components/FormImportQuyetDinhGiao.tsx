import Upload from '@/components/Upload/UploadMultiFile';
import rules from '@/utils/rules';
import { renderFileListUrl, uploadMultiFile } from '@/utils/utils';
import { Button, Form, Input } from 'antd';
import { useModel } from 'umi';

const FormQuyetDinhGiao = (props: { onCancel: any; getData: any }) => {
  const [form] = Form.useForm();
  const { importQuyetDinhGiaoModel, record, loading, setLoading } = useModel('detaikhcn');

  return (
    <Form
      labelCol={{ span: 6 }}
      form={form}
      onFinish={async (values) => {
        setLoading(true);
        let quyetDinhGiaoUrl = [''];
        try {
          quyetDinhGiaoUrl = await uploadMultiFile(values?.quyetDinhGiaoUrl?.fileList ?? []);
        } catch (err) {
          setLoading(false);
        }
        await importQuyetDinhGiaoModel(
          record?._id ?? '',
          { ...values, quyetDinhGiaoUrl: quyetDinhGiaoUrl?.[0] },
          props.getData,
        );
        props?.onCancel();
      }}
    >
      <Form.Item
        initialValue={renderFileListUrl(record?.xetDuyetKhcn?.quyetDinhGiaoUrl ?? '')}
        rules={[...rules.fileRequired]}
        label="Quyết định giao"
        name="quyetDinhGiaoUrl"
      >
        <Upload
          otherProps={{
            maxCount: 1,
            multiple: true,
            showUploadList: { showDownloadIcon: false },
            accept: 'application/pdf',
          }}
          limit={1}
        />
      </Form.Item>
      <Form.Item
        initialValue={record?.xetDuyetKhcn?.commentQuyetDinhGiaoUrl}
        rules={[...rules.text]}
        name="commentQuyetDinhGiaoUrl"
        label="Ghi chú"
      >
        <Input.TextArea placeholder="Ghi chú " />
      </Form.Item>
      <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
        <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
          Lưu
        </Button>

        <Button loading={loading} onClick={() => props.onCancel()}>
          Đóng
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormQuyetDinhGiao;

/* eslint-disable no-param-reassign */
import Upload from '@/components/Upload/UploadMultiFile';
import rules from '@/utils/rules';
import { renderFileListUrl, uploadMultiFile } from '@/utils/utils';
import { Button, Form } from 'antd';
import { useModel } from 'umi';

const FormImportQuyetDinhThanhLapHoiDong = () => {
  const [form] = Form.useForm();
  const {
    loading,
    setVisibleFormImportQuyetDinhThanhLapHoiDong,
    record,
    putModel,
    loaiHoiDong,
    getModel,
    setLoading,
  } = useModel('hoidongkhcn');

  const { record: recordDot } = useModel('dotdangkydetaikhoahoc');

  const getData = () => {
    getModel(
      {
        dotDangKyId: recordDot?._id,
        loaiHoiDongKhcn: loaiHoiDong,
      },
      'pageable',
    );
  };

  return (
    <Form
      scrollToFirstError
      labelCol={{ span: 24 }}
      onFinish={async (values) => {
        setLoading(true);
        let quyetDinhThanhLapHoiDong;
        try {
          quyetDinhThanhLapHoiDong = await uploadMultiFile(
            values?.quyetDinhThanhLapHoiDong?.fileList,
            false,
            false,
          );
        } catch (err) {
          setLoading(false);
        }
        const payload = {
          quyetDinhThanhLapHoiDong: quyetDinhThanhLapHoiDong?.[0],
        };
        await putModel(record?._id ?? '', { ...record, ...payload }, getData);

        setVisibleFormImportQuyetDinhThanhLapHoiDong(false);
      }}
      form={form}
    >
      <Form.Item
        name="quyetDinhThanhLapHoiDong"
        label="Quyết định thành lập hội đồng"
        rules={[...rules.fileRequired]}
        initialValue={renderFileListUrl(record?.quyetDinhThanhLapHoiDong ?? '')}
      >
        <Upload
          otherProps={{
            accept: 'application/pdf, .doc, .docx',
            multiple: false,
            showUploadList: { showDownloadIcon: false },
          }}
          limit={1}
        />
      </Form.Item>
      <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
        <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
          Lưu
        </Button>

        <Button onClick={() => setVisibleFormImportQuyetDinhThanhLapHoiDong(false)}>Đóng</Button>
      </Form.Item>
    </Form>
  );
};

export default FormImportQuyetDinhThanhLapHoiDong;

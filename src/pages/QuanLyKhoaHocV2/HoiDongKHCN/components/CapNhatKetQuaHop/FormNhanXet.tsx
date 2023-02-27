import TinyEditor from '@/components/TinyEditor/Tiny';
import Upload from '@/components/Upload/UploadMultiFile';
import { EPhaseDeTaiKHCN } from '@/utils/constants';
import rules from '@/utils/rules';
import { renderFileList, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form } from 'antd';
import { useModel } from 'umi';

const FormNhanXet = () => {
  const { setVisibleFormNhanXet, recordNhanXet, guiNhanXetDeTaiModel, record, loading } =
    useModel('hoidongkhcn');
  const { record: recordDeTai } = useModel('detaikhcn');
  const { record: recordHoiDong } = useModel('hoidongkhcn');
  const { initialState } = useModel('@@initialState');
  const isPhanBien = recordHoiDong?.danhSachThanhVien.find(
    (item) => item.maDinhDanh === initialState?.currentUser?.ma_dinh_danh,
  )?.userId;
  const [form] = Form.useForm();

  return (
    <Card title={'Nhận xét'}>
      <Form
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          const urlBienBan = await uploadMultiFile(values?.urlBienBan?.fileList ?? []);
          guiNhanXetDeTaiModel(record?._id ?? '', recordDeTai?._id ?? '', {
            nhanXet: values?.nhanXet?.text ?? '',
            urlBienBan: urlBienBan?.[0] ?? '',
          });
        }}
        form={form}
      >
        {recordDeTai?.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NGHIEM_THU && (
          <Form.Item
            rules={
              isPhanBien && recordDeTai?.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NGHIEM_THU
                ? [...rules.fileRequired]
                : []
            }
            initialValue={renderFileList(
              recordNhanXet?.urlBienBan ? [recordNhanXet.urlBienBan] : [],
            )}
            label="Biên bản nhận xét"
            name="urlBienBan"
          >
            <Upload
              otherProps={{
                maxCount: 5,
                multiple: true,
                showUploadList: { showDownloadIcon: false },
                accept: 'application/pdf, .doc, .docx',
              }}
              limit={5}
            />
          </Form.Item>
        )}

        <Form.Item
          initialValue={{ text: recordNhanXet?.nhanXet ?? '' }}
          rules={
            isPhanBien && recordDeTai?.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NGHIEM_THU
              ? [...rules.textEditor]
              : []
          }
          name={['nhanXet']}
          label="Nhận xét"
        >
          <TinyEditor height={250} />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button onClick={() => setVisibleFormNhanXet(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormNhanXet;

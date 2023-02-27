/* eslint-disable no-underscore-dangle */
import Upload from '@/components/Upload/UploadMultiFile';
import { uploadFile } from '@/services/uploadFile';
import rules from '@/utils/rules';
import { renderFileList } from '@/utils/utils';
import { Button, Card, Form, Input } from 'antd';
import queryString from 'query-string';
import { useModel } from 'umi';

const FormHoiDongPheDuyet = () => {
  const [form] = Form.useForm();
  const parsed = queryString.parse(window.location.search);
  const {
    loading,
    record,
    edit,
    setVisibleForm,
    postHoiDongPheDuyetModel,
    putHoiDongPheDuyetModel,
  } = useModel('hoidongpheduyet');
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          const arrFile: { originFileObj: any; type?: string }[] = [];
          const arrUrl: string[] = [];
          if (!Number(parsed?.year)) return;
          values?.taiLieuDinhKem?.url?.fileList?.forEach(
            (item: { originFileObj: any; type?: string; url: string }) => {
              if (item?.originFileObj) arrFile.push(item);
              else arrUrl.push(item?.url);
            },
          );
          const arrUpload = arrFile?.map(async (file: { originFileObj: any; type?: string }) => {
            const response = await uploadFile({
              file: file?.originFileObj,
              filename: 'fileName',
              public: true,
            });
            return response?.data?.data?.url;
          });
          // eslint-disable-next-line no-await-in-loop
          const arrFileUrl = await Promise.all(arrUpload);
          if (edit) {
            putHoiDongPheDuyetModel({
              idHoiDongPheDuyet: record?._id ?? '',
              data: {
                ...values,
                nam: Number(parsed?.year),
                taiLieuDinhKem: { ...values.taiLieuDinhKem, url: [...arrFileUrl, ...arrUrl] },
              },
            });
          } else {
            postHoiDongPheDuyetModel({
              ...values,
              nam: Number(parsed?.year),
              taiLieuDinhKem: { ...values.taiLieuDinhKem, url: [...arrFileUrl, ...arrUrl] },
            });
          }
        }}
        form={form}
      >
        <Form.Item
          style={{ marginBottom: 8 }}
          name={['taiLieuDinhKem', 'tenTaiLieu']}
          label="Tên tài liệu"
          initialValue={record?.taiLieuDinhKem?.tenTaiLieu}
          rules={[...rules.required, ...rules.text, ...rules.length(200)]}
        >
          <Input placeholder="Tên tài liệu" />
        </Form.Item>

        <Form.Item
          style={{ marginBottom: 8 }}
          name={['taiLieuDinhKem', 'url']}
          label="File đính kèm"
          initialValue={
            record?.taiLieuDinhKem?.url
              ? renderFileList(record?.taiLieuDinhKem?.url ?? '')
              : { fileList: [] }
          }
          rules={[...rules.fileRequired, ...rules.fileLimit(5)]}
        >
          <Upload
            otherProps={{
              // maxCount: 5,
              accept: '.pdf, .doc, .docx, .png, .jpg, .jpeg',
              multiple: true,
              showUploadList: { showDownloadIcon: false },
            }}
            // limit={5}
          />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {edit ? 'Lưu' : 'Thêm'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormHoiDongPheDuyet;

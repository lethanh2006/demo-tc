import Upload from '@/components/Upload/UploadMultiFile';
import rules from '@/utils/rules';
import { checkFileSize, includes, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form, Input, Select } from 'antd';
import { useModel } from 'umi';
import { useEffect, useState } from 'react';

const FormThacMacDiem = () => {
  const { setVisibleForm, loading, sinhVienPostThacMacModel } = useModel('thacmacdiem');
  const { danhSach } = useModel('kyhoc');
  const { danhSachMonHoc, getAllMonHocSinhVienModel, setDanhSachMonHoc } = useModel('loptinchi');
  const [debounceButton, setDebounceButton] = useState<boolean>(false);
  useEffect(() => {
    return () => {
      setDanhSachMonHoc([]);
    };
  }, []);

  const [form] = Form.useForm();
  return (
    <Card title="Thắc mắc điểm">
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          if (debounceButton) {
            return;
          }
          setDebounceButton(true);
          const checkSize = checkFileSize(values?.urlDinhKem?.fileList ?? []);
          if (!checkSize) return;
          const urlDinhKem = await uploadMultiFile(values?.urlDinhKem?.fileList);
          sinhVienPostThacMacModel({ ...values, urlDinhKem });
          setTimeout(() => {
            setDebounceButton(false);
          }, 2000);
        }}
        form={form}
      >
        <Form.Item name="kyHocId" label="Kỳ học" rules={[...rules.required]}>
          <Select
            onChange={(val) => {
              getAllMonHocSinhVienModel(val);
              form.resetFields(['hocPhanId']);
            }}
            filterOption={(value, option) => includes(option?.props.children, value)}
            showSearch
            placeholder="Chọn kỳ học"
          >
            {danhSach?.map((item) => (
              <Select.Option key={item.id} value={item.id}>
                Kỳ {item.ten_ky_nam_hoc} năm học {item.nam_hoc_id[1]}{' '}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="hocPhanId" label="Học phần" rules={[...rules.required]}>
          <Select
            notFoundContent="Bạn chưa chọn kỳ học hoặc kỳ học không có học phần nào"
            filterOption={(value, option) => includes(option?.props.children, value)}
            showSearch
            placeholder="Chọn học phần"
          >
            {danhSachMonHoc?.map((item) => (
              <Select.Option key={item.id} value={item.id}>
                {item.ma_hoc_phan_moi}-{item.ten_hoc_phan}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          rules={[...rules.required, ...rules.text, ...rules.length(1000)]}
          name="noiDung"
          label="Nội dung thắc mắc"
        >
          <Input.TextArea rows={3} placeholder="Nhập nội dung thắc mắc" />
        </Form.Item>
        <Form.Item
          extra={<div>Tối đa 5 file, dung lượng mỗi file không quá 25Mb.</div>}
          name="urlDinhKem"
          label="File đính kèm"
        >
          <Upload
            otherProps={{
              maxCount: 5,
              multiple: true,
              accept: '.jpg, .png, .pdf, .doc, .docx',
              showUploadList: { showDownloadIcon: false },
            }}
          />
        </Form.Item>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Gửi
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormThacMacDiem;

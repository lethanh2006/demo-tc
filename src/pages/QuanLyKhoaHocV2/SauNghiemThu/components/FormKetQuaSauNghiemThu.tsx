import rules from '@/utils/rules';
import { Button, Card, Form, Input } from 'antd';
import { useModel } from 'umi';
import Upload from '@/components/Upload/UploadMultiFile';
import { renderFileList, uploadMultiFile } from '@/utils/utils';
import { useState } from 'react';
import { arrSanPhamBatBuoc } from '@/utils/constants';

const FormKetQuaSauNghiemThu = () => {
  const {
    editKetQuaSauNghiemThu,
    recordKetQuaSauNghiemThu,
    danhSachKetQuaSauNghiemThu,
    setDanhSachKetQuaSauNghiemThu,
    setVisibleFormKetQuaSauNghiemThu,
  } = useModel('detaikhcn');

  const [loading, setLoading] = useState<boolean>(false);

  const [form] = Form.useForm();

  return (
    <Card title={editKetQuaSauNghiemThu ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          let url = [];
          try {
            setLoading(true);
            url = await uploadMultiFile(values?.url?.fileList ?? []);
            setLoading(false);
          } catch (err) {
            setLoading(false);
          }

          const listTemp = [...danhSachKetQuaSauNghiemThu];
          const payload = {
            ...values,
            url,
          };
          if (!editKetQuaSauNghiemThu) {
            listTemp.push(payload);
          } else
            listTemp.splice(
              recordKetQuaSauNghiemThu?.index ? recordKetQuaSauNghiemThu.index : 0,
              1,
              {
                ...recordKetQuaSauNghiemThu,
                ...payload,
              },
            );
          setDanhSachKetQuaSauNghiemThu(listTemp);
          setVisibleFormKetQuaSauNghiemThu(false);
        }}
      >
        <Form.Item
          initialValue={recordKetQuaSauNghiemThu?.ten}
          name={'ten'}
          label="Tên"
          rules={[...rules.required, ...rules.text]}
        >
          <Input
            disabled={arrSanPhamBatBuoc.includes(recordKetQuaSauNghiemThu?.ten ?? '')}
            placeholder="Tên"
          />
        </Form.Item>
        <Form.Item
          initialValue={renderFileList(recordKetQuaSauNghiemThu?.url ?? [])}
          name={'url'}
          label="File đính kèm"
          rules={[...rules.fileRequired]}
        >
          <Upload
            otherProps={{
              maxCount: 5,
              accept: '.pdf, .doc, .docx',
              multiple: true,
              showUploadList: { showDownloadIcon: false },
            }}
            limit={5}
          />
        </Form.Item>

        <Form.Item
          initialValue={recordKetQuaSauNghiemThu?.ghiChu}
          name={'ghiChu'}
          label="Ghi chú"
          rules={[...rules.text]}
        >
          <Input.TextArea placeholder="Ghi chú" />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            OK
          </Button>

          <Button loading={loading} onClick={() => setVisibleFormKetQuaSauNghiemThu(false)}>
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormKetQuaSauNghiemThu;

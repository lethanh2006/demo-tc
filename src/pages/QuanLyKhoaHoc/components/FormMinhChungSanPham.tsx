import Upload from '@/components/Upload/UploadMultiFile';
import rules from '@/utils/rules';
import { checkFileSize, renderFileList, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form, Input, Radio } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const FormMinhChung = (footer?: string) => {
  const [form] = Form.useForm();
  const {
    recordMinhChung,
    setVisibleFormMinhChung,
    editMinhChung,
    danhSachMinhChung,
    setDanhSachMinhChung,
  } = useModel('khaibaonckh');
  const [valueType, setValueType] = useState(1);
  const [loading, setLoading] = useState<boolean>(false);
  const onChangeType = (e: any) => {
    setValueType(e.target.value);
  };
  return (
    <Card title={editMinhChung ? 'Chỉnh sửa minh chứng' : 'Thêm mới minh chứng'}>
      <Form
        layout="vertical"
        form={form}
        onFinish={async (values) => {
          setLoading(true);
          const listMinhChungTemp = [...danhSachMinhChung];
          const checkSize = checkFileSize(values?.url?.fileList ?? []);
          if (!checkSize) return;
          let listUrl;
          if (valueType === 1) {
            listUrl = await uploadMultiFile(values?.url?.fileList ?? []);
          } else {
            listUrl = values.link;
          }
          setLoading(false);
          if (!editMinhChung) {
            listMinhChungTemp.push({ ...values, url: listUrl });
          } else
            listMinhChungTemp.splice(recordMinhChung?.index ? recordMinhChung.index - 1 : 0, 1, {
              ...values,
              url: listUrl,
            });
          setDanhSachMinhChung(listMinhChungTemp);
          setVisibleFormMinhChung(false);
        }}
      >
        <Form.Item
          name={['tenMinhChung']}
          label="Tên minh chứng"
          extra={<small>{footer}</small>}
          rules={[...rules.required, ...rules.length(400), ...rules.text]}
          style={{ marginBottom: 6 }}
          initialValue={recordMinhChung?.tenMinhChung}
        >
          <Input placeholder="Tên minh chứng" />
        </Form.Item>
        <Radio.Group onChange={onChangeType} value={valueType}>
          <Radio value={1}>File</Radio>
          <Radio value={2}>Link</Radio>
        </Radio.Group>
        {valueType === 1 ? (
          <Form.Item
            name={['url']}
            label="File đính kèm"
            rules={[...rules.fileRequired]}
            initialValue={renderFileList(recordMinhChung?.url ?? [])}
          >
            <Upload
              otherProps={{
                maxCount: 1,
                accept: '.pdf, .doc, .docx, image/png, .jpg',
                multiple: false,
                showUploadList: { showDownloadIcon: false },
              }}
            />
          </Form.Item>
        ) : (
          <Form.Item
            name={'link'}
            label="Link đính kèm"
            rules={[...rules.required, ...rules.httpLink]}
            initialValue={''}
          >
            <Input placeholder={'Nhập url link minh chứng'} />
          </Form.Item>
        )}
        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormMinhChung(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormMinhChung;

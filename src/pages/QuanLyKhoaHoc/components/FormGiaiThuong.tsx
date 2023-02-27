import Upload from '@/components/Upload/UploadMultiFile';
import { ECapGiaiThuong, ELoaiGiaiThuong } from '@/utils/constants';
import { renderFileList, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Form, Input, Radio, Select } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const FormGiaiThuong = () => {
  const [form] = Form.useForm();

  const {
    recordGiaiThuong,
    setVisibleFormGiaiThuong,
    editGiaiThuong,
    danhSachGiaiThuong,
    setDanhSachGiaiThuong,
  } = useModel('khaibaonckh');
  const [valueType, setValueType] = useState(1);
  const onChangeType = (e: any) => {
    setValueType(e.target.value);
  };
  return (
    <Card title={editGiaiThuong ? 'Chỉnh sửa giải thưởng' : 'Thêm mới giải thưởng'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listGiaiThuongTemp = [...danhSachGiaiThuong];
          let url;
          if (valueType === 1) {
            url = await uploadMultiFile(values?.url?.fileList ?? []);
          } else {
            url = values.link;
          }
          if (!editGiaiThuong) {
            listGiaiThuongTemp.push({ ...values, url });
          } else
            listGiaiThuongTemp.splice(recordGiaiThuong?.index ? recordGiaiThuong.index - 1 : 0, 1, {
              ...values,
              url,
            });
          setDanhSachGiaiThuong(listGiaiThuongTemp);
          setVisibleFormGiaiThuong(false);
        }}
      >
        <Form.Item
          name={['tenGiaiThuong']}
          label="Tên giải thường"
          // rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordGiaiThuong?.tenGiaiThuong}
        >
          <Input placeholder="Tên giải thưởng" />
        </Form.Item>
        <Form.Item
          name={['capGiaiThuong']}
          label="Cấp giải thường"
          // rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordGiaiThuong?.capGiaiThuong}
        >
          <Select
            placeholder="Cấp giải thưởng"
            options={Object.values(ECapGiaiThuong)?.map((item) => ({
              value: item,
              label: item,
            }))}
          />
        </Form.Item>
        <Form.Item
          name={['loaiGiaiThuong']}
          label="Loại giải thường"
          // rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordGiaiThuong?.loaiGiaiThuong}
        >
          <Select
            placeholder="Loại giải thưởng"
            options={Object.values(ELoaiGiaiThuong)?.map((item) => ({
              value: item,
              label: item,
            }))}
          />
        </Form.Item>
        <Radio.Group onChange={onChangeType} value={valueType}>
          <Radio value={1}>File</Radio>
          <Radio value={2}>Link</Radio>
        </Radio.Group>
        {valueType === 1 ? (
          <Form.Item
            style={{ marginBottom: 6 }}
            name={['url']}
            label="File minh chứng"
            // rules={[...rules.required]}
            initialValue={renderFileList(recordGiaiThuong?.url ?? [])}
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
            style={{ marginBottom: 6 }}
            name={'link'}
            label="Link minh chứng"
            // rules={[...rules.required]}
            initialValue={''}
          >
            <Input placeholder={'Nhập url link minh chứng'} />
          </Form.Item>
        )}

        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormGiaiThuong(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormGiaiThuong;

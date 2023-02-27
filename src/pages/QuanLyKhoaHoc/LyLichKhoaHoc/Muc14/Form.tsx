import rules from '@/utils/rules';
import { Button, Card, DatePicker, Form, Input, Radio, Spin } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

const FormMuc14 = () => {
  const [form] = Form.useForm();

  const {
    setVisibleFormMuc14,
    edit,
    loading,
    recordLyLich,
    setRecordLyLich,
    typeRecordMuc14,
    recordMuc14,
  } = useModel('lylichkhoahoc');

  return (
    <Card title={edit ? `Chỉnh sửa` : 'Thêm mới'}>
      <Spin spinning={loading}>
        <Form
          layout="horizontal"
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            const arrMuc14 = [...(recordLyLich?.muc14?.[typeRecordMuc14] ?? [])];
            if (edit && recordMuc14) {
              arrMuc14.splice(recordMuc14?.index, 1, {
                ...recordMuc14,
                ...values,
                thoiGianBatDau: values?.thoiGian?.[0],
                thoiGianKetThuc: values?.thoiGian?.[1],
                thoiGian: undefined,
              });
            } else {
              arrMuc14.push({
                ...values,
                thoiGianBatDau: values?.thoiGian?.[0],
                thoiGianKetThuc: values?.thoiGian?.[1],
                thoiGian: undefined,
                index: arrMuc14.length,
              });
            }
            setRecordLyLich({
              ...recordLyLich,
              muc14: {
                chuTri: typeRecordMuc14 === 'chuTri' ? arrMuc14 : recordLyLich?.muc14?.chuTri ?? [],
                thamGia:
                  typeRecordMuc14 === 'thamGia' ? arrMuc14 : recordLyLich?.muc14?.thamGia ?? [],
              },
            } as LyLichKhoaHoc.Record);
            setVisibleFormMuc14(false);
          }}
          form={form}
        >
          <Form.Item
            name="tenCongTrinh"
            label="Tên công trình"
            initialValue={recordMuc14?.tenCongTrinh}
            rules={[...rules.required, ...rules.text]}
            style={{ marginBottom: 20 }}
          >
            <Input.TextArea placeholder="Tên công trình" />
          </Form.Item>

          <Form.Item
            name="thuocChuongTrinh"
            label="Thuộc chương trình (nếu có)"
            initialValue={recordMuc14?.thuocChuongTrinh}
            rules={[...rules.text]}
            style={{ marginBottom: 20 }}
          >
            <Input.TextArea placeholder="Thuộc chương trình (nếu có)" />
          </Form.Item>

          <Form.Item
            name="thoiGian"
            label="Thời gian bắt đầu - kết thúc"
            initialValue={
              recordMuc14
                ? [moment(recordMuc14?.thoiGianBatDau), moment(recordMuc14?.thoiGianKetThuc)]
                : undefined
            }
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <DatePicker.RangePicker
              style={{ width: '100%' }}
              format={'DD/MM/YYYY'}
              placeholder={['Từ', 'đến']}
            />
          </Form.Item>

          <Form.Item
            name="daNghiemThu"
            label="Tình trạng đề tài"
            initialValue={recordMuc14?.daNghiemThu ?? true}
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <Radio.Group
              options={[
                { label: 'Đã nghiệm thu', value: true },
                { label: 'Chưa nghiệm thu', value: false },
              ]}
            />
          </Form.Item>

          <Form.Item style={{ float: 'right', marginBottom: 0 }}>
            <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
              Lưu
            </Button>
            <Button onClick={() => setVisibleFormMuc14(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Spin>
    </Card>
  );
};

export default FormMuc14;

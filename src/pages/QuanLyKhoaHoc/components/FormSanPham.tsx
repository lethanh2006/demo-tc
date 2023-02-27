import Upload from '@/components/Upload/UploadMultiFile';
import { ELoaiSanPhamDatDuoc, ETinhTrangCongBo } from '@/utils/constants';
import rules from '@/utils/rules';
import { checkFileSize, renderFileList, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Col, Form, InputNumber, Row, Select } from 'antd';
import { useModel } from 'umi';

const FormSanPham = () => {
  const [form] = Form.useForm();

  const { recordSanPham, setVisibleFormSanPham, editSanPham, danhSachSanPham, setDanhSachSanPham } =
    useModel('khaibaonckh');

  return (
    <Card title={editSanPham ? 'Chỉnh sửa sản phẩm' : 'Thêm mới sản phẩm'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listSanPhamTemp = [...danhSachSanPham];
          const checkSize = checkFileSize(values?.minhChungUrl?.fileList ?? []);
          if (!checkSize) return;
          const listUrl = await uploadMultiFile(values?.minhChungUrl?.fileList ?? []);
          if (!editSanPham) {
            listSanPhamTemp.push({ ...values, minhChungUrl: listUrl });
          } else
            listSanPhamTemp.splice(recordSanPham?.index ? recordSanPham.index - 1 : 0, 1, {
              ...values,
              minhChungUrl: listUrl,
            });
          setDanhSachSanPham(listSanPhamTemp);
          setVisibleFormSanPham(false);
        }}
      >
        {/* <Form.Item
          name={['tenMinhChung']}
          label="Tên sản phẩm"
          rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordSanPham?.tenMinhChung}
        >
          <Input placeholder="Tên sản phẩm" />
        </Form.Item> */}
        <Form.Item
          name={['loaiSanPhamDatDuoc']}
          label="Loại sản phẩm"
          rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordSanPham?.loaiSanPhamDatDuoc}
        >
          <Select
            placeholder="Loại sản phẩm đạt được"
            options={Object.values(ELoaiSanPhamDatDuoc).map((item) => ({
              value: item,
              label: item,
            }))}
          />
        </Form.Item>
        <Row gutter={[10, 0]}>
          <Col xs={24} sm={12}>
            <Form.Item
              name={['soLuong']}
              label="Số lượng"
              rules={[...rules.required]}
              style={{ marginBottom: 6 }}
              initialValue={recordSanPham?.soLuong}
            >
              <InputNumber style={{ width: '100%' }} min={1} max={100000} placeholder="Số lượng" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name={['tinhTrangCongBo']}
              label="Tình trạng công bố"
              rules={[...rules.required]}
              style={{ marginBottom: 6 }}
              initialValue={recordSanPham?.tinhTrangCongBo}
            >
              <Select
                placeholder="Tình trạng công bố"
                options={Object.values(ETinhTrangCongBo).map((item) => ({
                  value: item,
                  label: item,
                }))}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          style={{ marginBottom: 6 }}
          name={['minhChungUrl']}
          label="File đính kèm"
          rules={[...rules.fileRequired]}
          initialValue={renderFileList(recordSanPham?.minhChungUrl ?? [])}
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
        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormSanPham(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormSanPham;

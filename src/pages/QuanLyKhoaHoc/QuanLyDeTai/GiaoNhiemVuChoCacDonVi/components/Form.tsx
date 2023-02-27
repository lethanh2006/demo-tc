/* eslint-disable no-underscore-dangle */
import Upload from '@/components/Upload/UploadMultiFile';
import { uploadFile } from '@/services/uploadFile';
import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, Row, Select, Space } from 'antd';
import queryString from 'query-string';
import { useModel } from 'umi';

const FormGiaoNhiemVu = () => {
  const [form] = Form.useForm();
  const parsed = queryString.parse(window.location.search);
  const { loading, record, edit, setVisibleForm, postGiaoNhiemVuModel, putGiaoNhiemVuModel } =
    useModel('giaonhiemvu');
  const { danhSach } = useModel('donviquanlykhoahoc');
  const { danhSach: danhSachNhomDeTai } = useModel('nhomdetai');
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          const arrUrlFinal: string[][] = [];
          if (!Number(parsed?.year)) return;
          // eslint-disable-next-line no-restricted-syntax
          for (const item of values?.taiLieuDinhKem ?? []) {
            const arrFile: { originFileObj: any; type?: string }[] = [];
            const arrUrl: string[] = [];
            item?.url?.fileList?.forEach(
              (file: { originFileObj: any; type?: string; url: string }) => {
                if (file?.originFileObj) arrFile.push(file);
                else arrUrl.push(file?.url);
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
            arrUrlFinal.push([...arrUrl, ...arrFileUrl]);
          }

          if (edit) {
            putGiaoNhiemVuModel({
              idGiaoNhiemVu: record?._id ?? '',
              data: {
                ...values,
                nam: Number(parsed?.year),
                taiLieuDinhKem:
                  values?.taiLieuDinhKem?.map((item: any, index: any) => ({
                    ...item,
                    url: arrUrlFinal?.[index] ?? [],
                  })) ?? [],
              },
            });
          } else {
            postGiaoNhiemVuModel({
              ...values,
              nam: Number(parsed?.year),
              taiLieuDinhKem:
                values?.taiLieuDinhKem?.map((item: any, index: any) => ({
                  ...item,
                  url: arrUrlFinal?.[index] ?? [],
                })) ?? [],
            });
          }
        }}
        form={form}
      >
        <Form.Item
          style={{ marginBottom: 8 }}
          name="donVi"
          label="Đơn vị đăng ký"
          initialValue={record?.donVi?._id}
          rules={[...rules.required]}
        >
          <Select
            placeholder="Chọn đơn vị"
            showSearch
            filterOption={(value, option) => includes(option?.props.children, value)}
          >
            {danhSach?.map((item) => (
              <Select.Option value={item?._id ?? ''} key={item?._id}>
                {item?.tenDonViDayDu ?? ''} ({item?.tenDonViVietTat ?? ''})
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          style={{ marginBottom: 8 }}
          name="tenNhiemVuKHCN"
          label="Tên đề tài"
          initialValue={record?.tenNhiemVuKHCN}
          rules={[...rules.required, ...rules.text, ...rules.length(300)]}
        >
          <Input placeholder="Tên đề tài" />
        </Form.Item>
        <Form.Item
          style={{ marginBottom: 8 }}
          name={'maSo'}
          label="Mã số"
          initialValue={record?.maSo}
          rules={[...rules.required, ...rules.text, ...rules.length(30)]}
        >
          <Input placeholder="Mã số" />
        </Form.Item>
        <Form.Item
          style={{ marginBottom: 8 }}
          name="nhomDeTai"
          label="Đề tài nhóm"
          initialValue={record?.nhomDeTai?._id}
          rules={[...rules.required]}
        >
          <Select
            filterOption={(value, option) => includes(option?.props.children, value)}
            showSearch
            placeholder="Chọn nhóm đề tài"
          >
            {danhSachNhomDeTai?.map((item) => (
              <Select.Option value={item?._id ?? ''} key={item?._id}>
                {item?.nhomDeTai ?? ''}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.List name="taiLieuDinhKem" initialValue={record?.taiLieuDinhKem ?? []}>
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name }) => {
                return (
                  <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                    <Row gutter={[12, 0]}>
                      <Col xs={24} lg={16}>
                        <Form.Item
                          style={{ marginBottom: 8 }}
                          name={[name, 'tenTaiLieu']}
                          label="Tên tài liệu"
                          // initialValue={record?.taiLieuDinhKem?.[name]?.tenTaiLieu}
                          rules={[...rules.required, ...rules.text, ...rules.length(200)]}
                        >
                          <Input placeholder="Tên tài liệu" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} lg={8}>
                        <Form.Item
                          style={{ marginBottom: 8 }}
                          name={[name, 'url']}
                          label="File đính kèm"
                          // initialValue={
                          //   record?.taiLieuDinhKem?.[name]?.url
                          //     ? renderFileList(record?.taiLieuDinhKem?.[name]?.url ?? '')
                          //     : { fileList: [] }
                          // }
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
                      </Col>
                    </Row>

                    <MinusCircleOutlined onClick={() => remove(name)} />
                  </Space>
                );
              })}
              <Form.Item>
                <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                  Thêm tài liệu
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>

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

export default FormGiaoNhiemVu;

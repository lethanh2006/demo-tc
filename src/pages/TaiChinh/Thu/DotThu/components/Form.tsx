import UploadFile from '@/components/Upload/UploadFile';
import { getTemplateImport } from '@/services/TaiChinh/Thu/ChiTietThu/chitietthu';
import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import rules from '@/utils/rules';
import { blobToBase64, resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Button, Card, Col, DatePicker, Form, Input, Popover, Row } from 'antd';
import fileDownload from 'js-file-download';
import moment, { type Moment } from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import ModalKetQuaImportChiTietThu from '../../ChiTietThu/components/ModalKetQuaImportChiTietThu';
import SelectKhoanThu from '../../KhoanThu/components/SelectKhoanThu';
import SelectMucThu from '../../MucThu/components/Select';
import SelectNguonThu from '../../TaiChinhNguonThu/components/SelectnguonThu';

const FormDotThu = (props: any) => {
  const [form] = Form.useForm();
  const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } =
    useModel('dotthu');
  const [visibleResult, setVisibleResult] = useState(false);
  const [dataImport, setDataImport] = useState<ChiTietThu.IDataImport>();
  const [nguonThus, setNguonThus] = useState<string[]>();
  const [products, setProducts] = useState<string[]>();
  const title: string = props.title;

  const onChangeNguonThu = (nguonThu: string[]) => {
    setNguonThus(nguonThu);
    form.setFieldsValue({ danhSachKhoanThu: [], danhSachMucThu: [] });
  };

  const onChangeKhoanThu = (khoanThu: string[]) => {
    setProducts(khoanThu);
    form.setFieldsValue({ danhSachMucThu: [] });
  };

  useEffect(() => {
    if (!visibleForm) resetFieldsForm(form);
    else if (record?._id) debugger;
    form.setFieldsValue({
      ...record,
      thoiGian:
        record?.thoiGianBatDau && record?.thoiGianKetThuc
          ? [moment(record?.thoiGianBatDau), moment(record?.thoiGianKetThuc)]
          : [],
      // danhSachNguonThu: record?.danhSachNguonThu?.map((item: any) => item._id) ?? [],
      danhSachKhoanThu: record?.danhSachKhoanThu?.map((item) => item._id) ?? [],
      danhSachMucThu: record?.danhSachMucThu?.map((item) => item._id) ?? [],
    });

    if (record?.danhSachNguonThu)
      // onChangeNguonThu(record.danhSachNguonThu.map((item: any) => item._id));
      setNguonThus(record.danhSachNguonThu);
    if (record?.danhSachKhoanThu) setProducts(record.danhSachKhoanThu.map((item) => item._id));
  }, [record?._id, visibleForm]);

  const onFinish = async (values: DotThu.Record & { thoiGian: Moment[]; urlFile: any }) => {
    const { urlFile, thoiGian, ...val } = values;
    const fileBase64 = urlFile?.fileList?.length
      ? await blobToBase64(urlFile.fileList[0].originFileObj)
      : undefined;

    const payload = {
      ...record,
      ...val,
      fileBase64,
      kichHoat: true,
      thoiGianBatDau: values.thoiGian[0].toISOString(),
      thoiGianKetThuc: values.thoiGian[1].toISOString(),
    };

    if (edit) {
      putModel(record?._id ?? '', payload)
        .then()
        .catch((er) => console.log(er));
    } else
      postModel(payload)
        .then((res: any) => {
          if (fileBase64) {
            // Nếu nhập danh sách trong lúc tạo
            setDataImport(res?.chiTietThu); // Thì show modal kết quả xử lý import
            setVisibleResult(true);
          }
        })
        .catch((er) => console.log(er));
  };

  return (
    <Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col span={24}>
            <Form.Item
              name="tenDot"
              label="Tên đợt thu"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
            >
              <Input placeholder="Tên đợt thu" />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="thoiGian" label="Thời gian" rules={[...rules.required]}>
              <DatePicker.RangePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>
          </Col>
          {/* <Col span={24}>
            <Form.Item name="dotThu" label="Thời gian" >
            <Select
            </Form.Item>
          </Col> */}

          <Col span={24}>
            <Form.Item name={'danhSachNguonThu'} label="Nguồn thu">
              <SelectNguonThu multiple onChange={onChangeNguonThu} />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item name={'danhSachKhoanThu'} label="Khoản thu">
              <SelectKhoanThu multiple onChange={onChangeKhoanThu} filters={{ nguonThus }} />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name={'danhSachMucThu'} label="Mức thu">
              <SelectMucThu multiple filters={{ products }} />
            </Form.Item>
          </Col>

          {!edit ? (
            <Col span={24}>
              <Form.Item
                extra={<div>Dung lượng file không quá 8Mb.</div>}
                name="urlFile"
                label={
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span>Danh sách thu</span>
                    <Popover
                      title="Danh sách thu"
                      content={
                        <>
                          <p>
                            Nhập danh sách chi tiết của đợt thu từ file Excel.
                            <br />
                          </p>
                          <Button
                            icon={<DownloadOutlined />}
                            type="link"
                            onClick={() =>
                              getTemplateImport().then((response) => {
                                fileDownload(response.data, 'Biểu mẫu import Chi tiết thu.xlsx');
                              })
                            }
                          >
                            Tải về biểu mẫu
                          </Button>
                        </>
                      }
                    >
                      <InfoCircleOutlined />
                    </Popover>
                  </div>
                }
              >
                <UploadFile
                  otherProps={{
                    accept: '.xls, .xlsx',
                    maxCount: 1,
                    multiple: false,
                    showUploadList: { showDownloadIcon: false },
                  }}
                />
              </Form.Item>
            </Col>
          ) : null}
        </Row>

        <div className="form-footer">
          <Button loading={formSubmiting} htmlType="submit" type="primary">
            {!edit ? 'Thêm mới ' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Hủy</Button>
        </div>
      </Form>

      {dataImport ? (
        <ModalKetQuaImportChiTietThu
          dataImport={dataImport}
          visible={visibleResult}
          setVisible={setVisibleResult}
        />
      ) : null}
    </Card>
  );
};

export default FormDotThu;

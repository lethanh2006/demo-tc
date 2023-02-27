import Upload from '@/components/Upload/UploadMultiFile';
import rules from '@/utils/rules';
import { renderFileList, renderFileListUrlWithName, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Col, DatePicker, Form, Input, Row } from 'antd';
import moment from 'moment';
import mm from 'moment-timezone';
import { useModel } from 'umi';

mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormDotDangKy = () => {
  const [form] = Form.useForm();

  const { loading, setVisibleForm, edit, record, setLoading, postModel, putModel, getModel } =
    useModel('dotdangkydetaikhoahoc');
  const styleDatePicker = {
    width: '100%',
  };

  const getData = () => {
    getModel(undefined, 'pageable');
  };

  const range = (start: number, end: number) => {
    const result = [];
    for (let i = start; i < end; i++) {
      result.push(i);
    }
    return result;
  };

  const disabledRangeTime = (_: any, type: any, hour?: number, minute?: number) => {
    if (type === 'start') {
      return {
        disabledHours: () => range(hour || 24, 24),
        disabledMinutes: () => range(minute || 60, 60),
      };
    }
    return {
      // disabledHours: () => range(0, 60).splice(20, 4),
      // disabledMinutes: () => range(0, 31),
      // disabledSeconds: () => [55, 56],
    };
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          setLoading(true);
          let vanBanKemTheoUrl: string[] = [];
          let loaiATemplateId;
          let loaiBTemplateId;
          let loaiCTemplateId;
          let loaiDTemplateId;
          let mauNhanXetHoiDong;
          try {
            vanBanKemTheoUrl = await uploadMultiFile(values?.vanBanKemTheoUrl?.fileList ?? []);
            loaiATemplateId = await uploadMultiFile(values?.loaiATemplateId?.fileList, false, true);
            loaiBTemplateId = await uploadMultiFile(values?.loaiBTemplateId?.fileList, false, true);
            loaiCTemplateId = await uploadMultiFile(values?.loaiCTemplateId?.fileList, false, true);
            loaiDTemplateId = await uploadMultiFile(values?.loaiDTemplateId?.fileList, false, true);
            mauNhanXetHoiDong = await uploadMultiFile(
              values?.mauNhanXetHoiDong?.fileList,
              false,
              false,
            );
          } catch (err) {
            setLoading(false);
          }

          const payload = {
            ten: values.ten,
            ma: values.ma,
            vanBanKemTheoUrl,
            mauNhanXetHoiDong: mauNhanXetHoiDong?.[0],
            ngayBatDau: values.thoiGian[0],
            ngayKetThuc: values.thoiGian[1],
            ngayBatDauDangKy: values.thoiGianDangKy[0],
            ngayKetThucDangKy: values.thoiGianDangKy[1],
            ngayBatDauXetDuyet: values.thoiGianXetDuyet[0],
            ngayKetThucXetDuyet: values.thoiGianXetDuyet[1],
            ngayBatDauDeCuong: values.thoiGianNopDeCuong[0],
            ngayKetThucDeCuong: values.thoiGianNopDeCuong[1],
            ngayBatDauNghiemThu: values.thoiGianNghiemThu[0],
            ngayKetThucNghiemThu: values.thoiGianNghiemThu[1],
            mauDangKyDeTai: {
              loaiATemplateId:
                loaiATemplateId?.[0]?.file?.id || record?.mauDangKyDeTai?.loaiATemplateId,
              loaiBTemplateId:
                loaiBTemplateId?.[0]?.file?.id || record?.mauDangKyDeTai?.loaiBTemplateId,
              loaiCTemplateId:
                loaiCTemplateId?.[0]?.file?.id || record?.mauDangKyDeTai?.loaiCTemplateId,
              loaiDTemplateId:
                loaiDTemplateId?.[0]?.file?.id || record?.mauDangKyDeTai?.loaiDTemplateId,
              code: 'MAU_338',
            },
          };
          if (edit) putModel(record?._id ?? '', payload, getData);
          else postModel(payload, getData);
        }}
        form={form}
      >
        <Row gutter={[10, 0]}>
          <Col md={8}>
            <Form.Item
              name="ma"
              label="Mã đợt"
              rules={[...rules.required, ...rules.text, ...rules.length(20)]}
              initialValue={record?.ma}
            >
              <Input disabled={edit} placeholder="Mã đợt" />
            </Form.Item>
          </Col>
          <Col md={16}>
            <Form.Item
              name="ten"
              label="Tên đợt"
              rules={[...rules.required, ...rules.text, ...rules.length(100)]}
              initialValue={edit ? record?.ten : undefined}
            >
              <Input placeholder="Tên đợt" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="thoiGian"
          label="Thời gian bắt đầu - kết thúc"
          rules={[...rules.required]}
          initialValue={
            edit ? [moment(record?.ngayBatDau), moment(record?.ngayKetThuc)] : undefined
          }
        >
          <DatePicker.RangePicker
            disabledDate={(val) => {
              return moment(val).isBefore(moment().subtract(1, 'days'));
            }}
            style={styleDatePicker}
            format="HH:mm DD/MM/YYYY"
            placeholder={['Từ', 'đến']}
          />
        </Form.Item>

        <Form.Item
          name="thoiGianDangKy"
          label="Thời gian bắt đầu đăng ký - kết thúc đăng ký"
          rules={[...rules.required]}
          initialValue={
            edit ? [moment(record?.ngayBatDauDangKy), moment(record?.ngayKetThucDangKy)] : undefined
          }
        >
          <DatePicker.RangePicker
            style={styleDatePicker}
            format="HH:mm DD/MM/YYYY"
            placeholder={['Từ', 'đến']}
          />
        </Form.Item>
        <Form.Item
          name="thoiGianXetDuyet"
          label="Thời gian bắt đầu xét duyệt - kết thúc xét duyệt"
          rules={[...rules.required]}
          initialValue={
            edit
              ? [moment(record?.ngayBatDauXetDuyet), moment(record?.ngayKetThucXetDuyet)]
              : undefined
          }
        >
          <DatePicker.RangePicker
            style={styleDatePicker}
            format="HH:mm DD/MM/YYYY"
            placeholder={['Từ', 'đến']}
          />
        </Form.Item>
        <Form.Item
          name="thoiGianNopDeCuong"
          label="Thời gian bắt đầu nộp đề cương - kết thúc nộp đề cương"
          rules={[...rules.required]}
          initialValue={
            edit
              ? [moment(record?.ngayBatDauDeCuong), moment(record?.ngayKetThucDeCuong)]
              : undefined
          }
        >
          <DatePicker.RangePicker
            style={styleDatePicker}
            format="HH:mm DD/MM/YYYY"
            placeholder={['Từ', 'đến']}
          />
        </Form.Item>
        <Form.Item
          name="thoiGianNghiemThu"
          label="Thời gian bắt đầu nghiệm thu - kết thúc nghiệm thu"
          rules={[...rules.required]}
          initialValue={
            edit
              ? [moment(record?.ngayBatDauNghiemThu), moment(record?.ngayKetThucNghiemThu)]
              : undefined
          }
        >
          <DatePicker.RangePicker
            style={styleDatePicker}
            format="HH:mm DD/MM/YYYY"
            placeholder={['Từ', 'đến']}
          />
        </Form.Item>

        <Row gutter={[10, 0]}>
          <Col md={12}>
            <Form.Item
              name="vanBanKemTheoUrl"
              label="Văn bản kèm theo"
              rules={[...rules.fileRequired]}
              initialValue={renderFileList(edit ? record?.vanBanKemTheoUrl ?? [] : [])}
            >
              <Upload
                otherProps={{
                  accept: 'application/pdf, .doc, .docx',
                  multiple: false,
                  showUploadList: { showDownloadIcon: false },
                }}
                limit={5}
              />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              name="loaiATemplateId"
              label="Mẫu đề tài A"
              rules={[...rules.fileRequired]}
              initialValue={renderFileListUrlWithName(
                record?.loaiATemplate?.[0]?.url ?? '',
                record?.loaiATemplate?.[0]?.filename,
              )}
            >
              <Upload
                otherProps={{
                  accept: 'application/pdf, .doc, .docx',
                  multiple: false,
                  showUploadList: { showDownloadIcon: false },
                }}
                limit={1}
              />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              name="loaiBTemplateId"
              label="Mẫu đề tài B"
              rules={[...rules.fileRequired]}
              initialValue={renderFileListUrlWithName(
                record?.loaiBTemplate?.[0]?.url ?? '',
                record?.loaiBTemplate?.[0]?.filename,
              )}
            >
              <Upload
                otherProps={{
                  accept: 'application/pdf, .doc, .docx',
                  multiple: false,
                  showUploadList: { showDownloadIcon: false },
                }}
                limit={1}
              />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              name="loaiCTemplateId"
              label="Mẫu đề tài C"
              rules={[...rules.fileRequired]}
              initialValue={renderFileListUrlWithName(
                record?.loaiCTemplate?.[0]?.url ?? '',
                record?.loaiCTemplate?.[0]?.filename,
              )}
            >
              <Upload
                otherProps={{
                  accept: 'application/pdf, .doc, .docx',
                  multiple: false,
                  showUploadList: { showDownloadIcon: false },
                }}
                limit={1}
              />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              name="loaiDTemplateId"
              label="Mẫu đề tài D"
              rules={[...rules.fileRequired]}
              initialValue={renderFileListUrlWithName(
                record?.loaiDTemplate?.[0]?.url ?? '',
                record?.loaiDTemplate?.[0]?.filename,
              )}
            >
              <Upload
                otherProps={{
                  accept: 'application/pdf, .doc, .docx',
                  multiple: false,
                  showUploadList: { showDownloadIcon: false },
                }}
                limit={1}
              />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              name="mauNhanXetHoiDong"
              label="Mẫu nhận xét hội đồng"
              rules={[...rules.fileRequired]}
              initialValue={renderFileListUrlWithName(
                record?.mauNhanXetHoiDong ?? '',
                'mau_nhan_xet_hoi_dong',
              )}
            >
              <Upload
                otherProps={{
                  accept: 'application/pdf, .doc, .docx',
                  multiple: false,
                  showUploadList: { showDownloadIcon: false },
                }}
                limit={1}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {'Lưu'}
          </Button>
          <Button
            onClick={() => {
              setVisibleForm(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormDotDangKy;

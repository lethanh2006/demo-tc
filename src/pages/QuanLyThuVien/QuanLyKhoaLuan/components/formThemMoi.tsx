import Upload from '@/components/Upload/UploadMultiFile';
import { QUAN_LY_THU_VIEN } from '@/pages/QuanLyThuVien/Enum';
import {
  createLuanVan,
  createLuanVanAdmin,
  editLuanVanSinhVien,
  editLuanVanVaNop,
  getProfileWithMaDinhDanh,
} from '@/services/QuanLyThuVien/quanlythuvien';
import rules from '@/utils/rules';
import { includes, renderFileListUrlWithName, toRegex } from '@/utils/utils';
import { useAccess } from '@@/plugin-access/access';
import { QuestionCircleOutlined } from '@ant-design/icons/lib/icons';
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  message,
  Progress,
  Row,
  Select,
  Spin,
  Tooltip,
} from 'antd';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useModel } from 'umi';
import { buildUpLoadFile, clearAllInterval, countProcess } from '../../Until';
const FormThemMoi = () => {
  const { getLuanVanModel, setVisibleForm, edit, record, getLuanVanSinhVienModel } =
    useModel('quanlyluanvan');
  const { dataAllDot, dataAllChuyenNganh, getSettingLuuChieu } = useModel('quanlydot');
  const access = useAccess();
  const [form] = Form.useForm();
  const { initialState } = useModel('@@initialState');
  const [formSubmitting, setFormSubmitting] = useState<boolean>(false);
  const curentUser = initialState?.currentUser;
  const [processPercent, setProcessPercent] = useState<number>(0);
  const loadingProcess = (
    <div
      style={{ height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
    >
      <Progress type="circle" percent={processPercent} strokeColor={'#007EB9'} />
    </div>
  );
  const {
    danhSachNguoiDungCuThe,
    setConditionNguoiDungCuThe,
    conditionNguoiDungCuThe,
    loading: loadingUser,
  } = useModel('user');
  // const buildUpLoadFile = async (
  //   values: any,
  //   name: string,
  //   name2: string,
  //   exportPdf: '0' | '1',
  // ) => {
  //   if (values?.[name]?.fileList?.[0]?.originFileObj) {
  //     const response = await uploadFileAndExportPdf({
  //       file: values?.[name]?.fileList?.[0]?.originFileObj,
  //       filename: values?.[name]?.fileList?.[0]?.name?.split('.')?.[0] ?? 'fileName',
  //       public: true,
  //       exportPdf: exportPdf,
  //     });
  //     // return {
  //     //   ...response?.data?.data?.urlPdf,
  //     //   _id: response?.data?.data?.file?.id,
  //     // };
  //     return response?.data?.data?.urlPdf;
  //   } else return values?.[name]?.fileList?.[0]?.url ? record?.[name2] : {};
  // };
  const handleGetProfile = async (maDinhDanh: string) => {
    try {
      const res = await getProfileWithMaDinhDanh(maDinhDanh);
      console.log('res', res);
    } catch (e) {
      console.log(e);
    }
  };
  const handleSubmit = async (val: any) => {
    if (formSubmitting) return;
    countProcess(processPercent, false, (num) => {
      setProcessPercent(num);
    });
    setFormSubmitting(true);
    const value = { ...val };
    value.loai = QUAN_LY_THU_VIEN.KHOA_LUAN;
    value.urlTaiLieu = await buildUpLoadFile(
      record,
      val,
      'urlTaiLieu1',
      'urlTaiLieu',
      '1',
      QUAN_LY_THU_VIEN.KHOA_LUAN,
      val?.maDinhDanh ?? 'file',
    );
    value.urlTomTat = await buildUpLoadFile(
      record,
      val,
      'urlTomTat1',
      'urlTomTat',
      '1',
      QUAN_LY_THU_VIEN.KHOA_LUAN,
      val?.maDinhDanh ?? 'file',
    );
    value.urlTaiLieuMinhChung = await buildUpLoadFile(
      record,
      val,
      'urlTaiLieuMinhChung1',
      'urlTaiLieuMinhChung',
      '0',
      QUAN_LY_THU_VIEN.KHOA_LUAN,
      val?.maDinhDanh ?? 'file',
    );
    value.thoiGianNop = moment(val.thoiGianNopKhoaLuan).toISOString();
    value.ngaySinh = moment(val.ngaySinh).toISOString();
    delete value.urlTaiLieu1;
    delete value.urlTomTat1;
    delete value.urlTaiLieuMinhChung1;
    delete value.thoiGianNopKhoaLuan;
    if (edit) {
      if (!access?.sinhVien) {
        try {
          const res = await editLuanVanVaNop(record?._id ?? '', value);
          if (res) {
            message.success('Sửa Khoá luận/Đồ án thành công');
            clearAllInterval();
            setProcessPercent(0);
            getLuanVanModel(QUAN_LY_THU_VIEN.KHOA_LUAN);
            getSettingLuuChieu(QUAN_LY_THU_VIEN.SO_LUU_CHIEU_KHOA_LUAN);
            setVisibleForm(false);
          }
        } catch (e) {
          console.log(e);
        }
      } else {
        try {
          const res = await editLuanVanSinhVien(record?._id ?? '', value);
          if (res) {
            message.success('Sửa Khoá luận/Đồ án thành công');
            clearAllInterval();
            setProcessPercent(0);

            getLuanVanSinhVienModel(QUAN_LY_THU_VIEN.KHOA_LUAN);
            setVisibleForm(false);
          }
        } catch (e) {
          console.log(e);
        }
      }
    } else {
      try {
        if (!access.sinhVien) {
          const res = await createLuanVanAdmin(value);
          if (res) {
            message.success('Tạo Khoá luận/Đồ án thành công');
            clearAllInterval();
            setProcessPercent(0);
            getLuanVanModel(QUAN_LY_THU_VIEN.KHOA_LUAN);
            setVisibleForm(false);
          }
        } else {
          const res = await createLuanVan(value);
          if (res) {
            message.success('Tạo Khoá luận/Đồ án thành công');
            clearAllInterval();
            setProcessPercent(0);
            getLuanVanSinhVienModel(QUAN_LY_THU_VIEN.KHOA_LUAN);
            setVisibleForm(false);
          }
        }
      } catch (e) {
        console.log(e);
      }
    }
    setTimeout(() => {
      setFormSubmitting(false);
    }, 2000);
  };
  const onChangeDate = (val: any) => {
    console.log('va', val);
  };

  const debouncedSearchUser = _.debounce((value) => {
    setConditionNguoiDungCuThe({
      ...conditionNguoiDungCuThe,
      select: { odooInfo: 0 },
      code: toRegex(value),
    });
  }, 800);
  useEffect(() => {
    if (edit) {
      setConditionNguoiDungCuThe({
        ...conditionNguoiDungCuThe,
        select: { odooInfo: 0 },
        code: toRegex(record?.maDinhDanh),
      });
    }
  }, [edit]);
  const handleSelectChuyenNganh = (val: any) => {
    const obj = dataAllChuyenNganh.find((value: { ma_chuyen_nganh: any }) => {
      return value.ma_chuyen_nganh === val;
    });
    if (obj) {
      form.setFieldsValue({
        maChuyenNganh: obj?.ma_chuyen_nganh,
        chuyenNganh: obj?.ten_chuyen_nganh,
      });
    }
  };
  const label = (
    <>
      <span style={{ marginRight: '8px' }}>Học vị</span>
      <Tooltip title="Đối với sinh viên học vị là tú tài">
        <QuestionCircleOutlined />
      </Tooltip>
    </>
  );
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Spin spinning={formSubmitting} indicator={loadingProcess}>
        <Form
          onFinish={handleSubmit}
          form={form}
          initialValues={
            edit
              ? {
                  ...record,
                  idDot: record?.idDot?._id,
                  ngaySinh: record?.ngaySinh ? moment(record?.ngaySinh) : undefined,
                }
              : undefined
          }
          layout={'vertical'}
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                label={'Tên Khoá luận/Đồ án'}
                name={'ten'}
                rules={[...rules.required, ...rules.text]}
              >
                {/*<Input />*/}
                <Input.TextArea
                  disabled={edit}
                  // onChange={(e) => onChangeDapAn(e, cauHoi, indexCauHoi)}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label={'Thời gian nộp'}
                name={'thoiGianNopKhoaLuan'}
                rules={[...rules.required]}
                initialValue={moment(record?.thoiGianNop)}
              >
                <DatePicker
                  format={'DD/MM/YYYY'}
                  style={{ width: '100%' }}
                  onChange={onChangeDate}
                  disabledDate={(cur) => moment(cur).isAfter(moment())}
                  disabled={access?.sinhVien || edit}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label={'Người hướng dẫn'}
                name={'nguoiHuongDan'}
                rules={[...rules.required, ...rules.text, ...rules.length(200)]}
              >
                <Input style={{ width: '100%' }} disabled={true} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label={'Đợt'}
                name={'idDot'}
                rules={[]}
                initialValue={access.sinhVien ? dataAllDot?.[0]._id : undefined}
              >
                <Select
                  style={{ width: '100%' }}
                  onChange={(val: any) => {
                    const obj = dataAllDot.find((item: { _id: any }) => {
                      return item._id === val;
                    });
                    console.log(obj);
                    form.setFieldsValue({
                      loai: obj?.loai,
                    });
                  }}
                  disabled={edit}
                  options={dataAllDot?.map((val: { _id: any; tenDot: any }) => {
                    return {
                      value: val?._id,
                      label: val?.tenDot,
                    };
                  })}
                />
              </Form.Item>
            </Col>
            {/*{!access?.sinhVien && (*/}
            {/*  <Col span={8}>*/}
            {/*    <Form.Item*/}
            {/*      label={'Số lưu chiểu'}*/}
            {/*      name={'soLuuChieu'}*/}
            {/*      rules={[...rules.required, ...rules.text, ...rules.length(20)]}*/}
            {/*    >*/}
            {/*      <Input*/}
            {/*        style={{ width: '100%' }}*/}
            {/*        disabled={edit && record?.trangThai === 'Đã duyệt'}*/}
            {/*      />*/}
            {/*    </Form.Item>*/}
            {/*  </Col>*/}
            {/*)}*/}
            {access?.sinhVien && (
              <Col span={8}>
                <Form.Item
                  label={'Mã học viên'}
                  name={'maDinhDanh'}
                  rules={[...rules.required]}
                  initialValue={access?.sinhVien ? curentUser?.ma_dinh_danh : undefined}
                >
                  <Input style={{ width: '100%' }} disabled={access.sinhVien || edit} />
                </Form.Item>
              </Col>
            )}
            <Col span={8}>
              {access?.sinhVien ? (
                <Form.Item
                  label={'Họ và tên tác giả'}
                  name={'hoTenTacGia'}
                  rules={[...rules.required]}
                  initialValue={access?.sinhVien ? curentUser?.name : undefined}
                >
                  <Input style={{ width: '100%' }} disabled={access.sinhVien} />
                </Form.Item>
              ) : (
                <Form.Item label={'Mã học viên'} name={'maDinhDanh'} rules={[...rules.required]}>
                  <Select
                    disabled={edit}
                    style={{ width: '100%' }}
                    onSearch={(value) => {
                      debouncedSearchUser(value);
                    }}
                    onChange={(val) => {
                      handleGetProfile(val);
                      // const user = danhSachNguoiDungCuThe.find((item) => item.code === val);
                      // form.setFieldsValue({
                      //   ngayNamSinh: user?.dob ? moment(user?.dob) : undefined,
                      //   hoTenTacGia: user?.name ? user?.name : undefined,
                      // });
                    }}
                    showSearch
                    allowClear
                    // mode="tags"
                    placeholder="Tìm kiếm theo Mã học viên"
                    notFoundContent={loadingUser ? <Spin spinning={true} /> : undefined}
                    // maxTagCount={8}
                    filterOption={(value, option) => includes(option?.props.children, value)}
                  >
                    {danhSachNguoiDungCuThe.map((item) => (
                      <Select.Option key={item?.code} value={item?.code}>
                        {item?.code} - {item?.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}
            </Col>
            {edit && record && (
              <Col span={8}>
                <Form.Item label={'Họ và tên'} name={'hoTenTacGia'} rules={[]}>
                  <Input style={{ width: '100%' }} disabled={true} />
                </Form.Item>
              </Col>
            )}
            <Col span={8}>
              <Form.Item
                label={'Ngày sinh'}
                name={'ngaySinh'}
                rules={[]}
                initialValue={
                  record?.ngaySinh
                    ? moment(record?.ngaySinh)
                    : access?.sinhVien
                    ? moment(curentUser?.ngay_sinh)
                    : undefined
                }
              >
                <DatePicker
                  style={{ width: '100%' }}
                  disabled={access.sinhVien || edit}
                  format={'DD/MM/YYYY'}
                  disabledDate={(cur) => moment(cur).isAfter(moment())}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label={'Số điện thoại'}
                name={'soDienThoai'}
                rules={[...rules.text, ...rules.soDienThoai]}
                initialValue={access?.sinhVien ? curentUser?.so_dien_thoai ?? '' : undefined}
              >
                <Input style={{ width: '100%' }} disabled={access.sinhVien || edit} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label={'Chức danh'}
                name={'chucDanh'}
                rules={[...rules.text, ...rules.length(100)]}
              >
                <Input placeholder="Chức danh" disabled={edit} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label={'Nơi công tác'}
                name={'noiCongTac'}
                rules={[...rules.text, ...rules.length(100)]}
              >
                <Input placeholder="Nơi công tác" disabled={edit} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label={label} name={'hocVi'} rules={[]} initialValue={'Cử nhân'}>
                <Select
                  disabled={edit}
                  style={{ width: '100%' }}
                  // onChange={handleChange}
                  options={[
                    {
                      value: 'Cử nhân',
                      label: 'Cử nhân',
                    },
                    {
                      value: 'Kỹ sư',
                      label: 'Kỹ sư',
                    },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label={'Chuyên ngành'} name={'chuyenNganh'}>
                <Select
                  disabled={edit}
                  style={{ width: '100%' }}
                  onChange={handleSelectChuyenNganh}
                  options={dataAllChuyenNganh?.map(
                    (val: { ma_chuyen_nganh: any; ten_chuyen_nganh: any }) => {
                      return {
                        value: val.ma_chuyen_nganh,
                        label: val.ten_chuyen_nganh,
                      };
                    },
                  )}
                />
              </Form.Item>
            </Col>{' '}
            <Col span={8}>
              <Form.Item label={'Mã chuyên ngành'} name={'maChuyenNganh'}>
                <Input disabled={true} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                // extra={<div>Tối đa 5 file, dung lượng mỗi file không quá 25Mb.</div>}
                initialValue={
                  record?.urlTaiLieu
                    ? renderFileListUrlWithName(record?.urlTaiLieuView, 'tai_lieu_toan_bo')
                    : { fileList: [] }
                }
                rules={[...rules.required, ...rules.fileRequired]}
                name="urlTaiLieu1"
                label={'Tài liệu toàn bộ đề tài (docx)'}
              >
                <Upload
                  otherProps={{
                    maxCount: 1,
                    accept: '.docx',
                    multiple: false,
                    showUploadList: { showDownloadIcon: false },
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                // extra={<div>Tối đa 5 file, dung lượng mỗi file không quá 25Mb.</div>}
                initialValue={
                  record?.urlTomTat
                    ? renderFileListUrlWithName(record?.urlTomTatView, 'tai_lieu_tom_tat')
                    : { fileList: [] }
                }
                rules={[...rules.required, ...rules.fileRequired]}
                name="urlTomTat1"
                label={'Tài liệu tóm tắt đề tài (docx)'}
              >
                <Upload
                  otherProps={{
                    maxCount: 1,
                    accept: '.docx',
                    multiple: false,
                    showUploadList: { showDownloadIcon: false },
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                // extra={<div>Tối đa 5 file, dung lượng mỗi file không quá 8Mb.</div>}
                initialValue={
                  record?.urlTaiLieuMinhChung
                    ? renderFileListUrlWithName(
                        record?.urlTaiLieuMinhChungView,
                        'tai_lieu_minh_chung',
                      )
                    : { fileList: [] }
                }
                // rules={[...rules.fileName]}
                rules={[...rules.required, ...rules.fileRequired]}
                name="urlTaiLieuMinhChung1"
                label="Tài liệu minh chứng đề tài (pdf)"
              >
                <Upload
                  otherProps={{
                    maxCount: 1,
                    accept: '.pdf',
                    multiple: false,
                    showUploadList: { showDownloadIcon: false },
                  }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item style={{ textAlign: 'center' }}>
            <Button
              style={{ margin: '0 auto' }}
              type={'primary'}
              htmlType={'submit'}
              loading={formSubmitting}
            >
              {edit ? 'Chỉnh sửa' : 'Thêm mới'}
            </Button>
          </Form.Item>
        </Form>
      </Spin>
    </Card>
  );
};
export default FormThemMoi;

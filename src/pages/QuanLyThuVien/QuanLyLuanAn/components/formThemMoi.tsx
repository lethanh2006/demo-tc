import Upload from '@/components/Upload/UploadMultiFile';
import { QUAN_LY_THU_VIEN } from '@/pages/QuanLyThuVien/Enum';
import {
  createLuanAn,
  createLuanAnAdmin,
  editLuanAn,
  editLuanAnSinhVien,
  editLuanAnVaNop,
  getProfileWithMaDinhDanh,
} from '@/services/QuanLyThuVien/quanlythuvien';
import { uploadFileAndExportPdf } from '@/services/uploadFile';
import rules from '@/utils/rules';
import { includes, renderFileListUrlWithName, toRegex } from '@/utils/utils';
import { Access, useAccess } from '@@/plugin-access/access';
import {
  Button,
  Card,
  Checkbox,
  Col,
  DatePicker,
  Form,
  Input,
  message,
  Progress,
  Row,
  Select,
  Spin,
} from 'antd';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useModel } from 'umi';
import { buildUpLoadFile, clearAllInterval, countProcess } from '@/pages/QuanLyThuVien/Until';
const FormThemMoi = () => {
  const { getLuanAnModel, setVisibleForm, edit, record, getLuanAnSinhVienModel } =
    useModel('quanlyluanan');
  const [loadingForm, setLoadingForm] = useState<boolean>(false);
  const { dataAllDot, dataAllChuyenNganh, getSettingLuuChieu } = useModel('quanlydot');
  const [dataUser, setDataUser] = useState<any>();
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
  // const buildUpLoadFile = async (
  //   values: any,
  //   name: string,
  //   name2: string,
  //   exportPdf: '0' | '1',
  //   loai: string,
  //   maDinhDanh: string,
  // ) => {
  //   if (values?.[name]?.fileList?.[0]?.originFileObj) {
  //     const response = await uploadFileAndExportPdf({
  //       file: values?.[name]?.fileList?.[0]?.originFileObj,
  //       filename: maDinhDanh,
  //       public: true,
  //       exportPdf: exportPdf,
  //       loai: loai,
  //     });
  //     // return {
  //     //   ...response?.data?.data?.urlPdf,
  //     //   _id: response?.data?.data?.file?.id,
  //     // };
  //     return response?.data?.data?.urlPdf;
  //   } else return values?.[name]?.fileList?.[0]?.url ? record?.[name2] : undefined;
  // };
  const handleGetProfile = async (maDinhDanh: string) => {
    try {
      const res = await getProfileWithMaDinhDanh(maDinhDanh);
      const profile = res?.data?.data?.[0] ?? {};
      setDataUser(profile);
      form.setFieldsValue({
        hoTenTacGia: `${profile?.ho_dem} ${profile?.ten}`,
        ngaySinh: profile?.ngay_sinh ? moment(profile.ngay_sinh) : undefined,
        soDienThoai:
          profile?.so_dien_thoai && profile.so_dien_thoai !== 'false'
            ? profile.so_dien_thoai
            : undefined,
        chuyenNganh: profile?.chuyen_nganh,
        maChuyenNganh: profile?.ma_chuyen_nganh,
        hocVi: profile?.sdh_hoc_vi
          ? profile?.sdh_hoc_vi
            ? profile?.sdh_hoc_vi
            : 'Tiến sĩ'
          : 'Tiến sĩ',
        chucDanh: profile?.sdh_chuc_danh
          ? profile?.sdh_chuc_danh
            ? profile?.sdh_chuc_danh
            : undefined
          : undefined,
        noiCongTac: profile?.sdh_noi_cong_tac
          ? profile?.sdh_chuc_danh
            ? profile?.sdh_noi_cong_tac
            : undefined
          : undefined,
      });
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (access.sinhVien && curentUser?.ma_dinh_danh) handleGetProfile(curentUser?.ma_dinh_danh);
  }, [curentUser?.ma_dinh_danh]);

  const handleSubmit = async (val: any) => {
    if (formSubmitting) return;
    console.log('val', val);
    if (access?.sinhVien && !val?.commit) {
      message.warn('Vui lòng xác nhận quy định');
      return;
    }
    countProcess(processPercent, false, (num) => {
      setProcessPercent(num);
    });
    setFormSubmitting(true);
    const value = { ...val };
    value.loai = QUAN_LY_THU_VIEN.LUAN_AN;
    value.urlTaiLieu = await buildUpLoadFile(
      record,
      val,
      'urlTaiLieu1',
      'urlTaiLieu',
      '1',
      QUAN_LY_THU_VIEN.LUAN_AN,
      val?.maDinhDanh ?? 'file',
    );
    value.urlTomTat = await buildUpLoadFile(
      record,
      val,
      'urlTomTat1',
      'urlTomTat',
      '1',
      QUAN_LY_THU_VIEN.LUAN_AN,
      val?.maDinhDanh ?? 'file',
    );
    value.urlTaiLieuMinhChung = await buildUpLoadFile(
      record,
      val,
      'urlTaiLieuMinhChung1',
      'urlTaiLieuMinhChung',
      '0',
      QUAN_LY_THU_VIEN.LUAN_AN,
      val?.maDinhDanh ?? 'file',
    );
    value.thoiGianNop = moment(val.thoiGianNopLuanAn).toISOString();
    value.ngaySinh = moment(val.ngaySinh).toISOString();
    delete value.urlTaiLieu1;
    delete value.urlTomTat1;
    delete value.urlTaiLieuMinhChung1;
    value.ten = val.ten?.trim();
    value.chucDanh = val.chucDanh?.trim();
    console.log(value);
    if (edit) {
      if (!access?.sinhVien) {
        try {
          const res = await editLuanAn(record?._id ?? '', value);
          if (res) {
            message.success('Sửa luận án thành công');
            clearAllInterval();
            setProcessPercent(0);
            getLuanAnModel();
            getSettingLuuChieu(QUAN_LY_THU_VIEN.SO_LUU_CHIEU_LUAN_AN);
            setVisibleForm(false);
          }
        } catch (e) {
          console.log(e);
        }
      } else {
        try {
          const res = await editLuanAnSinhVien(record?._id ?? '', value);
          if (res) {
            message.success('Sửa luận án thành công');
            clearAllInterval();
            setProcessPercent(0);
            getLuanAnSinhVienModel();
            setVisibleForm(false);
          }
        } catch (e) {
          console.log(e);
        }
      }
    } else {
      if (!access?.sinhVien) {
        try {
          value.trangThai = 'Đã duyệt';
          const res = await createLuanAnAdmin(value);
          if (res) {
            message.success('Tạo luận án thành công');
            clearAllInterval();
            setProcessPercent(0);
            getLuanAnModel();
            setVisibleForm(false);
            getSettingLuuChieu(QUAN_LY_THU_VIEN.SO_LUU_CHIEU_LUAN_AN);
          }
        } catch (e) {
          console.log(e);
        }
      } else {
        try {
          const res = await createLuanAn(value);
          if (res) {
            message.success('Tạo luận án thành công');
            clearAllInterval();
            setProcessPercent(0);
            getLuanAnSinhVienModel();
            setVisibleForm(false);
          }
        } catch (e) {
          console.log(e);
        }
      }
    }
    setTimeout(() => {
      setFormSubmitting(false);
    }, 2000);
    return true;
  };
  const onChangeDate = (val: any) => {
    console.log('va', val);
  };
  const {
    danhSachNguoiDungCuThe,
    setConditionNguoiDungCuThe,
    conditionNguoiDungCuThe,
    loading: loadingUser,
  } = useModel('user');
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
    console.log('obj', obj);
    if (obj) {
      form.setFieldsValue({
        maChuyenNganh: obj?.ma_chuyen_nganh,
        chuyenNganh: obj?.ten_chuyen_nganh,
      });
    }
  };
  const titleSV = (
    <>
      {edit ? (
        'Chỉnh sửa'
      ) : access?.sinhVien ? (
        <>
          Thêm mới{' '}
          <span style={{ color: '#007EB9' }}>
            {' '}
            (Đối với luận án phải đến thư viện nộp bản cứng)
          </span>
        </>
      ) : (
        'Thêm mới'
      )}
    </>
  );
  return (
    <Card title={titleSV}>
      <Spin spinning={formSubmitting} indicator={loadingProcess}>
        <Form
          onFinish={handleSubmit}
          form={form}
          initialValues={
            edit
              ? { ...record, ngaySinh: record?.ngaySinh ? moment(record?.ngaySinh) : undefined }
              : undefined
          }
          layout={'vertical'}
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                label={'Tên đề tài'}
                name={'ten'}
                rules={[...rules.required, ...rules.text]}
              >
                <Input.TextArea
                  placeholder="Tên đề tài"
                  style={{ width: '100%' }}
                  disabled={edit}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label={'Người hướng dẫn'}
                name={'nguoiHuongDan'}
                rules={[...rules.required, ...rules.text, ...rules.length(200)]}
              >
                <Input placeholder="Nhập họ tên người hướng dẫn" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label={'Thời gian nộp'}
                name={'thoiGianNopLuanAn'}
                rules={[...rules.required]}
                initialValue={moment(record?.thoiGianNop)}
              >
                <DatePicker
                  placeholder="Thời gian nộp"
                  style={{ width: '100%' }}
                  onChange={onChangeDate}
                  disabledDate={(cur) => moment(cur).isAfter(moment())}
                  disabled={access?.sinhVien || edit}
                  format={'DD/MM/YYYY'}
                />
              </Form.Item>
            </Col>
            {/*<Col span={8}>*/}
            {/*  <Form.Item label={'Mã đợt'} name={'idDot'} rules={[...rules.required]}>*/}
            {/*    <Select*/}
            {/*      style={{ width: '100%' }}*/}
            {/*      onChange={(val: any) => {*/}
            {/*        const obj = dataAllDot.find((item: { _id: any }) => {*/}
            {/*          return item._id === val;*/}
            {/*        });*/}
            {/*        form.setFieldsValue({*/}
            {/*          soLuuChieu: obj.maLuuChieu,*/}
            {/*        });*/}
            {/*      }}*/}
            {/*      options={dataAllDot?.map((val: { _id: any; tenDot: any }) => {*/}
            {/*        return {*/}
            {/*          value: val?._id,*/}
            {/*          label: val?.tenDot,*/}
            {/*        };*/}
            {/*      })}*/}
            {/*    />*/}
            {/*  </Form.Item>*/}
            {/*</Col>*/}

            {/*{!access?.sinhVien && (*/}
            {/*  <Col span={8}>*/}
            {/*    <Form.Item*/}
            {/*      label={'Số lưu chiểu'}*/}
            {/*      name={'soLuuChieu'}*/}
            {/*      rules={[...rules.required, ...rules.text, ...rules.length(20)]}*/}
            {/*    >*/}
            {/*      <Input style={{ width: '100%' }} disabled={edit&&record?.trangThai==='Đã duyệt'} />*/}
            {/*    </Form.Item>*/}
            {/*  </Col>*/}
            {/*)}*/}

            <Col span={12}>
              {access?.sinhVien ? (
                <Form.Item
                  label={'Họ và tên tác giả'}
                  name={'hoTenTacGia'}
                  rules={[...rules.required]}
                  initialValue={access?.sinhVien ? curentUser?.name : undefined}
                >
                  <Input
                    placeholder="Họ và tên tác giả"
                    style={{ width: '100%' }}
                    disabled={access.sinhVien}
                  />
                </Form.Item>
              ) : (
                <Form.Item label={'Mã học viên'} name={'maDinhDanh'} rules={[...rules.required]}>
                  <Select
                    style={{ width: '100%' }}
                    onSearch={(value) => {
                      debouncedSearchUser(value);
                    }}
                    disabled={edit}
                    onChange={(val) => {
                      if (val) {
                        handleGetProfile(val);
                      }
                    }}
                    showSearch
                    placeholder="Tìm kiếm theo Mã học viên"
                    notFoundContent={loadingUser ? <Spin spinning={true} /> : undefined}
                    filterOption={(value, option) => includes(option?.props.children, value)}
                  >
                    {danhSachNguoiDungCuThe
                      .filter((item) => item.role === 'sinh_vien')
                      .map((item) => (
                        <Select.Option key={item?.code} value={item?.code}>
                          {item?.code} - {item?.name}
                        </Select.Option>
                      ))}
                  </Select>
                </Form.Item>
              )}
            </Col>
            <Col span={12}>
              <Form.Item
                label={'Ngày sinh'}
                name={'ngaySinh'}
                initialValue={
                  record?.ngaySinh
                    ? moment(record?.ngaySinh)
                    : access?.sinhVien
                    ? moment(curentUser?.ngay_sinh)
                    : undefined
                }
              >
                <DatePicker
                  placeholder="Ngày sinh"
                  style={{ width: '100%' }}
                  disabled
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
                <Input placeholder="Số điện thoại" style={{ width: '100%' }} disabled />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label={'Chức danh'} name={'chucDanh'} rules={[]}>
                <Input placeholder="Chức danh" style={{ width: '100%' }} disabled={true} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label={'Nơi công tác'} name={'noiCongTac'} rules={[]}>
                <Input placeholder="Nơi công tác" disabled={true} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label={'Học vị'} name={'hocVi'} initialValue={'Tiến sĩ'}>
                <Select
                  placeholder="Học vị"
                  disabled
                  style={{ width: '100%' }}
                  // onChange={handleChange}
                  options={[
                    {
                      value: 'Tiến sĩ',
                      label: 'Tiến sĩ',
                    },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label={'Chuyên ngành'} name={'chuyenNganh'}>
                <Select
                  placeholder="Chuyên ngành"
                  disabled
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
            </Col>
            <Col span={8}>
              <Form.Item label={'Mã chuyên ngành'} name={'maChuyenNganh'}>
                <Input placeholder="Mã chuyên ngành" disabled={true} />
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
                // rules={[...rules.fileName]}
                rules={[...rules.fileRequired]}
                name="urlTaiLieu1"
                label="Tài liệu toàn bộ đề tài (docx)"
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
                // rules={[...rules.fileName]}
                rules={[...rules.required, ...rules.fileRequired]}
                name="urlTomTat1"
                label="Tài liệu tóm tắt đề tài (docx)"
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
            {access?.sinhVien && (
              <Col span={24}>
                <Form.Item
                  name="commit"
                  valuePropName="checked"
                  rules={[...rules.required]}
                  initialValue={undefined}
                >
                  <Checkbox style={{ fontStyle: 'italic' }}>
                    Tôi xin cam kết thông tin mà tôi đã khai là đúng sự thật nếu sai tôi xin chịu
                    hoàn toàn trách nhiệm trước nhà trường.
                  </Checkbox>
                </Form.Item>
              </Col>
            )}
            <Col span={24}>
              <Form.Item style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Button type={'primary'} htmlType={'submit'} loading={formSubmitting}>
                    {edit ? 'Chỉnh sửa' : 'Thêm mới'}
                  </Button>
                </div>
              </Form.Item>
            </Col>
            {access?.sinhVien && (
              <Form.Item
                label={'Mã học viên'}
                name={'maDinhDanh'}
                hidden={true}
                rules={[...rules.required]}
                initialValue={access?.sinhVien ? curentUser?.ma_dinh_danh : undefined}
              >
                <Input
                  placeholder="Mã học viên"
                  style={{ width: '100%' }}
                  disabled={access.sinhVien}
                />
              </Form.Item>
            )}
            {edit && record && (
              <Form.Item label={'Họ và tên'} name={'hoTenTacGia'} rules={[]} hidden={true}>
                <Input placeholder="Họ và tên" style={{ width: '100%' }} disabled={true} />
              </Form.Item>
            )}
          </Row>
        </Form>
      </Spin>
    </Card>
  );
};
export default FormThemMoi;

import {
  createDanhSachLuanVan,
  editLuanVan,
  getProfileWithMaDinhDanh,
} from '@/services/QuanLyThuVien/quanlythuvien';
import rules from '@/utils/rules';
import { includes, toRegex } from '@/utils/utils';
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
  Row,
  Select,
  Spin,
  Tooltip,
} from 'antd';
import _ from 'lodash';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import { QUAN_LY_THU_VIEN } from '@/pages/QuanLyThuVien/Enum';
const FormThemMoiDanhSach = () => {
  const { getDanhSachDotModel, setVisibleForm, edit, record, idDot, loai } =
    useModel('danhsachdot');
  const { dataAllChuyenNganh } = useModel('quanlydot');
  const access = useAccess();
  const [form] = Form.useForm();
  const [dataUser, setDataUser] = useState<any>();
  const { initialState } = useModel('@@initialState');
  const [formSubmitting, setFormSubmitting] = useState<boolean>(false);
  console.log('inittt', initialState);
  const curentUser = initialState?.currentUser;
  const {
    danhSachNguoiDungCuThe,
    setConditionNguoiDungCuThe,
    conditionNguoiDungCuThe,
    loading: loadingUser,
  } = useModel('user');
  const handleSubmit = async (val: any) => {
    if (formSubmitting) return;
    setFormSubmitting(true);
    const value = { ...val };
    value.loai = loai;
    value.idDot = idDot;
    // value.urlTaiLieu = await buildUpLoadFile(val, 'urlTaiLieu1', 'urlTaiLieu');
    // value.urlTomTat = await buildUpLoadFile(val, 'urlTomTat1', 'urlTomTat');
    value.trangThai = 'Chưa nộp';
    // value.thoiGianNop = moment(val.thoiGianNopLuanVan).toISOString();
    value.ngaySinh = moment(val.ngaySinh).toISOString();
    delete value.urlTaiLieu1;
    delete value.urlTomTat1;
    console.log(value);
    if (edit) {
      try {
        const res = await editLuanVan(record?._id ?? '', value);
        if (res) {
          message.success('Sửa thành công');
          getDanhSachDotModel(idDot);
          setVisibleForm(false);
        }
      } catch (e) {
        console.log(e);
      }
    } else {
      try {
        const res = await createDanhSachLuanVan(value);
        if (res) {
          message.success('Tạo thành công');

          getDanhSachDotModel(idDot);
          setVisibleForm(false);
        }
      } catch (e) {
        console.log(e);
      }
    }
    setTimeout(() => {
      setFormSubmitting(false);
    }, 2000);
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
            : loai === QUAN_LY_THU_VIEN.LUAN_VAN
            ? 'Thạc sĩ'
            : 'Cử nhân'
          : loai === QUAN_LY_THU_VIEN.LUAN_VAN
          ? 'Thạc sĩ'
          : 'Cử nhân',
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
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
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
              label={`Tên ${loai}`}
              name={'ten'}
              rules={[...rules.required, ...rules.text]}
            >
              <Input.TextArea placeholder={`Tên ${loai}`} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              label={'Người hướng dẫn'}
              name={'nguoiHuongDan'}
              rules={[...rules.required, ...rules.text, ...rules.length(200)]}
            >
              <Input style={{ width: '100%' }} placeholder={'Nhập họ tên người hướng dẫn'} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item label={'Mã học viên'} name={'maDinhDanh'} rules={[...rules.required]}>
              <Select
                style={{ width: '100%' }}
                onSearch={(value) => {
                  debouncedSearchUser(value);
                }}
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
          </Col>
          {edit && record && (
            <Col span={8}>
              <Form.Item label={'Họ và tên'} name={'hoTenTacGia'}>
                <Input style={{ width: '100%' }} disabled={true} />
              </Form.Item>
            </Col>
          )}
          <Col span={8}>
            <Form.Item label={'Ngày sinh'} name={'ngaySinh'}>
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
            <Form.Item
              label={'Chức danh'}
              name={'chucDanh'}
              rules={[...rules.text, ...rules.length(100)]}
            >
              <Input placeholder="Chức danh" disabled={true} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              label={'Nơi công tác'}
              name={'noiCongTac'}
              rules={[...rules.text, ...rules.length(100)]}
            >
              <Input placeholder="Nơi công tác" disabled={true} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              label={label}
              name={'hocVi'}
              initialValue={loai === QUAN_LY_THU_VIEN.LUAN_VAN ? 'Thạc sĩ' : 'Cử nhân'}
            >
              <Select
                disabled
                placeholder={label}
                style={{ width: '100%' }}
                options={[
                  {
                    value: 'Thạc sĩ',
                    label: 'Thạc sĩ',
                  },
                ]}
              />
            </Form.Item>
          </Col>{' '}
          <Col span={8}>
            <Form.Item label={'Chuyên ngành'} name={'chuyenNganh'}>
              <Select
                placeholder="Chuyên ngành"
                style={{ width: '100%' }}
                disabled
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
        </Row>
        <Form.Item style={{ textAlign: 'center' }}>
          <Button type={'primary'} htmlType={'submit'} loading={formSubmitting}>
            {edit ? 'Chỉnh sửa' : 'Thêm mới'}
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};
export default FormThemMoiDanhSach;

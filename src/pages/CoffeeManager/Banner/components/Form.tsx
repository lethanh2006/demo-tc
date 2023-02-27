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
  UploadFile,
  UploadProps,
} from 'antd';
import { useEffect, useState } from 'react';
import rules from '@/utils/rules';
import { includes, renderFileList, toRegex, uploadMultiFile } from '@/utils/utils';
import { useModel } from '@@/plugin-model/useModel';
import _ from 'lodash';
import { RcFile } from 'antd/es/upload';
import { useAccess } from '@@/plugin-access/access';
import Upload from '@/components/Upload/UploadMultiFile';
import { createBanner, updateBanner } from '@/services/BannerPCoffee/bannercoffee';
import moment from 'moment';
import TinyEditor from '@/components/TinyEditor/Tiny';

const FormCreateBanner = () => {
  const access = useAccess();
  const { edit, record, getBannerPCoffee, setVisibleForm,loading } = useModel('bannerpcoffee');
  const [form] = Form.useForm();
  const [nguoiNhan, setNguoiNhan] = useState<string>();
  const [phamVi, setPhamVi] = useState<string>();
  const { danhSach: danhSachDonVi } = useModel('donvi');
  const {
    danhSach: danhSachLopHanhChinh,
    setCondition: setCondLopHanhChinh,
    danhSachHinhThucDaoTao,
  } = useModel('lophanhchinh');
  const { danhSach: danhSachNganh } = useModel('nganh');
  const { danhSachNguoiDungCuThe, setConditionNguoiDungCuThe, conditionNguoiDungCuThe } =
    useModel('user');
  const { danhSach: danhSachLopTinChi, setCondition } = useModel('loptinchi');
  const { danhSach: danhSachKhoaHoc } = useModel('khoahoc');
  const isNguoiDungCuThe = nguoiNhan?.includes('Người dùng cụ thể');
  const debouncedSearchLopTinChi = _.debounce((value) => {
    setCondition({ ten_lop_tin_chi: value });
  }, 800);

  const debouncedSearchLopHanhChinh = _.debounce((value) => {
    setCondLopHanhChinh({ ten_lop_hanh_chinh: value });
  }, 800);

  const debouncedSearchUser = _.debounce((value) => {
    setConditionNguoiDungCuThe({ ...conditionNguoiDungCuThe, code: toRegex(value) });
  }, 800);
  const onFinishForm = async (val: any) => {
    let newVal = { ...val };
    console.log('val', val);
    let arrUrl = await uploadMultiFile(val?.listImagesBanner?.fileList);
    const ngayBatDau = val?.thoiGian?.[0] ?? val.ngayBatDau;
    const ngayKetThuc = val?.thoiGian?.[1] ?? val.ngayKetThuc;
    newVal.thoiGianBatDau = moment(ngayBatDau).startOf('date').toISOString();
    newVal.thoiGianKetThuc = moment(ngayKetThuc).endOf('date').toISOString();

    newVal.listUrlAnhBanner = arrUrl;
    delete newVal.listImagesBanner;
    if (edit) {
      const dataEdit = { ...record, ...newVal };
      const res = await updateBanner(record?._id, dataEdit);
      if (res) {
        message.success('Chỉnh sửa thành công');
        getBannerPCoffee();
        setVisibleForm(false);
      }
    } else {
      const res = await createBanner(newVal);
      if (res) {
        message.success('Thêm mới thành công');
        getBannerPCoffee();
        setVisibleForm(false);
      }
    }
  };
  const handleChangeNguoiNhan = (val: any) => {
    if (val === 'Người dùng cụ thể') {
      form.setFieldsValue({
        lopHanhChinhList: [],
        lopTinChiList: [],
        nganhList: [],
        khoaList: [],
        roles: [],
        donViList: [],
      });
    }
    setNguoiNhan(val);
  };
  useEffect(() => {
    if (edit && record) {
      setNguoiNhan(record?.loaiDoiTuong?.[0]);
    }
  }, [record]);
  return (
    <Card title={edit ? 'Chỉnh sửa banner' : 'Thêm mới banner'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={onFinishForm}
        form={form}
        initialValues={record}
        layout={'vertical'}
      >
        <Form.Item name="tenBanner" label="Tên banner" rules={[...rules.required,...rules.length(1000)]}>
          <Input placeholder={"Tên banner"}></Input>
        </Form.Item>
        <Form.Item
          name="thoiGian"
          label="Thời gian banner"
          // rules={[...rules.required]}
          initialValue={[
            record?.thoiGianBatDau ? moment(record?.thoiGianBatDau) : undefined,
            record?.thoiGianKetThuc ? moment(record?.thoiGianKetThuc) : undefined,
          ]}
        >
          <DatePicker.RangePicker
            format="DD-MM-YYYY"
            style={{ width: '100%' }}
            placeholder={['Thời gian bắt đầu', 'Thời gian kết thúc']}
            // showTime
          />
        </Form.Item>
        {
          <Row gutter={[8, 0]}>
            <Col xs={24} md={12}>
              <Form.Item
                // style={{ marginBottom: 8 }}
                label="Người nhận"
                name="loaiDoiTuong"
                rules={[...rules.required]}
              >
                <Select showSearch onChange={handleChangeNguoiNhan} placeholder="Người nhận">
                  {[
                    'Tất cả',
                    'Vai trò',
                    'Lớp tín chỉ',
                    'Lớp hành chính',
                    'Ngành',
                    'Đơn vị',
                    'Khóa',
                    'Người dùng cụ thể',
                  ].map((item) => (
                    <Select.Option key={item} value={item}>
                      {item}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            {nguoiNhan === 'Vai trò' && (
              <Col xs={24} md={12}>
                <Form.Item
                  style={{ marginBottom: 8 }}
                  // rules={[...rules.required]}
                  name="roles"
                  label={isNguoiDungCuThe ? 'Lọc theo vai trò' : 'Vai trò'}
                  initialValue={record?.roles}
                >
                  <Select
                    onChange={(val: string[]) => {
                      if (!isNguoiDungCuThe) return;
                      setConditionNguoiDungCuThe({
                        ...conditionNguoiDungCuThe,
                        vaiTroList: val?.length > 0 ? val : undefined,
                      });
                    }}
                    mode="multiple"
                    placeholder="Chọn vai trò"
                  >
                    {[
                      { value: 'sinh_vien', name: 'Sinh viên' },
                      { value: 'nhan_vien', name: 'Cán bộ, giảng viên' },
                    ].map((item) => (
                      <Select.Option key={item.value} value={item.value}>
                        {item.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            )}
          </Row>
        }

        {(nguoiNhan === 'Đơn vị' ) && (
          <Form.Item
            style={{ marginBottom: 8 }}
            name="donViList"
            rules={isNguoiDungCuThe ? [] : [...rules.required]}
            label={isNguoiDungCuThe ? 'Lọc theo đơn vị' : 'Đơn vị'}
          >
            <Select
              maxTagCount={8}
              onChange={(val: number[]) => {
                if (!isNguoiDungCuThe) return;
                setConditionNguoiDungCuThe({
                  ...conditionNguoiDungCuThe,
                  donViIds: val.length > 0 ? val?.map((item) => item.toString()) : undefined,
                });
              }}
              showSearch
              filterOption={(value, option) => includes(option?.props.children, value)}
              mode="multiple"
              placeholder="Chọn đơn vị"
            >
              {danhSachDonVi.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.ten_don_vi}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        )}

        {(nguoiNhan === 'Lớp hành chính' ) && (
          <Form.Item
            style={{ marginBottom: 8 }}
            rules={isNguoiDungCuThe ? [] : [...rules.required]}
            name="lopHanhChinhList"
            label={isNguoiDungCuThe ? 'Lọc theo lớp hành chính' : 'Lớp hành chính'}
          >
            <Select
              maxTagCount={8}
              onChange={(val: number[]) => {
                if (!isNguoiDungCuThe) return;
                setConditionNguoiDungCuThe({
                  ...conditionNguoiDungCuThe,
                  lopHanhChinhIds: val.length > 0 ? val?.map((item) => item.toString()) : undefined,
                });
              }}
              filterOption={(value, option) => includes(option?.props.children, value)}
              onSearch={(value) => {
                debouncedSearchLopHanhChinh(value);
              }}
              showSearch
              allowClear
              mode="multiple"
              placeholder="Lớp hành chính"
            >
              {danhSachLopHanhChinh.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.ten_lop_hanh_chinh}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        )}
        {(nguoiNhan === 'Lớp tín chỉ' ) && (
          <Form.Item
            style={{ marginBottom: 8 }}
            rules={isNguoiDungCuThe ? [] : [...rules.required]}
            name="lopTinChiList"
            label={isNguoiDungCuThe ? 'Lọc theo lớp tín chỉ' : 'Lớp tín chỉ'}
          >
            <Select
              maxTagCount={8}
              onChange={(val: number[]) => {
                if (!isNguoiDungCuThe) return;
                setConditionNguoiDungCuThe({
                  ...conditionNguoiDungCuThe,
                  lopTinChiIds: val.length > 0 ? val?.map((item) => item.toString()) : undefined,
                });
              }}
              filterOption={(value, option) => includes(option?.props.children, value)}
              onSearch={(value) => {
                debouncedSearchLopTinChi(value);
              }}
              showSearch
              allowClear
              mode="multiple"
              placeholder="Tìm kiếm theo tên lớp"
            >
              {danhSachLopTinChi.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.ten_lop_tin_chi}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        )}
        {(nguoiNhan === 'Khóa' ) && (
          <Form.Item
            style={{ marginBottom: 8 }}
            rules={isNguoiDungCuThe ? [] : [...rules.required]}
            name="khoaList"
            label={isNguoiDungCuThe ? 'Lọc theo khóa' : 'Khóa'}
          >
            <Select
              maxTagCount={8}
              onChange={(val: number[]) => {
                if (!isNguoiDungCuThe) return;
                setConditionNguoiDungCuThe({
                  ...conditionNguoiDungCuThe,
                  khoaSinhVienIds: val.length > 0 ? val?.map((item) => item.toString()) : undefined,
                });
              }}
              filterOption={(value, option) => includes(option?.props.children, value)}
              showSearch
              allowClear
              mode="multiple"
              placeholder="Chọn khóa"
            >
              {danhSachKhoaHoc?.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.display_name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        )}
        {(nguoiNhan === 'Ngành' ) && (
          <Form.Item
            style={{ marginBottom: 8 }}
            name="nganhList"
            rules={isNguoiDungCuThe ? [] : [...rules.required]}
            label={isNguoiDungCuThe ? 'Lọc theo ngành học' : 'Ngành học'}
          >
            <Select
              maxTagCount={8}
              onChange={(val: number[]) => {
                if (!isNguoiDungCuThe) return;
                setConditionNguoiDungCuThe({
                  ...conditionNguoiDungCuThe,
                  nganhIds: val.length > 0 ? val?.map((item) => item.toString()) : undefined,
                });
              }}
              filterOption={(value, option) => includes(option?.props.children, value)}
              showSearch
              allowClear
              mode="multiple"
              placeholder="Ngành học"
            >
              {danhSachNganh.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.ten_nganh} ({item.ten_nganh_viet_tat})
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        )}

        {nguoiNhan === 'Người dùng cụ thể' && (
          <div style={{ position: 'relative' }}>
            <Form.Item
              style={{ marginBottom: 8, width: '100%' }}
              rules={[...rules.required]}
              name="userCodeList"
              label="Người dùng cụ thể"
            >
              <Select
                onSearch={(value) => {
                  debouncedSearchUser(value);
                }}
                showSearch
                allowClear
                mode="tags"
                placeholder="Tìm kiếm theo mã định danh"
                maxTagCount={8}
                // filterOption={(value, option) => includes(option?.props.children, value)}
              >
                {danhSachNguoiDungCuThe.map((item) => (
                  <Select.Option key={item?.code} value={item?.code}>
                    {item?.code} - {item?.name}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            {/*{renderButtonImportExcel('userCodeList')}*/}
          </div>
        )}
        <Form.Item name="moTa" label="Mô tả"  rules={[...rules.required,...rules.length(1000)]}>
          <Input placeholder={"Mô tả"}/>
        </Form.Item>
        <Form.Item name="chiTiet" label="Chi tiết" initialValue={{ text: record?.chiTiet || '' }}>
          {/*<Input />*/}
          <TinyEditor height={350} />
        </Form.Item>
        <Form.Item
          name="listImagesBanner"
          label="Ảnh (Tối đa 5 ảnh)"
          rules={[...rules.required,...rules.fileLimit(5)]}
          initialValue={renderFileList(record?.listUrlAnhBanner ?? [])}
        >
          {/*<Upload*/}
          {/*  action="https://www.mocky.io/v2/5cc8019d300000980a055e76"*/}
          {/*  listType="picture-card"*/}
          {/*  fileList={fileList}*/}
          {/*  onChange={onChange}*/}
          {/*  onPreview={onPreview}*/}
          {/*>*/}
          {/*  {fileList.length < 5 && '+ Upload'}*/}
          {/*</Upload>*/}
          <Upload
            otherProps={{
              maxCount: 5,
              multiple: true,
              accept: 'image/*',
              showUploadList: { showDownloadIcon: false },
            }}
          />
        </Form.Item>
        <Form.Item>
         <div style={{display:'flex',justifyContent:'center'}}>
           <Button loading={loading} type="primary" htmlType={'submit'}>
             Lưu
           </Button>
         </div>
        </Form.Item>
      </Form>
    </Card>
  );
};
export default FormCreateBanner;

/* eslint-disable no-underscore-dangle */
/* eslint-disable no-param-reassign */
import TinyEditor from '@/components/TinyEditor/Tiny';
import rules from '@/utils/rules';
import { checkFileSize, includes, renderFileList, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row, Select, Modal, message } from 'antd';
import { useState } from 'react';
import { useModel, useAccess } from 'umi';
import _ from 'lodash';
import ImportExcel from '@/components/ImportExcel';
import { TitleFormImport } from '@/utils/constants';
import Upload from '@/components/Upload/UploadMultiFile';
import { sendNotification } from '../../../services/ThongBaoPCoffee/thongbaopcoffee';

const FormThongBaoAdmin = () => {
  const access = useAccess();
  const [form] = Form.useForm();
  const { loading, record, setVisibleForm, getThongBaoAdminModel, edit } =
    useModel('thongbaopcoffee');
  const [nguoiNhan, setNguoiNhan] = useState<string>();
  const [phamVi, setPhamVi] = useState<string>();
  const [visible, setVisible] = useState<boolean>(false);
  const [ImportExcelType] = useState<string>('');
  const [isDisableButton, setIsDisableButton] = useState<boolean>(false);
  const { danhSach: danhSachDonVi } = useModel('donvi');
  const { danhSachHinhThucDaoTao } = useModel('lophanhchinh');
  const [typeSelect, setTypeSelect] = useState<string>('');
  const { setConditionNguoiDungCuThe, conditionNguoiDungCuThe } = useModel('user');
  const { danhSach: danhSachKhoaHoc } = useModel('khoahoc');
  const isNguoiDungCuThe = nguoiNhan?.includes('Người dùng cụ thể');
  const handleData = (newData: any[]) => {
    const oldData = form.getFieldValue(ImportExcelType);
    const data = {};
    data[ImportExcelType] = _.union(
      oldData,
      newData
        ?.filter((item) => item?.[0] !== null && item?.[0] !== undefined)
        ?.map((item: any[]) =>
          typeof item?.[0] === 'string' ? item?.[0]?.trim() ?? '' : item?.[0],
        ),
    );

    form.setFieldsValue(data);
    setVisible(false);
  };

  return (
    <Card title={'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          const newVal = { ...values };
          setIsDisableButton(true);
          if (isNguoiDungCuThe) {
            newVal.lopHanhChinhList = [];
            newVal.lopTinChiList = [];
            newVal.nganhList = [];
            newVal.donViList = [];
            newVal.khoaList = [];
            newVal.roles = [];
          }
          // if (values.imageUrl.fileList?.[0]?.originFileObj) {
          //   const response = await getURLImg({
          //     filename: 'url1',
          //     public: true,
          //     file: values?.imageUrl.fileList?.[0].originFileObj,
          //   });
          //   values.imageUrl = response?.data?.data?.url;
          // } else values.imageUrl = values.imageUrl.fileList?.[0]?.url;
          const checkSize = checkFileSize(newVal?.urlFile?.fileList ?? []);
          if (!checkSize) return;
          const urlFileDinhKem = await uploadMultiFile(newVal?.urlFile?.fileList);

          if (values.selectType === 'ALL') {
            if (values.loaiDoiTuong === 'Đơn vị') {
              newVal.donViList = danhSachDonVi.map((val) => {
                return val.id;
              });
            } else if (values.loaiDoiTuong === 'Khóa') {
              newVal.khoaList = danhSachKhoaHoc.map((val) => {
                return val.id;
              });
            }
          }
          if (values.loaiDoiTuong === 'Đơn vị') {
            newVal.roles = ['nhan_vien'];
          }
          console.log('values', newVal);
          if (edit) console.log('edit');
          // putThongBaoModel(
          //   {
          //     ...values,
          //     urlFile: urlFileDinhKem,
          //     htmlContent: values?.htmlContent?.text,
          //   },
          //   record?._id,
          // );
          else
            sendNotification({
              ...newVal,
              phamVi: 'Tất cả',
              htmlContent: newVal?.htmlContent?.text,
              urlFile: urlFileDinhKem,
            })
              .then(() => {
                message.success('Thêm thông báo thành công');
                getThongBaoAdminModel();
                setVisibleForm(false);
                setIsDisableButton(false);
              })
              .catch(() => {
                setIsDisableButton(false);
                message.warn('Đã có lỗi xảy ra');
              });
        }}
        form={form}
      >
        <Form.Item
          style={{ marginBottom: 8 }}
          name="title"
          label="Tiêu đề"
          initialValue={record?.title}
          rules={[...rules.required, ...rules.text, ...rules.length(100)]}
        >
          <Input placeholder="Tiêu đề" />
        </Form.Item>
        {!edit && (
          <Row gutter={[8, 0]}>
            <Col xs={24} md={24}>
              <Form.Item
                style={{ marginBottom: 8 }}
                label="Người nhận"
                name="loaiDoiTuong"
                rules={[...rules.required]}
              >
                <Select
                  showSearch
                  onChange={(val: string) => {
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
                  }}
                  placeholder="Người nhận"
                >
                  {[
                    { key: 'Tất cả', name: 'Tất cả' },
                    { key: 'Đơn vị', name: 'Cán bộ, giảng viên' },
                    { key: 'Khóa', name: 'Sinh viên' },
                    // 'Giáo viên', 'Sinh viên'
                  ].map((item) => (
                    <Select.Option key={item.key} value={item.key}>
                      {item.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            {/*<Col xs={24} md={12}>*/}
            {/*  <Form.Item*/}
            {/*    style={{ marginBottom: 8 }}*/}
            {/*    // rules={[...rules.required]}*/}
            {/*    name="roles"*/}
            {/*    label={isNguoiDungCuThe ? 'Lọc theo vai trò' : 'Vai trò'}*/}
            {/*    initialValue={record?.roles}*/}
            {/*  >*/}
            {/*    <Select*/}
            {/*      onChange={(val: string[]) => {*/}
            {/*        if (!isNguoiDungCuThe) return;*/}
            {/*        setConditionNguoiDungCuThe({*/}
            {/*          ...conditionNguoiDungCuThe,*/}
            {/*          vaiTroList: val?.length > 0 ? val : undefined,*/}
            {/*        });*/}
            {/*      }}*/}
            {/*      mode="multiple"*/}
            {/*      placeholder="Chọn vai trò"*/}
            {/*    >*/}
            {/*      {[*/}
            {/*        { value: 'sinh_vien', name: 'Sinh viên' },*/}
            {/*        { value: 'nhan_vien', name: 'Cán bộ, giảng viên' },*/}
            {/*      ].map((item) => (*/}
            {/*        <Select.Option key={item.value} value={item.value}>*/}
            {/*          {item.name}*/}
            {/*        </Select.Option>*/}
            {/*      ))}*/}
            {/*    </Select>*/}
            {/*  </Form.Item>*/}
            {/*</Col>*/}
          </Row>
        )}
        {(nguoiNhan === 'Giáo viên' || nguoiNhan === 'Đơn vị' || nguoiNhan === 'Khóa') && !edit && (
          <Form.Item
            name="selectType"
            label={nguoiNhan === 'Đơn vị' ? 'Chọn đơn vị' : 'Chọn khóa'}
            rules={isNguoiDungCuThe ? [] : [...rules.required]}
          >
            <Select
              placeholder={nguoiNhan === 'Đơn vị' ? 'Chọn đơn vị' : 'Chọn khóa'}
              onChange={(val) => {
                setTypeSelect(val);
              }}
            >
              <Select.Option key={1} value={'ALL'}>
                Tất cả
              </Select.Option>
              <Select.Option key={2} value={'MANY'}>
                {nguoiNhan === 'Đơn vị' ? 'Danh sách đơn vị' : 'Danh sách khóa'}
              </Select.Option>
            </Select>
          </Form.Item>
        )}
        {(nguoiNhan === 'Giáo viên' || nguoiNhan === 'Đơn vị') && !edit && typeSelect === 'MANY' && (
          <Form.Item
            style={{ marginBottom: 8 }}
            name="donViList"
            rules={isNguoiDungCuThe ? [] : [...rules.required]}
            label={isNguoiDungCuThe ? 'Lọc theo đơn vị' : 'Danh sách đơn vị'}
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
              placeholder="Danh sách đơn vị"
            >
              {danhSachDonVi.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.ten_don_vi}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        )}
        {(nguoiNhan === 'Sinh viên' || nguoiNhan === 'Khóa') && !edit && typeSelect === 'MANY' && (
          <Form.Item
            style={{ marginBottom: 8 }}
            rules={isNguoiDungCuThe ? [] : [...rules.required]}
            name="khoaList"
            label={isNguoiDungCuThe ? 'Lọc theo khóa' : 'Danh sách khóa'}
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
              placeholder="Danh sách khóa"
            >
              {danhSachKhoaHoc?.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.display_name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        )}
        {access.keToan && !edit && (
          <>
            <Form.Item
              style={{ marginBottom: 8 }}
              // rules={[...rules.required]}
              name="phamVi"
              label="Phạm vi"
              initialValue={'Tất cả'}
              hidden={true}
            >
              <Select onChange={(val: string) => setPhamVi(val)} placeholder="Phạm vi">
                {['Tất cả', 'Hình thức đào tạo'].map((item) => (
                  <Select.Option key={item} value={item}>
                    {item}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            {phamVi === 'Hình thức đào tạo' && (
              <Form.Item
                style={{ marginBottom: 8 }}
                rules={[...rules.required]}
                name="hinhThucDaoTaoId"
                label="Hình thức đào tạo"
              >
                <Select placeholder="Hình thức đào tạo">
                  {danhSachHinhThucDaoTao?.map((item) => (
                    <Select.Option key={item.id} value={item.id}>
                      {item.ten_hinh_thuc_dao_tao}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            )}
          </>
        )}

        <Form.Item
          style={{ marginBottom: 8 }}
          name="description"
          label="Mô tả"
          initialValue={record?.description}
          rules={[...rules.text, ...rules.length(500)]}
        >
          <Input.TextArea rows={2} placeholder="Mô tả" />
        </Form.Item>

        <Form.Item
          name="htmlContent"
          rules={[...rules.textEditor]}
          label="Nội dung"
          initialValue={{ text: record?.htmlContent || '' }}
        >
          <TinyEditor height={350} />
        </Form.Item>
        <Form.Item
          extra={<div>Tối đa 5 file, dung lượng mỗi file không quá 25Mb.</div>}
          initialValue={renderFileList(record?.urlFile ?? [])}
          // rules={[...rules.fileName]}
          name="urlFile"
          label="File đính kèm"
        >
          <Upload
            otherProps={{
              maxCount: 5,
              multiple: true,
              showUploadList: { showDownloadIcon: false },
            }}
          />
        </Form.Item>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button
            disabled={isDisableButton}
            loading={loading}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            Lưu
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
      <Modal
        footer={false}
        visible={visible}
        bodyStyle={{ padding: 0 }}
        onCancel={() => {
          setVisible(false);
        }}
        destroyOnClose
      >
        <ImportExcel
          handleData={handleData}
          title={`Import ${TitleFormImport?.[ImportExcelType] ?? ''}`}
          onCancel={() => {
            setVisible(false);
          }}
        />
      </Modal>
    </Card>
  );
};

export default FormThongBaoAdmin;

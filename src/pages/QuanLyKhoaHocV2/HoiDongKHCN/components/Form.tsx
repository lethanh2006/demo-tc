/* eslint-disable no-param-reassign */
import Upload from '@/components/Upload/UploadMultiFile';
import { ELoaiHoiDongKHCN } from '@/utils/constants';
import rules from '@/utils/rules';
import { renderFileListUrl, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Col, DatePicker, Form, Input, Row, Select } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useAccess, useModel } from 'umi';
import TableCongTacVien from '../../TiepNhanDangKy/components/TableCongTacVien';
import TableDeTai from './CapNhatKetQuaHop/TableDeTai';

const FormHoiDong = () => {
  const [form] = Form.useForm();
  const {
    loading,
    setVisibleForm,
    postModel,
    edit,
    record,
    putModel,
    setDanhSachDeTai,
    setDanhSachThanhVienHoiDong,
    setDanhSachThanhVienThamDu,
    danhSachThanhVienHoiDong,
    danhSachThanhVienThamDu,
    danhSachDeTai,
    loaiHoiDong,
    getModel,
    setLoading,
  } = useModel('hoidongkhcn');

  const access = useAccess();

  const { initialState } = useModel('@@initialState');
  const { getDeTaiNgoaiHoiDongModel, setDanhSach } = useModel('detaikhcn');

  const { record: recordDot, danhSach } = useModel('dotdangkydetaikhoahoc');

  const [idDot, setIdDot] = useState<string>(record?.dotDangKyId || recordDot?._id || '');

  useEffect(() => {
    const loaiDeTai = { $in: access.canBoPhongQLKH ? ['C', 'D'] : ['A', 'B'] };
    if (idDot)
      getDeTaiNgoaiHoiDongModel(
        {
          loaiHoiDongKhcn: loaiHoiDong,
          condition: {
            loaiDeTai: loaiHoiDong === ELoaiHoiDongKHCN.XET_DUYET ? undefined : loaiDeTai,
            idDonVi: access.canBoPhongQLKH
              ? undefined
              : initialState?.currentUser?.don_vi_id?.[0]?.toString(),
          },
        },
        idDot,
      );
  }, [idDot]);

  useEffect(() => {
    return () => {
      setDanhSach([]);
      setDanhSachDeTai([]);
      setDanhSachThanhVienHoiDong([]);
      setDanhSachThanhVienThamDu([]);
    };
  }, []);

  const getData = () => {
    getModel(
      {
        dotDangKyId: recordDot?._id,
        loaiHoiDongKhcn: loaiHoiDong,
      },
      'pageable',
    );
  };

  return (
    <Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'}`}>
      <Form
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          setLoading(true);

          let quyetDinhThanhLapHoiDong;
          try {
            quyetDinhThanhLapHoiDong = await uploadMultiFile(
              values?.quyetDinhThanhLapHoiDong?.fileList,
              false,
              false,
            );
          } catch (err) {
            setLoading(false);
          }
          const payload = {
            ...values,
            quyetDinhThanhLapHoiDong: quyetDinhThanhLapHoiDong?.[0],
            danhSachThanhVien: danhSachThanhVienHoiDong,
            danhSachThanhVienThamGia: danhSachThanhVienThamDu,
            deTaiIds: danhSachDeTai.map((item) => item._id),
            loaiHoiDongKhcn: loaiHoiDong,
          };
          if (edit) putModel(record?._id ?? '', { ...record, ...payload }, getData);
          else postModel(payload, getData);
        }}
        form={form}
      >
        <Row gutter={[12, 0]}>
          <Col sm={12} md={8}>
            <Form.Item
              initialValue={record?.ten}
              name="ten"
              label="Tên hội đồng"
              rules={[...rules.required, ...rules.text, ...rules.length(100)]}
            >
              <Input placeholder="Nhập tên hội đồng" />
            </Form.Item>
          </Col>
          <Col sm={12} md={8}>
            <Form.Item
              name="thoiGianBatDau"
              label="Thời gian bắt đầu"
              rules={[...rules.required]}
              initialValue={edit ? moment(record?.thoiGianBatDau) : undefined}
            >
              <DatePicker
                disabledDate={(cur) => cur && cur <= moment().startOf('day')}
                // disabledTime={(_: any, type) =>
                //   disabledRangeTime(_, type, moment().format('HH'), moment().format('mm'))
                // }
                style={{ width: '100%' }}
                showTime
                format="HH:mm DD/MM/YYYY"
                // placeholder={['Từ', 'đến']}
              />
            </Form.Item>
          </Col>
          <Col sm={12} md={8}>
            <Form.Item
              initialValue={record?.dotDangKyId || recordDot?._id}
              name="dotDangKyId"
              rules={[...rules.required]}
              label="Đợt đăng ký/kế hoạch đề tài"
            >
              <Select
                onChange={(val) => {
                  setIdDot(val);
                }}
                placeholder="Chọn đợt đăng ký"
              >
                {danhSach.map((item) => {
                  return (
                    <Select.Option
                      // title={!isTrongThoiGianDangKy ? 'Ngoài thời gian đăng ký' : item.ten}
                      // disabled={!isTrongThoiGianDangKy}
                      value={item._id}
                      key={item._id}
                    >
                      {item.ten}
                    </Select.Option>
                  );
                })}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <div>Danh sách thành viên hội đồng</div>
        <TableCongTacVien modelName="hoidongkhcn" mode="edit" fieldName="ThanhVienHoiDong" />
        <br />
        <div>Danh sách thành viên tham dự</div>
        <TableCongTacVien modelName="hoidongkhcn" mode="edit" fieldName="ThanhVienThamDu" />
        <br />
        <div>Danh sách đề tài</div>
        <TableDeTai mode="edit" fieldName="DeTai" modelName="hoidongkhcn" />
        <br />
        <Form.Item
          name="quyetDinhThanhLapHoiDong"
          label="Quyết định thành lập hội đồng"
          rules={[...rules.fileRequired]}
          initialValue={renderFileListUrl(record?.quyetDinhThanhLapHoiDong ?? '')}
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
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormHoiDong;

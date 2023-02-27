import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Col, Form, Input, Row, Select } from 'antd';
import _ from 'lodash';
import { useState, useEffect } from 'react';
import { useModel } from 'umi';

const BlockChuTriNhiemVu = (props: {
  record?: DeTaiKHCN.ThanhVienKHCN;
  loaiChuTri: 0 | 1;
  hideSelectLoaiChuTri?: boolean;
}) => {
  const { record } = props;
  const [loaiChuTri, setLoaiChuTri] = useState<0 | 1>(props.loaiChuTri);
  const { danhSach, condition, setCondition, setRecord } = useModel('user');
  const { initialState } = useModel('@@initialState');
  useEffect(() => {
    if (!record) {
      setRecord({
        id: initialState?.currentUser?.user_id?.[0],
        ma_dinh_danh: initialState?.currentUser?.ma_dinh_danh,
        name: initialState?.currentUser?.name,
      } as Login.Profile);
    }
  }, [record?.userId]);

  const debouncedSearchUser = _.debounce((value) => {
    setCondition({ ...condition, ma_dinh_danh_ten: value?.trim() });
  }, 1000);

  const danhSachFinal: any[] = _.uniqBy(
    record?.userId
      ? [
          {
            id: Number(record?.userId),
            ma_dinh_danh: record?.maDinhDanh ?? '',
            name: record?.ten ?? '',
          },
          {
            id: initialState?.currentUser?.user_id?.[0],
            ma_dinh_danh: initialState?.currentUser?.ma_dinh_danh,
            name: initialState?.currentUser?.name,
          },
          ...danhSach,
        ]
      : [
          {
            id: initialState?.currentUser?.user_id?.[0],
            ma_dinh_danh: initialState?.currentUser?.ma_dinh_danh,
            name: initialState?.currentUser?.name,
          },
          ...danhSach,
        ],
    'id',
  );

  return (
    <Row gutter={[10, 0]}>
      {!props?.hideSelectLoaiChuTri && (
        <Col md={8}>
          <Form.Item initialValue={loaiChuTri} name="loaiChuTri">
            <Select
              onChange={(val) => setLoaiChuTri(val)}
              options={[
                { label: 'Đã có trong hệ thống', value: 1 },
                {
                  label: 'Chưa có trong hệ thống',
                  value: 0,
                },
              ]}
            />
          </Form.Item>
        </Col>
      )}
      {loaiChuTri === 1 ? (
        <Col md={props.hideSelectLoaiChuTri ? 24 : 16}>
          <Form.Item
            initialValue={record?.userId || initialState?.currentUser?.user_id?.[0]?.toString()}
            rules={[...rules.required]}
            name={['dangKyKhcn', 'chuTriDeTai', 'userId']}
          >
            <Select
              onSearch={(value) => {
                debouncedSearchUser(value);
              }}
              filterOption={(value, option) => includes(option?.label ?? '', value)}
              showSearch
              onChange={(val) => {
                setRecord(danhSachFinal.find((item) => item.id.toString() === val));
              }}
              placeholder="Chọn chủ trì"
              options={danhSachFinal.map((item) => ({
                value: item.id?.toString(),
                label: `${item.ma_dinh_danh} - ${item.name}`,
              }))}
            />
          </Form.Item>
        </Col>
      ) : (
        <>
          <Col md={16}>
            <Form.Item
              initialValue={record?.ten}
              labelCol={{ span: 24 }}
              name={['dangKyKhcn', 'chuTriDeTai', 'ten']}
              rules={[...rules.required, ...rules.ten]}
            >
              <Input
                prefix={
                  <div>
                    <span style={{ color: '#ff4d4f' }}>*</span> Họ và tên:
                  </div>
                }
                placeholder="Nhập họ và tên"
              />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              initialValue={record?.maDinhDanh}
              name={['dangKyKhcn', 'chuTriDeTai', 'maDinhDanh']}
            >
              <Input prefix="Mã định danh:" placeholder="Nhập mã định danh" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              initialValue={record?.maDonVi}
              name={['dangKyKhcn', 'chuTriDeTai', 'maDonVi']}
            >
              <Input prefix="Mã đơn vị:" placeholder="Nhập mã đơn vị" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              initialValue={record?.tenDonVi}
              name={['dangKyKhcn', 'chuTriDeTai', 'tenDonVi']}
            >
              <Input prefix="Tên đơn vị:" placeholder="Nhập tên đơn vị" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item initialValue={record?.chucVu} name={['dangKyKhcn', 'chuTriDeTai', 'chucVu']}>
              <Input prefix="Chức vụ:" placeholder="Nhập chức vụ" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              initialValue={record?.soDienThoai}
              name={['dangKyKhcn', 'chuTriDeTai', 'soDienThoai']}
            >
              <Input prefix="SĐT:" placeholder="Nhập SĐT" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item initialValue={record?.diaChi} name={['dangKyKhcn', 'chuTriDeTai', 'diaChi']}>
              <Input prefix="Địa chỉ:" placeholder="Nhập địa chỉ công tác" />
            </Form.Item>
          </Col>
        </>
      )}
    </Row>
  );
};

export default BlockChuTriNhiemVu;

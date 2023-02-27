/* eslint-disable no-underscore-dangle */
/* eslint-disable no-param-reassign */
import type { BieuMau } from '@/services/BieuMau/typings';
import { ELoaiCauHoiBieuMau } from '@/utils/constants';
import {
  ArrowDownOutlined,
  ArrowLeftOutlined,
  ArrowUpOutlined,
  CloseCircleOutlined,
  PlusOutlined,
  SaveOutlined,
} from '@ant-design/icons';

import { Button, Card, Form, message, Tooltip } from 'antd';
import _ from 'lodash';
import mm from 'moment-timezone';
import { useModel } from 'umi';
import Block from './Block';
import styles from './block.css';

mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormCauHinhBieuMau = () => {
  const [form] = Form.useForm();
  const { loading, record, edit, putBieuMauModel, addBieuMauModel, setCurrent, setRecord } =
    useModel('bieumau');

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          values.danhSachKhoi = values?.danhSachKhoi?.map((khoi: BieuMau.Khoi) => {
            return {
              ...khoi,
              danhSachCauHoi: khoi?.danhSachCauHoi?.map((cauHoi) => {
                let luaChon: any = [];
                if (
                  ![ELoaiCauHoiBieuMau.SINGLECHOICE, ELoaiCauHoiBieuMau.MULTIPLECHOICE].includes(
                    cauHoi.loai,
                  )
                ) {
                  luaChon =
                    cauHoi?.cauTraLoiKhac &&
                    !cauHoi?.luaChon?.map((item) => item.noiDung).includes('Khác')
                      ? [
                          ...(cauHoi?.luaChon ?? []),
                          {
                            noiDung: 'Khác',
                          },
                        ]
                      : [...(cauHoi?.luaChon ?? [])];
                }
                return {
                  ...cauHoi,
                  luaChon,
                };
              }),
            };
          });
          let msg = '';
          const array: BieuMau.CauHoi[] = [];
          values?.danhSachKhoi.forEach((khoi: BieuMau.Khoi) => {
            khoi?.danhSachCauHoi.forEach((cauHoi: BieuMau.CauHoi) => {
              array.push(cauHoi);
            });
          });
          array.forEach((cauHoi, i) => {
            array.forEach((cauHoi1, j) => {
              if (
                cauHoi1.noiDungCauHoi === cauHoi.noiDungCauHoi &&
                cauHoi1.loai === cauHoi.loai &&
                i !== j
              ) {
                switch (cauHoi.loai) {
                  case 'SingleChoice':
                    const a1 = [...cauHoi.luaChon.map((el) => el.noiDung)];
                    const a2 = [...cauHoi1.luaChon.map((el) => el.noiDung)];
                    if (_.differenceWith(a1, a2, _.isEqual).length === 0) {
                      msg = 'Có câu trùng. Vui lòng kiểm tra lại!';
                    }
                    break;
                  case 'MultipleChoice':
                    const a3 = [...cauHoi.luaChon.map((el) => el.noiDung)];
                    const a4 = [...cauHoi1.luaChon.map((el) => el.noiDung)];
                    if (_.differenceWith(a3, a4, _.isEqual).length === 0) {
                      msg = 'Có câu trùng. Vui lòng kiểm tra lại!';
                    }
                    break;
                  case 'GridSingleChoice':
                    const a5 = [...cauHoi.luaChonCot.map((el) => el.noiDung)];
                    const a6 = [...cauHoi1.luaChonCot.map((el) => el.noiDung)];
                    const a7 = [...cauHoi.luaChonHang.map((el) => el.noiDung)];
                    const a8 = [...cauHoi1.luaChonHang.map((el) => el.noiDung)];
                    if (
                      _.differenceWith(a5, a6, _.isEqual).length === 0 &&
                      _.differenceWith(a7, a8, _.isEqual).length === 0
                    ) {
                      msg = 'Có câu trùng. Vui lòng kiểm tra lại!';
                    }
                    break;
                  case 'GridMultipleChoice':
                    const a9 = [...cauHoi.luaChonCot.map((el) => el.noiDung)];
                    const a10 = [...cauHoi1.luaChonCot.map((el) => el.noiDung)];
                    const a11 = [...cauHoi.luaChonHang.map((el) => el.noiDung)];
                    const a12 = [...cauHoi1.luaChonHang.map((el) => el.noiDung)];
                    if (
                      _.differenceWith(a9, a10, _.isEqual).length === 0 &&
                      _.differenceWith(a11, a12, _.isEqual).length === 0
                    ) {
                      msg = 'Có câu trùng. Vui lòng kiểm tra lại!';
                    }
                    break;
                  case 'NumericRange':
                    if (
                      cauHoi.gioiHanDuoiTuyenTinh === cauHoi1.gioiHanDuoiTuyenTinh &&
                      cauHoi1.gioiHanTrenTuyenTinh === cauHoi.gioiHanTrenTuyenTinh
                    ) {
                      msg = 'Có câu trùng. Vui lòng kiểm tra lại!';
                    }
                    break;
                  case 'Text':
                    msg = 'Có câu trùng. Vui lòng kiểm tra lại!';
                    break;
                  default:
                    break;
                }
              }
            });
          });

          if (edit) {
            if (msg.length === 0) {
              putBieuMauModel({
                id: record._id,
                data: { ...record, ...values },
              });
            } else {
              message.error(msg);
            }
          } else {
            values.danhSachKhoi.forEach((khoi: any) =>
              khoi.danhSachCauHoi.forEach((cauHoi: any) => {
                if (cauHoi.loai === 'SingleChoice') {
                  if (Object.hasOwn(cauHoi, 'luaChonCot') && Object.hasOwn(cauHoi, 'luaChonHang')) {
                    delete cauHoi.luaChonHang;
                    delete cauHoi.luaChonCot;
                  }
                }
              }),
            );
            if (msg.length === 0) {
              addBieuMauModel({
                ...record,
                ...values,
              });
            } else {
              message.error(msg);
            }
          }
        }}
        form={form}
      >
        <Form.List
          name="danhSachKhoi"
          initialValue={record?.danhSachKhoi ?? []}
          rules={[
            {
              validator: async (validate, names) => {
                if (!names || names.length < 1) {
                  return Promise.reject(new Error('Ít nhất 1 khối'));
                }
                return '';
              },
            },
          ]}
        >
          {(fields, { add, remove, move }, { errors }) => {
            return (
              <>
                {fields.map((field, index) => (
                  <div key={field.key}>
                    <Card
                      size="small"
                      headStyle={{ padding: '0px 24px' }}
                      bodyStyle={{ padding: '8px 24px' }}
                      className={styles.block}
                      title={
                        <>
                          <div style={{ float: 'left' }}>Khối {index + 1}</div>
                          <Tooltip title="Xóa">
                            <CloseCircleOutlined
                              style={{ float: 'right', marginTop: 4, marginLeft: 8 }}
                              onClick={() => remove(field.name)}
                            />
                          </Tooltip>
                          <Tooltip title="Di chuyển lên">
                            <ArrowUpOutlined
                              style={{ float: 'right', marginTop: 4, marginLeft: 8 }}
                              onClick={() => move(field.name, field.name - 1)}
                            />
                          </Tooltip>
                          <Tooltip title="Di chuyển xuống">
                            <ArrowDownOutlined
                              style={{ float: 'right', marginTop: 4 }}
                              onClick={() => move(field.name, field.name + 1)}
                            />
                          </Tooltip>
                        </>
                      }
                    >
                      <Block field={{ ...field }} />
                    </Card>
                    <br />
                  </div>
                ))}
                <Form.Item>
                  <Button
                    type="dashed"
                    onClick={() => add()}
                    style={{ width: '100%' }}
                    icon={<PlusOutlined />}
                  >
                    Thêm khối
                  </Button>
                  <Form.ErrorList errors={errors} />
                </Form.Item>
              </>
            );
          }}
        </Form.List>
        <Form.Item
          style={{ textAlign: 'center', marginBottom: 0, position: 'fixed', top: 14, right: 48 }}
        >
          <Button
            style={{ marginRight: 8 }}
            icon={<ArrowLeftOutlined />}
            onClick={() => {
              const valueView = form.getFieldsValue(true);
              setRecord({ ...record, ...valueView });
              setCurrent(0);
            }}
          >
            Quay lại
          </Button>
          <Button
            icon={edit ? <SaveOutlined /> : <PlusOutlined />}
            loading={loading}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            {!edit ? 'Thêm mới' : 'Lưu'}
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormCauHinhBieuMau;

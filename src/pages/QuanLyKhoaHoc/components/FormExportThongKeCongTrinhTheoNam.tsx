import { EMauExportQLKH } from '@/utils/constants';
import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Button, Form, InputNumber, Radio, Select, Spin } from 'antd';
import _ from 'lodash';
import { useState } from 'react';
import { useModel } from 'umi';

const FormExportThongKeCongTrinhTheoNam = (props: { typeExport: EMauExportQLKH }) => {
  const [form] = Form.useForm();
  const [tenDonVi, setTenDonVi] = useState<string>('');
  const isCaNhan = window.location.pathname.includes('canhan');
  const {
    setVisibleFormExport,
    exportMauThongKeCongTrinhCBGVModel,
    loading,
    exportMauThongKeAllDonViPhongQLKHModel,
    exportMauThongKeDonViPhongQLKHModel,
    exportMauThamDinhDonViModel,
    exportMauThamDinhAllModel,
    exportPhongQLKHMauThongKeCongTrinhCBGVModel,
    exportDanhSachBaiBaoTheoNamModel,
    exportSoLuongDeTaiTheoNamModel,
    exportSoLuongBaiBaoTheoNamModel,
    exportCongTrinhTuongUngDeTaiModel,
    exportBaiBaoISITheoNamModel,
  } = useModel('khaibaonckh');

  const { recordLyLich } = useModel('lylichkhoahoc');

  const { danhSach } = useModel('donvi');
  const {
    danhSachUser,
    setConditionUser,
    conditionUser,
    loading: loadingUser,
  } = useModel('khaibaonckh');
  const debouncedSearchUser = _.debounce((value) => {
    setConditionUser({
      ...conditionUser,
      ma_dinh_danh_ten: value,
    });
  }, 1000);

  return (
    <Form
      labelAlign="left"
      labelCol={{ span: 24 }}
      form={form}
      onFinish={(values) => {
        if (props.typeExport === EMauExportQLKH.CONG_TRINH_THEO_NAM) {
          if (isCaNhan) exportMauThongKeCongTrinhCBGVModel(values.nam);
          else
            exportPhongQLKHMauThongKeCongTrinhCBGVModel(recordLyLich?.maDinhDanh ?? '', values.nam);
          return;
        }
        if (props.typeExport === EMauExportQLKH.GIO_THEO_DON_VI) {
          if (values.idDonVi === 'all') {
            exportMauThongKeAllDonViPhongQLKHModel(values.nam);
          } else exportMauThongKeDonViPhongQLKHModel(values.idDonVi, tenDonVi, values.nam);
          return;
        }
        if (props.typeExport === EMauExportQLKH.THAM_DINH) {
          if (values.idDonVi === 'all') {
            exportMauThamDinhAllModel(values.nam, values.tinhDiem);
          } else exportMauThamDinhDonViModel(values.idDonVi, tenDonVi, values.nam, values.tinhDiem);
          return;
        }
        if (props.typeExport === EMauExportQLKH.DANH_SACH_BAI_BAO_THEO_NAM) {
          const idsDonVi: any =
            values?.idDonVi?.length > 0 ? JSON.stringify(values?.idDonVi) : undefined;

          exportDanhSachBaiBaoTheoNamModel(values.nam, idsDonVi);
          return;
        }
        if (props.typeExport === EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI) {
          exportCongTrinhTuongUngDeTaiModel(
            values.nam,
            values?.maDonVi ?? '',
            values?.maDinhDanh ?? '',
            tenDonVi,
          );
          return;
        }
        if (props.typeExport === EMauExportQLKH.SO_LUONG_BAI_BAO_THEO_NAM) {
          exportSoLuongBaiBaoTheoNamModel(values.nam);
          return;
        }
        if (props.typeExport === EMauExportQLKH.SO_LUONG_DE_TAI_THEO_NAM) {
          exportSoLuongDeTaiTheoNamModel(values.nam);
          return;
        }
        if (props.typeExport === EMauExportQLKH.ISI_SCOPUS_THEO_NAM) {
          exportBaiBaoISITheoNamModel(values.nam);
          return;
        }
      }}
    >
      <Form.Item
        rules={[...rules.required, ...rules.number(new Date().getFullYear(), 2010)]}
        name="nam"
        label="Năm"
        initialValue={new Date().getFullYear() - 1}
      >
        <InputNumber style={{ width: '100%' }} placeholder="Năm" />
      </Form.Item>
      {[
        EMauExportQLKH.GIO_THEO_DON_VI,
        EMauExportQLKH.THAM_DINH,
        EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI,
        EMauExportQLKH.DANH_SACH_BAI_BAO_THEO_NAM,
      ].includes(props.typeExport) && (
        <Form.Item
          initialValue={
            [
              EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI,
              EMauExportQLKH.DANH_SACH_BAI_BAO_THEO_NAM,
            ].includes(props.typeExport)
              ? undefined
              : 'all'
          }
          rules={
            [
              EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI,
              EMauExportQLKH.DANH_SACH_BAI_BAO_THEO_NAM,
            ].includes(props.typeExport)
              ? []
              : [...rules.required]
          }
          name={
            props?.typeExport === EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI ? 'maDonVi' : 'idDonVi'
          }
          label="Đơn vị"
        >
          <Select
            mode={
              props.typeExport === EMauExportQLKH.DANH_SACH_BAI_BAO_THEO_NAM
                ? 'multiple'
                : undefined
            }
            allowClear
            onChange={(val, option: any) => {
              setTenDonVi(option.children);
            }}
            showSearch
            filterOption={(value, option) => includes(option?.props.children, value)}
            placeholder={
              [EMauExportQLKH.DANH_SACH_BAI_BAO_THEO_NAM].includes(props.typeExport)
                ? 'Để trống nếu muốn xuất tất cả đơn vị'
                : 'Chọn đơn vị'
            }
          >
            {props?.typeExport !== EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI &&
              props.typeExport !== EMauExportQLKH.DANH_SACH_BAI_BAO_THEO_NAM && (
                <Select.Option value={'all'} key={'all'}>
                  Tất cả đơn vị
                </Select.Option>
              )}
            {danhSach?.map((item) => (
              <Select.Option
                value={
                  props?.typeExport === EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI
                    ? item.ma_don_vi
                    : item.id
                }
                key={item.id}
              >
                {item.ten_don_vi}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      )}
      {[EMauExportQLKH.THAM_DINH].includes(props.typeExport) && (
        <Form.Item initialValue={true} name="tinhDiem" label={'Xuất cả tạp chí không tính điểm'}>
          <Radio.Group
            options={[
              { label: 'Có', value: false },
              { label: 'Không', value: true },
            ]}
          />
        </Form.Item>
      )}
      {[EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI].includes(props.typeExport) && (
        <Form.Item name="maDinhDanh" label="Giảng viên">
          <Select
            allowClear
            onSearch={(value) => {
              debouncedSearchUser(value);
            }}
            showSearch
            filterOption={(value, option: any) => {
              return includes(option?.label, value);
            }}
            placeholder="Tìm kiếm giảng viên theo tên và mã định danh"
            notFoundContent={loadingUser ? <Spin spinning /> : 'Không có kết quả'}
            options={danhSachUser.map((item) => ({
              value: item.ma_dinh_danh,
              label: `${item.ma_dinh_danh} - ${item.name} (${item.ten_don_vi})`,
            }))}
          />
        </Form.Item>
      )}

      <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
        <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
          Xuất mẫu
        </Button>

        <Button
          onClick={() => {
            setVisibleFormExport(false);
          }}
        >
          Đóng
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormExportThongKeCongTrinhTheoNam;

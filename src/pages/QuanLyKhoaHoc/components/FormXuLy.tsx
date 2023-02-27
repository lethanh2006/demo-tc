import { EKetQuaDuyet } from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Card, Form, Input } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const FormXuLy = (props: { type: EKetQuaDuyet; isMany?: boolean; getData: any }) => {
  const [form] = Form.useForm();
  const {
    setVisibleFormXuLy,
    setVisibleFormXuLyMany,
    loading,
    duyetKhaiBaoNCKHModel,
    record,
    danhSachKhaiBao,
    setRecordGioNghienCuuKhaiBao,
    danhSachGioNghienCuuKhaiBao,
    setDanhSachDienGiaiGioNghienCuu,
  } = useModel('khaibaonckh');

  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const onCancelForm = () => {
    setVisibleForm(false);
    setRecordGioNghienCuuKhaiBao(undefined);
    setDanhSachDienGiaiGioNghienCuu([]);
  };
  return (
    <Card title={props?.type}>
      <Form
        labelCol={{ xs: 24, sm: 24, md: 4, lg: 4, xl: 4, xxl: 4 }}
        labelAlign="left"
        scrollToFirstError
        form={form}
        onFinish={(values) => {
          if (!props?.isMany && record?._id && danhSachKhaiBao.length === 0) {
            duyetKhaiBaoNCKHModel(
              {
                ...values,
                ketQuaDuyet: props.type,
                idLyLichList: [record?._id ?? ''],
                tinhGioNCKH: danhSachGioNghienCuuKhaiBao,
              },
              props.getData,
            );
          } else {
            duyetKhaiBaoNCKHModel(
              {
                ...values,
                ketQuaDuyet: props.type,
                idLyLichList: danhSachKhaiBao?.map((item) => item._id),
              },
              props.getData,
            );
          }
        }}
      >
        <Form.Item
          rules={
            [
              EKetQuaDuyet.CHINH_SUA_LAI,
              EKetQuaDuyet.CHUA_DUYET,
              EKetQuaDuyet.KHONG_DUYET,
            ]?.includes(props?.type ?? '')
              ? [...rules.required, ...rules.text, ...rules.length(500)]
              : [...rules.text, ...rules.length(500)]
          }
          label="Ghi chú xử lý"
          name="ghiChu"
        >
          <Input.TextArea rows={3} placeholder="Nhập ghi chú" />
        </Form.Item>

        {/* {props.type === EKetQuaDuyet.DUYET && (
          <>
            <Table
              size="small"
              dataSource={danhSachGioNghienCuuKhaiBao.map((item, index) => ({
                ...item,
                index: index + 1,
              }))}
              columns={[
                { title: 'STT', dataIndex: 'index', align: 'center', width: 80 },
                {
                  title: 'Họ và tên',
                  dataIndex: 'hoVaTen',
                  align: 'center',
                  width: 200,
                },
                {
                  title: 'Mã định danh',
                  dataIndex: 'maDinhDanh',
                  align: 'center',
                  width: 200,
                },
                {
                  title: 'Tổng giờ',
                  dataIndex: ['tongGio', 'soGio'],
                  align: 'center',
                  width: 80,
                },
                {
                  title: 'Diễn giải',
                  dataIndex: ['tongGio', 'congThucTinh'],
                  align: 'center',
                },
                {
                  title: 'Thao tác',
                  align: 'center',
                  width: 100,
                  render: (val) => (
                    <Button
                      onClick={() => {
                        setRecordGioNghienCuuKhaiBao(val);
                        setDanhSachDienGiaiGioNghienCuu(val?.gioNCKH ?? []);
                        setVisibleForm(true);
                      }}
                      size="small"
                      type="primary"
                      shape="circle"
                      icon={<EditOutlined />}
                    />
                  ),
                },
              ]}
            />
            <Modal
              width={900}
              footer={false}
              destroyOnClose
              onCancel={onCancelForm}
              title="Chỉnh sửa"
              visible={visibleForm}
            >
              <FormGioNghienCuuKhaiBao onCancel={onCancelForm} />
            </Modal>
          </>
        )} */}

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Gửi
          </Button>
          <Button
            onClick={() => {
              if (props.isMany) setVisibleFormXuLyMany(false);
              else setVisibleFormXuLy(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormXuLy;

import rules from '@/utils/rules';
import {
  Button,
  Card,
  DatePicker,
  Form,
  Input,
  InputNumber,
  message,
  Popconfirm,
  Popover,
  Select,
  Spin,
} from 'antd';
import { useModel } from 'umi';
import _ from 'lodash';
import { includes, toRegex } from '../../../../utils/utils';
import { useEffect, useState } from 'react';
import { createMember, updateMember } from '@/services/Member/member';
import TableBase from '@/components/Table';
import { IColumn } from '@/utils/interfaces';
import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import CardMember from '@/pages/CoffeeManager/Member/components/CardMember';
import moment from 'moment';

const FormMember = () => {
  const { record, edit, getDataMemberModel, setVisibleForm } = useModel('member');
  const { page, limit, condition, loading, getLichSuDiemModel, setPage, setCondition } =
    useModel('lichSuDiemMemberPCoffee');

  const {
    danhSachNguoiDungCuThe,
    setConditionNguoiDungCuThe,
    conditionNguoiDungCuThe,
    loading: loadingUser,
  } = useModel('user');
  const [nameMember, setNameMember] = useState<string>();
  const [isConfirmChangeRank, setIsConfirmChangeRank] = useState<boolean>(false);
  const [form] = Form.useForm();
  const handleFinish = async (val: any) => {
    const newVal = { ...val };
    if (!edit) {
      newVal.tongDiemTichLuy = 0;
    }
    if (edit) {
      delete newVal.tongDiemHienCo;
    }
    if (nameMember) {
      newVal.hoTen = nameMember;
    }

    if (edit) {
      const res = await updateMember(record?._id, newVal);
      if (res) {
        message.success('Chỉnh sửa thành công');
        getDataMemberModel();
        setVisibleForm(false);
      }
    } else {
      const res = await createMember(newVal);
      if (res) {
        message.success('Thêm mới thành công');
        getDataMemberModel();
        setVisibleForm(false);
      }
    }
  };

  useEffect(() => {
    return(()=>{
      setPage(1)
    })
  }, [record]);
  const debouncedSearchUser = _.debounce((value) => {
    setConditionNguoiDungCuThe({ ...conditionNguoiDungCuThe, code: toRegex(value) });
  }, 800);
  const handleChangeSelect = (val: string, val2: any) => {
    console.log('val2', val2);
    const dataUser = danhSachNguoiDungCuThe.find((item) => {
      return item.code === val;
    });
    console.log('cccc', dataUser);
    setNameMember(dataUser?.name ?? '');
    form.setFieldsValue({
      maSv: val,
      vaiTro: dataUser?.role ?? '',
    });
  };
  const columns: IColumn<IMember.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Nội dung',
      dataIndex: 'noiDung',
      align: 'center',
      search: 'search',
      width: 130,
      render: (val) => <div>{val}</div>,
    },
    {
      title: 'Thời gian',
      dataIndex: 'thoiGian',
      align: 'center',
      width: 100,
      render: (val) => (val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có'),
    },
    {
      title: 'Lịch sử điểm',
      dataIndex: 'soDiemCong',
      align: 'center',
      width: 100,
      render: (val: any, recordVal: any) => {
        return (
          <>
            {recordVal?.soDiemDung ? (
              <span style={{ color: 'red' }}>
                <ArrowDownOutlined size={12} />
                {recordVal?.soDiemDung ?? 0}
              </span>
            ) : (
              <span style={{ color: 'green' }}>
                <ArrowUpOutlined size={12} />
                {val}
              </span>
            )}
          </>
        );
      },
    },
    {
      title: 'Điểm thành viên',
      dataIndex: 'soDiemHienCo',
      align: 'center',
      width: 80,
    },
    {
      title: 'Ghi chú',
      dataIndex: 'ghiChu',
      align: 'center',
      width: 130,
      render: (val) => <div>{val}</div>,
    },
  ];
  const handleChangeTime = (val: any) => {
    if (val) {
      console.log('vall', val);
      const ngayBatDau = val?.[0];
      const ngayKetThuc = val?.[1];
      const timeStartString = moment(ngayBatDau).toISOString();
      const timeEndString = moment(ngayKetThuc).toISOString();
      setCondition({ ...condition, thoiGian: { $gte: timeStartString, $lte: timeEndString } });
    } else {
      delete condition.thoiGian;
      setCondition({ ...condition });
    }
  };
  return (
    <Card title={edit ? 'Chỉnh sửa thành viên' : 'Thêm thành viên'}>
      {edit && <CardMember currentLevel={record.hangThe} record={record} size="small" />}
      <Form
        labelCol={{ span: 24 }}
        initialValues={record}
        layout="vertical"
        onFinish={handleFinish}
        form={form}
      >
        {edit ? (
          <Form.Item
            rules={[...rules.required]}
            label="Họ tên"
            name={'hoTen'}
            initialValue={record?.hoTen}
          >
            {/*<Select*/}
            {/*  onSearch={(value) => {*/}
            {/*    debouncedSearchUser(value);*/}
            {/*  }}*/}
            {/*  showSearch*/}
            {/*  allowClear*/}
            {/*  // mode="tags"*/}
            {/*  placeholder="Tìm kiếm theo mã định danh"*/}
            {/*  maxTagCount={8}*/}
            {/*  onChange={handleChangeSelect}*/}
            {/*  disabled={edit}*/}
            {/*  // filterOption={(value, option) => includes(option?.props.children, value)}*/}
            {/*>*/}
            {/*  {danhSachNguoiDungCuThe.map((item) => (*/}
            {/*    <Select.Option key={item?.code} value={item?.name}>*/}
            {/*      {item?.code} - {item?.name}*/}
            {/*    </Select.Option>*/}
            {/*  ))}*/}
            {/*</Select>*/}
            <Select
              maxTagCount={8}
              disabled={edit}
              onChange={handleChangeSelect}
              onSearch={(value) => {
                debouncedSearchUser(value);
              }}
              notFoundContent={loadingUser ? <Spin spinning={true}></Spin> : undefined}
              filterOption={(value, option: any) => {
                return includes(option?.label, value);
              }}
              showSearch
              placeholder="Tìm kiếm theo mã định danh"
              options={danhSachNguoiDungCuThe?.map((item) => {
                return {
                  value: item.code,
                  label: `${item.code} - ${item.name}`,
                };
              })}
              // options={[{value:1, label:'a'},{value:2, label:'b'},{value:3, label:'c'}]}
            />
          </Form.Item>
        ) : (
          <Form.Item rules={[...rules.required]} label="Họ tên" name={'hoTenMaSv'}>
            {/*<Select*/}
            {/*  onSearch={(value) => {*/}
            {/*    debouncedSearchUser(value);*/}
            {/*  }}*/}
            {/*  showSearch*/}
            {/*  allowClear*/}
            {/*  // mode="tags"*/}
            {/*  placeholder="Tìm kiếm theo mã định danh"*/}
            {/*  maxTagCount={8}*/}
            {/*  onChange={handleChangeSelect}*/}
            {/*  disabled={edit}*/}
            {/*  // filterOption={(value, option) => includes(option?.props.children, value)}*/}
            {/*>*/}
            {/*  {danhSachNguoiDungCuThe.map((item) => (*/}
            {/*    <Select.Option key={item?.code} value={item?.name}>*/}
            {/*      {item?.code} - {item?.name}*/}
            {/*    </Select.Option>*/}
            {/*  ))}*/}
            {/*</Select>*/}
            <Select
              maxTagCount={8}
              onChange={handleChangeSelect}
              onSearch={(value) => {
                debouncedSearchUser(value);
              }}
              notFoundContent={loadingUser ? <Spin spinning={true}></Spin> : undefined}
              filterOption={(value, option: any) => {
                return includes(option?.label, value);
              }}
              disabled={edit}
              showSearch
              placeholder="Tìm kiếm theo mã định danh"
              options={danhSachNguoiDungCuThe?.map((item) => {
                return {
                  value: item.code,
                  label: `${item.code} - ${item.name}`,
                };
              })}
              // options={[{value:1, label:'a'},{value:2, label:'b'},{value:3, label:'c'}]}
            />
          </Form.Item>
        )}

        <Form.Item rules={[...rules.required]} label="Mã sinh viên" name={'maSv'}>
          <Input disabled={true}></Input>
        </Form.Item>
        <Form.Item rules={[...rules.required]} label="Vai trò" name={'vaiTro'}>
          <Input disabled={true}></Input>
        </Form.Item>
        <Form.Item
          rules={[...rules.required, ...rules.soDienThoai]}
          label="Số điện thoại"
          name={'soDienThoai'}
        >
          <Input disabled={edit} placeholder={'Số điện thoại'}></Input>
        </Form.Item>
        {/*<Form.Item*/}
        {/*  rules={[...rules.required]}*/}
        {/*  label="Hạng thẻ"*/}
        {/*  name={'hangThe'}*/}
        {/*  initialValue={'Bronze'}*/}
        {/*>*/}
        {/*  <Select style={{ width: 120 }}>*/}
        {/*    {['Platinum', 'Gold', 'Sliver', 'Bronze'].map((val) => {*/}
        {/*      return <Select.Option value={val}>{val}</Select.Option>;*/}
        {/*    })}*/}
        {/*  </Select>*/}
        {/*</Form.Item>*/}
        {edit && (
          <Form.Item
            rules={[...rules.required]}
            label="Điểm"
            name={'tongDiemHienCo'}
            initialValue={record?.tongDiemHienCo}
          >
            <Input disabled={true}></Input>
          </Form.Item>
        )}
        {edit && (
          <Form.Item
            rules={[...rules.required]}
            label="Hạng thẻ"
            name={'hangThe'}
            initialValue={record?.hangThe}
          >
            {isConfirmChangeRank ? (
              <Select style={{ width: 120 }}>
                {['Platinum', 'Gold', 'Silver', 'Bronze'].map((val) => {
                  return <Select.Option value={val}>{val}</Select.Option>;
                })}
              </Select>
            ) : (
              <Popconfirm
                title="Điểm tích lũy sẽ = điểm hạng, điểm thực tế sẽ giữ nguyên"
                onConfirm={() => {
                  setIsConfirmChangeRank(true);
                }}
                okText="Đồng ý"
                cancelText="Hủy"
              >
                <Select style={{ width: 120 }} value={record?.hangThe}></Select>
              </Popconfirm>
            )}
          </Form.Item>
        )}
        <Form.Item
          label="Mã thẻ cứng"
          name={'maTheCung'}
          rules={[...rules.fixKiTu(9), ...rules.dacbiet]}
        >
          <Input placeholder={'Mã thẻ cứng'} style={{ width: '100%' }}></Input>
        </Form.Item>
        {edit && (
          <>
            <TableBase
              scroll={{ x: 1400 }}
              title="Lich sử điểm thành viên"
              columns={columns}
              modelName="lichSuDiemMemberPCoffee"
              loading={loading}
              widthDrawer="60%"
              formType="Drawer"
              getData={() => getLichSuDiemModel(record?.maSv)}
              dependencies={[page, limit, condition]}
            >
              <DatePicker.RangePicker
                format="HH:mm DD-MM-YYYY"
                style={{ width: '70%' }}
                placeholder={['Thời gian bắt đầu', 'Thời gian kết thúc']}
                showTime
                onChange={handleChangeTime}
              />
            </TableBase>
          </>
        )}
        <Form.Item>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Button type="primary" htmlType="submit" style={{ marginTop: '16px' }}>
              Lưu
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Card>
  );
};
export default FormMember;

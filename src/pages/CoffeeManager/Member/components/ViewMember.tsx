import CardMember from '@/pages/CoffeeManager/Member/components/CardMember';
import TableBase from '@/components/Table';
import { useModel } from '@@/plugin-model/useModel';
import { IColumn } from '@/utils/interfaces';
import moment from 'moment';
import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import {DatePicker, Descriptions} from 'antd';
import { useEffect } from 'react';

interface IProps {
  record?: any;
}
const ViewMember = (props: IProps) => {
  const { page, limit, condition, loading, getLichSuDiemModel,setCondition } =
    useModel('lichSuDiemMemberPCoffee');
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
      render: (val) => val? moment(val).format('HH:mm DD/MM/YYYY'):'Không có',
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
    <>
      <CardMember currentLevel={props?.record?.hangThe} record={props.record} size={'big'} />
      <Descriptions title="Thông tin thành viên" style={{ padding: 20 }} bordered>
        <Descriptions.Item label="Họ và tên">{props?.record?.hoTen}</Descriptions.Item>
        <Descriptions.Item label="Mã SV/GV">{props?.record?.maSv}</Descriptions.Item>
        <Descriptions.Item label="Số điện thoại">{props?.record?.soDienThoai}</Descriptions.Item>
        <Descriptions.Item label="Hạng hiện tại">{props?.record?.hangThe}</Descriptions.Item>
        <Descriptions.Item label="Điểm">{props?.record?.tongDiemHienCo}</Descriptions.Item>
        <Descriptions.Item label="Điểm tích lũy">{props?.record?.tongDiemTichLuy}</Descriptions.Item>
      </Descriptions>
      <TableBase
        scroll={{ x: 1400 }}
        title="Lich sử điểm thành viên"
        columns={columns}
        modelName="lichSuDiemMemberPCoffee"
        loading={loading}
        widthDrawer="60%"
        formType="Drawer"
        getData={()=>getLichSuDiemModel(props?.record?.maSv)}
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
  );
};
export default ViewMember;

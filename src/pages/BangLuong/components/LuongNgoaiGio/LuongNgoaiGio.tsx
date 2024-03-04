import {useModel} from "@@/plugin-model/useModel";
import {history} from "@@/core/history";
import {IColumn} from "@/components/Table/typing";
import {Button, Tooltip} from "antd";
import {EyeOutlined} from "@ant-design/icons";
import TableBase from "@/components/Table";
import {inputFormat} from "@/utils/utils";

interface IProps {
	idDonVi: string;
}
const LuongNgoaiGio = (props: IProps) => {
  const { idDonVi } = props;
  const { getModel, setRecordChamCong, recordChamCong } = useModel('bangluong.bangluong');
  const getData = () => {
    // @ts-ignore
    getModel({ idDonVi: idDonVi, thang: +history?.location?.query?.thang, nam: +history?.location?.query?.nam });
  };

  const onCell = (rec: BangLuong.Record) => ({
    onClick: () => {
      // setRecordChamCong(rec);
      // setVisibleModalChamCong(true);
    },
    style: { cursor: 'pointer' },
  });
  const columns: IColumn<BangLuong.Record>[] = [
    {
      title: 'Mã cán bộ',
      dataIndex: 'maCanBo',
      width: 120,
      filterType: 'string',
      onCell,
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      width: 150,
      filterType: 'string',
      onCell,
    },
    {
      title: 'Đơn vị',
      dataIndex: 'idDonVi',
      width: 220,
      // filterType: 'customselect',
      onCell,
      // filterCustomSelect: <SelectDonVi multiple />,
      render: (val, recordVal) => recordVal?.tenDonVi,
    },

    {
      title: 'Tiền lương tháng',
      dataIndex: 'hoTen',
      width: 150,
      onCell,
      render:(val)=>inputFormat(val)
    },
    {
      title: 'Tổng cộng tiền làm ngoài giờ',
      dataIndex: 'hoTen',
      width: 150,
      onCell,
      render:(val)=>inputFormat(val)
    },
    {
      title: 'Số tiền thực được thanh toán',
      dataIndex: 'hoTen',
      width: 150,
      onCell,
      render:(val)=>inputFormat(val)
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 90,
      fixed: 'right',

      render: (record: BangLuong.Record) => (
        <>
          <Tooltip title='Xem chi tiết'>
            <Button
              onClick={() => {
                // setRecordChamCong(record);
                // setVisibleModalChamCong(true);
              }}
              type='link'
              icon={<EyeOutlined />}
            />
          </Tooltip>
        </>
      ),
    },
  ];
  return (
    <>
      <TableBase
        hideCard={true}
        getData={getData}
        modelName={'bangluong.bangluong'}
        columns={columns}
        buttons={{ create: false }}
        // otherButtons={[
        // 	<>
        // 		<Space>
        // 			<Button>Duyệt bảng chấm công</Button>
        // 			<MyDatePicker pickerStyle={'month'} format={'MMMM'} onChange={(val) => {}} />
        // 		</Space>
        // 	</>,
        // ]}
      ></TableBase>
    </>
  );
};
export default LuongNgoaiGio;

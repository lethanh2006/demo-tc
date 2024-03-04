import TableBase from '@/components/Table';
import { Button, Popconfirm, Space, Tag, Tooltip } from 'antd';
import { CheckOutlined, CloseOutlined, EyeOutlined, LeftOutlined } from '@ant-design/icons';
import { history } from 'umi';
import { ETrangThaiDuyetLuong, MapColorETrangThaiDuyetLuong } from '@/services/BangChamCong/constants';
import { IColumn } from '@/components/Table/typing';
import { useModel } from '@@/plugin-model/useModel';
import {inputFormat} from "@/utils/utils";
import {BangLuong} from "@/services/BangLuong/typings";
interface IProps {
	idDonVi: string;
}
const LuongTheoNgach = (props: IProps) => {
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
      title: 'Tổng thu nhập',
      dataIndex: 'hoTen',
      width: 150,
      onCell,
      render:(val)=>inputFormat(val)
    },
    {
      title: 'Tổng khấu trừ BH',
      dataIndex: 'hoTen',
      width: 150,
      onCell,
      render:(val)=>inputFormat(val)
    },
    {
      title: 'Thực lĩnh',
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
export default LuongTheoNgach;

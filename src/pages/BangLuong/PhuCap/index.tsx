import { IColumn } from '@/components/Table/typing';
import { Popconfirm, Select } from 'antd';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { DeleteOutlined, EditOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import TableBase from '@/components/Table';
import { useState } from 'react';
import moment from 'moment';
import { inputFormat } from '@/utils/utils';
import ExpandText from '@/components/ExpandText';
import MyDatePicker from '@/components/MyDatePicker';
import { ELoaiPhuCap } from '@/services/ToChucNhanSu/BangLuong/constants';

interface IProps {
	modalName: any;
	type?: ELoaiPhuCap;
	Form?: React.FC;
	dataPhake?: any[];
}

const PhuCapPage = (props: IProps) => {
	const { modalName, Form, type } = props;
	const modal = useModel(modalName);
	const { getModel, handleEdit, handleView, deleteModel, handleInitData, page, limit, condition } = modal;
	const [dataThang, setDataThang] = useState<any>(moment().month() + 1);
	const [dataNam, setDataNam] = useState<any>(moment().year());

	const getData = () => {
		if ([ELoaiPhuCap.QUY_CHE, ELoaiPhuCap.TANG_THEM]?.includes(type as ELoaiPhuCap)) {
		} else getModel();
	};

	const onCell = (rec: PhuCapAnTrua.IRecord) => ({
		onClick: () => {
			handleView(rec);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<PhuCapAnTrua.IRecord>[] = [
		{
			title: 'Mã cán bộ',
			dataIndex: 'maCanBo',
			width: 80,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Họ và tên',
			dataIndex: 'hoTen',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Đơn vị',
			dataIndex: 'tenDonVi',
			width: 120,
			filterType: 'string',
			onCell,
		},

		//Phu cap an trua
		{
			title: 'Định mức',
			dataIndex: 'dinhMuc',
			width: 60,
			align: 'center',
			hide: type !== ELoaiPhuCap.AN_TRUA,
			onCell,
			render: (val) => inputFormat(val ?? 0),
		},
		{
			title: 'Tỷ lệ(%)',
			dataIndex: 'tyLe',
			width: 60,
			hide: type !== ELoaiPhuCap.AN_TRUA,
			sortable: true,
			align: 'center',
			onCell,
		},
		{
			title: 'Thành tiền',
			dataIndex: 'thanhTien',
			width: 60,
			hide: type !== ELoaiPhuCap.AN_TRUA,
			align: 'center',
			sortable: true,
			onCell,
			render: (val) => inputFormat(val ?? 0),
		},
		//tang them

		{
			title: 'Mức chi',
			dataIndex: 'mucChi',
			width: 60,
			align: 'center',
			hide: type !== ELoaiPhuCap.TANG_THEM,
			onCell,
			render: (val) => inputFormat(val ?? 0),
		},
		{
			title: 'Tỷ lệ hưởng(%)',
			dataIndex: 'tyLeHuong',
			width: 60,
			hide: type !== ELoaiPhuCap.TANG_THEM,
			sortable: true,
			align: 'center',
			onCell,
		},
		{
			title: 'Số tiền',
			dataIndex: 'thanhTien',
			width: 60,
			hide: type !== ELoaiPhuCap.TANG_THEM,
			align: 'center',
			sortable: true,
			onCell,
			render: (val) => inputFormat(val ?? 0),
		},
		//hoc vien

		{
			title: 'Tỷ lệ(%)',
			dataIndex: 'tyLe',
			width: 60,
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			sortable: true,
			align: 'center',
			onCell,
		},
		{
			title: 'Số tháng được hưởng',
			dataIndex: 'soThangDuocHuong',
			width: 60,
			align: 'center',
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			onCell,
			render: (val) => inputFormat(val ?? 0),
		},

		{
			title: 'Số tiền',
			dataIndex: 'thanhTien',
			width: 60,
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			align: 'center',
			sortable: true,
			onCell,
			render: (val) => inputFormat(val ?? 0),
		},

		//quy che khoan

		{
			title: 'Tổng cộng',
			dataIndex: 'thanhTien',
			width: 60,
			hide: type !== ELoaiPhuCap.QUY_CHE,
			align: 'center',
			sortable: true,
			onCell,
			render: (val) => inputFormat(val ?? 0),
		},

		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
			align: 'center',
			onCell,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						// disabled={rec.active}
						tooltip={rec?.active ? 'Trạng thái đang kích hoạt không được sửa bản ghi' : 'Chỉnh sửa'}
						onClick={() => {
							handleEdit(rec);
						}}
						type='link'
						icon={<EditOutlined />}
					/>
					<Popconfirm
						// disabled={rec.active}
						onConfirm={() => {
							deleteModel(rec?._id);
						}}
						title='Bạn có chắc chắn muốn xóa phụ cấp này?'
						placement='topRight'
					>
						<ButtonExtend
							// disabled={rec.active}
							tooltip={rec?.active ? 'Trạng thái đang kích hoạt không được xoá bản ghi' : 'Xoá'}
							danger
							type='link'
							icon={<DeleteOutlined />}
						/>
					</Popconfirm>
				</>
			),
		},
	];
	return (
		<>
			<TableBase
				// title={'Phụ cấp ăn trưa'}
				modelName={modalName}
				columns={columns}
				Form={Form}
				hideCard
				dataState={
					[ELoaiPhuCap.QUY_CHE, ELoaiPhuCap.TANG_THEM]?.includes(type as ELoaiPhuCap) ? 'dataPhake' : 'danhSach'
				}
				dependencies={[page, limit, condition, dataThang, dataNam]}
				getData={getData}
				widthDrawer={800}
				buttons={{ create: true, export: true, import: true }}
				otherButtons={[
					<>
						<Popconfirm
							title={'Trong quá trình khởi tạo có thể dữ liệu đã khởi tạo trước bị xoá, bạn muốn khởi tạo lại?'}
							onConfirm={() => handleInitData(dataThang, dataNam, getData)}
						>
							<ButtonExtend icon={<PlayCircleOutlined />} title={'Khởi tạo'}>
								Khởi tạo
							</ButtonExtend>
						</Popconfirm>
						<Select
							style={{ width: 120 }}
							value={dataThang}
							onChange={(value) => {
								setDataThang(value);
							}}
							placeholder={'Chọn tháng'}
							options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
								value: val,
								label: `Tháng ${val}`,
							}))}
						/>
						<MyDatePicker
							value={moment().add(dataNam)}
							picker={'year'}
							pickerStyle={'year'}
							format={'YYYY'}
							style={{ width: 120 }}
							onChange={(val) => {
								setDataNam(moment(val).year());
							}}
						/>
					</>,
				]}
			/>
		</>
	);
};
export default PhuCapPage;

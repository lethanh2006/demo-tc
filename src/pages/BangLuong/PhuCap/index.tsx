import { IColumn } from '@/components/Table/typing';
import { Form, InputNumber, Modal, Popconfirm } from 'antd';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EditOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useModel, history } from 'umi';
import TableBase from '@/components/Table';
import { useState } from 'react';
import moment from 'moment';
import { inputFormat } from '@/utils/utils';
import ExpandText from '@/components/ExpandText';
import { ELoaiPhuCap } from '@/services/ToChucNhanSu/BangLuong/constants';

interface IProps {
	modalName: any;
	idDonVi?: string;
	type?: ELoaiPhuCap;
	Form?: React.FC;
	dataPhake?: any[];
}

const PhuCapPage = (props: IProps) => {
	const { modalName, Form: FormThemMoi, type, idDonVi } = props;
	const modal = useModel(modalName);
	const { getModel, handleEdit, handleView, deleteModel, handleInitData, page, limit, condition } = modal;
	const [dataThang, setDataThang] = useState<any>(moment().month() + 1);
	const [dataNam, setDataNam] = useState<any>(moment().year());

	const [visibleMucChi, setVisibleMucChi] = useState<boolean>(false);

	const getData = () => {
		// getModel({ thang: dataThang, nam: dataNam, idDonVi: idDonVi });
		//@ts-ignore
		getModel({ thang: +history?.location?.query?.thang, nam: +history?.location?.query?.nam, idDonVi: idDonVi });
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
			dataIndex: 'tenDonVi',
			width: 220,
			filterType: 'string',
			onCell,
		},

		//Phu cap an trua
		{
			title: 'Định mức',
			dataIndex: 'dinhMuc',
			width: 120,
			align: 'right',
			hide: type !== ELoaiPhuCap.AN_TRUA,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Mức phụ cấp',
			dataIndex: 'mucPhuCap',
			width: 120,
			hide: type !== ELoaiPhuCap.AN_TRUA,
			sortable: true,
			align: 'center',
			onCell,
			render: (val) => `${val ? val : ''}`,
		},
    {
      title: 'Ngày làm thực tế',
      dataIndex: 'ngayLamThucTe',
      width: 150,
      hide: type !== ELoaiPhuCap.AN_TRUA,
      sortable: true,
      align: 'right',
      onCell,
      render: (val) => `${val ? `${val} ngày` : ''}`,
    },
		{
			title: 'Thành tiền',
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.AN_TRUA,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		//tang them

		{
			title: 'Mức chi',
			dataIndex: 'mucChi',
			width: 120,
			align: 'right',
			hide: type !== ELoaiPhuCap.TANG_THEM,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tỷ lệ hưởng',
			dataIndex: 'tyLe',
			width: 120,
			hide: type !== ELoaiPhuCap.TANG_THEM,
			sortable: true,
			align: 'center',
			onCell,
			render: (val) => `${val}%`,
		},
		{
			title: 'Số tiền',
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.TANG_THEM,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		//hoc vien

		{
			title: 'PC Học viện(Tỷ lệ)',
			dataIndex: 'tyLe',
			width: 150,
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			sortable: true,
			align: 'center',
			onCell,
			render: (val) => `${val}%`,
		},
		{
			title: 'Số tháng được hưởng',
			dataIndex: 'soThangDuocHuong',
			width: 150,
			align: 'center',
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			onCell,
			render: (val) => inputFormat(val ?? 0),
		},

		{
			title: 'Số tiền',
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		//quy che khoan

		{
			title: 'Tổng cộng',
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.QUY_CHE,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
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
					{/*{[ELoaiPhuCap.TANG_THEM].includes(type as ELoaiPhuCap) && (*/}
					{/*	<Popconfirm*/}
					{/*		// disabled={rec.active}*/}
					{/*		onConfirm={() => {*/}
					{/*			deleteModel(rec?._id);*/}
					{/*		}}*/}
					{/*		title='Bạn có chắc chắn muốn xóa phụ cấp này?'*/}
					{/*		placement='topRight'*/}
					{/*	>*/}
					{/*		<ButtonExtend*/}
					{/*			// disabled={rec.active}*/}
					{/*			tooltip={rec?.active ? 'Trạng thái đang kích hoạt không được xoá bản ghi' : 'Xoá'}*/}
					{/*			danger*/}
					{/*			type='link'*/}
					{/*			icon={<DeleteOutlined />}*/}
					{/*		/>*/}
					{/*	</Popconfirm>*/}
					{/*)}*/}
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
				Form={FormThemMoi}
				hideCard
				dependencies={[page, limit, condition, dataThang, dataNam]}
				getData={getData}
				widthDrawer={1000}
				formProps={{
					getData: getData,
				}}
				buttons={{ create: false, export: true, import: false }}
				otherButtons={[
					<>
						<Popconfirm
							title={'Trong quá trình khởi tạo có thể dữ liệu đã khởi tạo trước bị xoá, bạn muốn khởi tạo lại?'}
							onConfirm={() => {
								if ([ELoaiPhuCap.TANG_THEM].includes(type as ELoaiPhuCap)) {
									setVisibleMucChi(true);
								} else {
									handleInitData(dataThang, dataNam, getData);
								}
							}}
						>
							<ButtonExtend className={'btn-success'} icon={<PlayCircleOutlined />} title={'Khởi tạo'}>
								Khởi tạo
							</ButtonExtend>
						</Popconfirm>
					</>,
				]}
			>
				{/*<Space style={{ marginBottom: 12 }}>*/}
				{/*	<Select*/}
				{/*		style={{ width: 120 }}*/}
				{/*		value={dataThang}*/}
				{/*		onChange={(value) => {*/}
				{/*			setDataThang(value);*/}
				{/*		}}*/}
				{/*		placeholder={'Chọn tháng'}*/}
				{/*		options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({*/}
				{/*			value: val,*/}
				{/*			label: `Tháng ${val}`,*/}
				{/*		}))}*/}
				{/*	/>*/}
				{/*	<MyDatePicker*/}
				{/*		value={moment().add(dataNam)}*/}
				{/*		picker={'year'}*/}
				{/*		pickerStyle={'year'}*/}
				{/*		format={'YYYY'}*/}
				{/*		style={{ width: 120 }}*/}
				{/*		onChange={(val) => {*/}
				{/*			setDataNam(moment(val).year());*/}
				{/*		}}*/}
				{/*	/>*/}
				{/*</Space>*/}

				<Modal
					destroyOnClose
					title={'Nhập mức chi'}
					visible={visibleMucChi}
					onCancel={() => setVisibleMucChi(false)}
					footer={null}
				>
					<Form
						onFinish={(values) => {
							handleInitData(dataThang, dataNam, getData, values?.mucChi);
							setVisibleMucChi(false);
						}}
						layout={'vertical'}
					>
						<Form.Item name={'mucChi'} label={'Mức chi'}>
							<InputNumber placeholder={'Nhập mức chi'} style={{ width: '100%' }} formatter={inputFormat} min={0} />
						</Form.Item>
						<div style={{ display: 'flex', justifyContent: 'center' }}>
							<ButtonExtend style={{ marginRight: 8 }} htmlType={'submit'} type={'primary'} title={'Khởi tạo'}>
								Khởi tạo
							</ButtonExtend>
							<ButtonExtend onClick={() => setVisibleMucChi(false)}>Đóng</ButtonExtend>
						</div>
					</Form>
				</Modal>
			</TableBase>
		</>
	);
};
export default PhuCapPage;

import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import { exportDuToanKinhPhi, taiBieuMauImportDuToanKinhPhi } from '@/services/KeHoachNam';
import { EDoiTuongKinhPhi, mapDoiTuongKinhPhi } from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { inputFormat } from '@/utils/utils';
import {
	DeleteOutlined,
	DownloadOutlined,
	EditOutlined,
	ExportOutlined,
	FormOutlined,
	ImportOutlined,
	MenuOutlined,
	PlusCircleOutlined,
} from '@ant-design/icons';
import { Modal, Popconfirm, Popover, Space, Table } from 'antd';
import fileDownload from 'js-file-download';
import _ from 'lodash';
import { useState } from 'react';
import { useModel } from 'umi';
import FormDuToanKinhPhi from './Form';
import ModalGhiChu from './components/ModalGhiChu';
import ModalImportDuToanKinhPhi from './components/ModalImport';

const FormItemDuToanKinhPhi = (props: {
	value?: any[];
	onChange?: (data: KeHoachNam.IDuToanKinhPhi[]) => void;
	disabled?: boolean;
}) => {
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');
	const { handleEdit, setVisibleForm, visibleForm, setEdit, edit, record, setRecord, setIsView, isView, handleView } =
		useModel('kehoachnam.dutoankinhphi');
	const { value = [], onChange, disabled } = props;
	const [loadingDowLoad, setLoadingDowLoad] = useState<boolean>(false);
	const [visibleImport, setVisibleImport] = useState<boolean>(false);
	const [loadingExport, setLoadingExport] = useState<boolean>(false);
	const [visibleGhiChu, setVisibleGhiChu] = useState<boolean>(false);

	const onDelete = (index: number) => {
		const data = [...value];
		data.splice(index, 1);
		if (onChange) onChange(data);
	};

	const onAdd = (rec: KeHoachNam.IDuToanKinhPhi) => {
		if (!record?.index) {
			const data = [...value, rec];
			if (onChange) onChange(data);
			setVisibleForm(false);
		} else {
			const data = [...value];
			data.splice(record?.index - 1, 1, rec);
			if (onChange) onChange(data);
			setVisibleForm(false);
		}
	};

	const onCell = (rec: KeHoachNam.IDuToanKinhPhi) => ({
		onClick: () => handleView(rec),
		style: { cursor: 'pointer' },
	});

	const handleTaiBieuMau = () => {
		setLoadingDowLoad(true);
		taiBieuMauImportDuToanKinhPhi().then((res) => {
			fileDownload(res.data, 'Biểu mẫu dự toán kinh phí.xlsx');
			setLoadingDowLoad(false);
		});
	};

	const handleExport = () => {
		setLoadingExport(true);
		exportDuToanKinhPhi(recKeHoachHoatDong?._id ?? '').then((res) => {
			fileDownload(res.data, 'Danh sách dự toán kinh phí.xlsx');
			setLoadingExport(false);
		});
	};

	const onSortEnd = (recordTemp: KeHoachNam.IDuToanKinhPhi, newIndex: number): void => {
		const currentIndex = value.findIndex((item, index) => recordTemp?.soThuTu - 1 === index);

		if (newIndex < 0 || newIndex >= value.length) {
			console.error('Vị trí đích không hợp lệ');
			return;
		}
		const newArray = [...value];
		const objectToMove = newArray.splice(currentIndex, 1)[0];
		newArray.splice(newIndex, 0, objectToMove);

		const arr = newArray.map((obj, ind) => {
			const newObj = { ...obj, soThuTu: ind + 1 };
			return newObj;
		});

		if (onChange) {
			onChange(arr);
		}
	};

	const columns: IColumn<any & { index: number }>[] = [
		{
			title: 'Hoạt động',
			dataIndex: 'hoatDong',
			width: 180,
			filterType: 'string',
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
			onCell,
		},
		{
			title: 'ĐVT',
			dataIndex: 'donViTinh',
			align: 'center',
			width: 120,
			onCell,
		},
		{
			title: 'Số lượng',
			width: 260,
			children: [
				{
					title: 'Người',
					dataIndex: 'soLuongNguoi',
					align: 'center',
					width: 80,
					onCell,
				},
				{
					title: 'Ngày',
					dataIndex: 'soLuongNgay',
					align: 'center',
					width: 80,
					onCell,
				},
				{
					title: 'Khác',
					dataIndex: 'soLuongKhac',
					align: 'center',
					width: 80,

					onCell,
				},
			],
		},
		{
			title: 'Định mức (VNĐ)',
			dataIndex: 'dinhMuc',
			align: 'center',
			width: 100,
			render: (val, rec) => inputFormat(val),
			filterType: 'number',
			sortable: true,
			onCell,
		},
		{
			title: 'Thành tiền (VNĐ)',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				rec?.dinhMuc
					? inputFormat((rec?.soLuongNguoi ?? 1) * (rec?.soLuongNgay ?? 1) * (rec?.soLuongKhac ?? 1) * rec?.dinhMuc)
					: 0,
			onCell,
		},
		{
			title: 'Đối tượng',
			dataIndex: 'doiTuongThi',
			width: 120,
			render: (val, rec) => mapDoiTuongKinhPhi[val as EDoiTuongKinhPhi],
			filterType: 'select',
			filterData: Object.values(EDoiTuongKinhPhi).map((item) => ({
				label: mapDoiTuongKinhPhi[item],
				value: item,
			})),
			onCell,
		},
		{
			title: 'Tiến độ hoàn thành',
			dataIndex: 'tienDoHoanThanh',
			width: 120,
			onCell,
		},
		{
			title: 'Chứng từ yêu cầu',
			dataIndex: 'chungTuYeuCau',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<Popover
					placement='left'
					content={
						<>
							{/* <ButtonExtend
								tooltip='Duyệt'
								type='link'
								className='text-success'
								// onClick={() => {
								// 	setRecord(rec);
								// 	setVisibleGhiChu(true);
								// }}
								icon={<CheckOutlined />}
							/>
							<ButtonExtend
								tooltip='Gửi'
								type='link'
								onClick={() => {
									setRecord(rec);
									setVisibleDonVi(true);
								}}
								icon={<SendOutlined />}
							/> */}
							<ButtonExtend
								tooltip='Ghi chú nội bộ'
								type='link'
								onClick={() => {
									setRecord(rec);
									setVisibleGhiChu(true);
								}}
								icon={<FormOutlined />}
							/>
							<ButtonExtend tooltip='Chỉnh sửa' type='link' onClick={() => handleEdit(rec)} icon={<EditOutlined />} />
							<Popconfirm
								onConfirm={() => onDelete(rec.index - 1)}
								title='Bạn có chắc chắn muốn xóa dự toán này?'
								placement='topRight'
							>
								<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
							</Popconfirm>
						</>
					}
				>
					<ButtonExtend type='link' icon={<MenuOutlined />} />
				</Popover>
			),
			hide: disabled,
		},
	];

	return (
		<>
			{/* <div style={{ marginBottom: 12 }}>
				<StatDuToanKinhPhi />
			</div> */}
			<TableStaticData
				data={value}
				columns={columns}
				size='small'
				addStt
				otherProps={{
					pagination: false,
					scroll: { y: 250 },
					summary: (pageData: KeHoachNam.IDuToanKinhPhi[]) => {
						const tongTien = _.sumBy(
							pageData,
							(item) => (item?.soLuongNguoi ?? 1) * (item?.soLuongNgay ?? 1) * (item?.soLuongKhac ?? 1) * item?.dinhMuc,
						);
						return (
							<Table.Summary fixed>
								<Table.Summary.Row>
									<Table.Summary.Cell align='center' index={0} colSpan={8}>
										<b>Tổng tiền: {inputFormat(tongTien ?? 0)} VNĐ</b>
									</Table.Summary.Cell>
									<Table.Summary.Cell index={1} />
									<Table.Summary.Cell index={2} />
									<Table.Summary.Cell index={3} />
									<Table.Summary.Cell index={4} />
								</Table.Summary.Row>
							</Table.Summary>
						);
					},
				}}
				hasTotal
				rowSortable
				onSortEnd={onSortEnd}
			>
				<Space wrap>
					{!disabled ? (
						<>
							<ButtonExtend
								icon={<PlusCircleOutlined />}
								onClick={() => {
									setRecord({} as KeHoachNam.IDuToanKinhPhi);
									setEdit(false);
									setIsView(false);
									setVisibleForm(true);
								}}
								size='small'
								type='primary'
							>
								Thêm mới
							</ButtonExtend>
							<ButtonExtend
								loading={loadingDowLoad}
								icon={<DownloadOutlined />}
								onClick={() => handleTaiBieuMau()}
								type='default'
								size='small'
							>
								Tải biểu mẫu
							</ButtonExtend>
							<ButtonExtend
								icon={<ImportOutlined />}
								onClick={() => setVisibleImport(true)}
								type='default'
								size='small'
							>
								Nhập dữ liệu
							</ButtonExtend>
						</>
					) : null}
					{recKeHoachHoatDong?._id ? (
						<ButtonExtend
							loading={loadingExport}
							icon={<ExportOutlined />}
							onClick={() => handleExport()}
							type='default'
							size='small'
						>
							Xuất dữ liệu
						</ButtonExtend>
					) : null}
				</Space>
			</TableStaticData>

			<Modal
				title={`${edit ? 'Chỉnh sửa' : isView ? 'Chi tiết' : 'Thêm mới'} dự toán kinh phí`}
				visible={visibleForm}
				width={800}
				footer={null}
				onCancel={() => setVisibleForm(false)}
			>
				<FormDuToanKinhPhi onOk={onAdd} />
			</Modal>

			<ModalImportDuToanKinhPhi
				visible={visibleImport}
				setVisible={setVisibleImport}
				onChange={onChange}
				value={value}
			/>

			<ModalGhiChu visibleForm={visibleGhiChu} setVisibleForm={setVisibleGhiChu} />
		</>
	);
};

export default FormItemDuToanKinhPhi;

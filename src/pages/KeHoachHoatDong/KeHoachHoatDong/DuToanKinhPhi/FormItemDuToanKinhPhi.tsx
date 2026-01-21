import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import { exportDuToanKinhPhi, taiBieuMauImportDuToanKinhPhi } from '@/services/KeHoachNam';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { inputFormat } from '@/utils/utils';
import {
	DeleteOutlined,
	DownloadOutlined,
	EditOutlined,
	ExportOutlined,
	ImportOutlined,
	MenuOutlined,
	PlusCircleOutlined,
	UnorderedListOutlined,
} from '@ant-design/icons';
import { Modal, Popconfirm, Popover, Space, Table } from 'antd';
import fileDownload from 'js-file-download';
import _ from 'lodash';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import FormDuToanKinhPhi from './Form';
import ModalGhiChu from './components/ModalGhiChu';
import ModalImportDuToanKinhPhi from './components/ModalImport';

const FormItemDuToanKinhPhi = (props: {
	value?: any[];
	onChange?: (data: KeHoachNam.IDuToanKinhPhi[]) => void;
	disabled?: boolean;
}) => {
	const intl = useIntl();
	const { record: recKeHoachHoatDong, isView: isViewKHHĐ } = useModel('kehoachnam.kehoachhoatdong');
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

	const columns: IColumn<KeHoachNam.IDuToanKinhPhi & { index: number }>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.hoatdongtitle' }),
			dataIndex: 'hoatDong',
			width: 180,
			render: (val, rec) =>
				!!rec?.idThongTinChiKeHoachHoatDong ? (
					<ExpandText>{rec?.thongTinChiKeHoachHoatDong?.chiKeHoachHoatDong?.tenKeHoach}</ExpandText>
				) : (
					<ExpandText>{val}</ExpandText>
				),
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mucchi' }),
			dataIndex: 'idThongTinChiKeHoachHoatDong',
			width: 150,
			render: (val, rec) => <ExpandText>{rec?.thongTinChiKeHoachHoatDong?.mucChi}</ExpandText>,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvitinh' }),
			dataIndex: 'donViTinh',
			align: 'center',
			width: 120,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.soluong' }),
			width: 260,
			children: [
				{
					title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.soluongnguoi' }),
					dataIndex: 'soLuongNguoi',
					align: 'center',
					width: 80,
					onCell,
				},
				{
					title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.soluongngay' }),
					dataIndex: 'soLuongNgay',
					align: 'center',
					width: 80,
					onCell,
				},
				{
					title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.soluongkhac' }),
					dataIndex: 'soLuongKhac',
					align: 'center',
					width: 80,

					onCell,
				},
			],
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dinhmucvnd' }),
			dataIndex: 'dinhMuc',
			align: 'center',
			width: 100,
			render: (val, rec) => inputFormat(val),
			filterType: 'number',
			sortable: true,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thanhtien' }),
			align: 'center',
			width: 140,
			render: (val, rec) =>
				rec?.dinhMuc
					? inputFormat(
							_.round((rec?.soLuongNguoi ?? 1) * (rec?.soLuongNgay ?? 1) * (rec?.soLuongKhac ?? 1) * rec?.dinhMuc),
						)
					: 0,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tiendohoanthanh' }),
			dataIndex: 'tienDoHoanThanh',
			width: 120,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chungtuyeuCau' }),
			dataIndex: 'chungTuYeuCau',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichu' }),
			dataIndex: 'ghiChu',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thaotac' }),
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) =>
				isViewKHHĐ ? (
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichunoibo' })}
						type='link'
						onClick={() => {
							setRecord(rec);
							setVisibleGhiChu(true);
						}}
						icon={<UnorderedListOutlined />}
						className='text-success'
					/>
				) : (
					<Popover
						placement='left'
						content={
							<>
								<ButtonExtend
									tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichunoibo' })}
									type='link'
									onClick={() => {
										setRecord(rec);
										setVisibleGhiChu(true);
									}}
									icon={<UnorderedListOutlined />}
									className='text-success'
								/>
								<ButtonExtend
									tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
									type='link'
									onClick={() => handleEdit(rec)}
									icon={<EditOutlined />}
								/>
								<Popconfirm
									onConfirm={() => onDelete(rec.index - 1)}
									title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.confirmxoadutoan' })}
									placement='topRight'
								>
									<ButtonExtend
										tooltip={intl.formatMessage({ id: 'global.button.xoa' })}
										danger
										type='link'
										icon={<DeleteOutlined />}
									/>
								</Popconfirm>
							</>
						}
					>
						<ButtonExtend type='link' icon={<MenuOutlined />} />
					</Popover>
				),
		},
	];

	return (
		<>
			<TableStaticData
				data={value}
				columns={columns}
				size='small'
				addStt
				otherProps={{
					pagination: false,
					scroll: { y: 250 },
					summary: (pageData: readonly KeHoachNam.IDuToanKinhPhi[]) => {
						const tongTien = _.sumBy(
							pageData,
							(item) => (item?.soLuongNguoi ?? 1) * (item?.soLuongNgay ?? 1) * (item?.soLuongKhac ?? 1) * item?.dinhMuc,
						);
						return (
							<Table.Summary fixed>
								<Table.Summary.Row>
									<Table.Summary.Cell align='center' index={0} colSpan={9}>
										<b>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tongtien' })}</b>
									</Table.Summary.Cell>
									<Table.Summary.Cell align='right' index={1}>
										<b> {inputFormat(_.round(tongTien) ?? 0)} VNĐ</b>
									</Table.Summary.Cell>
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
								{intl.formatMessage({ id: 'global.button.themmoi' })}
							</ButtonExtend>
							<ButtonExtend
								loading={loadingDowLoad}
								icon={<DownloadOutlined />}
								onClick={() => handleTaiBieuMau()}
								type='default'
								size='small'
							>
								{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.taibieumau' })}
							</ButtonExtend>
							<ButtonExtend
								icon={<ImportOutlined />}
								onClick={() => setVisibleImport(true)}
								type='default'
								size='small'
							>
								{intl.formatMessage({ id: 'global.button.nhapdulieu' })}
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
							{intl.formatMessage({ id: 'global.button.xuatdulieu' })}
						</ButtonExtend>
					) : null}
				</Space>
			</TableStaticData>

			<Modal
				title={`${
					edit
						? intl.formatMessage({ id: 'global.button.chinhsua' })
						: isView
						? intl.formatMessage({ id: 'global.button.xemchitiet' })
						: intl.formatMessage({ id: 'global.button.themmoi' })
				} ${intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dutoankinhphititle' })}`}
				open={visibleForm}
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

import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import { taiBieuMauImportDuToanKinhPhi } from '@/services/KeHoachNam';
import { EDonViTinh, mapDonViTinh } from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, DownloadOutlined, EditOutlined, ImportOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Modal, Popconfirm, Space, Table } from 'antd';
import fileDownload from 'js-file-download';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormDuToanKinhPhi from './Form';
import ModalImportDuToanKinhPhi from './ModalImport';

const FormItemDuToanKinhPhi = (props: {
	value?: KeHoachNam.IDuToanKinhPhi[];
	onChange?: (data: KeHoachNam.IDuToanKinhPhi[]) => void;
	getData?: () => void;
	disabled?: boolean;
}) => {
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');
	const {
		handleEdit,
		setVisibleForm,
		visibleForm,
		getAllModel,
		danhSach,
		setEdit,
		deleteModel,
		edit,
		record,
		setRecord,
		setIsView,
		isView,
		handleView,
	} = useModel('kehoachnam.dutoankinhphi');
	const { value = [], onChange, getData: getDataExternal, disabled } = props;
	const [loadingDowLoad, setLoadingDowLoad] = useState<boolean>(false);
	const [visibleImport, setVisibleImport] = useState<boolean>(false);

	const getData = () => getAllModel(undefined, undefined, { keHoachHoatDongNamId: recKeHoachHoatDong?._id });

	useEffect(() => {
		if (recKeHoachHoatDong?._id) getData();
	}, [recKeHoachHoatDong?._id]);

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

	const columns: IColumn<KeHoachNam.IDuToanKinhPhi & { index: number }>[] = [
		{
			title: 'Chi tiết công việc',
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
			width: 100,
			filterType: 'select',
			filterData: Object.values(EDonViTinh).map((item) => ({
				label: mapDonViTinh[item as EDonViTinh],
				value: item,
			})),
			render: (val, rec) =>
				val === EDonViTinh.KHAC ? <>Khác ({rec?.donViTinhKhac})</> : mapDonViTinh[val as EDonViTinh],
			onCell,
		},
		{
			title: 'SL',
			dataIndex: 'soLuong',
			align: 'center',
			width: 100,
			filterType: 'number',
			sortable: true,
			onCell,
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
			render: (val, rec) => inputFormat(rec.dinhMuc * rec.soLuong),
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
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend tooltip='Chỉnh sửa' type='link' onClick={() => handleEdit(rec)} icon={<EditOutlined />} />
					<Popconfirm
						onConfirm={() =>
							recKeHoachHoatDong?._id
								? deleteModel(rec?._id, getData).then(() => {
										if (getDataExternal) getDataExternal();
								  })
								: onDelete(rec.index - 1)
						}
						title='Bạn có chắc chắn muốn xóa công việc này?'
						placement='topRight'
					>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
			hide: disabled,
		},
	];

	return (
		<>
			<TableStaticData
				data={recKeHoachHoatDong?._id ? danhSach : value}
				columns={columns}
				size='small'
				addStt
				otherProps={{
					pagination: false,
					scroll: { y: 250 },
					summary: (pageData: KeHoachNam.IDuToanKinhPhi[]) => {
						const tongTien = _.sumBy(pageData, (item) => item.dinhMuc * item.soLuong);
						return (
							<Table.Summary fixed>
								<Table.Summary.Row>
									<Table.Summary.Cell align='center' index={0} colSpan={5}>
										<b>Tổng tiền</b>
									</Table.Summary.Cell>
									<Table.Summary.Cell align='right' index={1}>
										<b> {inputFormat(tongTien ?? 0)} VND</b>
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
			>
				{!disabled ? (
					<Space wrap>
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
						<ButtonExtend icon={<ImportOutlined />} onClick={() => setVisibleImport(true)} type='default' size='small'>
							Nhập dữ liệu
						</ButtonExtend>
					</Space>
				) : null}
			</TableStaticData>

			<Modal
				title={`${edit ? 'Chỉnh sửa' : isView ? 'Chi tiết' : 'Thêm mới'} dự toán kinh phí`}
				visible={visibleForm}
				width={800}
				footer={null}
				onCancel={() => setVisibleForm(false)}
			>
				<FormDuToanKinhPhi
					onOk={onAdd}
					getData={() => {
						getData();
						if (getDataExternal) getDataExternal();
					}}
				/>
			</Modal>

			<ModalImportDuToanKinhPhi
				visible={visibleImport}
				setVisible={setVisibleImport}
				getData={() => {
					getData();
					if (getDataExternal) getDataExternal();
				}}
			/>
		</>
	);
};

export default FormItemDuToanKinhPhi;

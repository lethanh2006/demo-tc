import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EOperatorType } from '@/components/Table/constant';
import { type IColumn } from '@/components/Table/typing';
import FilterKhoaNganh from '@/pages/DaoTao/KhoaNganh/Filter';
import { inputFormat } from '@/utils/utils';
import { CheckOutlined, ExportOutlined, EyeOutlined, ImportOutlined } from '@ant-design/icons';
import { Card, Modal } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import GiaoDichPage from '../GiaoDich';
import ConfirmGachSoDu from './components/ConfirmGachSoDu';
import ModalImportSoDu from './components/ModalImportSoDu';

const DoiSoatThanhToanPage = () => {
	const {
		getModel,
		page,
		limit,
		loading,
		exportDoiSoatModel,
		handleView,
		record,
		setRecord,
		visibleForm,
		setVisibleForm,
		selectedIds,
		setSelectedIds,
	} = useModel('thu.doisoat');
	const [visibleHoanTien, setVisibleHoanTien] = useState<boolean>(false);
	const [visibleImport, setVisibleImport] = useState<boolean>(false);
	const { record: recKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh } = useModel('daotao.nganhdaotao');

	const getData = () => {
		getModel(undefined, [
			recKhoa?.ma
				? {
						active: true,
						field: 'userMaKhoaSinhVien',
						operator: EOperatorType.INCLUDE,
						values: [recKhoa?.ma],
				  }
				: (false as any),
			recNganh?.ma
				? {
						active: true,
						field: 'userMaNganh',
						operator: EOperatorType.INCLUDE,
						values: [recNganh?.ma],
				  }
				: (false as any),
		]);
	};

	const columns: IColumn<DoiSoatThanhToan.IBalance>[] = [
		{
			title: 'Mã SV',
			dataIndex: 'userCode',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			dataIndex: 'userFullname',
			width: 160,
			filterType: 'string',
		},
		{
			title: 'Lớp hành chính',
			dataIndex: 'userLopHanhChinh',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Khóa',
			dataIndex: 'userMaKhoaSinhVien',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Ngành',
			dataIndex: 'userMaNganh',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Số dư hiện tại',
			dataIndex: 'balance',
			align: 'right',
			width: 140,
			sortable: true,
			filterType: 'number',
			render: (val) => val && `${inputFormat(val)} VND`,
		},
		{
			title: 'Thao tác',
			width: 90,
			align: 'center',
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						className='btn-success'
						disabled={rec?.balance === 0}
						onClick={() => {
							setSelectedIds([]);
							setRecord(rec);
							setVisibleHoanTien(true);
						}}
						type='link'
						icon={<CheckOutlined />}
						tooltip='Gạch số dư'
					/>

					<ButtonExtend
						onClick={() => handleView(rec)}
						type='link'
						icon={<EyeOutlined />}
						tooltip='Lịch sử giao dịch'
					/>
				</>
			),
		},
	];

	return (
		<Card title='Đối soát số dư'>
			<FilterKhoaNganh notDefault={true} />

			<TableBase
				getData={getData}
				columns={columns}
				dependencies={[page, limit, recKhoa?.ma, recNganh?.ma]}
				buttons={{ create: false }}
				modelName='thu.doisoat'
				title='Đối soát số dư'
				rowSelection
				hideCard
				otherProps={{ getData, rowKey: (rec: DoiSoatThanhToan.IBalance) => rec?.userSsoId }}
				detailRow={{ getCheckboxProps: (rec: DoiSoatThanhToan.IBalance) => ({ disabled: rec?.balance === 0 }) }}
				otherButtons={[
					<ButtonExtend
						key='export'
						icon={<ExportOutlined />}
						notHideText
						onClick={() => exportDoiSoatModel()}
						loading={loading}
					>
						Xuất dữ liệu
					</ButtonExtend>,
					<ButtonExtend key='import' icon={<ImportOutlined />} notHideText onClick={() => setVisibleImport(true)}>
						Nhập dữ liệu
					</ButtonExtend>,
					<ButtonExtend
						key='so_du'
						className='btn-success'
						disabled={!selectedIds?.length}
						type='primary'
						icon={<CheckOutlined />}
						onClick={() => setVisibleHoanTien(true)}
					>
						Gạch số dư {!!selectedIds?.length && `(${selectedIds?.length})`}
					</ButtonExtend>,
				]}
			/>

			{record?.userSsoId ? (
				<Modal
					visible={visibleForm}
					onCancel={() => setVisibleForm(false)}
					okButtonProps={{ hidden: true }}
					cancelText='Đóng'
					width={1000}
					bodyStyle={{ padding: 0 }}
				>
					<GiaoDichPage userSsoId={record?.userSsoId} />
				</Modal>
			) : null}

			<ConfirmGachSoDu visibleForm={visibleHoanTien} setVisibleForm={setVisibleHoanTien} getData={getData} />
			<ModalImportSoDu
				visible={visibleImport}
				onCancel={() => setVisibleImport(false)}
				onOk={() => {
					getData();
					setVisibleImport(false);
				}}
			/>
		</Card>
	);
};

export default DoiSoatThanhToanPage;

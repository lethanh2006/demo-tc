import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EOperatorType } from '@/components/Table/constant';
import { type IColumn } from '@/components/Table/typing';
import FilterKhoaNganh from '@/pages/DaoTao/KhoaNganh/Filter';
import { inputFormat } from '@/utils/utils';
import { CheckOutlined, ExportOutlined, EyeOutlined, ImportOutlined, SearchOutlined } from '@ant-design/icons';
import { Card, Modal } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import GiaoDichPage from '../GiaoDich';
import ConfirmGachSoDu from './components/ConfirmGachSoDu';
import ModalImportSoDu from './components/ModalImportSoDu';
import ModalKiemTraSoDu from './components/ModalKiemTraSoDu';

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
	const [visibleKiemTra, setVisibleKiemTra] = useState<boolean>(false);
	const { record: recKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh } = useModel('daotao.nganhdaotao');
	const intl = useIntl();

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
			title: intl.formatMessage({ id: 'thongtinthu.doisoat.masvcccd' }),
			dataIndex: 'userCode',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.doisoat.hoten' }),
			dataIndex: 'userFullname',
			width: 160,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.doisoat.lop' }),
			dataIndex: 'userLopHanhChinh',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.doisoat.soduhientai' }),
			dataIndex: 'balance',
			align: 'right',
			width: 140,
			sortable: true,
			filterType: 'number',
			render: (val) => val && `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.doisoat.khoa' }),
			dataIndex: 'userMaKhoaSinhVien',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.doisoat.nganh' }),
			dataIndex: 'userMaNganh',
			width: 160,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.doisoat.thaotac' }),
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
						tooltip={intl.formatMessage({ id: 'thongtinthu.doisoat.gachsodu' })}
					/>

					<ButtonExtend
						onClick={() => handleView(rec)}
						type='link'
						icon={<EyeOutlined />}
						tooltip={intl.formatMessage({ id: 'thongtinthu.doisoat.lichsugiaodich' })}
					/>
				</>
			),
		},
	];

	return (
		<Card title={intl.formatMessage({ id: 'thongtinthu.doisoat.title' })}>
			<FilterKhoaNganh notDefault={true} />

			<TableBase
				getData={getData}
				columns={columns}
				dependencies={[page, limit, recKhoa?.ma, recNganh?.ma]}
				buttons={{ create: false }}
				modelName='thu.doisoat'
				title={intl.formatMessage({ id: 'thongtinthu.doisoat.title' })}
				rowSelection
				hideCard
				otherProps={{ rowKey: (rec: DoiSoatThanhToan.IBalance) => rec?.userSsoId }}
				detailRow={{ getCheckboxProps: (rec: DoiSoatThanhToan.IBalance) => ({ disabled: rec?.balance === 0 }) }}
				otherButtons={[
					<ButtonExtend
						key='export'
						icon={<ExportOutlined />}
						notHideText
						onClick={() => exportDoiSoatModel()}
						loading={loading}
					>
						{intl.formatMessage({ id: 'thongtinthu.doisoat.xuatdulieu' })}
					</ButtonExtend>,
					<ButtonExtend key='import' icon={<ImportOutlined />} notHideText onClick={() => setVisibleImport(true)}>
						{intl.formatMessage({ id: 'thongtinthu.doisoat.gachsoduhangloat' })}
					</ButtonExtend>,
					<ButtonExtend
						key='so_du'
						className='btn-success'
						disabled={!selectedIds?.length}
						type='primary'
						icon={<CheckOutlined />}
						onClick={() => setVisibleHoanTien(true)}
					>
						{intl.formatMessage(
							{ id: 'thongtinthu.doisoat.gachsoducount' },
							{ count: !!selectedIds?.length ? selectedIds?.length : '' },
						)}
					</ButtonExtend>,
					<ButtonExtend
						key='kiem_tra'
						icon={<SearchOutlined />}
						onClick={() => setVisibleKiemTra(true)}
						tooltip={intl.formatMessage({ id: 'thongtinthu.doisoat.kiemtrasodu' })}
					/>,
				]}
			/>

			{record?.userSsoId ? (
				<Modal
					open={visibleForm}
					onCancel={() => setVisibleForm(false)}
					okButtonProps={{ hidden: true }}
					cancelText={intl.formatMessage({ id: 'global.button.dong' })}
					width={1000}
					style={{ padding: 0 }}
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

			<ModalKiemTraSoDu visible={visibleKiemTra} onCancel={() => setVisibleKiemTra(false)} />
		</Card>
	);
};

export default DoiSoatThanhToanPage;

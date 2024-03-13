import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import { inputFormat } from '@/utils/utils';
import { ExportOutlined, EyeOutlined } from '@ant-design/icons';
import { Modal } from 'antd';
import { useModel } from 'umi';
import GiaoDichPage from '../GiaoDich';

const DoiSoatThanhToanPage = () => {
	const { page, limit, loading, exportDoiSoatModel, handleView, record, visibleForm, setVisibleForm } =
		useModel('thu.doisoat');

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
			width: 60,
			align: 'center',
			fixed: 'right',
			render: (val, rec) => (
				<ButtonExtend onClick={() => handleView(rec)} type='link' icon={<EyeOutlined />} tooltip='Lịch sử giao dịch' />
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				buttons={{ create: false }}
				modelName='thu.doisoat'
				title='Đối soát số dư'
				otherButtons={[
					<ButtonExtend
						icon={<ExportOutlined />}
						key='expot'
						notHideText
						onClick={() => exportDoiSoatModel()}
						loading={loading}
					>
						Xuất dữ liệu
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
		</>
	);
};

export default DoiSoatThanhToanPage;

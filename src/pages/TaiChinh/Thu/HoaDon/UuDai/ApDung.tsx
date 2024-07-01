import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import { Button, Divider } from 'antd';
import { useModel } from 'umi';

const ApDungUuDaiHoaDon = (props: { getData: () => void; onCancel: () => void }) => {
	const { record: recHoaDon, formSubmiting, applyDiscountModel } = useModel('thu.hoadon');
	const { selectedIds, setSelectedIds, danhSach } = useModel('danhmuc.uudaiuser');
	const { getData, onCancel } = props;

	const onFinish = () => {
		if (recHoaDon?.identityCode && selectedIds?.length)
			applyDiscountModel({ userUuDaiIds: selectedIds, identityCode: recHoaDon.identityCode })
				.then(() => {
					if (getData) getData();
					onCancel();
				})
				.catch((er) => console.log(er));
	};

	const columns: IColumn<UuDaiThanhToan.IUuDaiUser>[] = [
		{
			title: 'Mã',
			dataIndex: 'maUuDai',
			width: 120,
		},
		{
			title: 'Tên ưu đãi',
			dataIndex: ['uuDai', 'ten'],
			width: 200,
		},
		{
			title: 'Giá trị',
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
		},
	];

	return (
		<>
			<Divider>Danh sách ưu đãi khả dụng</Divider>
			<TableStaticData
				columns={columns}
				data={danhSach}
				otherProps={{
					pagination: false,
					rowKey: '_id',
					size: 'small',
					rowSelection: {
						type: 'checkbox',
						selectedRowKeys: selectedIds ?? [],
						preserveSelectedRowKeys: true,
						onChange: (selectedRowKeys: string[]) => setSelectedIds(selectedRowKeys),
						columnWidth: 40,
					},
				}}
				addStt
			/>

			<div className='form-footer'>
				<Button
					loading={formSubmiting}
					htmlType='submit'
					type='primary'
					onClick={onFinish}
					disabled={!selectedIds?.length}
				>
					Áp dụng
				</Button>
				<Button onClick={() => onCancel()}>Đóng</Button>
			</div>
		</>
	);
};

export default ApDungUuDaiHoaDon;

import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import { Button, Modal } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalUuDaiHoaDon = (props: { visible: boolean; setVisible: (val: boolean) => void; getData: () => void }) => {
	const { record, formSubmiting, applyDiscountModel } = useModel('thu.hoadon');
	const { getUuDaiByHoaDonModel, selectedIds, setSelectedIds } = useModel('danhmuc.uudaiuser');
	const { visible, setVisible, getData } = props;

	useEffect(() => {
		if (!visible) setSelectedIds([]);
	}, [visible]);

	const onFinish = () => {
		if (record?.identityCode && selectedIds?.length)
			applyDiscountModel({ userUuDaiIds: selectedIds, identityCode: record.identityCode })
				.then(() => {
					setVisible(false);
					if (getData) getData();
				})
				.catch((er) => console.log(er));
	};

	const columns: IColumn<UuDaiThanhToan.IUuDaiUser>[] = [
		{
			title: 'Ưu đãi',
			dataIndex: ['uuDai', 'ten'],
			width: 300,
			render: (val, rec) => `${rec.maUuDai} - ${val ?? ''}`,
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
		<Modal
			visible={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={800}
			title='Áp dụng ưu đãi sinh viên vào hóa đơn'
		>
			<div className='fw500'>Danh sách ưu đãi khả dụng</div>
			<TableBase
				modelName='danhmuc.uudaiuser'
				columns={columns}
				getData={() => getUuDaiByHoaDonModel(record?._id ?? '')}
				dependencies={[record?._id]}
				otherProps={{ pagination: false }}
				pageable={false}
				rowSelection
				hideCard
				hideTotal
				addStt={false}
				buttons={{ create: false }}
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
				<Button onClick={() => setVisible(false)}>Hủy</Button>
			</div>
		</Modal>
	);
};

export default ModalUuDaiHoaDon;

import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import { Button, Divider } from 'antd';
import { useIntl, useModel } from 'umi';

const ApDungUuDaiHoaDon = (props: { getData: () => void; onCancel: () => void }) => {
	const intl = useIntl();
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
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.uudai.ma' }),
			dataIndex: 'maUuDai',
			width: 120,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.uudai.ten_uu_dai' }),
			dataIndex: ['uuDai', 'ten'],
			width: 200,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.uudai.gia_tri' }),
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
		},
	];

	return (
		<>
			<Divider>{intl.formatMessage({ id: 'thongtinthu.phieuthu.uudai.danh_sach_kha_dung' })}</Divider>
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
						onChange: (selectedRowKeys) => setSelectedIds(selectedRowKeys as string[]),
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
					{intl.formatMessage({ id: 'thongtinthu.phieuthu.uudai.ap_dung' })}
				</Button>
				<Button onClick={() => onCancel()}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
			</div>
		</>
	);
};

export default ApDungUuDaiHoaDon;

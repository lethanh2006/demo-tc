import dayjs from '@/utils/dayjs';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import { useIntl, useModel } from 'umi';

const ModalPhatHanhHoaDon = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { visible, setVisible, getData } = props;
	const { record: recDotThu } = useModel('thu.dotthu');
	const intl = useIntl();
	const { phatHanhHoaDonModel, setSelectedIds, formSubmiting, selectedIds, currentDate, typeHoaDienDienTu } =
		useModel('thu.hoadon');

	const onFinish = () => {
		phatHanhHoaDonModel(
			{
				listId: selectedIds ?? [],
				idDotThu: selectedIds?.length ? undefined : recDotThu?._id,
				ngayHienTai: typeHoaDienDienTu === 'doi-soat' ? undefined : dayjs(currentDate).startOf('D').toISOString(),
				ngayDoiSoat: typeHoaDienDienTu === 'doi-soat' ? dayjs(currentDate).format('DD-MM-YYYY') : undefined,
			},
			getData,
		)
			.then(() => {
				setSelectedIds([]);
				setVisible(false);
			})
			.catch((err) => console.log(err));
	};

	return (
		<Modal
			title={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.modal_phat_hanh.title' })}
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
		>
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: 8,
					alignItems: 'center',
					marginBottom: 24,
				}}
			>
				<div style={{ color: 'orange', fontSize: 48 }}>
					<ExclamationCircleFilled />
				</div>
				<div style={{ textAlign: 'center' }}>
					{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.modal_phat_hanh.confirm' })}
					<b> {selectedIds?.length ?? intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.filter.tat_ca' })} </b>
					{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.modal_phat_hanh.phieu_thu_da_chon' })}
					<br />
					{typeHoaDienDienTu === 'doi-soat'
						? intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.ngay_doi_soat_gd' })
						: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.ngay_hoan_thanh_pt' })}
					: <b>{dayjs(currentDate).format('DD/MM/YYYY')}</b>
					<br />
					{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.modal_phat_hanh.ngay_phat_hanh' })}:{' '}
					<b>{dayjs().format('DD/MM/YYYY')}</b>
				</div>
			</div>

			<div style={{ marginTop: 12 }}>
				<b className='text-error'>{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.luu_y' })}:</b>{' '}
				{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.modal_phat_hanh.luu_y_desc' })}
			</div>

			<div className='form-footer'>
				<Button type='primary' loading={formSubmiting} onClick={onFinish}>
					{intl.formatMessage({ id: 'global.button.xacnhan' })}
				</Button>
				<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
			</div>
		</Modal>
	);
};

export default ModalPhatHanhHoaDon;

import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

const ModalPhatHanhHoaDon = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { visible, setVisible, getData } = props;
	const { record: recDotThu } = useModel('thu.dotthu');
	const { phatHanhHoaDonModel, setSelectedIds, formSubmiting, selectedIds, currentDate, typeHoaDienDienTu } =
		useModel('thu.hoadon');

	const onFinish = () => {
		phatHanhHoaDonModel(
			{
				ngay: moment().format('DD-MM-YYYY'),
				listId: selectedIds ?? [],
				idDotThu: selectedIds?.length ? undefined : recDotThu?._id,
				ngayHienTai: typeHoaDienDienTu === 'doi-soat' ? undefined : moment(currentDate).startOf('D').toISOString(),
				ngayDoiSoat: typeHoaDienDienTu === 'doi-soat' ? moment(currentDate).format('DD-MM-YYYY') : undefined,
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
		<Modal title='Phát hành hóa đơn điện tử' visible={visible} onCancel={() => setVisible(false)} footer={null}>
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
					Xác nhận phát hành hóa đơn điện tử cho <b>{selectedIds?.length ?? 'tất cả'} phiếu thu</b> đã chọn?
					<br />
					{typeHoaDienDienTu === 'doi-soat' ? 'Ngày đối soát giao dịch' : 'Ngày phiếu thu hoàn thành'}:{' '}
					<b>{moment(currentDate).format('DD/MM/YYYY')}</b>
					<br />
					Ngày phát hành hóa đơn: <b>{moment().format('DD/MM/YYYY')}</b>
				</div>
			</div>

			<div style={{ marginTop: 12 }}>
				<b className='text-error'>Lưu ý:</b> Việc xuất hóa đơn điện tử có thể diễn ra trong 5-10 phút (tùy số lượng hóa
				đơn cần xuất), quá trình xuất hóa đơn sẽ được hệ thống thực hiện tự động bên dưới nền. Vui lòng đợi đến khi quá
				trình hoàn tất, không thực hiện lặp lại thao tác xuất.
			</div>

			<div className='form-footer'>
				<Button type='primary' loading={formSubmiting} onClick={onFinish}>
					Xác nhận
				</Button>
				<Button onClick={() => setVisible(false)}>Hủy</Button>
			</div>
		</Modal>
	);
};

export default ModalPhatHanhHoaDon;

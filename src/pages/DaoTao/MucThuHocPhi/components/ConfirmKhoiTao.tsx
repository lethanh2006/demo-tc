import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import { useModel } from 'umi';

const ConfirmKhoiTao = (props: { visibleForm: boolean; setVisibleForm: (val: boolean) => void; onOk: () => void }) => {
	const { formSubmiting, khoiTaoMucThuHocPhiModel } = useModel('daotao.mucthuhocphi');
	const { record: recNamHoc, getAllModel: getModelNamHoc, setRecord: setNamHoc } = useModel('daotao.namhoc');
	const { visibleForm, setVisibleForm, onOk } = props;

	const onFinish = async () => {
		if (!recNamHoc?._id) return;

		khoiTaoMucThuHocPhiModel(recNamHoc?.ma ?? '')
			.then(() => {
				setVisibleForm(false);
				getModelNamHoc(false).then((rec) => setNamHoc(rec.find((item) => item._id === recNamHoc._id)));
				if (onOk) onOk();
			})
			.catch((er) => console.log(er));
	};

	return (
		<Modal
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title='Khởi tạo lại mức thu học phí'
			footer={null}
			maskClosable={false}
			width={800}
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
				<div>
					Xác nhận khởi tạo lại mức thu học phí cho <b>{recNamHoc?.ten}</b>?
				</div>
				<div>
					<i style={{ color: 'red' }}>Chú ý: Khi khởi tạo lại, toàn bộ dữ liệu cũ sẽ bị xóa hết !!!</i>
				</div>
			</div>

			<div className='form-footer'>
				<Button type='primary' loading={formSubmiting} onClick={onFinish}>
					Xác nhận
				</Button>
				<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
			</div>
		</Modal>
	);
};

export default ConfirmKhoiTao;

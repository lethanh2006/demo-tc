import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import {
	ETrangThaiDieuPhoiPhongTaiChinh,
	colorYKienDuToanKinhPhi,
	mapYKienDuToanKinhPhi,
	type EYKienDuToanKinhPhi,
} from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Alert, Button, Col, Form, Input, Modal, Row, Tag } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalGhiChu = (props: { visibleForm: boolean; setVisibleForm: (val: boolean) => void }) => {
	const { visibleForm, setVisibleForm } = props;
	const [form] = Form.useForm();
	const { record: recKHHĐ } = useModel('kehoachnam.kehoachhoatdong');
	const { record, formSubmiting, putGhiChuDuToanKinhPhiModel } = useModel('kehoachnam.dutoankinhphi');
	const { page, limit, getModel } = useModel('kehoachnam.ykiendutoankinhphi');
	const { dataChucVuNhanSu } = useModel('tochucnhansu.nhansu');
	const isTruongPhoPhong = dataChucVuNhanSu?.isBanGiamDoc || dataChucVuNhanSu?.isTruongPhongPhoPhong;
	const disabledGhiChu =
		!isTruongPhoPhong && recKHHĐ?.trangThaiDieuPhoiPhongTaiChinh === ETrangThaiDieuPhoiPhongTaiChinh.DA_XU_LY;

	const getData = () =>
		record?._id &&
		recKHHĐ?._id &&
		getModel(
			{ duToanKinhPhiId: record?._id },
			undefined,
			undefined,
			undefined,
			undefined,
			`ke-hoach-hoat-dong/${recKHHĐ?._id}`,
		);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
	}, [visibleForm]);

	const onFinish = async (value: any) => {
		await putGhiChuDuToanKinhPhiModel(record?._id ?? '', value, getData)
			.then(() => resetFieldsForm(form))
			.catch((er) => console.log(er));
	};

	const columns: IColumn<KeHoachNam.IYKienDuToanKinhPhi>[] = [
		{
			title: 'Mã cán bộ',
			dataIndex: 'maCanBoNguoiGopY',
			width: 120,
		},
		{
			title: 'Tên cán bộ',
			dataIndex: 'tenNguoiChoGopY',
			width: 150,
		},
		{
			title: 'Nội dung',
			dataIndex: 'noiDung',
			width: 200,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Thời gian',
			dataIndex: 'thoiGianGopY',
			width: 150,
			render: (val, rec) => val && moment(val).format('HH:ss DD/MM/YYYY'),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, rec) => (
				<Tag color={colorYKienDuToanKinhPhi[val as EYKienDuToanKinhPhi]}>
					{mapYKienDuToanKinhPhi[val as EYKienDuToanKinhPhi]}
				</Tag>
			),
		},
	];

	return (
		<Modal
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title='Ghi chú nội bộ dự toán kinh phí'
			footer={null}
			maskClosable={false}
			width={800}
			destroyOnClose
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					{disabledGhiChu ? (
						<Col xs={24} md={24}>
							<Alert type='success' showIcon message='Đã xử lý dự toán' />
						</Col>
					) : null}
					<Col xs={24} md={24}>
						<Form.Item name='noiDung' label='Ý kiến' rules={[...rules.required]}>
							<Input.TextArea disabled={disabledGhiChu} rows={3} placeholder='Nhập ý kiến' />
						</Form.Item>
					</Col>
					<Col xs={24} md={24}>
						<div className='fw500' style={{ marginBottom: 12 }}>
							Danh sách ý kiến dự toán
						</div>
						<TableBase
							getData={getData}
							columns={columns}
							dependencies={[page, limit, recKHHĐ?._id, record?._id]}
							Form={Form}
							modelName='kehoachnam.ykiendutoankinhphi'
							title='Ý kiến dự toán kinh phí'
							hideCard
							buttons={{ create: false }}
						/>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} disabled={disabledGhiChu} htmlType='submit' type='primary'>
						Xác nhận
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalGhiChu;

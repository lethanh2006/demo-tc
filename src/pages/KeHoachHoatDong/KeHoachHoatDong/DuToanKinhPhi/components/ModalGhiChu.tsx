import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import useCheckAccess from '@/hooks/useCheckAccess';
import {
	ETrangThaiDieuPhoiPhongTaiChinh,
	colorYKienDuToanKinhPhi,
	mapYKienDuToanKinhPhi,
	type EYKienDuToanKinhPhi,
} from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Alert, Button, Col, Form, Input, Modal, Row, Tag } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ModalGhiChu = (props: { visibleForm: boolean; setVisibleForm: (val: boolean) => void }) => {
	const intl = useIntl();
	const { visibleForm, setVisibleForm } = props;
	const [form] = Form.useForm();
	const { record: recKHHĐ } = useModel('kehoachnam.kehoachhoatdong');
	const { record, formSubmiting, putGhiChuDuToanKinhPhiModel } = useModel('kehoachnam.dutoankinhphi');
	const { page, limit, getModel } = useModel('kehoachnam.ykiendutoankinhphi');
	const isTruongPhoPhong = useCheckAccess('tai-chinh|ke-hoach-hoat-dong|phan-chuyen-vien');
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
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.macanbo' }),
			dataIndex: 'maCanBoNguoiGopY',
			width: 120,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tencanbo' }),
			dataIndex: 'tenNguoiChoGopY',
			width: 150,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.noidung' }),
			dataIndex: 'noiDung',
			width: 200,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thoigian' }),
			dataIndex: 'thoiGianGopY',
			width: 150,
			render: (val, rec) => val && dayjs(val).format('HH:ss DD/MM/YYYY'),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthai' }),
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
			open={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichunoibodutoantitle' })}
			footer={null}
			maskClosable={false}
			width={900}
			destroyOnClose
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					{disabledGhiChu ? (
						<Col xs={24} md={24}>
							<Alert
								type='success'
								showIcon
								message={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.daxulydutoan' })}
							/>
						</Col>
					) : null}
					<Col xs={24} md={24}>
						<Form.Item
							name='noiDung'
							label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ykien' })}
							rules={[...rules.required]}
						>
							<Input.TextArea
								disabled={disabledGhiChu}
								rows={3}
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapykien' })}
							/>
						</Form.Item>
					</Col>
					<Col xs={24} md={24}>
						<div className='fw500' style={{ marginBottom: 12 }}>
							{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.danhsachykiedutoantitle' })}
						</div>
						<TableBase
							getData={getData}
							columns={columns}
							dependencies={[page, limit, recKHHĐ?._id, record?._id]}
							Form={Form}
							modelName='kehoachnam.ykiendutoankinhphi'
							title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ykiendutoankinhphi' })}
							hideCard
							buttons={{ create: false }}
						/>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} disabled={disabledGhiChu} htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'global.button.xacnhan' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalGhiChu;

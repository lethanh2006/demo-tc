import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import { ETrangThaiPhongTaiChinhKHN } from '@/services/KeHoachNam/constants';
import { resetFieldsForm } from '@/utils/utils';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Col, Form, Input, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ConfirmDuyetKeHoachNam = (props: {
	visibleForm: boolean;
	setVisibleForm: (val: boolean) => void;
	onOk: () => void;
	trangThai?: ETrangThaiPhongTaiChinhKHN;
}) => {
	const intl = useIntl();
	const { onOk, visibleForm, setVisibleForm, trangThai } = props;
	const [form] = Form.useForm();
	const { record, formSubmiting, duyetKeHoachNamModel } = useModel('kehoachnam.kehoachnam');
	const { page, limit, selectedIds, setSelectedIds } = useModel('slink.nguonkinhphi');

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
			setSelectedIds([]);
		} else {
			setSelectedIds(record?.maNguonKinhPhi ?? []);
		}
	}, [visibleForm]);

	const onFinish = async (value: any) => {
		await duyetKeHoachNamModel(
			record?._id ?? '',
			selectedIds?.length
				? {
						...value,
						trangThaiDuyetPhongTaiChinh: trangThai,
						maNguonKinhPhi: selectedIds?.length ? selectedIds : null,
					}
				: {
						...value,
						trangThaiDuyetPhongTaiChinh: trangThai,
					},
			onOk,
		)
			.then(() => {
				setVisibleForm(false);
			})
			.catch((er) => console.log(er));
	};

	const columns: IColumn<NguonKinhPhi.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.manguonkinhphi' }),
			dataIndex: 'ma',
			width: 90,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tennguonkinhphi' }),
			dataIndex: 'ten',
			width: 250,
			filterType: 'string',
		},
	];

	return (
		<Modal
			open={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title={`${
				trangThai === ETrangThaiPhongTaiChinhKHN.YEU_CAU_CHINH_SUA
					? intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.yeucauchinhsua' })
					: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.xacnhanduyetdutoan' })
			}`}
			footer={null}
			maskClosable={false}
			width={trangThai === ETrangThaiPhongTaiChinhKHN.YEU_CAU_CHINH_SUA ? 600 : 800}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					<Col xs={24} md={24}>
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
								{trangThai === ETrangThaiPhongTaiChinhKHN.YEU_CAU_CHINH_SUA
									? intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.confirmyeucauchinhsuakhn' })
									: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.confirmduyetkhn' })}
								?
							</div>
						</div>
					</Col>
					{trangThai === ETrangThaiPhongTaiChinhKHN.YEU_CAU_CHINH_SUA ? (
						<Col xs={24} md={24}>
							<Form.Item name='ghiChu' label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichu' })}>
								<Input.TextArea
									rows={3}
									placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapghichu' })}
								/>
							</Form.Item>
						</Col>
					) : (
						<Col xs={24}>
							<div className='fw500'>
								{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.danhsachnguonkinhphi' })}
							</div>
							<TableBase
								columns={columns}
								dependencies={[page, limit]}
								modelName='slink.nguonkinhphi'
								title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nguonkinhphi' })}
								buttons={{ create: false }}
								hideCard
								otherProps={{
									rowKey: (rec: NguonKinhPhi.IRecord) => rec.ma,
									rowSelection: {
										type: 'checkbox',
										selectedRowKeys: selectedIds ?? [],
										onChange: (selectedRowKeys: any[]) => setSelectedIds(selectedRowKeys),
										columnWidth: 40,
									},
								}}
							/>
						</Col>
					)}
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'global.button.xacnhan' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ConfirmDuyetKeHoachNam;

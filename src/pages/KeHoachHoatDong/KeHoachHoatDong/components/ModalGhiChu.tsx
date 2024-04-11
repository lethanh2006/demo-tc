import ExpandText from '@/components/ExpandText';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import { ETrangThaiKeHoachHoatDong } from '@/services/KeHoachNam/constants';
import rules from '@/utils/rules';
import { Button, Col, Form, Input, Modal, Row } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalGhiChu = (props: { getData: any; visibleForm: boolean; setVisibleForm: (val: boolean) => void }) => {
	const { getData, visibleForm, setVisibleForm } = props;
	const [form] = Form.useForm();
	const { record, formSubmiting, ghiChuTaiChinhModel, setRecord } = useModel('kehoachnam.kehoachhoatdong');

	useEffect(() => {
		if (!visibleForm) form.resetFields();
	}, [visibleForm]);

	const onFinish = async (value: any) => {
		await ghiChuTaiChinhModel(record?._id ?? '', {
			...value,
		})
			.then((res) => {
				if (getData) getData().then((rec: any) => setRecord(rec?.find((item: any) => item?._id === record?._id)));
				form.resetFields();
			})
			.catch((er) => console.log(er));
	};

	const columns: IColumn<any>[] = [
		{
			title: 'Mã cán bộ',
			dataIndex: 'maCanBoNguoiGopY',
			width: 90,
		},
		{
			title: 'Tên cán bộ',
			dataIndex: 'tenNguoiChoGopY',
			width: 150,
		},
		{
			title: 'Thời gian',
			dataIndex: 'thoiGianGopY',
			width: 120,
			render: (val, rec) => val && moment(val).format('HH:ss DD/MM/YYYY'),
		},
		{
			title: 'Nội dung',
			dataIndex: 'noiDung',
			width: 200,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
	];

	return (
		<Modal
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title='Ghi chú nội bộ'
			footer={null}
			maskClosable={false}
			width={800}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					<Col xs={24} md={24}>
						<Form.Item name='noiDung' label='Nội dung' rules={[...rules.required]}>
							<Input.TextArea rows={3} placeholder='Nhập nội dung' />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<div className='fw500'>Danh sách ghi chú</div>
						<TableStaticData data={record?.thongTinGhiChuDuToan ?? []} columns={columns} size='small' addStt hasTotal />
					</Col>
				</Row>

				<div className='form-footer'>
					<Button
						disabled={
							record?.phongTaiChinhDuyet !== ETrangThaiKeHoachHoatDong.CHO_DUYET ||
							record?.phongTaiChinhDuyet !== ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA
						}
						loading={formSubmiting}
						htmlType='submit'
						type='primary'
					>
						Xác nhận
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalGhiChu;

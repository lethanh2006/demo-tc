import MyDatePicker from '@/components/MyDatePicker';
import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useModel } from 'umi';

const ModalThongKeChiTietKhoanThu = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const [form] = Form.useForm();
	const { thongKeKhoanThuChiTietModel, formSubmiting, selectedIds, page, limit, setSelectedIds } =
		useModel('thu.khoanthu');
	const { visible, setVisible } = props;
	const thoiGianBatDau = Form.useWatch('thoiGianBatDau', form);

	const onCancel = () => {
		resetFieldsForm(form);
		setSelectedIds([]);
		setVisible(false);
	};

	const onFinish = (values: any) => {
		if (selectedIds?.length)
			thongKeKhoanThuChiTietModel({ maKhoanThuList: selectedIds, ...values })
				.then()
				.catch((er) => console.log(er))
				.finally(() => onCancel());
	};

	const columns: IColumn<KhoanThu.IRecord>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Tên loại khoản thu',
			dataIndex: 'name',
			width: 200,
			filterType: 'string',
		},
		{
			title: 'Nguồn thu',
			dataIndex: 'maNguonThu',
			width: 160,
			render: (val, rec) => rec.nguonThuChiTiet?.name ?? val,
		},
	];

	return (
		<Modal open={visible} onCancel={onCancel} footer={null} width={800} title='Thống kê chi tiết loại khoản thu'>
			<Form layout='vertical' onFinish={onFinish} form={form}>
				<Row gutter={[12, 0]}>
					<Col span={24} md={12}>
						<Form.Item name='thoiGianBatDau' label='Thời gian bắt đầu' rules={[...rules.required]}>
							<MyDatePicker format='HH:mm DD/MM/YYYY' showTime={{ showHour: true, showMinute: true }} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='thoiGianKetThuc'
							label='Thời gian kết thúc'
							rules={[...rules.sauThoiDiem(thoiGianBatDau, 'Thời gian bắt đầu')]}
						>
							<MyDatePicker
								format='HH:mm DD/MM/YYYY'
								showTime={{ showHour: true, showMinute: true }}
								disabledDate={(val) => dayjs(val).isBefore(thoiGianBatDau)}
							/>
						</Form.Item>
					</Col>

					<Col span={24}>Chọn các loại khoản thu cần thống kê</Col>
					<Col span={24}>
						<TableBase
							columns={columns}
							dependencies={[page, limit]}
							modelName='thu.khoanthu'
							title='Loại khoản thu'
							rowSelection
							hideCard
							buttons={{ create: false, filter: false }}
							otherProps={{
								size: 'small',
								rowKey: (rec: KhoanThu.IRecord) => rec.ma,
							}}
						/>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} type='primary' htmlType='submit' disabled={!selectedIds?.length}>
						Xác nhận
					</Button>
					<Button onClick={onCancel}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalThongKeChiTietKhoanThu;

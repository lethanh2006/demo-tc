import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import { PhuCapTangThem } from '@/services/ToChucNhanSu/BangLuong/PhuCap/PhuCapTangThem/typings';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EditOutlined } from '@ant-design/icons';
import { inputFormat, inputParse } from '@/utils/utils';
import FormDanhSachLuongTangThem from '@/pages/BangLuong/QuyetToan/components/FormDanhSachLuongTangThem';
import { Button, Form, FormInstance, InputNumber, Modal } from 'antd';
import { useState } from 'react';
import rules from '@/utils/rules';

interface IProps {
	value?: any;
	form: FormInstance;
	disabled?: boolean;
}

const DanhSachLuongTangThem = (props: IProps) => {
	const { value, form, disabled } = props;
	const [visibleInit, setVisibleInit] = useState<boolean>(false);

	const [edit, setEdit] = useState<boolean>(false);
	const [isView, setIsView] = useState<boolean>(false);
	const [record, setRecord] = useState<any>();
	const [visibleForm, setVisibleForm] = useState<boolean>(false);

	const onCell = (rec: PhuCapTangThem.IRecord) => ({
		onClick: () => {
			setRecord(rec);
			setIsView(true);
			setVisibleForm(true);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<PhuCapTangThem.IRecord>[] = [
		{
			title: 'Tháng',
			dataIndex: 'thang',
			width: 90,
			align: 'center',
			onCell,
		},
		{
			title: 'Tỉ lệ hưởng',
			dataIndex: 'tyLe',
			width: 120,
			align: 'center',
			onCell,
			render: (val) => (val ? `${val}%` : ''),
		},
		{
			title: 'Số tiền',
			dataIndex: 'thanhTien',
			width: 150,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			hide: disabled,
			render: (val, rec) => (
				<>
					<ButtonExtend
						onClick={() => {
              setIsView(false)
							setEdit(true);
							setRecord(rec);
							setVisibleForm(true);
						}}
						type='link'
						icon={<EditOutlined />}
					/>
				</>
			),
		},
	];

	return (
		<>
			<TableStaticData
				otherProps={{ size: 'small', pagination: false }}
				size={'small'}
				addStt
				data={value}
				columns={columns}
				showEdit={visibleForm}
				setShowEdit={(val) => {
					setVisibleForm(val);
				}}
				Form={FormDanhSachLuongTangThem}
				formProps={{
					formProps: form,
					edit: edit,
					isView: isView,
					record: record,
					setVisibleForm: setVisibleForm,
				}}
				otherButtons={[
					<>
						<Button disabled={disabled} size={'small'} onClick={() => setVisibleInit(true)}>
							Nhập hệ số
						</Button>
					</>,
				]}
			/>
			<Modal
				destroyOnClose
				title={'Nhập hệ số'}
				visible={visibleInit}
				onCancel={() => setVisibleInit(false)}
				footer={null}
			>
				<Form
					layout={'vertical'}
					onFinish={(val: any) => {
						const data = form.getFieldValue('thongTinPhuCapTangThem') ?? [];
						for (const object of data) {
							object.heSoDanhGia = val?.heSo;
							const tongHeSo = object?.phuCap?.reduce(
								(accumulator: any, currentValue: { heSo: any }) => accumulator + currentValue?.heSo,
								0,
							);
							object.thanhTien = Math.round(object?.mucChi * (tongHeSo + val?.heSo) * (object?.tyLe / 100));
						}

						form.setFieldsValue({
							thongTinPhuCapTangThem: data,
						});
						setVisibleInit(false);
					}}
				>
					<Form.Item name={'heSo'} label='Hệ số đánh giá kết quả làm việc' rules={[...rules.required]}>
						<InputNumber placeholder='Hệ số' style={{ width: '100%' }} formatter={inputFormat} parser={inputParse} />
					</Form.Item>
					<div className='form-footer'>
						<Button htmlType='submit' type='primary'>
							Khởi tạo
						</Button>
						<Button onClick={() => setVisibleInit(false)}>Đóng</Button>
					</div>
				</Form>
			</Modal>
		</>
	);
};
export default DanhSachLuongTangThem;

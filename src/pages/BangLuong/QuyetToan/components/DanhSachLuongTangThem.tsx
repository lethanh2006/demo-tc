import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import FormDanhSachLuongTangThem from '@/pages/BangLuong/QuyetToan/components/FormDanhSachLuongTangThem';
import { SelectHeSoHieuQua } from '@/pages/ToChucNhanSu/HeSoDanhGiaKQCongViec/Select';
import { PhuCapTangThem } from '@/services/ToChucNhanSu/BangLuong/PhuCap/PhuCapTangThem/typings';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import { EditOutlined } from '@ant-design/icons';
import { Button, Form, FormInstance, Modal } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useState } from 'react';
import { useIntl } from 'umi';

interface IProps {
	value?: any;
	formProps: FormInstance;
	disabled?: boolean;
}

const DanhSachLuongTangThem = (props: IProps) => {
	const intl = useIntl();
	const { value, formProps, disabled } = props;
	const [form] = useForm();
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
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thang' }),
			dataIndex: 'thang',
			width: 90,
			align: 'center',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tylehuong' }),
			dataIndex: 'tyLe',
			width: 120,
			align: 'center',
			onCell,
			render: (val) => (val ? `${val}%` : ''),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.sotien' }),
			dataIndex: 'thanhTien',
			width: 150,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' }),
			dataIndex: 'ghiChu',
			width: 150,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			hide: disabled,
			render: (val, rec) => (
				<>
					<ButtonExtend
						onClick={() => {
							setIsView(false);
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
				Form={FormDanhSachLuongTangThem as any}
				formProps={{
					formProps: formProps,
					edit: edit,
					isView: isView,
					record: record,
					setVisibleForm: setVisibleForm,
				}}
				otherButtons={[
					<>
						<Button disabled={disabled} size={'small'} onClick={() => setVisibleInit(true)}>
							{intl.formatMessage({ id: 'thongtinchi.bangluong.nhapheso' })}
						</Button>
					</>,
				]}
			/>
			<Modal
				destroyOnClose
				title={intl.formatMessage({ id: 'thongtinchi.bangluong.nhapheso' })}
				open={visibleInit}
				onCancel={() => setVisibleInit(false)}
				footer={null}
			>
				<Form
					form={form}
					layout={'vertical'}
					onFinish={(val: any) => {
						const data = formProps.getFieldValue('thongTinPhuCapTangThem') ?? [];
						for (const object of data) {
							object.heSoDanhGia = val?.heSoDanhGia;
							object.heSoDanhGiaId = val?.heSoDanhGiaId;
							const tongHeSo = object?.phuCap?.reduce(
								(accumulator: any, currentValue: { heSo: any }) => accumulator + currentValue?.heSo,
								0,
							);
							object.thanhTien = Math.round(
								object?.mucChi * (tongHeSo + val?.heSoDanhGia) * (object?.tyLe / 100) * object?.soThangDuocHuong,
							);
						}

						formProps.setFieldsValue({
							thongTinPhuCapTangThem: data,
						});

						setVisibleInit(false);
					}}
				>
					<Form.Item name={'tenHeSoDanhGia'} hidden />
					<Form.Item name={'heSoDanhGia'} hidden />
					<Form.Item
						name={'heSoDanhGiaId'}
						label={intl.formatMessage({ id: 'thongtinchi.bangluong.hesodanhgiakketquacongviec' })}
						rules={[...rules.required]}
					>
						<SelectHeSoHieuQua
							onChange={(vals, option) => {
								const rawData: HeSoDanhGiaHieuQuaCongViec.IRecord =
									option?.rawData as HeSoDanhGiaHieuQuaCongViec.IRecord;
								if (rawData) {
									form.setFieldsValue({
										tenHeSoDanhGia: rawData?.ten,
										heSoDanhGia: rawData?.heSo,
									});
								}
							}}
						/>
					</Form.Item>
					<div className='form-footer'>
						<Button htmlType='submit' type='primary'>
							{intl.formatMessage({ id: 'thongtinchi.bangluong.khoitao' })}
						</Button>
						<Button onClick={() => setVisibleInit(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
					</div>
				</Form>
			</Modal>
		</>
	);
};
export default DanhSachLuongTangThem;

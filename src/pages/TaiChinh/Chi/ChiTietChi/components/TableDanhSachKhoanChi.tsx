import { type IColumn } from '@/components/Table/typing';
import { type ChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/typings';
import { type KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Col, Form, InputNumber, Modal, Popconfirm, Row, Select, Table } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const TableDanhSachKhoanChi = (props: any) => {
	const intl = useIntl();
	const value: ChiTietChi.IThongTinSanPham[] = props.value;
	const onChange: (data: Partial<ChiTietChi.IThongTinSanPham>[]) => any | undefined = props.onChange;
	const {
		danhSach: danhSachNguonChi,
		record: recordNguonChi,
		setRecord: setRecordNguonChi,
		getNguonChiKichHoatModel,
	} = useModel('chi.nguonchi');
	const {
		getAllModel: getAllKhoanChi,
		danhSach: danhSachKhoanChi,
		record: recordKhoanChi,
		setRecord: setRecordKhoanChi,
	} = useModel('chi.khoanchi');
	const {
		danhSach: danhSachMucChi,
		getAllModel: getAllMucChi,
		record: recordMucChi,
		setRecord: setRecordMucChi,
	} = useModel('chi.mucchi');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [form] = Form.useForm<ChiTietChi.IThongTinSanPham>();

	useEffect(() => {
		getNguonChiKichHoatModel();
	}, []);

	const onFinish = (val: ChiTietChi.IThongTinSanPham) => {
		onChange([
			...value,
			{
				nguonChi: recordNguonChi ?? ({} as NguonChi.IRecord),
				khoanChi: recordKhoanChi ?? ({} as KhoanChi.IRecord),
				mucChi: recordMucChi,
				giaTien: val.giaTien ?? 0,
				soLuong: val.soLuong,
				layTuMucChi: !!recordMucChi?._id,
			},
		]);
		setVisibleModal(false);
	};

	const onDelete = (rec: any) => {
		const data = [...value];
		data.splice(rec.stt - 1, 1);
		onChange(data);
	};

	const onChangeNguonChi = (val: string) => {
		setRecordNguonChi(danhSachNguonChi?.find((i) => i._id === val));
		getAllKhoanChi(false, undefined, { NguonChi: val });
		setRecordKhoanChi(undefined);
		setRecordMucChi(undefined);
		form.setFieldsValue({ khoanChi: undefined, mucChi: undefined, giaTien: undefined });
	};

	const onChangeKhoanChi = (val: string) => {
		setRecordKhoanChi(danhSachKhoanChi?.find((i) => i._id === val));
		getAllMucChi(false, undefined, { KhoanChi: val });
		setRecordMucChi(undefined);
		form.setFieldsValue({ mucChi: undefined, giaTien: undefined });
	};

	const onChangeMucChi = (val: string) => {
		const mt = danhSachMucChi?.find((i) => i._id === val);
		setRecordMucChi(mt);
		form.setFieldsValue({ giaTien: mt?.donGia });
	};

	const columns: IColumn<ChiTietChi.IThongTinSanPham>[] = [
		{ title: intl.formatMessage({ id: 'thongtinchi.chitietchi.stt' }), dataIndex: 'stt', width: 60, align: 'center' },
		{
			title: intl.formatMessage({ id: 'thongtinchi.chitietchi.nguonchi' }),
			dataIndex: ['nguonChi', 'name'],
			width: 100,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.chitietchi.khoanchi' }),
			dataIndex: ['khoanChi', 'ten'],
			width: 120,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.chitietchi.mucchi' }),
			dataIndex: ['mucChi', 'ten'],
			width: 120,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.chitietchi.sotienphaichi' }),
			dataIndex: 'giaTien',
			width: 80,
			align: 'center',
			render: (val) => inputFormat(val),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.chitietchi.soluong' }),
			dataIndex: 'soLuong',
			width: 60,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.chitietchi.thaotac' }),
			width: 60,
			align: 'center',
			hide: !onChange,
			render: (val, rec) => (
				<>
					<Popconfirm
						title={intl.formatMessage({ id: 'thongtinchi.chitietchi.xacnhanxoamucchitietnay' })}
						onConfirm={() => onDelete(rec)}
					>
						<Button icon={<DeleteOutlined />} danger />
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<Row gutter={[12, 12]}>
			{!!onChange ? (
				<Col span={24}>
					<Button size='small' type='link' icon={<PlusOutlined />} onClick={() => setVisibleModal(true)}>
						{intl.formatMessage({ id: 'global.button.themmoi' }, { title: '' })}
					</Button>
				</Col>
			) : null}
			<Col span={24}>
				<Table
					columns={columns.filter((item) => !item.hide)}
					dataSource={value?.map((item, index) => ({ ...item, stt: index + 1 }))}
					scroll={{ x: 400 }}
					size='small'
					rowKey={(rec) => rec.stt ?? -1}
					summary={(data) => {
						let sum = 0;
						data.forEach(({ giaTien }) => (sum += giaTien ?? 0));
						return (
							<Table.Summary fixed>
								<Table.Summary.Row>
									<Table.Summary.Cell index={0} colSpan={4} align='center'>
										<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.tongcong' })}</b>
									</Table.Summary.Cell>
									<Table.Summary.Cell index={1} align='center'>
										<b>{inputFormat(sum)}</b>
									</Table.Summary.Cell>
									<Table.Summary.Cell index={2} />
								</Table.Summary.Row>
							</Table.Summary>
						);
					}}
				/>
			</Col>

			<Modal
				destroyOnClose
				open={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				title={intl.formatMessage({ id: 'global.button.themmoi' }, { title: '' })}
				width={500}
				style={{ paddingTop: 12 }}
			>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Form.Item
						name={'nguonChi'}
						label={intl.formatMessage({ id: 'thongtinchi.chitietchi.nguonchi' })}
						rules={[...rules.required]}
					>
						<Select
							showSearch
							optionFilterProp='label'
							options={danhSachNguonChi?.map((item) => ({
								key: item._id,
								value: item._id,
								label: item.ma + ' - ' + item.ten,
							}))}
							onChange={onChangeNguonChi}
							placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.chonnguonchi' })}
						/>
					</Form.Item>

					<Form.Item
						name={'khoanChi'}
						label={intl.formatMessage({ id: 'thongtinchi.chitietchi.khoanchi' })}
						rules={[...rules.required]}
					>
						<Select
							showSearch
							optionFilterProp='label'
							options={danhSachKhoanChi?.map((item) => ({
								key: item._id,
								value: item._id,
								label: item.ma + ' - ' + item.ten,
							}))}
							onChange={onChangeKhoanChi}
							placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.chonkhoanchi' })}
						/>
					</Form.Item>

					{danhSachMucChi?.length ? (
						<Form.Item
							name={'mucChi'}
							label={intl.formatMessage({ id: 'thongtinchi.chitietchi.mucchi' })}
							rules={[...rules.required]}
						>
							<Select
								showSearch
								optionFilterProp='label'
								options={danhSachMucChi?.map((item) => ({
									key: item._id,
									value: item._id,
									label: item.ma + ' - ' + item.ten,
								}))}
								onChange={onChangeMucChi}
								placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.chonmucchi' })}
							/>
						</Form.Item>
					) : null}

					<Form.Item
						name='giaTien'
						label={intl.formatMessage({ id: 'thongtinchi.chitietchi.sotienphaichi' })}
						rules={[...rules.required]}
					>
						<InputNumber
							placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.sotienphaichi' })}
							min={0}
							// addonAfter={selectAfter}
							style={{ width: '100%' }}
							formatter={inputFormat}
							parser={inputParse}
							disabled={!!recordMucChi}
						/>
					</Form.Item>

					<Form.Item
						name='soLuong'
						label={intl.formatMessage({ id: 'thongtinchi.chitietchi.soluong' })}
						rules={[...rules.required]}
					>
						<InputNumber
							placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.soluong' })}
							min={1}
							style={{ width: '100%' }}
						/>
					</Form.Item>

					<Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 18 }}>
						<Button style={{ marginRight: 8 }} htmlType='submit' type='primary'>
							{intl.formatMessage({ id: 'global.button.themmoi' })}
						</Button>
						<Button onClick={() => setVisibleModal(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
					</Form.Item>
				</Form>
			</Modal>
		</Row>
	);
};

export default TableDanhSachKhoanChi;

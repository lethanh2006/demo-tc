import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import { SelectLoaiPhuCap } from '@/pages/DanhMuc/DMLoaiPhuCap/Select';
import { kiemTraCongThuc } from '@/services/DanhMuc/LoaiBangLuong';
import { ELoai, LoaiGiaTri, MapTitleLoaiGiaTri } from '@/services/DanhMuc/LoaiBangLuong/constants';
import type { DMBangLuong } from '@/services/DanhMuc/LoaiBangLuong/typing';
import type { LoaiPhuCap } from '@/services/DanhMuc/LoaiPhuCap/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { InfoCircleOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, Checkbox, Col, Form, Input, InputNumber, message, Modal, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const FormThemMoi = () => {
    const intl = useIntl();
	const { edit, formSubmiting, setVisibleForm, record, visibleForm, postModel, putModel, getAllModel, isView } =
		useModel('danhmuc.loaibangluong');
	const [form] = Form.useForm();
	const [allDanhMuc, setAllDanhMuc] = useState<DMBangLuong.IRecord[]>([]);
	const dataCongThuCoBan = Object.entries(MapTitleLoaiGiaTri)?.map((val) => {
		return { ma: val?.[0], tenPhuCap: val?.[1] };
	});

	function convertFormulaStringToArray(formulaString: string) {
		// Tạo một mảng để lưu trữ các phần tử kết quả
		const resultArray: DMBangLuong.ICongThuc[] = [];

		// Tách chuỗi công thức thành các từ riêng biệt
		const tokens = formulaString.split(' ');

		// Biến để theo dõi số thứ tự của phần tử
		let order = 0;

		// Duyệt qua từng token trong chuỗi
		for (let i = 0; i < tokens.length; i++) {
			const token: LoaiGiaTri | number = tokens[i] as LoaiGiaTri;
			let type = null;
			let operator = null;
			let value = null;
			let valueType: LoaiGiaTri | null = null;
			const listLoaiGiaTri = Object.values(LoaiGiaTri);
			const isSpecialCharacter = /[^\w\s]/.test(token);

			// Xác định loại của token
			// if (['+', '-', '*', '/', '(', ')'].includes(token)) {
			if (isSpecialCharacter) {
				type = ELoai.TOAN_TU;
				operator = token;
				//@ts-ignore
			} else if (!isNaN(token)) {
				// Kiểm tra xem token có phải là một số không
				type = ELoai.GIA_TRI;
				value = +token;
				valueType = LoaiGiaTri.HE_SO; // Giá trị mặc định khi token là một số
			} else {
				type = ELoai.GIA_TRI;
				value = null; // Giá trị mặc định khi token không phải là một số
				valueType = token;
			}

			// Thêm đối tượng mới vào mảng kết quả
			resultArray.push({
				soThuTu: order++,
				maDanhMuc: listLoaiGiaTri?.includes(valueType as LoaiGiaTri) ? null : valueType,
				tenPhuCap: null,
				loai: type,
				loaiToanTu: operator,
				loaiGiaTri: listLoaiGiaTri?.includes(valueType as LoaiGiaTri) ? valueType : LoaiGiaTri.HE_SO,
				giaTri: value,
			});
		}

		return resultArray;
	}

	function convertArrayToFormula(array: any) {
		let formulaString = '';

		// Lặp qua từng phần tử trong mảng
		for (let i = 0; i < array?.length; i++) {
			const item = array[i];

			// Nếu là phần tử toán tử, thêm toán tử vào chuỗi công thức
			if (item.loai === ELoai.TOAN_TU) {
				formulaString += item.loaiToanTu + ' ';
			}
			// Nếu là phần tử giá trị, thêm giá trị vào chuỗi công thức
			else if (item.loai === ELoai.GIA_TRI) {
				// Nếu loại giá trị không phải là số, thêm loại giá trị vào chuỗi công thức
				if (!isNaN(item.giaTri) && item.giaTri) {
					formulaString += item.giaTri + ' ';
				} else {
					if (item.loaiGiaTri && !item.maDanhMuc) {
						formulaString += item.loaiGiaTri + ' ';
					} else {
						formulaString += item.maDanhMuc + ' ';
					}
				}
			}
		}

		// Trả về chuỗi công thức
		return formulaString.trim();
	}

	function addSpacesBetweenSpecialCharacters(formulaString: string) {
		let formulaStringClone = '';
		// Sử dụng regex để thêm khoảng trắng giữa các ký tự đặc biệt
		// Biểu thức này sẽ thêm khoảng trắng trước và sau mỗi ký tự đặc biệt
		formulaStringClone = formulaString.replace(/([-+*/()])/g, ' $1 ');
		// Loại bỏ các khoảng trắng dư thừa
		formulaStringClone = formulaStringClone.trim().replace(/\s+/g, ' ');
		return formulaStringClone;
	}

	function checkFormulaValidity(formulaString: string) {
		const stack = [];

		for (let i = 0; i < formulaString.length; i++) {
			const char = formulaString[i];

			if (char === '(') {
				// Nếu gặp dấu mở ngoặc, đẩy vào stack
				stack.push(char);
			} else if (char === ')') {
				// Nếu gặp dấu đóng ngoặc, kiểm tra xem stack có rỗng không
				if (stack.length === 0) {
					return false; // Nếu stack rỗng, chuỗi không hợp lệ
				}
				stack.pop(); // Nếu stack không rỗng, loại bỏ dấu mở ngoặc khớp gần nhất
			}
		}

		// Nếu stack không rỗng sau khi kiểm tra xong toàn bộ chuỗi, chuỗi không hợp lệ
		return stack.length === 0;
	}

	function checkArrayFormulaValidity(formulaString: string) {
		const array: DMBangLuong.ICongThuc[] = convertFormulaStringToArray(
			addSpacesBetweenSpecialCharacters(formulaString),
		) as DMBangLuong.ICongThuc[];
		const arrayCheck = [...dataCongThuCoBan, ...allDanhMuc]?.map((val) => val?.ma);

		let check = true;
		for (const element of array) {
			if (element.loai === ELoai.GIA_TRI) {
				if (element.loaiGiaTri === LoaiGiaTri.HE_SO) {
					if (element?.maDanhMuc && !arrayCheck.includes(element?.maDanhMuc)) {
						check = false;
						break;
					}
				} else {
					if (element?.loaiGiaTri && !arrayCheck.includes(element?.loaiGiaTri)) {
						check = false;
						break;
					}
				}
			}
		}
		return check;
	}

	function checkArrayToanTuFormulaValidity(formulaString: string) {
		const array: DMBangLuong.ICongThuc[] = convertFormulaStringToArray(
			addSpacesBetweenSpecialCharacters(formulaString),
		) as DMBangLuong.ICongThuc[];
		const arrayCheck = ['+', '-', '*', '/', '(', ')'];

		let check = true;
		for (const element of array) {
			if (element.loai === ELoai.TOAN_TU) {
				if (element?.loaiToanTu && !arrayCheck.includes(element?.loaiToanTu)) {
					check = false;
				}
			}
		}

		return check;
	}

	const onFinish = async (values: any) => {
		try {
			if (
				checkFormulaValidity(addSpacesBetweenSpecialCharacters(values?.congThuc)) &&
				checkArrayFormulaValidity(values?.congThuc) &&
				checkArrayToanTuFormulaValidity(values?.congThuc)
			) {
				const payload = {
					...values,
					active: true,
					ma: values?.ma?.toUpperCase(),
					congThuc: convertFormulaStringToArray(addSpacesBetweenSpecialCharacters(values?.congThuc)),
				};
				if (edit) {
					putModel(record?._id ?? '', { ...payload });
				} else {
					postModel({ ...payload });
				}
			} else {
				message.error(intl.formatMessage({ id: 'bangluong.msg.congthuckhonghople' }));
			}
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form, { khauTru: false, laPhuCapChucVu: false, luongNS: false, luongHP: false });
		else if (record?._id) form.setFieldsValue({ ...record, congThuc: convertArrayToFormula(record?.congThuc) });
	}, [record?._id, visibleForm]);

	useEffect(() => {
		getAllModel(false, undefined, undefined, undefined, undefined, false).then((res) => {
			setAllDanhMuc(res);
		});
	}, []);

	// const handleCopyClipboard = (value: any) => {
	// 	navigator.clipboard.writeText(value);
	// 	message.success('Sao chép thành công');
	// };

	const onCell = (rec: DMBangLuong.IRecord) => ({
		onClick: () => {
			if (!isView) {
				let dataCongThuc = form.getFieldValue('congThuc') ?? '';
				dataCongThuc += rec?.ma + ' ';
				form.setFieldsValue({ congThuc: dataCongThuc });
			}
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<DMBangLuong.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'bangluong.field.kyhieu' }),
			dataIndex: 'ma',
			filterType: 'string',
			width: 80,
			onCell,
			render: (val) => <>{val}</>,
		},
		{
			title: intl.formatMessage({ id: 'bangluong.field.ten' }),
			dataIndex: 'tenPhuCap',
			filterType: 'string',
			width: 120,
			onCell,
		},
	];

	const handleCheckCongThuc = async () => {
		try {
			if (checkFormulaValidity(addSpacesBetweenSpecialCharacters(form.getFieldValue('congThuc')))) {
				if (checkArrayFormulaValidity(form.getFieldValue('congThuc'))) {
					if (checkArrayToanTuFormulaValidity(form.getFieldValue('congThuc'))) {
						const congThuc = convertFormulaStringToArray(
							addSpacesBetweenSpecialCharacters(form.getFieldValue('congThuc')),
						);
						if (congThuc) {
							const res = await kiemTraCongThuc(congThuc);
							if (res) {
								if (res?.data?.data === true) {
									message.success(intl.formatMessage({ id: 'bangluong.msg.congthuchople' }));
								} else {
									message.error(intl.formatMessage({ id: 'bangluong.msg.congthuckhonghople' }));
								}
							}
						} else {
							message.warning(intl.formatMessage({ id: 'bangluong.msg.nhapcongthuc' }));
						}
					} else {
						Modal.info({
							title: 'Thông báo',
							centered: true,
							icon: null,
							okButtonProps: { hidden: false },
							content: (
								<div>
									{intl.formatMessage({ id: 'bangluong.msg.saitoantu' })}
								</div>
							),
						});
					}
				} else {
					Modal.info({
						title: 'Thông báo',
						centered: true,
						icon: null,
						okButtonProps: { hidden: false },
						content: (
							<div>
								{intl.formatMessage({ id: 'bangluong.msg.saikytu' })}
							</div>
						),
					});
				}
			} else {
				// message.error('Công thức không hợp lệ vui lòng kiểm tra lại cú pháp');
				Modal.info({
					title: 'Thông báo',
					centered: true,
					icon: null,
					okButtonProps: { hidden: false },
					content: (
						<div>
							{intl.formatMessage({ id: 'bangluong.msg.saivitri' })}
						</div>
					),
				});
			}
		} catch (e) {
			console.log(e);
		}
	};

	return (
		<>
			<Card title={edit ? intl.formatMessage({ id: 'global.button.chinhsua' }) : intl.formatMessage({ id: 'global.button.themmoi' })}>
				<Form onFinish={onFinish} layout={'vertical'} form={form}>
					<Row gutter={[12, 12]}>
						<Col span={12}>
							<Row gutter={[12, 0]}>
								<Col span={12}>
									<Form.Item name={'tenPhuCap'} label={intl.formatMessage({ id: 'bangluong.field.ten' })} rules={[...rules.required]}>
										<Input placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapten' })} disabled={isView} />
									</Form.Item>
								</Col>
								<Col span={12}>
									<Form.Item name={'ma'} label={intl.formatMessage({ id: 'bangluong.field.ma' })} rules={[...rules.required, ...rules.notTiengViet]}>
										<Input placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapma' })} disabled={isView} />
									</Form.Item>
								</Col>
								<Col span={12}>
									<Form.Item name={'tenLoaiPhuCap'} hidden />
									<Form.Item name={'loaiPhuCapId'} label={intl.formatMessage({ id: 'bangluong.field.loaiphucap' })} rules={[...rules.required]}>
										<SelectLoaiPhuCap
											disabled={isView}
											onChange={(value, option) => {
												const rawData: LoaiPhuCap.IRecord = option?.rawData;
												form.setFieldsValue({
													heSo: rawData?.heSoPhanTramHuong,
													tenLoaiPhuCap: rawData?.ten,
												});
											}}
										/>
									</Form.Item>
								</Col>
								<Col span={12}>
									<Form.Item name={'soThuTu'} label={intl.formatMessage({ id: 'bangluong.field.sothutu' })} rules={[...rules.required]}>
										<InputNumber style={{ width: '100%' }} placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapsothutu' })} min={0} disabled={isView} />
									</Form.Item>
								</Col>
								{/*<Col span={12}>*/}
								{/*	<Form.Item name={'heSo'} label={'Hệ số'} rules={[...rules.required]}>*/}
								{/*		<InputNumber style={{ width: '100%' }} placeholder={'Hệ số'} min={0} />*/}
								{/*	</Form.Item>*/}
								{/*</Col>*/}
								<Col span={12}>
									<Form.Item name={'tyLe'} label={intl.formatMessage({ id: 'bangluong.field.tyle' })}>
										<InputNumber style={{ width: '100%' }} placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhaptyle' })} min={0} disabled={isView} />
									</Form.Item>
								</Col>
								<Col span={12}></Col>
								<Col span={12}>
									<Form.Item
										name={'khauTru'}
										valuePropName='checked'
										// label={'Khấu trừ'}
									>
										{/*<Switch />*/}

										<Checkbox>{intl.formatMessage({ id: 'bangluong.field.khautru' })}</Checkbox>

										{/*<Select*/}
										{/*	disabled={isView}*/}
										{/*	options={[*/}
										{/*		{ value: true, label: 'Có khấu trừ' },*/}
										{/*		{ value: false, label: 'Không khấu trừ' },*/}
										{/*	]}*/}
										{/*	placeholder={'Khấu trừ'}*/}
										{/*/>*/}
									</Form.Item>
								</Col>
								<Col span={12}>
									<Form.Item
										name={'laPhuCapChucVu'}
										valuePropName='checked'
										// label={'Là phụ cấp chức vụ'}
										// tooltip={{
										// 	title: (
										// 		<div>
										// 			Khi danh mục phụ cấp là phụ cấp chức vụ thì hệ số của danh mục phụ cấp sẽ được tính vào lương
										// 			cơ bản
										// 		</div>
										// 	),
										// 	icon: <InfoCircleOutlined />,
										// }}
									>
										<Checkbox>{intl.formatMessage({ id: 'bangluong.field.phucapchucvu' })}</Checkbox>

										{/*<Select*/}
										{/*	disabled={isView}*/}
										{/*	options={[*/}
										{/*		{ value: true, label: 'Là phụ cấp chức vụ' },*/}
										{/*		{ value: false, label: 'Không là phụ cấp chức vụ' },*/}
										{/*	]}*/}
										{/*	placeholder={'Phụ cấp chức vụ'}*/}
										{/*/>*/}
										{/*<Switch />*/}
									</Form.Item>
								</Col>
								<Col span={12}>
									<Form.Item
										name={'luongHP'}
										valuePropName='checked'
										// label={'Lương học phí'}
										// tooltip={{
										// 	title: (
										// 		<div>
										// 			Nguồn tiền đến từ học phí
										// 		</div>
										// 	),
										// 	icon: <InfoCircleOutlined />,
										// }}
									>
										<Checkbox>{intl.formatMessage({ id: 'bangluong.field.luonghocphi' })}</Checkbox>

										{/*<Select*/}
										{/*	disabled={isView}*/}
										{/*	options={[*/}
										{/*		{ value: true, label: 'Là lương học phí' },*/}
										{/*		{ value: false, label: 'Không là lương học phí' },*/}
										{/*	]}*/}
										{/*	placeholder={'Lương học phí'}*/}
										{/*/>*/}
										{/*<Switch />*/}
									</Form.Item>
								</Col>
								<Col span={12}>
									<Form.Item
										valuePropName='checked'
										name={'luongNS'}
										// label={'Lương ngân sách'}
										// tooltip={{
										// 	title: (
										// 		<div>
										//       Nguồn tiền đến từ ngân sách
										// 		</div>
										// 	),
										// 	icon: <InfoCircleOutlined />,
										// }}
									>
										<Checkbox>{intl.formatMessage({ id: 'bangluong.field.luongngansach' })}</Checkbox>

										{/*<Select*/}
										{/*	disabled={isView}*/}
										{/*	options={[*/}
										{/*		{ value: true, label: 'Là lương ngân sách' },*/}
										{/*		{ value: false, label: 'Không là lương ngân sách' },*/}
										{/*	]}*/}
										{/*	placeholder={'Phụ cấp chức vụ'}*/}
										{/*/>*/}
										{/*<Switch />*/}
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item
										tooltip={{
											title: (
												<div>
													Sử dụng bảng ký hiệu và các toán tử + , - , * , / , ( , ) để cấu hình công thức. VD: heSo *
													lcb thể hiện lấy hệ số của phụ cấp nhân với Lương cơ sở
												</div>
											),
											icon: <InfoCircleOutlined />,
										}}
										name={'congThuc'}
										label={intl.formatMessage({ id: 'bangluong.field.congthuc' })}
										rules={[...rules.required]}
									>
										<Input.TextArea placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapcongthuc' })} disabled={isView} />
									</Form.Item>
								</Col>
							</Row>
							<div className='form-footer'>
								{!isView && (
									<>
										<Button loading={formSubmiting} htmlType='submit' type='primary'>
											{!edit ? intl.formatMessage({ id: 'global.button.themmoi' }) : intl.formatMessage({ id: 'global.button.luulai' })}
										</Button>{' '}
										<Button onClick={() => handleCheckCongThuc()} icon={<SearchOutlined />}>
											{intl.formatMessage({ id: 'bangluong.button.kiemtracongthuc' })}
										</Button>
									</>
								)}

								<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
							</div>
						</Col>
						<Col span={12}>
							<div>{intl.formatMessage({ id: 'bangluong.bangkyhieu' })}</div>
							<TableStaticData
								otherProps={{ pagination: false, scroll: { y: 500 } }}
								size={'small'}
								data={[...dataCongThuCoBan, ...allDanhMuc]}
								columns={columns}
							/>
							{/*<div style={{ marginTop: 12 }}>*/}
							{/*	<Typography.Text>*/}
							{/*		(Ký hiệu trong công thức: heSo:Hệ số, lcb:Lương cơ sở, tyLe:Tỷ lệ, congThucTe:Công thực tế,*/}
							{/*		congBase:Công cơ bản)*/}
							{/*	</Typography.Text>*/}
							{/*</div>*/}
						</Col>
					</Row>
				</Form>
			</Card>
		</>
	);
};
export default FormThemMoi;

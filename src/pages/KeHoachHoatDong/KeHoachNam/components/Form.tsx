import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import UploadFile from '@/components/Upload/UploadFile';
import { Button, Card, Checkbox, Col, Form, Input, InputNumber, Row } from 'antd';
import { useModel } from 'umi';
import FormItemYeuCauKeHoachNam from '../YeuCauKeHoachNam/FormItemYeuCau';

const FormKeHoachNam = (props: any) => {
	const { title } = props;
	const { record, setVisibleForm, edit, formSubmiting, isView } = useModel('kehoachnam.kehoachnam');

	const columns: IColumn<NguonKinhPhi.IRecord>[] = [
		{
			title: 'Mã nguồn kinh phí',
			dataIndex: 'ma',
			width: 90,
			filterType: 'string',
		},
		{
			title: 'Tên nguồn kinh phí',
			dataIndex: 'ten',
			width: 250,
			filterType: 'string',
		},
	];

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : isView ? 'Chi tiết' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item label='Tên hoạt động theo Kế hoạch năm'>
							<Input value={record?.noiDung} disabled placeholder='Không có thông tin' />
							<small style={{ color: 'red' }}>
								<i>(Lưu ý: Khi KHHĐ phát sinh mới nhập chữ)</i>
							</small>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Mã hoạt động'>
							<Input value={record?.maHoatDong} disabled placeholder='Không có thông tin' />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lĩnh vực chung'>
							<Input value={record?.linhVucChung?.ten} disabled placeholder='Không có thông tin' />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lĩnh vực chi tiết'>
							<Input value={record?.linhVucChiTiet?.ten} disabled placeholder='Không có thông tin' />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label='Bắt đầu'>
							<Input value={record?.tuThang} disabled placeholder='Không có thông tin' />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label='Kết thúc'>
							<Input value={record?.denThang} disabled placeholder='Không có thông tin' />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Đơn vị đầu mối'>
							<Input value={record?.donViDauMoi?.tenDonVi} disabled placeholder='Không có thông tin' />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item label='Đơn vị phối hợp'>
							<Input
								value={record?.donViPhoiHop?.map((item) => item?.tenDonVi).join(', ')}
								disabled
								placeholder='Không có thông tin'
							/>
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item label='Đơn vị khác'>
							<Input value={record?.donViPhoiHopKhac} disabled placeholder='Không có thông tin' />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item label='Tệp đính kèm'>
							<UploadFile value={record?.url} disabled />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item>
							<Checkbox checked={record?.yeuCauNguonKinhPhi} disabled>
								Yêu cầu nguồn kinh phí
							</Checkbox>
						</Form.Item>
					</Col>

					{record?.yeuCauNguonKinhPhi ? (
						<>
							<Col span={24} md={12}>
								<Form.Item label='Kinh phí dự kiến'>
									<InputNumber
										formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
										style={{ width: '100%' }}
										placeholder='Không có thông tin'
										disabled
										addonAfter='VNĐ'
										value={record?.kinhPhiDuKien}
									/>
								</Form.Item>
							</Col>
							<Col span={24} md={12}>
								<Form.Item label='Nguồn kinh phí'>
									<Input
										value={record?.nguonKinhPhi?.map((item) => item?.ten).join(', ')}
										disabled
										placeholder='Không có thông tin'
									/>
								</Form.Item>
							</Col>
						</>
					) : null}

					<Col xs={24} md={24}>
						<FormItemYeuCauKeHoachNam disabled={true} />
					</Col>

					{!!record?.yeuCauNguonKinhPhi && record?.nguonKinhPhi?.length ? (
						<Col xs={24} md={24}>
							<div className='fw500'>Danh sách kinh phí</div>
							<TableStaticData
								columns={columns}
								data={record?.nguonKinhPhi}
								size='small'
								addStt
								otherProps={{ scroll: { y: 380 }, pagination: false }}
							/>
						</Col>
					) : null}
				</Row>
			</Form>

			<div className='form-footer'>
				{!isView ? (
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit ? 'Thêm mới' : 'Lưu lại'}
					</Button>
				) : null}

				<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
			</div>
		</Card>
	);
};

export default FormKeHoachNam;

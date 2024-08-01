import ButtonExtend from '@/components/Table/ButtonExtend';
import SelectChiKHHD from '@/pages/TaiChinh/Chi/KeHoachHoatDong/components/Select';
import SelectMucChiKHHD from '@/pages/TaiChinh/Chi/KeHoachHoatDong/DanhSachMucChi/components/Select';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import { EyeOutlined } from '@ant-design/icons';
import { Col, Descriptions, Form, Modal, Row, type FormInstance } from 'antd';
import { useWatch } from 'antd/lib/form/Form';
import { useState } from 'react';
import { useModel } from 'umi';

const ThongTinChi = (props: { form: FormInstance }) => {
	const { form } = props;
	const { danhSach: danhSachMucChi, setRecord: setRecMucChi, record: recMucChi } = useModel('kehoachnam.danhsachchi');
	const idThongTinChiKeHoachHoatDong: string = useWatch('idThongTinChiKeHoachHoatDong', form);
	const idChi: string = useWatch('idChi', form);
	const [visibleFormView, setVisibleFormView] = useState<boolean>(false);

	return (
		<>
			<Col span={24}>
				<Form.Item name='idChi' label='Hoạt động' rules={[...rules.required]}>
					<SelectChiKHHD onChange={() => form.resetFields(['idThongTinChiKeHoachHoatDong'])} />
				</Form.Item>
			</Col>
			<Col span={24}>
				<Row gutter={[5, 0]}>
					<Col xs={24} md={23}>
						<Form.Item name='idThongTinChiKeHoachHoatDong' label='Mức chi' rules={[...rules.required]}>
							<SelectMucChiKHHD
								disabled={!idChi}
								condition={{ chiKeHoachHoatDongId: idChi }}
								onChange={(val) => {
									const index = danhSachMucChi?.find((item) => item?._id === val);
									setRecMucChi(index);
									form.setFieldsValue({ dinhMuc: index?.dinhMuc });
								}}
							/>
						</Form.Item>
					</Col>
					<Col xs={24} md={1}>
						<Form.Item label=' ' style={{ marginTop: 7 }}>
							<ButtonExtend
								disabled={!idThongTinChiKeHoachHoatDong}
								tooltip='Chi tiết'
								type='link'
								icon={<EyeOutlined />}
								onClick={() => {
									setVisibleFormView(true);
								}}
							/>
						</Form.Item>
					</Col>
				</Row>
			</Col>

			<Modal
				title='Chi tiết mức chi kế hoạch'
				visible={visibleFormView}
				onCancel={() => setVisibleFormView(false)}
				footer={null}
			>
				<Descriptions column={1}>
					<Descriptions.Item label='Mức chi'>{recMucChi?.mucChi ?? ''}</Descriptions.Item>
					<Descriptions.Item label='Kế hoạch'>{recMucChi?.chiKeHoachHoatDong?.tenKeHoach ?? ''}</Descriptions.Item>
					<Descriptions.Item label='Trình độ'>{recMucChi?.trinhDo ?? ''}</Descriptions.Item>
					<Descriptions.Item label='Hình thức'>{recMucChi?.hinhThuc ?? ''}</Descriptions.Item>
					<Descriptions.Item label='Tính chất'>{recMucChi?.tinhChat ?? ''}</Descriptions.Item>
					<Descriptions.Item label='Đối tượng'>{recMucChi?.doiTuong ?? ''}</Descriptions.Item>
					<Descriptions.Item label='Đơn vị'>{recMucChi?.donVi ?? ''}</Descriptions.Item>
					<Descriptions.Item label='Định mức'>
						{recMucChi?.dinhMuc ? `${inputFormat(recMucChi?.dinhMuc)} VNĐ` : ''}
					</Descriptions.Item>
					<Descriptions.Item label='Ghi chú'>{recMucChi?.ghiChu}</Descriptions.Item>
				</Descriptions>
			</Modal>
		</>
	);
};

export default ThongTinChi;

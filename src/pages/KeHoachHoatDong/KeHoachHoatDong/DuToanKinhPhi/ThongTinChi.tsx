import ButtonExtend from '@/components/Table/ButtonExtend';
import SelectChiKHHD from '@/pages/TaiChinh/Chi/KeHoachHoatDong/components/Select';
import SelectMucChiKHHD from '@/pages/TaiChinh/Chi/KeHoachHoatDong/DanhSachMucChi/components/Select';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import { EyeOutlined } from '@ant-design/icons';
import { Col, Descriptions, Form, Modal, Row, type FormInstance } from 'antd';
import { useWatch } from 'antd/lib/form/Form';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';

const ThongTinChi = (props: { form: FormInstance }) => {
	const intl = useIntl();
	const { form } = props;
	const { danhSach: danhSachMucChi, setRecord: setRecMucChi, record: recMucChi } = useModel('kehoachnam.danhsachchi');
	const idThongTinChiKeHoachHoatDong: string = useWatch('idThongTinChiKeHoachHoatDong', form);
	const idChi: string = useWatch('idChi', form);
	const [visibleFormView, setVisibleFormView] = useState<boolean>(false);

	return (
		<>
			<Col span={24}>
				<Form.Item
					name='idChi'
					label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.hoatdongtitle' })}
					rules={[...rules.required]}
				>
					<SelectChiKHHD onChange={() => form.resetFields(['idThongTinChiKeHoachHoatDong'])} />
				</Form.Item>
			</Col>
			<Col span={24}>
				<Row gutter={[5, 0]}>
					<Col xs={24} md={23}>
						<Form.Item
							name='idThongTinChiKeHoachHoatDong'
							label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mucchi' })}
							rules={[...rules.required]}
						>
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
								tooltip={intl.formatMessage({ id: 'global.button.xemchitiet' })}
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
				title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chitiitmucchititle' })}
				open={visibleFormView}
				onCancel={() => setVisibleFormView(false)}
				footer={null}
			>
				<Descriptions column={1}>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mucchi' })}>
						{recMucChi?.mucChi ?? ''}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.kehoach' })}>
						{recMucChi?.chiKeHoachHoatDong?.tenKeHoach ?? ''}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trinhdo' })}>
						{recMucChi?.trinhDo ?? ''}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.hinhthuc' })}>
						{recMucChi?.hinhThuc ?? ''}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tinhchat' })}>
						{recMucChi?.tinhChat ?? ''}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.doituong' })}>
						{recMucChi?.doiTuong ?? ''}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvi' })}>
						{recMucChi?.donVi ?? ''}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dinhmuc' })}>
						{recMucChi?.dinhMuc ? `${inputFormat(recMucChi?.dinhMuc)} VNĐ` : ''}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichu' })}>
						{recMucChi?.ghiChu}
					</Descriptions.Item>
				</Descriptions>
			</Modal>
		</>
	);
};

export default ThongTinChi;

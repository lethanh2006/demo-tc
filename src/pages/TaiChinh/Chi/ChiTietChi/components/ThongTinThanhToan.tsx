import MyDatePicker from '@/components/MyDatePicker';
import TableDanhSachGiaoDich from '@/pages/TaiChinh/Thu/ChiTietThu/components/TableDanhSachGiaoDich';
import { ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { EditOutlined } from '@ant-design/icons';
import { Button, Card, Col, Descriptions, Form, InputNumber, Row, Tabs } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import TableDanhSachKhoanChi from './TableDanhSachKhoanChi';

const ThongTinThanhToan = (props: { setVisible: any }) => {
	const intl = useIntl();
	const { setVisible } = props;
	const { record, putChiTietChiModel, getByIdModel, getModel } = useModel('chi.chitietchi');
	const [activeTab, setActiveTab] = useState('1');
	const [form] = Form.useForm<ChiTietThu.IThongTinGiaoDich>();

	const onFinish = (val: ChiTietThu.IThongTinGiaoDich) => {
		putChiTietChiModel(
			record?.ma ?? '',
			{
				soTien: val.soTienDaTra,
				thoiGianGiaoDich: val.thoiGianThucHien,
			},
			false,
		).then(() => {
			getModel();
			getByIdModel(record?._id ?? '');
		});
	};

	return (
		<Card title={intl.formatMessage({ id: 'thongtinchi.chitietchi.thongtinthanhtoan' })}>
			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				<Col span={24}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.trangthai' })}:</b>{' '}
					{record?.trangThai ? (
						ETrangThaiThanhToan?.[record.trangThai]
					) : (
						<i>{intl.formatMessage({ id: 'thongtinchi.chitietchi.dangcapnhat' })}</i>
					)}
				</Col>
				<Col span={24}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.hovaten' })}:</b>{' '}
					{record?.khachHang?.hoTen ?? <i>{intl.formatMessage({ id: 'thongtinchi.chitietchi.dangcapnhat' })}</i>}
				</Col>
			</Row>

			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				<Col span={8}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.khoavien' })}:</b>
				</Col>
				<Col span={8}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.vaitro' })}:</b>
				</Col>
				<Col span={8}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.hocham' })}:</b>
				</Col>
				<Col span={8}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.hocvi' })}:</b>
				</Col>
				<Col span={8}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.khoa' })}:</b>
				</Col>
				<Col span={8}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.nganh' })}:</b>
				</Col>
				<Col span={8}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.tenlop' })}:</b>
				</Col>
				<Col span={8}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.namhoc' })}:</b>
				</Col>
				<Col span={8}>
					<b>{intl.formatMessage({ id: 'thongtinchi.chitietchi.hocky' })}:</b>
				</Col>
			</Row>

			<Form form={form} onFinish={onFinish} layout='vertical'>
				<Descriptions column={1} bordered>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.chitietchi.sotienphaichi' })}>
						{inputFormat(record?.soTienPhaiChi ?? 0)}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.chitietchi.sotiendachi' })}>
						{inputFormat(record?.soTienDaChi ?? 0)}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.chitietchi.sotienconlaiphaichi' })}>
						{inputFormat(record?.soTienConLai ?? 0)}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.chitietchi.sotienhoantra' })}>
						{inputFormat(record?.soTienHoanTra ?? 0)}
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.chitietchi.thanhtoan' })}>
						<Form.Item name='soTienDaTra' label='' rules={[...rules.required]}>
							<InputNumber
								placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.sotienthanhtoanplaceholder' })}
								min={0}
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
							/>
						</Form.Item>
					</Descriptions.Item>
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.chitietchi.thoigianthanhtoan' })}>
						<Form.Item name='thoiGianThucHien' label='' rules={[...rules.required]}>
							<MyDatePicker
								placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.thoigianthanhtoan' })}
								format={'HH:mm DD/MM/YYYY'}
							/>
						</Form.Item>
					</Descriptions.Item>
				</Descriptions>
				<div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
					<Button htmlType='submit' icon={<EditOutlined />} type='link'>
						{intl.formatMessage({ id: 'thongtinchi.chitietchi.capnhatthongtinthanhtoan' })}
					</Button>
				</div>
			</Form>

			<Tabs activeKey={activeTab} onChange={(tab) => setActiveTab(tab)}>
				<Tabs.TabPane key={'1'} tab={intl.formatMessage({ id: 'thongtinchi.chitietchi.chitiet' })} />
				<Tabs.TabPane key={'2'} tab={intl.formatMessage({ id: 'thongtinchi.chitietchi.lichsuthanhtoan' })} />
			</Tabs>
			{activeTab === '1' ? (
				<TableDanhSachKhoanChi value={record?.danhSachSanPham ?? []} />
			) : (
				<TableDanhSachGiaoDich value={record?.danhSachGiaoDich ?? []} onChange={onFinish} />
			)}

			<div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
				<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
			</div>
		</Card>
	);
};

export default ThongTinThanhToan;

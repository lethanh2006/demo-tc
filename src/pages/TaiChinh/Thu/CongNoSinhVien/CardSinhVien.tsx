import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ModalExpandable from '@/components/Table/ModalExpandable';
import type { IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { CloseOutlined, EditOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Popconfirm, Tabs, Tag } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import GiaoDichPage from '../GiaoDich';
import ThongTinThanhToan from '../HoaDon/ThanhToan/ThongTinThanhToan';
import Form from '../HoaDon/components/Form';

const CardSinhVien = () => {
	const intl = useIntl();
	const { record: recSinhVien } = useModel('daotao.sinhvien');
	const { getModel, page, limit, handleEdit, deleteModel, setRecord, record: recHoaDon } = useModel('thu.hoadon');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [tabActive, setTabActive] = useState('1');

	const getData = () => recSinhVien?.ssoId && getModel({ userSsoId: recSinhVien?.ssoId });

	const handleDetail = (rec: HoaDon.IRecord) => {
		setRecord(rec);
		setVisibleModal(true);
	};

	const columns: IColumn<HoaDon.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.mahd' }),
			dataIndex: 'identityCode',
			align: 'center',
			filterType: 'string',
			width: 120,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.dotthu' }),
			dataIndex: 'idDotThu',
			width: 180,
			render: (val, rec) => rec.dotThu?.tenDot,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.loaikhoanthu' }),
			width: 280,
			render: (val, rec) => (
				<ExpandText>
					{rec?.billItems?.map((item) => <div key={item._id}>- {item.ten ?? item?.tenKhoanThu}</div>)}
				</ExpandText>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.trangthai' }),
			dataIndex: 'status',
			align: 'center',
			width: 150,
			render: (val: EMaTrangThaiThanhToan) =>
				val && <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>,
			filterType: 'select',
			filterData: Object.values(EMaTrangThaiThanhToan).map((item) => ({
				label: ETrangThaiThanhToan[item],
				value: item,
			})),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.sotienphaithu' }),
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + ((item.amountDue ?? 0) - (item.amountDiscount ?? 0)), 0);
				return `${inputFormat(totalAmountDue ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`;
			},
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.sotiendathu' }),
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + (item.amountPaid || 0), 0);
				return `${inputFormat(totalAmountDue ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`;
			},
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.thaotac' }),
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'thongtinthu.congno.thongtinthanhtoan' })}
						onClick={() => handleDetail(rec)}
						type='link'
						className='text-success'
						icon={<UnorderedListOutlined />}
					/>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						onClick={() => handleEdit(rec)}
						type='link'
						icon={<EditOutlined />}
						disabled={[EMaTrangThaiThanhToan.DONG, EMaTrangThaiThanhToan.DA_THANH_TOAN_DU].includes(rec.status)}
					/>
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						overlayStyle={{ maxWidth: 400 }}
						placement='topRight'
						title={
							<>
								{intl.formatMessage({ id: 'thongtinthu.congno.confirmdong' })}
								<br />
								{intl.formatMessage({ id: 'thongtinthu.congno.luuydong' })}{' '}
								<b>{intl.formatMessage({ id: 'thongtinthu.congno.hoantra' })}</b>{' '}
								{intl.formatMessage({ id: 'thongtinthu.congno.lai' })}
							</>
						}
						disabled={rec.status === EMaTrangThaiThanhToan.DONG}
					>
						<ButtonExtend
							tooltip={intl.formatMessage({ id: 'global.button.dong' })}
							danger
							type='link'
							icon={<CloseOutlined />}
							disabled={rec.status === EMaTrangThaiThanhToan.DONG}
						/>
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			<Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
				<Tabs.TabPane
					key='1'
					tab={
						<span style={{ fontSize: 16 }}>{intl.formatMessage({ id: 'thongtinthu.congno.danhsachphieuthu' })}</span>
					}
				/>
				<Tabs.TabPane
					key='2'
					tab={<span style={{ fontSize: 16 }}>{intl.formatMessage({ id: 'thongtinthu.congno.lichsugiaodich' })}</span>}
				/>
			</Tabs>

			{tabActive === '1' ? (
				<>
					<TableBase
						columns={columns}
						getData={getData}
						params={{ userSsoId: recSinhVien?.ssoId }}
						buttons={{ create: false, export: true }}
						hideCard
						dependencies={[page, limit, recSinhVien?.ssoId]}
						modelName='thu.hoadon'
						title={intl.formatMessage({ id: 'thongtinthu.congno.phieuthu' })}
						Form={Form}
						formProps={{ getData }}
						widthDrawer={1100}
					/>

					<ModalExpandable
						open={visibleModal}
						onCancel={() => setVisibleModal(false)}
						okButtonProps={{ style: { display: 'none' } }}
						cancelText={intl.formatMessage({ id: 'global.button.dong' })}
						width={1100}
						title={`${intl.formatMessage({ id: 'thongtinthu.congno.thanhtoanphieuthu' })} ${recHoaDon?.identityCode ?? ''}`}
					>
						<ThongTinThanhToan getData={getData} />
					</ModalExpandable>
				</>
			) : (
				<GiaoDichPage userSsoId={recSinhVien?.ssoId} hideCard />
			)}
		</>
	);
};

export default CardSinhVien;

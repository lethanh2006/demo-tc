import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import useCheckAccess from '@/hooks/useCheckAccess';
import {
	ETrangThaiDieuPhoiPhongTaiChinh,
	EYKienDuToanKinhPhi,
	colorYKienDuToanKinhPhi,
	mapYKienDuToanKinhPhi,
} from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import dayjs from '@/utils/dayjs';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Alert, Popconfirm, Tag } from 'antd';
import { useIntl, useModel } from 'umi';
import Form from './components/Form';

const YKienNoiBoDuToanPage = (props: { isYeuCauChinhSua?: boolean }) => {
	const intl = useIntl();
	const { isYeuCauChinhSua } = props;
	const { record: recKHHĐ } = useModel('kehoachnam.kehoachhoatdong');
	const { page, limit, handleEdit, deleteModel, getModel } = useModel('kehoachnam.ykiendutoankinhphi');
	const isTruongPhoPhong = useCheckAccess('tai-chinh|ke-hoach-hoat-dong|phan-chuyen-vien');
	const disabledThaoTac =
		!isTruongPhoPhong && recKHHĐ?.trangThaiDieuPhoiPhongTaiChinh === ETrangThaiDieuPhoiPhongTaiChinh.DA_XU_LY;
	const condition = {
		trangThai: EYKienDuToanKinhPhi.NOI_BO,
	};

	const getData = () =>
		getModel(
			isYeuCauChinhSua ? condition : undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			`ke-hoach-hoat-dong/${recKHHĐ?._id}`,
		);

	const columns: IColumn<KeHoachNam.IYKienDuToanKinhPhi>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.macanbo' }),
			dataIndex: 'maCanBoNguoiGopY',
			width: 120,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tencanbo' }),
			dataIndex: 'tenNguoiChoGopY',
			width: 150,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dutoan' }),
			dataIndex: 'duToanKinhPhiId',
			width: 180,
			render: (val, rec) => <ExpandText>{rec?.duToanKinhPhi?.hoatDong}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.noidung' }),
			dataIndex: 'noiDung',
			width: 200,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thoigianykien' }),
			dataIndex: 'thoiGianGopY',
			width: 150,
			render: (val, rec) => val && dayjs(val).format('HH:ss DD/MM/YYYY'),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthai' }),
			dataIndex: 'trangThai',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, rec) => (
				<Tag color={colorYKienDuToanKinhPhi[val as EYKienDuToanKinhPhi]}>
					{mapYKienDuToanKinhPhi[val as EYKienDuToanKinhPhi]}
				</Tag>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						disabled={rec?.trangThai === EYKienDuToanKinhPhi.CONG_KHAI || disabledThaoTac}
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						type='link'
						onClick={() => handleEdit(rec)}
						icon={<EditOutlined />}
					/>
					<Popconfirm
						onConfirm={() => deleteModel(rec?._id, getData)}
						title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.deleteykienconfirm' })}
						placement='topRight'
					>
						<ButtonExtend
							disabled={rec?.trangThai === EYKienDuToanKinhPhi.CONG_KHAI || disabledThaoTac}
							tooltip={intl.formatMessage({ id: 'global.button.xoa' })}
							danger
							type='link'
							icon={<DeleteOutlined />}
						/>
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			{disabledThaoTac ? (
				<Alert
					type='success'
					showIcon
					message={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.daxulydutoan' })}
					style={{ marginBottom: 12 }}
				/>
			) : null}
			<div className='fw500' style={{ marginBottom: 12 }}>
				{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ykiendutoantitle' })}
			</div>
			<TableBase
				getData={getData}
				columns={columns}
				dependencies={[page, limit, recKHHĐ?._id]}
				Form={Form}
				formProps={{ getData }}
				modelName='kehoachnam.ykiendutoankinhphi'
				title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ykiendutoankinhphi' })}
				hideCard
				buttons={{ create: disabledThaoTac ? false : true }}
				destroyModal
			/>
		</>
	);
};

export default YKienNoiBoDuToanPage;

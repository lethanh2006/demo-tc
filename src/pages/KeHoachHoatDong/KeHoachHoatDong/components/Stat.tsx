import { EOperatorType } from '@/components/Table/constant';
import { ETrangThaiKeHoachHoatDong } from '@/services/KeHoachNam/constants';
import { Card, Col, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const StatKeHoachHoatDong = () => {
	const intl = useIntl();
	const { record } = useModel('kehoachnam.dotkehoachnam');
	const { setFilters, filters } = useModel('kehoachnam.kehoachhoatdong');
	const { thongKeTrangThaiKinhPhiModel, loading, thongKeKHHD } = useModel('kehoachnam.dutoankinhphi');

	const filterTrangThaiDuyet = (trangThai?: string) => {
		const temp = [...(filters ?? [])].filter(
			(item) => item.field !== 'phongTaiChinhDuyet' && item.field !== ('thongTinChuyenVienDuyet.ssoId' as any),
		);
		if (trangThai !== 'Chưa điều phối') {
			temp?.push({
				active: true,
				field: 'phongTaiChinhDuyet',
				values:
					trangThai === 'Đã duyệt'
						? [ETrangThaiKeHoachHoatDong.DA_DUYET]
						: trangThai === 'Chưa duyệt'
							? [ETrangThaiKeHoachHoatDong.CHO_DUYET]
							: trangThai === 'Yêu cầu chỉnh sửa'
								? [ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA]
								: [],
				operator: EOperatorType.INCLUDE,
			});
		} else {
			temp?.push(
				{
					active: true,
					field: 'thongTinChuyenVienDuyet.ssoId' as any,
					values: [],
					operator: EOperatorType.NULL,
				},
				{
					active: true,
					field: 'phongTaiChinhDuyet',
					values: [ETrangThaiKeHoachHoatDong.CHO_DUYET],
					operator: EOperatorType.INCLUDE,
				},
			);
		}
		setFilters(temp);
	};

	useEffect(() => {
		if (record?._id) {
			thongKeTrangThaiKinhPhiModel(record?._id ?? '');
		}
		filterTrangThaiDuyet('Chưa duyệt');
	}, [record]);

	return (
		<Spin spinning={loading}>
			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				<Col style={{ cursor: 'pointer' }} span={24} md={6} onClick={() => filterTrangThaiDuyet('Chưa duyệt')}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'blue' }}>
							{thongKeKHHD?.chuaDuyet ?? '--'}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chuaduyet' })}</span>
					</Card>
				</Col>
				<Col style={{ cursor: 'pointer' }} span={24} md={6} onClick={() => filterTrangThaiDuyet('Đã duyệt')}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'green' }}>
							{thongKeKHHD?.daDuyet ?? '--'}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.daduyet' })}</span>
					</Card>
				</Col>
				<Col style={{ cursor: 'pointer' }} span={24} md={6} onClick={() => filterTrangThaiDuyet('Yêu cầu chỉnh sửa')}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'red' }}>
							{thongKeKHHD?.yeuCauChinhSua ?? '--'}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.yeucauchinhsua' })}</span>
					</Card>
				</Col>
				<Col style={{ cursor: 'pointer' }} span={24} md={6} onClick={() => filterTrangThaiDuyet('Chưa điều phối')}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'orange' }}>
							{thongKeKHHD?.chuaDieuPhoi ?? '--'}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chuadieuphoi' })}</span>
					</Card>
				</Col>
			</Row>
		</Spin>
	);
};

export default StatKeHoachHoatDong;

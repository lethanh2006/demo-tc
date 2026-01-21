import { EOperatorType } from '@/components/Table/constant';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { Card, Col, Row, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const StatKeHoachNam = () => {
	const intl = useIntl();
	const { record } = useModel('kehoachnam.dotkehoachnam');
	const { loading, getAllModel, filters, setFilters } = useModel('kehoachnam.kehoachnam');
	const [danhSachAll, setDanhSachAll] = useState<KeHoachNam.IRecord[]>([]);

	useEffect(() => {
		if (record?._id) {
			getAllModel(
				undefined,
				undefined,
				{
					idDotXayDungKeHoachNam: record?._id,
				},
				[
					{
						active: true,
						field: 'keHoachNamPhongBan',
						values: [true as any],
						operator: EOperatorType.NOT_EQUAL,
					},
					{
						active: true,
						field: 'yeuCauNguonKinhPhi',
						values: [false as any],
						operator: EOperatorType.NOT_EQUAL,
					},
				],
				undefined,
				false,
			).then((res) => setDanhSachAll(res));
		}
	}, [record?._id]);

	const filterTrangThaiDuyet = (trangThai?: string) => {
		const temp = [...(filters ?? [])].filter((item) => item.field !== ('thongTinChuyenVienDuyet.ssoId' as any));
		if (trangThai !== 'Tổng số') {
			temp?.push({
				active: true,
				field: 'thongTinChuyenVienDuyet.ssoId' as any,
				values: [],
				operator: trangThai === 'Đã phân công' ? EOperatorType.NOT_NULL : EOperatorType.NULL,
			});
		}
		setFilters(temp);
	};

	return (
		<Spin spinning={loading}>
			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				<Col style={{ cursor: 'pointer' }} span={24} md={8} onClick={() => filterTrangThaiDuyet('Tổng số')}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'blue' }}>
							{/* {danhSachAll?.filter((item) => item?.maNguonKinhPhi?.length !== 0)?.length ?? 0} */}
							{danhSachAll?.length ?? 0}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tongsohoatdong' })}</span>
					</Card>
				</Col>
				<Col style={{ cursor: 'pointer' }} span={24} md={8} onClick={() => filterTrangThaiDuyet('Đã phân công')}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'green' }}>
							{/* {
								danhSachAll
									?.filter((item) => item?.maNguonKinhPhi?.length !== 0)
									?.filter((item) => item?.thongTinChuyenVienDuyet?.ssoId).length
							} */}
							{danhSachAll?.filter((item) => item?.thongTinChuyenVienDuyet?.ssoId).length ?? 0}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.daphancong' })}</span>
					</Card>
				</Col>
				<Col style={{ cursor: 'pointer' }} span={24} md={8} onClick={() => filterTrangThaiDuyet('Chưa phân công')}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'orange' }}>
							{/* {
								danhSachAll
									?.filter((item) => item?.maNguonKinhPhi?.length !== 0)
									?.filter((item) => !item?.thongTinChuyenVienDuyet?.ssoId).length
							} */}
							{danhSachAll?.filter((item) => !item?.thongTinChuyenVienDuyet?.ssoId).length ?? 0}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chuaphancong' })}</span>
					</Card>
				</Col>
			</Row>
		</Spin>
	);
};

export default StatKeHoachNam;

import type { DotQuyTrinh } from '@/services/QuyTrinhDong/DotQuyTrinh/typing';
import type { QuyTrinh } from '@/services/QuyTrinhDong/typings';
import { primaryColor } from '@/services/base/constant';
import dayjs from '@/utils/dayjs';
import { SyncOutlined } from '@ant-design/icons';
import { Card, Timeline } from 'antd';
import type { Key } from 'react';

const ViewDot = (props: { recDot: DotQuyTrinh.IRecord; recQuyTrinh: QuyTrinh.IRecord }) => {
	const { recDot, recQuyTrinh } = props;
	const indexCurrent =
		recDot.danhSachCauHinhThoiGianDot?.findIndex(
			(item: { thoiGianBatDau: any; thoiGianKetThuc: any }) =>
				dayjs(item.thoiGianBatDau).isBefore(dayjs()) && dayjs().isBefore(item.thoiGianKetThuc),
		) ?? 0;

	return (
		<Card
			style={{ paddingBottom: 0 }}
			title={`${recDot.ten} (${dayjs(recDot.thoiGianBatDau).format('DD/MM/YYYY')} - ${dayjs(
				recDot.thoiGianKetThuc,
			).format('DD/MM/YYYY')})`}
		>
			<Timeline>
				{recDot.danhSachCauHinhThoiGianDot.map(
					(
						item: {
							maBuoc: Key | null | undefined;
							thoiGianBatDau: any;
							thoiGianKetThuc: any;
						},
						index: number,
					) => (
						<Timeline.Item
							key={item.maBuoc ?? `step-${index}`}
							dot={index === indexCurrent ? <SyncOutlined spin /> : undefined}
							color={index <= indexCurrent ? undefined : 'gray'}
						>
							<div style={{ color: index === indexCurrent ? primaryColor : undefined }}>
								{recQuyTrinh.danhSachBuocXuLy.find((ele) => ele.ma === item.maBuoc)?.ten}{' '}
								<b>
									({dayjs(item.thoiGianBatDau).format('DD/MM/YYYY')} -{' '}
									{dayjs(item.thoiGianKetThuc).format('DD/MM/YYYY')})
								</b>
							</div>
						</Timeline.Item>
					),
				)}
			</Timeline>
		</Card>
	);
};

export default ViewDot;

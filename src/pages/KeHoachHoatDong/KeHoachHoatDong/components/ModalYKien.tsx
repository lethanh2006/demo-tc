import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { ELoaiPhongBan } from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import dayjs from '@/utils/dayjs';
import { Modal } from 'antd';
import { useModel } from 'umi';

const ModalYKienHeHoachHoatDong = (props: { visibleForm: boolean; setVisibleForm: (val: boolean) => void }) => {
	const { visibleForm, setVisibleForm } = props;
	const { page, limit, getModel } = useModel('kehoachnam.ykienkehoachhoatdong');
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');

	const getData = () =>
		getModel({ keHoachHoatDongId: recKeHoachHoatDong?._id, loaiPhongBan: ELoaiPhongBan.PHONG_TAI_CHINH });

	const columns: IColumn<KeHoachNam.IYKienKeHoachHoatDong>[] = [
		{
			title: 'Mã',
			dataIndex: 'maCanBo',
			width: 90,
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			dataIndex: 'tenCanBo',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Nội dung',
			dataIndex: 'noiDung',
			width: 180,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Thời gian',
			dataIndex: 'thoiGianChoYKien',
			align: 'center',
			width: 90,
			render: (val, rec) => dayjs(val).format('HH:mm DD/MM/YYYY'),
		},
	];

	return (
		<Modal
			title='Danh sách ý kiến kế hoạch hoạt động'
			open={visibleForm}
			onCancel={() => setVisibleForm(false)}
			width={800}
			footer={null}
			destroyOnClose
		>
			<TableBase
				getData={getData}
				columns={columns}
				dependencies={[page, limit, recKeHoachHoatDong?._id]}
				buttons={{
					create: false,
				}}
				modelName='kehoachnam.ykienkehoachhoatdong'
				hideCard
			/>
		</Modal>
	);
};

export default ModalYKienHeHoachHoatDong;

import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { Modal, Tabs } from 'antd';
import { useState } from 'react';
import columns from './columns';

const ModalKetQuaImportKhoanThu = (props: { visible: boolean; setVisible: any; dataImport: KhoanThu.IDataImport }) => {
	const { visible, setVisible, dataImport } = props;
	const [tabActive, setTabActive] = useState('2');

	const columnLoi: IColumn<any>[] = [
		{
			title: 'Dòng thứ',
			dataIndex: 'STT',
			width: 60,
			align: 'center',
		},
		{
			title: 'Chi tiết lỗi',
			dataIndex: 'msg',
			width: 350,
			// render: (val) => val.map((line: string) => <div key={line}>{line}</div>),
		},
	];

	return (
		<Modal
			title='Kết quả nhập dữ liệu'
			visible={visible}
			okButtonProps={{ hidden: true }}
			onCancel={() => setVisible(false)}
			cancelText='Đóng'
			width={800}
			bodyStyle={{ paddingTop: 8 }}
		>
			<Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
				{/* <Tabs.TabPane key='1' tab='Thành công' /> */}
				<Tabs.TabPane key='2' tab='Không thành công' />
			</Tabs>

			{tabActive === '1' ? (
				<TableStaticData
					columns={columns}
					data={dataImport?.danhSachKhoanThu ?? []}
					addStt
					otherProps={{ size: 'small', scroll: { x: 1000 } }}
				/>
			) : (
				<TableStaticData columns={columnLoi} data={dataImport?.errors ?? []} addStt otherProps={{ size: 'small' }} />
			)}
		</Modal>
	);
};

export default ModalKetQuaImportKhoanThu;

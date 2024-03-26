import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { MucThuHocPhi } from '@/services/DaoTao/MucThuHocPhi/typing';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import { Form, InputNumber } from 'antd';
import _ from 'lodash';

const TableHocPhiNhuCau = (props: { input?: Partial<MucThuHocPhi.IHocPhiNhuCau>; setInput?: (input: any) => void }) => {
	const { input, setInput } = props;

	const renderHocPhi = (soTinChi: number, siSo: number, isMienGiam?: boolean) => {
		const siSoChuan = input?.mucTinChi?.find((item) => item.soTinChi === soTinChi)?.siSo ?? 0;
		let hp = (input?.mucThuGoc || 0) * soTinChi;
		if (siSo < siSoChuan) hp *= siSoChuan / siSo;
		if (isMienGiam) {
			const mienGiam = input?.mienGiamSiSo?.find((item) => item.siSo === siSo)?.phanTramMienGiam ?? 0;
			hp -= (mienGiam * hp) / 100;
		}
		return `${inputFormat(Math.round(hp))} VND`;
	};

	const onChangePercent = (val: number, index: number) => {
		const temp = { ...input };
		if (temp.mienGiamSiSo?.length) temp.mienGiamSiSo[index].phanTramMienGiam = val;
		if (setInput) setInput(temp);
	};

	const columns: IColumn<{ index: number }>[] = [
		{
			title: 'Số sinh viên / lớp',
			dataIndex: 'index',
			align: 'center',
			width: 100,
			fixed: 'left',
		},
		{
			title: 'Miễn giảm',
			width: 120,
			render: (__, rec) => (
				<>
					<Form.Item
						name={['mienGiamSiSo', rec.index - 1, 'phanTramMienGiam']}
						rules={[...rules.number(100, 0, false)]}
						noStyle
					>
						<InputNumber
							style={{ width: '100%' }}
							min={0}
							max={100}
							onChange={(val) => onChangePercent(val || 0, rec.index - 1)}
							addonAfter='%'
							placeholder='--'
						/>
					</Form.Item>
					<Form.Item name={['mienGiamSiSo', rec.index - 1, 'siSo']} hidden />
				</>
			),
		},
	];

	_.range(0, 3).forEach((val) => {
		const cols: IColumn<{ index: number }>[] = [
			{
				title: 'Học phí',
				width: 120,
				align: 'right',
				render: (__, rec) => renderHocPhi(val + 2, rec.index),
			},
			{
				title: 'Sau miễn giảm',
				width: 120,
				align: 'right',
				render: (__, rec) => <span className='text-success'>{renderHocPhi(val + 2, rec.index, true)}</span>,
			},
		];
		columns.splice(2 + val, 0, {
			title: `Lớp ${val + 2} tín chỉ`,
			width: 240,
			children: cols,
		});
	});

	return (
		<>
			<div className='fw500'>Bảng chi tiết học phí / sinh viên</div>
			<TableStaticData
				columns={columns}
				data={_.range(0, 30)}
				otherProps={{ pagination: false, scroll: { y: 500 } }}
				size='small'
			/>
		</>
	);
};

export default TableHocPhiNhuCau;

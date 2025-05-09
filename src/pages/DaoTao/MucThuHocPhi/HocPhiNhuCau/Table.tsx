import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { MucThuHocPhi } from '@/services/DaoTao/MucThuHocPhi/typing';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Form, InputNumber, Tooltip } from 'antd';
import _ from 'lodash';

const TableHocPhiNhuCau = (props: { input?: Partial<MucThuHocPhi.IHocPhiNhuCau>; setInput?: (input: any) => void }) => {
	const { input, setInput } = props;

	const renderHocPhi = (soTinChi: number, siSo: number, isMienGiam?: boolean) => {
		const siSoChuan = input?.mucTinChi?.find((item) => item.soTinChi === soTinChi)?.siSo ?? 0;
		let hp = (input?.mucThuGoc || 0) * soTinChi;
		if (siSo < siSoChuan) hp *= siSoChuan / siSo;
		if (isMienGiam) {
			const mienGiam =
				input?.mienGiamSiSo?.find((item) => item.siSo === siSo && item.soTinChi === soTinChi)?.phanTramMienGiam ?? 0;
			hp -= (mienGiam * hp) / 100;
		}
		return `${inputFormat(Math.round(hp))} đ`;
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
			width: 90,
			fixed: 'left',
		},
	];

	_.range(0, 4).forEach((stc) => {
		const cols: IColumn<{ index: number }>[] = [
			{
				title: 'Cơ sở',
				width: 100,
				align: 'right',
				render: (__, rec) => renderHocPhi(stc + 1, rec.index),
			},
			{
				title: 'Miễn giảm',
				width: 110,
				render: (__, rec) =>
					rec.index <= 30 ? (
						<>
							<Form.Item
								name={['mienGiamSiSo', (rec.index - 1) * 4 + stc, 'phanTramMienGiam']}
								rules={[...rules.number(100, -300, true)]}
								noStyle
							>
								<InputNumber
									style={{ width: '100%' }}
									min={-300}
									max={100}
									onChange={(val1) => onChangePercent(val1 || 0, (rec.index - 1) * 4 + stc)}
									addonAfter='%'
									placeholder='--'
									size='small'
								/>
							</Form.Item>
							<Form.Item name={['mienGiamSiSo', (rec.index - 1) * 4 + stc, 'siSo']} hidden />
							<Form.Item name={['mienGiamSiSo', (rec.index - 1) * 4 + stc, 'soTinChi']} hidden />
						</>
					) : (
						'--'
					),
			},
			{
				title: 'Thực tế',
				width: 100,
				align: 'right',
				render: (__, rec) => <span className='text-success'>{renderHocPhi(stc + 1, rec.index, true)}</span>,
			},
		];
		columns.splice(2 + stc, 0, {
			title: `Lớp ${stc + 1} tín chỉ`,
			width: 310,
			children: cols,
		});
	});

	return (
		<>
			<div className='fw500'>
				Bảng chi tiết học phí / sinh viên{' '}
				<Tooltip title='Tỉ lệ miễn giảm theo từng số lượng sinh viên, số tín chỉ. Nhập số nhỏ hơn 0 để tăng mức phí'>
					<QuestionCircleOutlined />
				</Tooltip>
			</div>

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

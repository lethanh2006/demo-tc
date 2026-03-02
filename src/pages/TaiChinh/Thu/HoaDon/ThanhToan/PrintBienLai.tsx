import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { unitName } from '@/services/base/constant';
import dayjs from '@/utils/dayjs';
import { inputFormat } from '@/utils/utils';
import { Col, Row } from 'antd';
import _ from 'lodash';
import React from 'react';
import { useIntl, useModel } from 'umi';
import '../../../../../../src/components/PrintTemplate/style.less';
import './style.less';

type TData = Pick<HoaDon.IBillItem, '_id' | 'ten' | 'amountDue'>;

const PrintBienLai = React.forwardRef((props: any, ref: any) => {
	const intl = useIntl();
	const { record } = useModel('thu.hoadon');
	const { topupAmount } = props;
	const dataHienThi: TData[] = props.dataHienThi ?? [];
	const tongTien = _.sumBy(dataHienThi, 'amountDue') ?? 0;

	const numberToWords = (number: number): string => {
		const units: string[] = [
			'',
			intl.formatMessage({ id: 'thongtinthu.hoadon.donvi.nghin' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.donvi.trieu' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.donvi.ty' }),
		];
		const words: string[] = [
			'',
			intl.formatMessage({ id: 'thongtinthu.hoadon.so.1' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.so.2' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.so.3' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.so.4' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.so.5' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.so.6' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.so.7' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.so.8' }),
			intl.formatMessage({ id: 'thongtinthu.hoadon.so.9' }),
		];

		const convertChunk = (chunk: number): string => {
			let result = '';
			const hundred = Math.floor(chunk / 100);
			const remainder = chunk % 100;

			if (hundred > 0) {
				result += words[hundred] + ' ' + intl.formatMessage({ id: 'thongtinthu.hoadon.donvi.tram' });
				if (remainder > 0) {
					result += ' ';
				}
			}

			if (remainder > 0) {
				if (remainder < 10) {
					result += words[remainder];
				} else if (remainder < 20) {
					result += `${intl.formatMessage({ id: 'thongtinthu.hoadon.donvi.muoi_10' })} ${words[remainder % 10]}`;
				} else {
					const tens = Math.floor(remainder / 10);
					const ones = remainder % 10;
					result += `${words[tens]} ${intl.formatMessage({ id: 'thongtinthu.hoadon.donvi.muoi' })}${
						ones > 0 ? ` ${words[ones]}` : ''
					}`;
				}
			}

			return result;
		};

		const chunks: number[] = [];
		while (number > 0) {
			chunks.push(number % 1000);
			// eslint-disable-next-line no-param-reassign
			number = Math.floor(number / 1000);
		}

		if (chunks.length === 0) {
			return intl.formatMessage({ id: 'thongtinthu.hoadon.so.0' });
		}

		let result = '';
		for (let i = chunks.length - 1; i >= 0; i--) {
			const chunkWords = convertChunk(chunks[i]);
			if (chunkWords !== '') {
				result += chunkWords + ' ' + units[i] + ' ';
			}
		}

		return result.trim();
	};

	const columns: IColumn<TData>[] = [
		{
			title: 'STT',
			dataIndex: 'index',
			width: 40,
			align: 'center',
			onCell: (rec) => ({
				colSpan: rec._id === '-1' ? 0 : 1,
			}),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.noidung' }),
			dataIndex: 'ten',
			width: 250,
			render: (val, rec) => (rec._id === '-1' ? <b>{val}</b> : val),
			onCell: (rec) => ({
				colSpan: rec._id === '-1' ? 2 : 1,
			}),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.sotien' }),
			dataIndex: 'amountDue',
			width: 80,
			align: 'right',
			render: (val, rec) => (rec._id === '-1' ? <b>{inputFormat(val)} VND</b> : `${inputFormat(val)} VND`),
		},
	];

	const renderContent = () => {
		return (
			<>
				<div className='to-print'>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<div style={{ textAlign: 'center' }}>
							<div>
								<b>{intl.formatMessage({ id: unitName }).toUpperCase()}</b>
							</div>
							<b>{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.bophan' })}</b>
						</div>

						<div style={{ width: '20%' }}>
							<p style={{ fontSize: 9 }}>{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.mau' })}</p>
						</div>
					</div>

					<div className='title'>{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.tieude' })}</div>
					<div className='sub-title'>{dayjs(props.transactionDate).format('HH:mm DD/MM/YYYY')}</div>
				</div>

				<div className='to-print'>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<div>
							<div style={{ textAlign: 'left' }}>
								<span>
									{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.masv' })}: <b>{record?.userCode ?? ''}</b>
								</span>
								<br />
								<span>
									{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.hoten' })}:{' '}
									<b>{record?.userFullname?.toUpperCase() ?? ''}</b>
								</span>
								<br />
								<span>
									{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.diachi' })}: {record?.userAddress ?? ''}
								</span>
							</div>
						</div>
						<div style={{ width: '30%' }}>
							<div style={{ textAlign: 'left' }}>
								<span>{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.quyenso' })}:</span>
								<br />
								<span>
									{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.so' })}: {record?.identityCode ?? ''}
								</span>
							</div>
						</div>
					</div>
				</div>

				<div className='to-print'>
					<i className='fw500'>{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.cackhoandonggop' })}:</i>
					<TableStaticData
						data={[
							...dataHienThi,
							{
								_id: '-1',
								ten: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.tongcong' }),
								amountDue: tongTien,
							},
							{
								_id: '-1',
								ten: intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.giamtru' }),
								amountDue: tongTien - topupAmount,
							},
							{
								_id: '-1',
								ten: intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.conlai' }),
								amountDue: topupAmount,
							},
						]}
						columns={columns}
						size='small'
						otherProps={{ scroll: {}, pagination: false }}
					/>
					<Row style={{ marginTop: 8 }} gutter={[8, 0]}>
						{/* <Col span={12}>
							<b>{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.tong_cong' })}: {inputFormat(tongTien)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}.</b>
						</Col>
						<Col span={12}>
							<b>Giảm trừ: {inputFormat(Math.max(tongTien - topupAmount, 0))} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}.</b>
						</Col> */}
						<Col span={24}>
							<span>
								{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.sotienthu' })}: {inputFormat(topupAmount)}{' '}
								{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })},{' '}
								{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.bangchu' })}: {numberToWords(topupAmount)}{' '}
								{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.dong' })}
								./.
							</span>
						</Col>
					</Row>
				</div>

				<div className='to-print' style={{ marginTop: 8 }}>
					<Row gutter={[5, 5]} style={{ textAlign: 'center' }}>
						<Col span={12}>
							<b>{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.nguoinoptien' })}</b> <br />
							<i>{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.kyten' })}</i>
						</Col>
						<Col span={12}>
							<b>{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.nguoithutien' })}</b> <br />
							<i>{intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.kyten' })}</i>
						</Col>
					</Row>
				</div>
			</>
		);
	};

	return (
		<div className='print-section' ref={ref}>
			{renderContent()}

			<div style={{ marginTop: 90 }} className='to-print'>
				{renderContent()}
			</div>
		</div>
	);
});

export default PrintBienLai;

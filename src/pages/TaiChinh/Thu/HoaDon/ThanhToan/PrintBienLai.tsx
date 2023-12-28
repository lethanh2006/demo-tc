import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { unitName } from '@/services/base/constant';
import { inputFormat } from '@/utils/utils';
import { Col, Row } from 'antd';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';
import { useModel } from 'umi';
import './style.less';

const PrintBienLai = React.forwardRef((props: any, ref: any) => {
	const { record } = useModel('thu.hoadon');
	const tongTien = _.sumBy(props.dataHienThi, (item: HoaDon.IBillItem) => item?.amountDue) ?? 0;

	const numberToWords = (number: number): string => {
		const units: string[] = ['', 'Nghìn', 'Triệu', 'Tỷ'];
		const words: string[] = ['', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín'];

		const convertChunk = (chunk: number): string => {
			let result = '';
			const hundred = Math.floor(chunk / 100);
			const remainder = chunk % 100;

			if (hundred > 0) {
				result += words[hundred] + ' Trăm';
				if (remainder > 0) {
					result += ' ';
				}
			}

			if (remainder > 0) {
				if (remainder < 10) {
					result += words[remainder];
				} else if (remainder < 20) {
					result += `Mười ${words[remainder % 10]}`;
				} else {
					const tens = Math.floor(remainder / 10);
					const ones = remainder % 10;
					result += `${words[tens]} Mươi${ones > 0 ? ` ${words[ones]}` : ''}`;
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
			return 'Không';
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

	const columns: IColumn<HoaDon.IBillItem & { index: number }>[] = [
		{
			title: 'Nội dung',
			dataIndex: 'ten',
			width: 250,
		},
		{
			title: 'Số tiền',
			dataIndex: 'amountRemaining',
			width: 90,
			align: 'center',
			render: (val) => `${inputFormat(val)} VND`,
		},
	];

	return (
		<div className='print-section' ref={ref}>
			<div className='to-print'>
				<div style={{ display: 'flex', justifyContent: 'space-between' }}>
					<div style={{ textAlign: 'center' }}>
						<div>
							<b>{unitName.toUpperCase()}</b>
						</div>
						<b>Bộ phận: Tài chính kế toán</b>
					</div>

					<div style={{ width: '20%' }}>
						<p style={{ fontSize: 10 }}>
							Mẫu C45-BB (Ban hành theo thông tư 107/2017/TT-BTC ngày 10/10/2017 của Bộ Tài chính)
						</p>
					</div>
				</div>

				<div className='title'>BIÊN LAI THU TIỀN</div>
				<div className='sub-title'>{moment(props.transactionDate).format('HH:mm DD/MM/YYYY')}</div>
			</div>

			<div className='to-print'>
				<div style={{ display: 'flex', justifyContent: 'space-between' }}>
					<div>
						<div style={{ textAlign: 'left' }}>
							<span>
								Mã sinh viên: <b>{record?.userCode ?? ''}</b>
							</span>
							<br />
							<span>
								Học và tên người nộp tiền: <b>{record?.userFullname ?? ''}</b>
							</span>
							<br />
							<span> Địa chỉ: {record?.userAddress ?? ''}</span>
						</div>
					</div>
					<div style={{ width: '30%' }}>
						<div style={{ textAlign: 'left' }}>
							<span>Quyển số:</span>
							<br />
							<span>Số: {record?.identityCode ?? ''}</span>
						</div>
					</div>
				</div>
			</div>

			<div className='to-print'>
				<i className='fw500'>Các khoản đóng góp:</i>
				<TableStaticData
					data={props.dataHienThi}
					addStt
					columns={columns}
					size='small'
					otherProps={{ scroll: false, pagination: false }}
				/>
				<div style={{ marginTop: 10 }}>
					<b>Tổng tiền: {inputFormat(tongTien)} VND</b>
					<br />
					<b>Bằng chữ: {numberToWords(tongTien)} đồng</b>
				</div>
			</div>

			<div className='to-print' style={{ marginTop: 8 }}>
				<Row gutter={[5, 5]} style={{ textAlign: 'center' }}>
					<Col span={12}>
						<b>Người nộp tiền</b> <br />
						<i>(Ký, họ tên)</i>
					</Col>
					<Col span={12}>
						<b>Người thu tiền</b>
						<br />
						<i>(Ký, họ tên)</i>
					</Col>
				</Row>
			</div>

			{/* Bản giảng viên */}
			<div style={{ marginTop: 100 }} className='to-print'>
				<div className='to-print'>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<div style={{ textAlign: 'center' }}>
							<div>
								<b>{unitName.toUpperCase()}</b>
							</div>
							<b>Bộ phận: Tài chính kế toán</b>
						</div>

						<div style={{ width: '20%' }}>
							<p style={{ fontSize: 10 }}>
								Mẫu C45-BB (Ban hành theo thông tư 107/2017/TT-BTC ngày 10/10/2017 của Bộ Tài chính)
							</p>
						</div>
					</div>

					<div className='title'>BIÊN LAI THU TIỀN</div>
					<div className='sub-title'>{moment(props.transactionDate).format('HH:mm DD/MM/YYYY')}</div>
				</div>

				<div className='to-print'>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<div>
							<div style={{ textAlign: 'left' }}>
								<span>
									Mã sinh viên: <b>{record?.userCode ?? ''}</b>
								</span>
								<br />
								<span>
									Học và tên người nộp tiền: <b>{record?.userFullname ?? ''}</b>
								</span>
								<br />
								<span> Địa chỉ: {record?.userAddress ?? ''}</span>
							</div>
						</div>
						<div style={{ width: '30%' }}>
							<div style={{ textAlign: 'left' }}>
								<span>Quyển số:</span>
								<br />
								<span>Số: {record?.identityCode ?? ''}</span>
							</div>
						</div>
					</div>
				</div>

				<div className='to-print'>
					<i className='fw500'>Các khoản đóng góp:</i>
					<TableStaticData
						data={props.dataHienThi}
						addStt
						columns={columns}
						size='small'
						otherProps={{ scroll: false, pagination: false }}
					/>
					<div style={{ marginTop: 10 }}>
						<b>Tổng tiền: {inputFormat(tongTien)} VND</b>
						<br />
						<b>Bằng chữ: {numberToWords(tongTien)} đồng</b>
					</div>
				</div>

				<div className='to-print' style={{ marginTop: 8 }}>
					<Row gutter={[5, 5]} style={{ textAlign: 'center' }}>
						<Col span={12}>
							<b>Người nộp tiền</b>
							<br />
							<i>(Ký, họ tên)</i>
						</Col>
						<Col span={12}>
							<b>Người thu tiền</b>
							<br />
							<i>(Ký, họ tên)</i>
						</Col>
					</Row>
				</div>
			</div>
		</div>
	);
});

export default PrintBienLai;

import LineChart from '@/components/Chart/LineChart';
import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import { exportBaoCaoThanhToan, getThongKeTheoNgay } from '@/services/DoiSoatThanhToan';
import dayjs from '@/utils/dayjs';
import { FileExcelOutlined, FilterOutlined } from '@ant-design/icons';
import { Button, Card, Empty, Space } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';

const CardThongKeNgay = () => {
	const [data, setData] = useState<{ x: string; y: number }[]>();
	const [dates, setDates] = useState<any>([dayjs().startOf('month'), dayjs().endOf('day')]);
	// const [modalBaoCaoVisible, setModalBaoCaoVisible] = useState(false);
	// const [formBaoCao] = Form.useForm();
	const [loading, setLoading] = useState(false);
	const [exporting, setExporting] = useState(false);

	const fetchData = async () => {
		if (dates) {
			setLoading(true);
			await getThongKeTheoNgay({ start: dates[0], end: dates[1] })
				.then((response) => {
					const newData = [];
					for (let m = dates[0].clone(); m.diff(dates[1], 'days') <= 0; m.add(1, 'days')) {
						newData.push({
							x: m.format('D/M'),
							y:
								response.data?.data?.filter(
									(item: { _id: string; sum: string }) => item._id === m.format('DDMMYY'),
								)?.[0]?.sum ?? 0,
						});
					}
					setData(newData);
				})
				.finally(() => setLoading(false));
		}
	};

	const onExport = async () => {
		if (exporting) return;
		setExporting(true);

		await exportBaoCaoThanhToan({ start: dates[0], end: dates[1] })
			.then((response) => fileDownload(response.data, 'Bao cao thanh toan.xlsx'))
			.finally(() => {
				setExporting(false);
				// setModalBaoCaoVisible(false);
			});
	};

	useEffect(() => {
		fetchData();
	}, []);

	return (
		<>
			<Card title='Thống kê theo ngày' loading={loading}>
				<Space wrap style={{ marginBottom: 16 }}>
					<MyDateRangePicker value={dates} onChange={(values) => setDates(values)} />
					<Button type='primary' icon={<FilterOutlined />} onClick={fetchData}>
						Thống kê
					</Button>
					<Button onClick={onExport} icon={<FileExcelOutlined />} loading={exporting}>
						Xuất thống kê chi tiết
					</Button>
				</Space>

				{data?.length ? (
					<LineChart xAxis={data.map((i) => i.x)} yAxis={[data.map((i) => i.y)]} yLabel={['Đã thu']} height={300} />
				) : (
					<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description='Không có dữ liệu' />
				)}
			</Card>

			{/* <Modal
        title="Xuất thông kê thanh toán"
        visible={modalBaoCaoVisible}
        destroyOnClose
        onCancel={() => setModalBaoCaoVisible(false)}
        footer={null}
      >
        <Form form={formBaoCao} layout="vertical" onFinish={onExport}>
          <Form.Item name="thoiGian" label="Thời gian thống kê">
            <RangePicker
              format={dateTimeFormat}
              style={{ width: '100%' }}
              defaultValue={[moment().add(-2, 'days').startOf('day'), moment().startOf('day')]}
              showSecond={false}
              showTime
            />
          </Form.Item>
          <Row justify="center" gutter={8}>
            <Col>
              <Button
                icon={<FileExcelOutlined />}
                type="primary"
                loading={exporting}
                htmlType="submit"
              >
                Xuất thống kê
              </Button>
            </Col>
            <Col>
              <Button onClick={() => setModalBaoCaoVisible(false)}>Đóng</Button>
            </Col>
          </Row>
        </Form>
      </Modal> */}
		</>
	);
};

export default CardThongKeNgay;

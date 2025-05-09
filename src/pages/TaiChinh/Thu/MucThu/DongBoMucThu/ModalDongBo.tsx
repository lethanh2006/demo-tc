import ModalExpandable from '@/components/Table/ModalExpandable';
import SelectNamHocMucThu from '@/pages/DaoTao/NamHoc/SelectNamHocMucThu';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Empty, Form, Row, Space, message } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormItemDongBoMucThu from './FormItem';

const ModalDongBoMucThu = (props: { visible: boolean; setVisible: (val: boolean) => void; getData: () => void }) => {
	const [form] = Form.useForm();
	const { dongBoMucThuModel, getAllService, setLoading } = useModel('thu.mucthu');
	const { visible, setVisible, getData } = props;
	const { record: recNamHoc, danhSach: danhSachNamHoc } = useModel('daotao.namhoc');
	const [selectNamHoc, setSelectNamHoc] = useState<NamHoc.IRecord>();

	const removeFirstTwoNumbers = (str: any) => {
		return /^\d{2}_/.test(str) ? str.substring(3) : /^\d{2}/.test(str) ? str.substring(2) : str;
	};

	useEffect(() => {
		if (!visible) {
			resetFieldsForm(form);
			setSelectNamHoc(undefined);
		}
	}, [visible]);

	useEffect(() => {
		if (selectNamHoc?.ma) {
			setLoading(true);
			getAllService({ condition: { namHoc: selectNamHoc.ma } })
				.then((res) => {
					const mucThuList = (res.data?.data ?? []).map(({ _id, khoanThu, ...mucThu }: MucThu.IRecord) => ({
						...mucThu,
						ma: removeFirstTwoNumbers(mucThu.ma),
					}));

					form.setFieldsValue({ mucThuList });
				})
				.finally(() => setLoading(false));
		}
	}, [selectNamHoc?.ma]);

	const onFinish = (val: any) => {
		const updatedMucThuList = val.mucThuList.map((item: any) => {
			const { _id, ...rest } = item;
			const newMa = `${recNamHoc?.ma.slice(-2)}_${item.ma}`;
			return {
				...rest,
				ma: newMa,
			};
		});

		//check trùng mã
		const maValues = updatedMucThuList.map((item: any) => item.ma);
		const hasDuplicates = maValues.some((item: any, index: number) => maValues.indexOf(item) !== index);

		if (hasDuplicates) {
			return message.error('Đang có mã trùng nhau, vui lòng kiểm tra lại!');
		} else {
			return dongBoMucThuModel(recNamHoc?.ma ?? '', updatedMucThuList)
				.then(() => {
					getData();
					setVisible(false);
				})
				.catch((er) => console.log(er));
		}
	};

	return (
		<ModalExpandable
			title={`Đồng bộ dữ liệu mức thu ${recNamHoc?.ten}`}
			visible={visible}
			width={1000}
			onCancel={() => setVisible(false)}
			footer={null}
		>
			<Space wrap style={{ marginBottom: 12 }}>
				Đồng bộ mức thu năm học:{' '}
				<SelectNamHocMucThu
					style={{ width: 200 }}
					value={selectNamHoc?.ma}
					onChange={(val) => setSelectNamHoc(danhSachNamHoc.find((item) => item.ma === val))}
					selectMa
					placeholder='Chọn năm học nguồn'
				/>
			</Space>

			{selectNamHoc?._id ? (
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Row gutter={[12, 0]}>
						<Col span={24}>
							<Form.Item name='mucThuList'>
								<FormItemDongBoMucThu />
							</Form.Item>
						</Col>

						{/* <Col span={24}>
							<i style={{ color: 'red' }}>Lưu ý: Khi đồng bộ, mức thu hiện tại sẽ bị thay thế bằng mức thu mới</i>
						</Col> */}
					</Row>

					<div className='form-footer'>
						<Button htmlType='submit' type='primary'>
							Đồng bộ
						</Button>
						<Button onClick={() => setVisible(false)}>Hủy</Button>
					</div>
				</Form>
			) : (
				<Empty style={{ marginTop: 32, marginBottom: 32 }} description={'Chưa chọn năm học'} />
			)}
		</ModalExpandable>
	);
};

export default ModalDongBoMucThu;

import SelectNamHocMucThu from '@/pages/DaoTao/NamHoc/SelectNamHocMucThu';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Empty, Form, Modal, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormItemDongBoMucThu from './FormItem';

const ModalDongBoMucThu = (props: { visible: boolean; setVisible: (val: boolean) => void; getData: () => void }) => {
	const [form] = Form.useForm();
	const { dongBoMucThuModel, getAllService, setLoading } = useModel('thu.mucthu');
	const { visible, setVisible, getData } = props;
	const { record: recNamHoc, danhSach: danhSachNamHoc } = useModel('daotao.namhoc');
	const [selectNamHoc, setSelectNamHoc] = useState<NamHoc.IRecord>();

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
					form.setFieldsValue({ mucThuList: res.data?.data ?? [] });
				})
				.finally(() => setLoading(false));
		}
	}, [selectNamHoc?.ma]);

	const onFinish = (val: any) => {
		dongBoMucThuModel(recNamHoc?.ma ?? '', val.mucThuList)
			.then(() => {
				getData();
				setVisible(false);
			})
			.catch((er) => console.log(er));
	};

	return (
		<Modal
			title='Đồng bộ dữ liệu mức thu'
			visible={visible}
			width={1000}
			onCancel={() => setVisible(false)}
			footer={null}
		>
			<div style={{ width: 200, marginBottom: 12 }}>
				<SelectNamHocMucThu
					value={selectNamHoc?.ma}
					onChange={(val) => setSelectNamHoc(danhSachNamHoc.find((item) => item.ma === val))}
					selectMa
				/>
			</div>

			{selectNamHoc?._id ? (
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Row gutter={[12, 0]}>
						<Col span={24}>
							<Form.Item name='mucThuList'>
								<FormItemDongBoMucThu />
							</Form.Item>
						</Col>

						<Col span={24}>
							<i style={{ color: 'red' }}>Lưu ý: Khi đồng bộ, mức thu hiện tại sẽ bị thay thế bằng mức thu mới</i>
						</Col>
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
		</Modal>
	);
};

export default ModalDongBoMucThu;

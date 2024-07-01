import { Button, Card, Steps } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import UuDaiDotThuPage from '../UuDaiDot';
import FormDotThu from './Form';

const ModalDotThu = (props: { title?: string; getData?: () => void; [key: string]: any }) => {
	const { record, edit, setVisibleForm } = useModel('thu.dotthu');
	const title = props?.title ?? '';
	const [currentStep, setCurrentStep] = useState(0);

	useEffect(() => {
		setCurrentStep(0);
	}, [record?._id]);

	const onChangeStep = (step: number) => {
		setCurrentStep(step);
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Steps
				current={currentStep}
				style={{ marginBottom: 18, paddingTop: 0 }}
				onChange={record?._id ? onChangeStep : undefined}
				type='navigation'
			>
				<Steps.Step title='Thông tin chung' />
				<Steps.Step title='Ưu đãi áp dụng' disabled={!record?._id} />
			</Steps>

			{currentStep === 0 ? (
				<FormDotThu afterAddNew={() => setCurrentStep(1)} getData={props.getData} />
			) : currentStep === 1 ? (
				<UuDaiDotThuPage />
			) : null}

			{currentStep !== 0 ? (
				<div style={{ textAlign: 'center', marginBottom: 0, marginTop: 18 }}>
					<Button onClick={() => setVisibleForm(false)}>Hoàn thành</Button>
				</div>
			) : null}
		</Card>
	);
};

export default ModalDotThu;

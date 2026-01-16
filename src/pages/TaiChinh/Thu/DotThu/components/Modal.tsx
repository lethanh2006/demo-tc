import { Button, Card, Steps } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import UuDaiDotThuPage from '../UuDaiDot';
import FormDotThu from './Form';

const ModalDotThu = (props: { title?: string; getData?: () => void; [key: string]: any }) => {
	const intl = useIntl();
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
		<Card
			title={`${intl.formatMessage({
				id: edit ? 'global.button.chinhsua' : 'global.button.themmoi',
			})} ${title?.toLowerCase()}`}
		>
			<Steps
				current={currentStep}
				style={{ marginBottom: 18, paddingTop: 0 }}
				onChange={record?._id ? onChangeStep : undefined}
				type='navigation'
			>
				<Steps.Step title={intl.formatMessage({ id: 'thongtinthu.dotthu.thongtinchung' })} />
				<Steps.Step title={intl.formatMessage({ id: 'thongtinthu.dotthu.uudaiapdung' })} disabled={!record?._id} />
			</Steps>

			{currentStep === 0 ? (
				<FormDotThu afterAddNew={() => setCurrentStep(1)} getData={props.getData} />
			) : currentStep === 1 ? (
				<UuDaiDotThuPage />
			) : null}

			{currentStep !== 0 ? (
				<div style={{ textAlign: 'center', marginBottom: 0, marginTop: 18 }}>
					<Button onClick={() => setVisibleForm(false)}>
						{intl.formatMessage({ id: 'thongtinthu.dotthu.hoanthanh' })}
					</Button>
				</div>
			) : null}
		</Card>
	);
};

export default ModalDotThu;

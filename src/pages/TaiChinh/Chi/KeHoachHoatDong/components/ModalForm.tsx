import { Button, Card, Steps } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import DanhSachMucChiPage from '../DanhSachMucChi';
import FormKHHD from './Form';

const ModalChiKHHD = (props: { title?: string; [key: string]: any }) => {
	const intl = useIntl();
	const { record, edit, setVisibleForm } = useModel('kehoachnam.chikehoachhoatdong');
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
			title={`${
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			} ${title?.toLowerCase()}`}
		>
			<Steps
				current={currentStep}
				style={{ marginBottom: 18, paddingTop: 0 }}
				onChange={record?._id ? onChangeStep : undefined}
				type='navigation'
			>
				<Steps.Step title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thongtinchung' })} />
				<Steps.Step
					title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.danhsachmucchi' })}
					disabled={!record?._id}
				/>
			</Steps>

			{currentStep === 0 ? (
				<FormKHHD afterAddNew={() => setCurrentStep(1)} />
			) : currentStep === 1 ? (
				<DanhSachMucChiPage />
			) : null}

			{currentStep !== 0 ? (
				<div style={{ textAlign: 'center', marginBottom: 0, marginTop: 18 }}>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
				</div>
			) : null}
		</Card>
	);
};

export default ModalChiKHHD;

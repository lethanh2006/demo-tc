import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import UploadFile from '@/components/Upload/UploadFile';
import { type MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import rules from '@/utils/rules';
import { inputFormat, resetFieldsForm } from '@/utils/utils';
import { Button, Form, Modal, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const ModalImportMucThu = (props: { visible: boolean; setVisible: any }) => {
	const intl = useIntl();
	const { visible, setVisible } = props;
	const { importMucThuModel, getModel, formSubmiting, dataImport } = useModel('thu.mucthu');
	const [form] = Form.useForm();
	const [visibleResult, setVisibleResult] = useState(false);
	const [tabActive, setTabActive] = useState('1');

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onFinish = async (values: any) => {
		const { urlFile } = values;
		if (urlFile?.fileList?.length)
			importMucThuModel(urlFile?.fileList?.[0]?.originFileObj).then(() => {
				setVisible(false);
				setVisibleResult(true);
				getModel();
				form.resetFields();
			});
	};

	const columns: IColumn<MucThu.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.ma' }),
			dataIndex: 'ma',
			align: 'center',
			width: 80,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.ten' }),
			dataIndex: 'name',
			align: 'center',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.mucthu' }),
			dataIndex: 'unitAmount',
			align: 'center',
			width: 80,
			render: (val, rec) => inputFormat(val) + ' ' + rec.currency,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.khoanthu' }),
			dataIndex: ['khoanThu', 'ten'],
			align: 'center',
			width: 100,
		},
	];

	const columnLoi: IColumn<any>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.dongthu' }),
			dataIndex: 'dong',
			width: 60,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.chitietloi' }),
			dataIndex: 'loi',
			width: 350,
			render: (val) => val.map((line: string) => <div key={line}>{line}</div>),
		},
	];

	return (
		<>
			<Modal
				title={intl.formatMessage({ id: 'global.button.nhapdulieu' })}
				open={visible}
				onCancel={() => setVisible(false)}
				footer={null}
			>
				<Form onFinish={onFinish} form={form} layout='vertical'>
					<Form.Item
						name='urlFile'
						rules={[...rules.required]}
						label={intl.formatMessage({ id: 'thongtinthu.mucthu.danhsach' })}
					>
						<UploadFile
							drag
							otherProps={{
								accept: '.xls, .xlsx',
								maxCount: 1,
								multiple: false,
								showUploadList: { showDownloadIcon: false },
							}}
						/>
					</Form.Item>

					<div className='form-footer'>
						<Button loading={formSubmiting} htmlType='submit' type='primary'>
							{intl.formatMessage({ id: 'global.button.nhapdulieu' })}
						</Button>
						<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
					</div>
				</Form>
			</Modal>

			<Modal
				title={intl.formatMessage({ id: 'thongtinthu.mucthu.ketquaxuly' })}
				open={visibleResult}
				okButtonProps={{ hidden: true }}
				onCancel={() => setVisibleResult(false)}
				cancelText={intl.formatMessage({ id: 'thongtinthu.mucthu.dong' })}
				width={800}
				style={{ paddingTop: 0 }}
			>
				<Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
					<Tabs.TabPane key='1' tab={intl.formatMessage({ id: 'thongtinthu.mucthu.thanhcong' })} />
					<Tabs.TabPane key='2' tab={intl.formatMessage({ id: 'thongtinthu.mucthu.khongthanhcong' })} />
				</Tabs>

				{tabActive === '1' ? (
					<TableStaticData
						columns={columns}
						data={dataImport?.dataInsert ?? []}
						addStt
						otherProps={{ size: 'small' }}
					/>
				) : (
					<TableStaticData
						columns={columnLoi}
						data={dataImport?.danhSachLoi ?? []}
						addStt
						otherProps={{ size: 'small' }}
					/>
				)}
			</Modal>
		</>
	);
};

export default ModalImportMucThu;

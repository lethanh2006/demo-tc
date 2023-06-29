import { type MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { type IColumn } from '@/components/Table/typing';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import { Button, Form, Modal, Tabs } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import TableStaticData from '@/components/Table/TableStaticData';
import UploadFile from '@/components/Upload/UploadFile';

const ModalImportMucThu = (props: { visible: boolean; setVisible: any }) => {
  const { visible, setVisible } = props;
  const { importMucThuModel, getModel, formSubmiting, dataImport } = useModel('mucthu');
  const [form] = Form.useForm();
  const [visibleResult, setVisibleResult] = useState(false);
  const [tabActive, setTabActive] = useState('1');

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

  const columns: IColumn<MucThu.Record>[] = [
    {
      title: 'Mã',
      dataIndex: 'code',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên mức thu',
      dataIndex: 'name',
      align: 'center',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Mức thu',
      dataIndex: 'unitAmount',
      align: 'center',
      width: 80,
      render: (val, rec) => inputFormat(val) + ' ' + rec.currency,
    },
    {
      title: 'Khoản thu',
      dataIndex: ['khoanThu', 'ten'],
      align: 'center',
      width: 100,
    },
  ];

  const columnLoi: IColumn<any>[] = [
    {
      title: 'Dòng thứ',
      dataIndex: 'dong',
      width: 60,
      align: 'center',
    },
    {
      title: 'Chi tiết lỗi',
      dataIndex: 'loi',
      width: 350,
      render: (val) => val.map((line: string) => <div key={line}>{line}</div>),
    },
  ];

  return (
    <>
      <Modal
        title="Nhập dữ liệu"
        visible={visible}
        onCancel={() => setVisible(false)}
        footer={null}
      >
        <Form onFinish={onFinish} form={form} layout="vertical">
          <Form.Item
            extra={<div>Dung lượng file không quá 8Mb.</div>}
            name="urlFile"
            rules={[...rules.required]}
            label="Danh sách mức thu"
          >
            <UploadFile
              otherProps={{
                accept: '.xls, .xlsx',
                maxCount: 1,
                multiple: false,
                showUploadList: { showDownloadIcon: false },
              }}
            />
          </Form.Item>

          <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
            <Button
              loading={formSubmiting}
              style={{ marginRight: 8 }}
              htmlType="submit"
              type="link"
            >
              Nhập dữ liệu
            </Button>
            <Button onClick={() => setVisible(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Kết quả xử lý"
        visible={visibleResult}
        okButtonProps={{ hidden: true }}
        onCancel={() => setVisibleResult(false)}
        cancelText="Đóng"
        width={800}
        bodyStyle={{ paddingTop: 0 }}
      >
        <Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
          <Tabs.TabPane key="1" tab="Thành công" />
          <Tabs.TabPane key="2" tab="Không thành công" />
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

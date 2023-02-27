import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, MenuOutlined } from '@ant-design/icons';
import { Button, Divider, Form, message, Modal, Popconfirm, Popover, Table } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const TableLiLich = (props: {
  columns: IColumn<any>[];
  data: any[];
  scroll?: { x: number };
  otherProps?: any;
  form: (props?: any) => JSX.Element;
  onAdd: any;
  onEdit: any;
  onDelete: any;
  mode?: 'view' | 'edit';
}) => {
  const { nhanSuDraft } = useModel('hosocanbo');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [formSubmiting, setFormSubmiting] = useState<boolean>(false);
  const [record, setRecord] = useState<any>();
  const [form] = Form.useForm();
  const { columns, scroll, otherProps, mode } = props;
  const dataSoure = props.data.map((item, index) => ({ index: index + 1, key: index, ...item }));
  const FormItem = props.form;

  const onAddNew = () => {
    setRecord(undefined);
    setEdit(false);
    form.resetFields();
    setModalVisible(true);
  };

  const onEdit = (rec: any) => {
    setRecord(rec);
    form.setFieldsValue(rec);
    setEdit(true);
    setModalVisible(true);
  };

  const onDelete = (rec: any) =>
    props.onDelete(rec).then(() => {
      message.success('Đã xóa thành công');
      setModalVisible(false);
    });

  const onFinish = () => {
    if (formSubmiting) return;

    form.validateFields().then((values) => {
      setFormSubmiting(true);

      if (edit)
        props
          .onEdit({ ...values, id: record.id, nhan_su_draft_id: nhanSuDraft?.id })
          ?.then(() => {
            message.success('Chỉnh sửa thành công');
            setModalVisible(false);
          })
          .finally(() => setFormSubmiting(false));
      else
        props
          .onAdd({ ...values, nhan_su_draft_id: nhanSuDraft?.id })
          ?.then(() => {
            message.success('Thêm mới thành công');
            setModalVisible(false);
          })
          .finally(() => setFormSubmiting(false));
    });
  };

  if (mode !== 'view')
    columns.push({
      title: 'Thao tác',
      fixed: 'right',
      align: 'center',
      render: (val, rec) => (
        <Popover
          placement="left"
          content={
            <>
              <Button
                title="Chỉnh sửa"
                shape="circle"
                icon={<EditOutlined />}
                type="primary"
                onClick={() => onEdit(rec)}
              />
              <Divider type="vertical" />

              <Popconfirm title="Xác nhận xóa mục này?" onConfirm={() => onDelete(rec)}>
                <Button title="Xóa" shape="circle" icon={<DeleteOutlined />} danger />
              </Popconfirm>
            </>
          }
        >
          <Button icon={<MenuOutlined />} />
        </Popover>
      ),
      width: 60,
    });

  return (
    <>
      {mode !== 'view' && (
        <Button size="small" type="primary" onClick={onAddNew} style={{ marginBottom: 8 }}>
          Thêm mới
        </Button>
      )}

      <Table
        columns={columns}
        dataSource={dataSoure}
        scroll={scroll ?? { x: 600 }}
        {...otherProps}
        size="small"
      />

      <Modal
        visible={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        title={edit ? 'Chỉnh sửa' : 'Thêm mới'}
        onOk={onFinish}
        okButtonProps={{ loading: formSubmiting }}
        width={700}
      >
        <Form form={form} layout="vertical">
          <FormItem edit={edit} />
        </Form>
      </Modal>
    </>
  );
};

export default TableLiLich;

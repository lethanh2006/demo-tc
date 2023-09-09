import { PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Select } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';
import FormNguonChi from './Form';

const SelectNguonThu = (props: {
  value?: string;
  onChange?: any;
  hasCreate?: boolean;
  allowClear?: boolean;
  multiple?: boolean;
  style?: React.CSSProperties;
}) => {
  const { value, onChange, hasCreate, multiple,style,allowClear } = props;
  const { danhSach, setVisibleForm, visibleForm, setEdit, setRecord, getNguonThuKichHoatModel } =
    useModel('nguonthu');

  useEffect(() => {
    if (!visibleForm) getNguonThuKichHoatModel();
  }, [visibleForm]);

  const onAddNew = () => {
    setRecord(undefined);
    setEdit(false);
    setVisibleForm(true);
  };
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <div className={hasCreate !== false ? 'width-select-custom' : 'fullWidth'}>
        <Select
          mode={multiple ? 'multiple' : undefined}
          value={value}
          style={style}
          onChange={onChange}
          allowClear={allowClear}
          options={danhSach.map((item) => ({
            key: item._id,
            value: item._id,
            label: `${item.name} - ${item.ma}`,
          }))}
          showSearch
          optionFilterProp="label"
          placeholder="Chọn nguồn thu"
        />
      </div>

      {hasCreate !== false ? (
        <>
          <Button icon={<PlusOutlined />} onClick={onAddNew} />
          <Modal
            visible={visibleForm}
            bodyStyle={{ padding: 0 }}
            footer={null}
            onCancel={() => setVisibleForm(false)}
          >
            <FormNguonChi title="nguồn thu" />
          </Modal>
        </>
      ) : null}
    </div>
  );
};

export default SelectNguonThu;

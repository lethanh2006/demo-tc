import { PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormNguonChi from './Form';
import { EOperatorType } from '@/components/Table/constant';

const SelectKhoanThu = (props: {
  value?: string;
  onChange?: any;
  hasCreate?: boolean;
  multiple?: boolean;
  disabled?: boolean;
  condition?: { nguonThuId?: string };
  filters?: { nguonThus?: string[] };
}) => {
  const { value, onChange, hasCreate, multiple, disabled, condition, filters } = props;
  const { danhSach, getAllModel, setVisibleForm, visibleForm, setEdit, setRecord } =
    useModel('khoanthu');

  useEffect(() => {
    if (!visibleForm)
      getAllModel(
        false,
        undefined,
        condition,
        filters
          ? [
              {
                active: true,
                field: 'nguonThu',
                values: filters?.nguonThus ?? [],
                operator: EOperatorType.INCLUDE,
              },
            ]
          : [{ active: true }],
      );
  }, [visibleForm, JSON.stringify(condition), JSON.stringify(filters)]);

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
          disabled={disabled}
          onChange={onChange}
          options={danhSach.map((item) => ({
            key: item._id,
            value: item._id,
            label: `${item.name} - ${item.code}`,
          }))}
          showSearch
          optionFilterProp="label"
          placeholder="Chọn khoản thu"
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
            <FormNguonChi title="khoản thu" />
          </Modal>
        </>
      ) : null}
    </div>
  );
};

export default SelectKhoanThu;

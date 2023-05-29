import { type IColumn } from '@/components/Table/typing';
import { Modal, Tabs } from 'antd';
import { useState } from 'react';
import columns from './columns';
import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import TableStaticData from '@/components/Table/TableStaticData';

const ModalKetQuaImportChiTietThu = (props: {
  visible: boolean;
  setVisible: any;
  dataImport: ChiTietThu.IDataImport;
}) => {
  const { visible, setVisible, dataImport } = props;
  const [tabActive, setTabActive] = useState('1');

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
    <Modal
      title="Kết quả nhập dữ liệu"
      visible={visible}
      okButtonProps={{ hidden: true }}
      onCancel={() => setVisible(false)}
      cancelText="Đóng"
      width={800}
      bodyStyle={{ paddingTop: 8 }}
    >
      <Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
        <Tabs.TabPane key="1" tab="Thành công" />
        <Tabs.TabPane key="2" tab="Không thành công" />
      </Tabs>

      {tabActive === '1' ? (
        <TableStaticData
          columns={columns}
          data={dataImport?.danhSachChiTietThu}
          addStt
          otherProps={{ size: 'small', scroll: { x: 1000 } }}
        />
      ) : (
        <TableStaticData
          columns={columnLoi}
          data={dataImport?.danhSachLoi}
          addStt
          otherProps={{ size: 'small' }}
        />
      )}
    </Modal>
  );
};

export default ModalKetQuaImportChiTietThu;

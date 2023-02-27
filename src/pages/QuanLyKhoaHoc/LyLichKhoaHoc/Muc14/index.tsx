import { Modal } from 'antd';
import { useModel } from 'umi';
import Form from './Form';
import TableMuc14 from './TableMuc14';

const Muc14 = (props: { isView?: boolean }) => {
  const { visibleFormMuc14, setVisibleFormMuc14 } = useModel('lylichkhoahoc');

  return (
    <>
      <TableMuc14 isView={props.isView} type="chuTri" />
      <br />
      <TableMuc14 isView={props.isView} type="thamGia" />
      <Modal
        destroyOnClose
        visible={visibleFormMuc14}
        onCancel={() => {
          setVisibleFormMuc14(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <Form />
      </Modal>
    </>
  );
};

export default Muc14;

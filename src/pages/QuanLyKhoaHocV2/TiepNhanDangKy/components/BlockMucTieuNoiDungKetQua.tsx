import TinyEditor from '@/components/TinyEditor/Tiny';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import rules from '@/utils/rules';
import { Form } from 'antd';

const BlockMucTieuNoiDungKetQua = (props: { record?: DeTaiKHCN.Record }) => {
  const { record } = props;
  return (
    <>
      <Form.Item
        initialValue={{ text: record?.dangKyKhcn?.mucTieuDeTai ?? '' }}
        rules={[...rules.textEditor]}
        name={['dangKyKhcn', 'mucTieuDeTai']}
        label="Mục tiêu nhiệm vụ KHCN"
      >
        <TinyEditor height={250} />
      </Form.Item>
      <Form.Item
        initialValue={{ text: record?.dangKyKhcn?.noiDungDeTai ?? '' }}
        rules={[...rules.textEditor]}
        name={['dangKyKhcn', 'noiDungDeTai']}
        label="Nội dung nhiệm vụ KHCN"
      >
        <TinyEditor height={250} />
      </Form.Item>
      <Form.Item
        rules={[...rules.textEditor]}
        initialValue={{ text: record?.dangKyKhcn?.ketQuaDeTai ?? '' }}
        name={['dangKyKhcn', 'ketQuaDeTai']}
        label="Kết quả nhiệm vụ KHCN"
      >
        <TinyEditor height={250} />
      </Form.Item>
    </>
  );
};

export default BlockMucTieuNoiDungKetQua;

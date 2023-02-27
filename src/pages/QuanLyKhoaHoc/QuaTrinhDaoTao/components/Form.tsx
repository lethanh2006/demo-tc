// import thongtincanhan from './index';
import rules from '@/utils/rules';
import { Button, Card, Form, Input, Select } from 'antd';
import { useModel } from 'umi';

const FormQuaTrinhDaotao = (props: { recordQuaTrinh?: LyLichKhoaHoc.QuaTrinhDaoTaoChiTiet }) => {
  console.log('props>>', props);
  const [form] = Form.useForm();
  const { Option } = Select;

  const { loading, setVisibleFormQuaTrinhDaoTao, recordLyLich, setRecordLyLich } =
    useModel('lylichkhoahoc');
  return (
    <Card title="Thêm thông tin về quá trình đào tạo">
      <Form
        labelAlign="left"
        layout="horizontal"
        labelCol={{ span: 6 }}
        onFinish={async (values) => {
          const valuesQuaTrinhDaoTao = { ...recordLyLich?.quaTrinhDaoTao };
          if (props?.recordQuaTrinh?.name)
            valuesQuaTrinhDaoTao[props?.recordQuaTrinh?.name] = values;
          setRecordLyLich({
            ...recordLyLich,
            quaTrinhDaoTao: valuesQuaTrinhDaoTao,
          } as LyLichKhoaHoc.Record);
          setVisibleFormQuaTrinhDaoTao(false);
        }}
        form={form}
      >
        <Form.Item
          name="bacDaoTao"
          label="Bậc đào tạo"
          initialValue={props?.recordQuaTrinh?.bacDaoTao}
          // rules={[...rules.required, ...rules.ten]}
          style={{ marginBottom: 20, width: '100%' }}
        >
          <Select disabled showSearch style={{ marginLeft: 0 }}>
            <Option value="daiHoc">Đại học</Option>
            <Option value="thacSy">Thạc sỹ</Option>
            <Option value="tienSy">Tiến sỹ</Option>
            <Option value="thucTapSinhKh">Thực tập sinh khoa học</Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="namTotNghiep"
          label="Năm tốt nghiệp"
          initialValue={props?.recordQuaTrinh?.namTotNghiep}
          rules={[...rules.number(new Date().getFullYear(), 1950)]}
          style={{ marginBottom: 20 }}
        >
          <Input style={{ width: '100%' }} placeholder="Năm tốt nghiệp" />
        </Form.Item>

        <Form.Item
          name="noiDaoTao"
          label="Nơi đào tạo"
          initialValue={props?.recordQuaTrinh?.noiDaoTao}
          // rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          style={{ marginBottom: 20 }}
        >
          <Input placeholder="Nhập nơi đào tạo" style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          name="chuyenMon"
          label="Chuyên môn"
          initialValue={props?.recordQuaTrinh?.chuyenMon}
          // rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          style={{ marginBottom: 20 }}
        >
          <Input placeholder="Nhập chuyên môn" style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item style={{ float: 'right', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>
          <Button onClick={() => setVisibleFormQuaTrinhDaoTao(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormQuaTrinhDaotao;

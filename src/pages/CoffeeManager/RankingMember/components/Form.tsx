import { Button, Card, Form, Input, InputNumber, message } from 'antd';
import { useModel } from 'umi';
import TinyEditor from '@/components/TinyEditor/Tiny';
import rules from '@/utils/rules';
import { updateRank } from '../../../../services/Ranking/ranking';
import UploadAvatar from '@/components/Upload/UploadAvatar';
import { uploadMultiFile } from '@/utils/utils';
import { useState } from 'react';
import { DeleteOutlined } from '@ant-design/icons';
const FormRanking = () => {
  const { record, setVisibleForm, getRankingModel } = useModel('ranking');
  const [form] = Form.useForm();
  const [isDeleteImage, setIsDeleteImage] = useState<boolean>(false);
  const [isDeleteImage2, setIsDeleteImage2] = useState<boolean>(false);
  const handleFinish = async (val: any) => {
    console.log('val', val);
    const newVal = { ...val };
    newVal.khuyenMai = Number(val.khuyenMai);
    newVal.diemLonHon = Number(val.diemLonHon);
    if (typeof newVal.urlAnh !== 'string') {
      const arrUrl = await uploadMultiFile(val?.urlAnh?.fileList);
      newVal.urlAnh = arrUrl[0] ?? '';
    }
    if (typeof newVal.urlAnhMatSau !== 'string') {
      const arrUrlSau = await uploadMultiFile(val?.urlAnhMatSau?.fileList);
      newVal.urlAnhMatSau = arrUrlSau[0] ?? '';
    }

    // newVal.moTa = val?.moTa?.text;
    updateRank(record?._id ?? '', newVal)
      .then(() => {
        message.success('Sửa thành công');
        setVisibleForm(false);
        getRankingModel();
      })
      .catch((e: any) => {
        console.log(e);
        message.warn('Đã có lỗi xảy ra');
      });
  };
  return (
    <Card title={'Chỉnh sửa hạng thành viên'}>
      <Form initialValues={record} layout="vertical" onFinish={handleFinish} form={form}>
        <Form.Item rules={[...rules.required]} label="Tên hạng" name={'hangThe'}>
          <Input disabled={true}></Input>
        </Form.Item>
        <Form.Item rules={[...rules.required]} label="Khuyến mãi" name={'khuyenMai'}>
          <InputNumber
            min={0}
            max={100}
            formatter={(value) => `${value}%`}
            parser={(value) => value!.replace('%', '')}
            placeholder={'Khuyến mãi'}
          />
        </Form.Item>
        <Form.Item rules={[...rules.required]} label="Khoảng điểm" name={'diemLonHon'}>
          <InputNumber min={0} max={1000000000} placeholder={'Khoảng điểm'}></InputNumber>
        </Form.Item>
        <Form.Item
          rules={[...rules.required, ...rules.length(1000)]}
          label="Ghi chú"
          name={'ghiChu'}
        >
          <Input.TextArea rows={2} placeholder="Ghi chú" />
        </Form.Item>
        <Form.Item
          rules={[...rules.textEditor]}
          label={'Mô tả'}
          name={'moTa'}
          initialValue={{ text: record?.moTa || '' }}
        >
          <TinyEditor height={350} />
        </Form.Item>
        <Form.Item
          name="urlAnh"
          label={'Ảnh mặt trước của thẻ'}
          rules={[...rules.required]}
          initialValue={record?.urlAnh}
        >
          {!isDeleteImage && record?.urlAnh ? (
            <div>
              <img src={record?.urlAnh} style={{ maxWidth: '100px' }} />
              <Button
                onClick={() => {
                  setIsDeleteImage(true);
                  form.setFieldsValue({
                    urlAnh: undefined,
                  });
                }}
                style={{ marginLeft: '16px' }}
                type="primary"
                icon={<DeleteOutlined />}
              ></Button>
            </div>
          ) : (
            <UploadAvatar style={{ width: '100%' }} />
          )}
        </Form.Item>
        <Form.Item
          name="urlAnhMatSau"
          label={'Ảnh mặt sau của thẻ'}
          rules={[...rules.required]}
          initialValue={record?.urlAnhMatSau}
        >
          {!isDeleteImage2 && record?.urlAnhMatSau ? (
            <div>
              <img src={record?.urlAnhMatSau} style={{ maxWidth: '100px' }} />
              <Button
                onClick={() => {
                  setIsDeleteImage2(true);
                  form.setFieldsValue({
                    urlAnhMatSau: undefined,
                  });
                }}
                style={{ marginLeft: '16px' }}
                type="primary"
                icon={<DeleteOutlined />}
              ></Button>
            </div>
          ) : (
            <UploadAvatar style={{ width: '100%' }} />
          )}
        </Form.Item>
        <Form.Item>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Button type="primary" htmlType="submit" style={{ marginTop: '16px' }}>
              Lưu
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Card>
  );
};
export default FormRanking;

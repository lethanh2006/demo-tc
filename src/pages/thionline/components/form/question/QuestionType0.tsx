import { Form, Input, Button, Upload, Radio } from 'antd';
import { useState } from 'react';
import EditableItem from '@/components/EditableItem/EditableItem';
import { useModel } from '@@/plugin-model/useModel';
import { tailFormItemLayout } from '@/utils/form';
import { MinusCircleOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons';
import './style/index.less';
import { uploadMultiFile } from '@/utils/utils';
import TinyEditor from '@/components/TinyEditor/Tiny';
interface IProps {
  disabled: boolean;
  value: any;
  id: any;
}
const QuestionType0 = (props: IProps) => {
  const { value, id } = props;
  const { cauTraLoi } = value;
  const { loadingImage, danhSachCauHoi, setDanhSachCauHoi } = useModel('nganhangcauhoi');
  const [fileList, setFileList] = useState<any>();
  console.log('cau tra loi', cauTraLoi);
  const selectAnswer = (val: any, index: any) => {
    const { value, id } = props; // id la index cau hoi

    cauTraLoi?.forEach((dapAn: any, ind: any) => {
      if (ind === index) {
        dapAn.isCorrect = true;
      } else {
        dapAn.isCorrect = false;
      }
    });
    let dsch = [...danhSachCauHoi]; // clone danhsachcau hoi
    dsch[id].cauTraLoi = cauTraLoi; // sua cau tra loi của cau hoi co index la id

    setDanhSachCauHoi(dsch);
  };
  const hasKhac = () => {
    const { value } = props;
    const { cauTraLoi } = value;
    if (!cauTraLoi.length) return;
    return !!cauTraLoi[cauTraLoi.length - 1].isKhac;
  };
  const addAnswer = (isKhac: boolean) => {
    const { value, id } = props;
    const { cauTraLoi } = value;
    if (!hasKhac()) {
      // chua co cau tra loi khac
      cauTraLoi.push({
        isKhac,
        luaChon: isKhac ? 'Đáp án khác' : '',
        isCorrect: false,
      });
    } else {
      cauTraLoi.splice(cauTraLoi.length - 1, 0, {
        isKhac,
        luaChon: '',
      });
    }
    const listCauHoi = [...danhSachCauHoi];
    listCauHoi[id].cauTraLoi = cauTraLoi;
    setDanhSachCauHoi(listCauHoi);
  };
  const handleChange = async ({ fileList }) => {
    const listFile = fileList?.filter((x: any) => {
      if (x?.originFileObj && !x.type.includes('image')) {
        // notificationAlert('warning', 'Định dạng file không hợp lệ. Vui lòng tải lên file hình ảnh');
      } else return x;
    });
    setFileList(listFile);
    const { id } = props;
    const listCauHoi = [...danhSachCauHoi];
    const urlFile = await uploadMultiFile(listFile);
    listCauHoi[id].tepDinhKem = urlFile;
    setDanhSachCauHoi(listCauHoi);
  };
  const onAnswerChange = (text: any, index: any) => {
    const { cauTraLoi } = props.value;
    cauTraLoi[index].luaChon = text;
    const { id } = props;
    const listCauHoi = [...danhSachCauHoi];
    listCauHoi[id].cauTraLoi = cauTraLoi;
    setDanhSachCauHoi(listCauHoi);
  };
  const remove = (index) => {
    const { value, id } = props;
    const { cauTraLoi } = value;
    cauTraLoi.splice(index, 1);
    const listCauHoi = [...danhSachCauHoi];
    listCauHoi[id].cauTraLoi = cauTraLoi;
    setDanhSachCauHoi(listCauHoi);
  };
  return (
    <Form layout="vertical" style={{ width: '100%' }}>
      <Form.Item style={{ width: '100%' }}>
        <Upload
          multiple
          fileList={fileList}
          onChange={handleChange}
          action={new Promise((resolve) => resolve({}))}
          customRequest={({ file, onSuccess }) => {
            setTimeout(() => {
              onSuccess('ok');
            }, 0);
          }}
        >
          <Button icon={<UploadOutlined />} loading={loadingImage}>
            Tải ảnh
          </Button>
        </Upload>
      </Form.Item>
      {cauTraLoi?.map(({ luaChon, isKhac, isCorrect }, index) => (
        // <React.Fragment>
        <div style={{ width: '100%' }}>
          {!isKhac ? (
            <Form.Item style={{ width: '100%' }}>
              <Radio
                checked={isCorrect ?? false}
                onChange={(e) => selectAnswer(luaChon, index)}
                // disabled={this.props.dis}
              />
              <Input
                disabled={props.disabled}
                value={luaChon}
                placeholder={`Nội dung câu trả lời ${(index + 1).toString()}`}
                style={{ width: '100%', marginRight: 5 }}
                onChange={(e) => onAnswerChange(e.currentTarget.value, index)}
              />
              {/*<TinyEditor*/}
              {/*  placeholder={`Nội dung câu trả lời ${(index + 1).toString()}`}*/}
              {/*  style={{ width: '100%', marginRight: 5 }}*/}
              {/*  onChange={(e: any) => onAnswerChange(e?.text, index)}*/}
              {/*  value={{ text: luaChon ?? '' }}*/}
              {/*  disabled={props.disabled}*/}
              {/*  height={100}*/}
              {/*  notMenubar={true}*/}
              {/*/>*/}

              {cauTraLoi.length > 1 && !props.disabled && (
                <MinusCircleOutlined
                  className="dynamic-delete-button"
                  type="minus-circle-o"
                  onClick={() => remove(index)}
                  title="Xóa câu trả lời"
                  style={{ fontSize: 24, color: '#C01718' }}
                />
              )}
            </Form.Item>
          ) : (
            <Form.Item
              colon={false}
              label={
                !props.disabled && (
                  <EditableItem
                    value={luaChon}
                    onChange={(value) => onAnswerChange(value, index)}
                  />
                )
              }
            >
              {/* <Radio checked={false} /> */}
              <Input placeholder="Đáp án khác" style={{ width: '90%', marginRight: 5 }} />
              {cauTraLoi?.length > 1 && !props.disabled && (
                <MinusCircleOutlined
                  className="dynamic-delete-button"
                  type="minus-circle-o"
                  onClick={() => remove(index)}
                  title="Xóa câu trả lời"
                  style={{ fontSize: 24 }}
                />
              )}
            </Form.Item>
          )}

          {/* </React.Fragment> */}
        </div>
      ))}
      <Form.Item {...tailFormItemLayout} style={{ marginTop: 24 }}>
        <Button
          disabled={props.disabled}
          type="primary"
          style={{ marginRight: 20 }}
          onClick={() => addAnswer(false)}
        >
          <PlusOutlined /> Thêm đáp án
        </Button>
        {!hasKhac() && (
          <Button
            disabled={props.disabled}
            type="default"
            style={{ marginRight: 20 }}
            onClick={() => addAnswer(true)}
          >
            <PlusOutlined /> Đáp án khác
          </Button>
        )}
      </Form.Item>
    </Form>
  );
};
export default QuestionType0;

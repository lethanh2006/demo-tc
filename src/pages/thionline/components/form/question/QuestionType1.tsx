import { Button, Checkbox, Form, Input, message, Upload } from 'antd';
import { useEffect, useState } from 'react';
import Icon, { DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import EditableItem from '@/components/EditableItem/EditableItem';
import { tailFormItemLayout } from '@/utils/form';
import { useModel } from '@@/plugin-model/useModel';
import {renderFileList, uploadMultiFile} from '@/utils/utils';
export interface IPropsQuestion {
  disabled: boolean;
  value: any;
  id: any;
  isEdit?: boolean;
  tepDinhKem?: any;
}
const QuestionType1 = (props: IPropsQuestion) => {
  const { value, id, disabled } = props;
  const { cauTraLoi } = value;
  const { loadingImage, danhSachCauHoi, setDanhSachCauHoi } = useModel('nganhangcauhoi');
  const [fileList, setFileList] = useState<Record<string, any>[]>([]);
  //===================effect=========================================
  useEffect(() => {
    if (props.isEdit) {
      setFileList(renderFileList(props.tepDinhKem)?.fileList ?? []);
    }
  }, []);
  //===================function=========================================
  const handleChange = async ({ fileList }) => {
    const listFile = fileList?.filter((x) => {
      if (!x.type.includes('image')) {
        message.warn('Định dạng file không hợp lệ. Vui lòng tải lên file hình ảnh');
      } else return x;
    });

    setFileList(listFile);
    const { id } = props;
    const listCauHoi = [...danhSachCauHoi];
    const urlFile=await uploadMultiFile(listFile)
    listCauHoi[id].tepDinhKem = urlFile;
    setDanhSachCauHoi(listCauHoi);
  };
  const remove = (index: any) => {
    const { value, id } = props;
    const { cauTraLoi } = value;
    cauTraLoi.splice(index, 1);
    const listCauHoi = [...danhSachCauHoi];
    listCauHoi[id].cauTraLoi = cauTraLoi;
    setDanhSachCauHoi(listCauHoi);
    // const { danhSachCauHoi } = this.props.khaosatnew;
    // danhSachCauHoi[id].cauTraLoi = cauTraLoi;
    // this.props.dispatch({
    //   type: 'khaosatnew/changeState',
    //   payload: {
    //     danhSachCauHoi,
    //   },
    // });
  };
  const onAnswerChange = (text: any, index: any) => {
    const { cauTraLoi } = props.value;
    cauTraLoi[index].luaChon = text;
    const { id } = props;
    const listCauHoi = [...danhSachCauHoi];
    listCauHoi[id].cauTraLoi = cauTraLoi;
    setDanhSachCauHoi(listCauHoi);
    // const { danhSachCauHoi } = this.props.khaosatnew;
    // danhSachCauHoi[id].cauTraLoi = cauTraLoi;
    // this.props.dispatch({
    //   type: 'khaosatnew/changeState',
    //   payload: {
    //     danhSachCauHoi,
    //   },
    // });
  };
  const addAnswer = (isKhac: boolean) => {
    const { value, id } = props;
    const { cauTraLoi } = value;
    // console.log(cauTraLoi, cauTraLoi.length);
    if (!hasKhac()) {
      // chua co cau tra loi khac
      cauTraLoi.push({
        isKhac,
        luaChon: isKhac ? 'Đáp án khác' : '',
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
    // const { danhSachCauHoi } = this.props.khaosatnew;
    // danhSachCauHoi[id].cauTraLoi = cauTraLoi;
    // this.props.dispatch({
    //   type: 'khaosatnew/changeState',
    //   payload: {
    //     danhSachCauHoi,
    //   },
    // });
  };
  const selectAnswer = (val: any, index: any, isCorrect: boolean) => {
    const { value, id } = props; // id la index cau hoi

    const { cauTraLoi } = value;

    cauTraLoi?.forEach((dapAn, ind) => {
      if (ind === index) {
        dapAn.isCorrect = !isCorrect;
      }
    });

    let dsch = [...danhSachCauHoi]; // clone danhsachcau hoi
    dsch[id].cauTraLoi = cauTraLoi; // sua cau tra loi của cau hoi co index la id

    //  const { cauTraLoi } = this.props?.khaosatnew?.danhSachCauHoi?.[index];
    // const { questions } = this.props.khaosatnew?.danhSachBlock?.[indexBlock];
    // questions[id].choiceOptions = choiceOptions;
    setDanhSachCauHoi(dsch);
    // this.props.dispatch({
    //   type: 'khaosatnew/changeState',
    //   payload: {
    //     danhSachCauHoi: dsch,
    //   },
    // });
  };
  const hasKhac = () => {
    const { value, id } = props;
    const { cauTraLoi } = value;
    if (!cauTraLoi.length) return;
    return !!cauTraLoi[cauTraLoi.length - 1].isKhac;
  };
  return (
    <Form layout="vertical">
      <Upload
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
      <br />
      {cauTraLoi.map(({ luaChon, isKhac, isCorrect }, index) => (
        <div>
          {!isKhac ? (
            <Form.Item>
              <Checkbox
                checked={isCorrect ?? false}
                onChange={(e) => selectAnswer(luaChon, index, isCorrect)}
                style={{ marginRight: 5 }}
              />
              <Input
                value={luaChon}
                disabled={disabled}
                placeholder={'Nội dung câu trả lời ' + (index + 1).toString()}
                style={{ width: '90%', marginRight: 5 }}
                onChange={(e) => onAnswerChange(e.currentTarget.value, index)}
              />
              {cauTraLoi.length > 1 && !disabled && (
                <DeleteOutlined
                  type="minus-circle-o"
                  onClick={() => remove(index)}
                  title="Xóa câu trả lời"
                  style={{ fontSize: 24 }}
                />
              )}
            </Form.Item>
          ) : (
            <Form.Item
              colon={false}
              label={
                !disabled && (
                  <EditableItem
                    value={luaChon}
                    onChange={(value) => onAnswerChange(value, index)}
                  />
                )
              }
            >
              <Checkbox checked={false} style={{ marginRight: 5 }} />
              <Input disabled placeholder="Đáp án khác" style={{ width: '90%', marginRight: 5 }} />
              {cauTraLoi.length > 1 && !disabled && (
                <DeleteOutlined
                  type="minus-circle-o"
                  onClick={() => remove(index)}
                  title="Xóa câu trả lời"
                  style={{ fontSize: 24 }}
                />
              )}
            </Form.Item>
          )}
        </div>
      ))}
      <Form.Item {...tailFormItemLayout} style={{ marginTop: 24 }}>
        <Button
          disabled={disabled}
          type="primary"
          style={{ marginRight: 20 }}
          onClick={() => addAnswer(false)}
        >
          <Icon type="plus" /> Đáp án
        </Button>
        {!hasKhac() && (
          <Button
            disabled={disabled}
            type="primary"
            style={{ marginRight: 20 }}
            onClick={() => addAnswer(true)}
          >
            <Icon type="plus" /> Đáp án khác
          </Button>
        )}
      </Form.Item>
    </Form>
  );
};
export default QuestionType1;

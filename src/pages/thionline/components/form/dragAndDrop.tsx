import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Input, Card, Row, Col, Select, Tooltip, Radio, Form } from 'antd';
import TinyEditor from '@/components/TinyEditor/Tiny';
import styles from './style.less';
import QuestionType0 from '@/pages/thionline/components/form/question/QuestionType0';
import { useModel } from '@@/plugin-model/useModel';
import { useState } from 'react';
import { CopyOutlined, DeleteOutlined, EllipsisOutlined } from '@ant-design/icons';
import rules from '@/utils/rules';
import QuestionType2 from '@/pages/thionline/components/form/question/QuestionType2';
import QuestionType3 from '@/pages/thionline/components/form/question/QuestionType3';
import QuestionType1 from '@/pages/thionline/components/form/question/QuestionType1';

interface IProps {
  inTime: boolean;
  isEdit: boolean;
}
const DragAndDrop = (props: IProps) => {
  const [valueType, setValueType] = useState(1);
  const { danhSachCauHoi, setDanhSachCauHoi } = useModel('nganhangcauhoi');
  const onChangeMoTa = (value: any, e: any) => {
    const listDanhSachCauHoi = [...danhSachCauHoi];
    listDanhSachCauHoi[value].moTa = e.currentTarget.value;
    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  const titleQues = (value: any, e: any) => {
    const listDanhSachCauHoi = [...danhSachCauHoi];
    // danhSachCauHoi[value].childValue.cauHoi = e.target.value;

    listDanhSachCauHoi[value].cauHoi = e?.text ?? e;
    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  const typeQues = (value: any, e: any) => {
    const listDanhSachCauHoi = [...danhSachCauHoi];
    // danhSachCauHoi[value].childValue.cauHoi = e.target.value;

    listDanhSachCauHoi[value].cauPhucTap = e === 1 ? false : true;
    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  const onIsRequired = (value: any, e: any) => {
    const listDanhSachCauHoi = [...danhSachCauHoi];
    listDanhSachCauHoi[value].isRequired = e.target.value;
    console.log(danhSachCauHoi[value], 'dsKS change');
    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  const copyQues = (value: any) => {
    const copyId = value;
    const listDanhSachCauHoi = [...danhSachCauHoi];
    const tmp = JSON.parse(JSON.stringify(listDanhSachCauHoi[copyId]));
    console.log(`tmp`, tmp);
    tmp.id = new Date().getTime().toString();
    //  danhSachCauHoi.splice(copyId+1, 0, { ...tmp, tepDinhKem: [] });
    listDanhSachCauHoi.push({ ...tmp, tepDinhKem: [] });

    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  const deleteQues = (value: any) => {
    const delId = value;
    const listDanhSachCauHoi = [...danhSachCauHoi];
    listDanhSachCauHoi.splice(delId, 1);
    // danhSachCauHoi.map((item,index)=>{
    //     item.id = index.toString();
    //   })
    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  const renderChild = (index: any, value: any, loai: any) => {
    const { inTime } = props;
    const child = [
      <QuestionType0 disabled={inTime} value={value} id={index} />,
      <QuestionType1 disabled={inTime} value={value} id={index} />,
      <QuestionType2 disabled={inTime} value={value} id={index} />,
      <QuestionType3 disabled={inTime} value={value} id={index} />,
    ];
    return child[loai];
  };
  const onTypeChange = (value: any, e: any) => {
    const listDanhSachCauHoi = [...danhSachCauHoi];
    listDanhSachCauHoi[value].loai = e;
    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  const onDragEnd = (res: any) => {
    const { destination, source } = res;
    if (!destination) {
      return;
    }
    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }
    const listDanhSachCauHoi = [...danhSachCauHoi];
    const tmp = JSON.parse(JSON.stringify(listDanhSachCauHoi[source.index]));
    listDanhSachCauHoi.splice(source.index, 1);
    listDanhSachCauHoi.splice(destination.index, 0, tmp);
    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  // @ts-ignore
  return (
    <div>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="khaosat">
          {(provided) => (
            <div ref={provided?.innerRef} {...provided?.droppableProps}>
              {danhSachCauHoi?.map((value, index) => (
                <Draggable draggableId={index.toString()} index={index} key={index}>
                  {(provided) => (
                    <div {...provided.draggableProps} ref={provided.innerRef}>
                      <Card
                        className={styles.question}
                        title={
                          <div style={{ alignItems: 'baseline' }}>
                            <div>Câu {index + 1}:</div>
                            <Radio.Group
                              onChange={(e) => {
                                setValueType(e.target.value);
                                typeQues(index, e.target.value);
                              }}
                              value={props.isEdit?value.cauPhucTap?2:1:valueType}
                            >
                              <Radio value={1}>Câu hỏi dạng text</Radio>
                              <Radio value={2}>Câu hỏi phức tạp</Radio>
                            </Radio.Group>
                            <br /> <br />
                            {((valueType === 1&& !props.isEdit) ||(!value.cauPhucTap && props.isEdit)) && (
                              <Input.TextArea
                                placeholder="Nội dung câu hỏi..."
                                style={{ marginTop: 10 }}
                                onChange={(e) => titleQues(index, e.currentTarget.value)}
                                value={value.cauHoi}
                                disabled={props.inTime}
                              />
                            )}
                            {((valueType === 2 && !props.isEdit)||(value.cauPhucTap && props.isEdit)) && (
                              <TinyEditor
                                placeholder="Nội dung câu hỏi..."
                                style={{ marginTop: 10 }}
                                onChange={(e: any) => titleQues(index, e)}
                                value={{ text: value.cauHoi }}
                                disabled={props.inTime}
                              />
                            )}
                          </div>
                        }
                        actions={
                          !props.inTime && [
                            <Tooltip title="Xóa">
                              <DeleteOutlined
                                type="delete"
                                style={{ fontSize: 20 }}
                                onClick={() => deleteQues(index)}
                              />
                            </Tooltip>,
                            <Tooltip title="Sao chép">
                              <CopyOutlined
                                type="copy"
                                style={{ fontSize: 20 }}
                                onClick={() => copyQues(index)}
                              />
                            </Tooltip>,
                            // <Radio.Group
                            //   value={value.isRequired}
                            //   onChange={(e) => onIsRequired(index, e)}
                            // >
                            //   <Radio value>Bắt buộc</Radio>
                            //   <Radio value={false}>Không bắt buộc</Radio>
                            // </Radio.Group>,
                          ]
                        }
                      >
                        <div
                          {...provided.dragHandleProps}
                          style={{
                            width: '100%',
                            textAlign: 'center',
                            position: 'absolute',
                            top: 3,
                          }}
                        >
                          <EllipsisOutlined />
                        </div>
                        <Row span={24} gutter={10}>
                          <Col span={18}>{renderChild(index, value, value.loai)}</Col>
                          <Col span={6}>
                            <Select
                              value={value.loai}
                              style={{ width: '100%', marginRight: 20 }}
                              onChange={(e) => onTypeChange(index, e)}
                              disabled={props.inTime}
                            >
                              <Select.Option value={0}>Câu hỏi trắc nghiệm</Select.Option>
                              {/*<Select.Option value={1}>Chọn nhiều đáp án</Select.Option>*/}
                              {/*<Select.Option value={2}>Câu trả lời ngắn</Select.Option>*/}
                              <Select.Option value={3}>Câu hỏi tự luận</Select.Option>
                            </Select>
                          </Col>
                        </Row>
                        <Row>
                          <Col span={18}>
                            <Input
                              disabled={props.inTime}
                              value={value.moTa}
                              placeholder={`Nội dung mô tả câu hỏi...`}
                              style={{ width: '100%', marginRight: 5 }}
                              onChange={(e: any) => onChangeMoTa(index, e)}
                            />
                          </Col>
                        </Row>
                      </Card>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};
export default DragAndDrop;

import {
  Breadcrumb,
  Button,
  Card,
  Divider,
  Form,
  Modal,
  Popconfirm,
  Table,
  Typography,
  Input,
  Switch,
  Tag,
  message,
} from 'antd';
import { history } from 'umi';
import { IColumn } from '@/utils/interfaces';
import { IKhaoSatRecord } from '@/models/nganhangcauhoi';
import moment from 'moment';
import { EditOutlined, PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { useModel } from '@@/plugin-model/useModel';
import { useEffect, useState } from 'react';
import { dataReqUpdate } from '@/models/khoikienthuc';
import React from 'react';
import { Term } from '@/models/danhsachhocphan';
import rules from '@/utils/rules';
import TableBase from '@/components/Table';
interface Iprops {
  dataRecord: Term;
  tabUpdate: number;
}
const Nganhangcauhoi = (props: Iprops) => {
  const {
    listKhoiKienThucTheoMon,
    createKhoiKienThucModel,
    deleteKhoiKienThucModel,
    setListKhoiKienThucTheoMon,
    editKhoiKienThucModel,
    getKhoiKienThucByIdData,
    loading,
  } = useModel('khoikienthuc');
  const [isEdit, setIsEdit] = useState<boolean>();
  const [visible, setVisible] = useState<boolean>();
  const [dataEdit, setDataEdit] = useState<any>();
  const [form] = Form.useForm();
  // useEffect(() => {
  //   if (history) {
  //     getKhoiKienThucByIdData(props.dataRecord.ma_hoc_phan_moi);
  //   }
  // }, []);
  const handleRedirectMon = () => {
    // @ts-ignore
    history.push({
      pathname: `/thionline/danhsachhocphan`,
      query: {
        hocPhan: props.dataRecord.ma_hoc_phan_moi,
      },
    });
  };
  const renderTitleCard: React.ReactNode = (
    <React.Fragment>
      <Breadcrumb separator=">">
        <Breadcrumb.Item
          onClick={() => history.push('/thionline/danhsachhocphan')}
          onMouseOver={(evt) => (evt.target.style.cursor = 'pointer')}
        >
          <a>
            <Typography.Text underline>Danh sách học phần</Typography.Text>
          </a>
        </Breadcrumb.Item>
        <Breadcrumb.Item
          onClick={() => handleRedirectMon()}
          onMouseOver={(evt) => (evt.target.style.cursor = 'pointer')}
        >
          <a>
            <Typography.Text
              underline
            >{` Môn: ${props.dataRecord.ma_hoc_phan_moi} `}</Typography.Text>
          </a>
        </Breadcrumb.Item>
        <Breadcrumb.Item>Khối kiến thức</Breadcrumb.Item>
      </Breadcrumb>
    </React.Fragment>
  );

  const handleDel = (id: any) => {
    deleteKhoiKienThucModel(id);
  };
  const handleChangeStatus = (checked: boolean, dataEdit: any) => {
    let obj = { ...dataEdit, kichHoat: checked };
    setDataEdit(obj);
    const data: dataReqUpdate = {
      maMonHoc: dataEdit.a.maMonHoc,
      khoiKienThuc: dataEdit.a.khoiKienThuc,
      kichHoat: checked,
    };
    editKhoiKienThucModel(dataEdit.a.id, data).then();
    let arr = [...listKhoiKienThucTheoMon];
    arr.forEach((value) => {
      if (value.a.id === dataEdit.a.id) {
        value.a.kichHoat = checked;
      }
    });
    setListKhoiKienThucTheoMon(arr);
  };
  const columns: IColumn[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: '150px',
    },
    {
      title: 'Khối kiến thức',
      dataIndex: 'a',
      align: 'center',
      width: '60%',
      render: (val) => (
        <Typography.Paragraph
          ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
        >
          {val.khoiKienThuc}
        </Typography.Paragraph>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'a',
      align: 'center',
      key: 'trangthai',
      // render: (kichHoat: boolean) => (kichHoat ? 'Kích hoạt' : 'Dừng hoạt động'),
      render: (kichHoat: any, record: any) => (
        <>
          <Switch
            checked={kichHoat?.kichHoat}
            defaultChecked={kichHoat?.kichHoat}
            onChange={(checked) => handleChangeStatus(checked, record)}
          />
        </>
      ),
    },
  ];
  const handleThem = () => {
    setVisible(true);
    setIsEdit(false);
    setNameKhoiKienThuc('');
  };
  const handleSubmit = (values: any) => {
    if (!isEdit) {
      if (values.khoiKienThuc.trim() !== '') {
        const data: dataReqUpdate = {
          maMonHoc: props.dataRecord.ma_hoc_phan_moi.toString(),
          khoiKienThuc: values.khoiKienThuc?.toString()?.trim(),
          kichHoat: true,
        };
        createKhoiKienThucModel(data).then(() => {
          setVisible(false);
        });
      }
      // else {
      //   message.warn('Vui lòng nhập tên khối kiến thức');
      // }
    } else {
      const data: dataReqUpdate = {
        maMonHoc: dataEdit.maMonHoc,
        khoiKienThuc: dataEdit.khoiKienThuc,
        kichHoat: dataEdit.kichHoat,
      };
      editKhoiKienThucModel(dataEdit.id, data).then(() => {
        setVisible(false);
      });
    }
  };
  const [nameKhoiKienThuc, setNameKhoiKienThuc] = useState<string>('');
  const handleChangeKhoiKienThuc = (e: any) => {
    setNameKhoiKienThuc(e.currentTarget.value);
  };
  return (
    <>
      {/*<Card>*/}
      {/*<Card title={renderTitleCard}>*/}
        <Button
          style={{ marginRight: '10px', marginBottom: '8px' }}
          type="primary"
          // shape="round"
          icon={<PlusOutlined />}
          size={'small'}
          // disabled
          onClick={() => handleThem()}
        >
          Thêm mới
        </Button>
        <h4 style={{ display: 'inline-block', margin: '0 0px 8px 50px', float: 'right' }}>
          Tổng số:
          <Input
            size={'small'}
            style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}
            value={listKhoiKienThucTheoMon.length}
            readOnly
          />
        </h4>
        {/*<TableBase*/}
        {/*  modelName={'khoikienthuc'}*/}
        {/*  columns={columns}*/}
        {/*  getData={() => getKhoiKienThucByIdData(props.dataRecord.ma_hoc_phan_moi)}*/}
        {/*  loading={loading}*/}
        {/*></TableBase>*/}
        <Table
          size={'small'}
          loading={loading}
          columns={columns}
          dataSource={listKhoiKienThucTheoMon?.map((item: any, index: any) => ({
            ...item,
            index: index + 1,
          }))}
        />

      {/*</Card>*/}
      <Modal
        title={isEdit ? 'Chỉnh sửa' : 'Thêm mới'}
        destroyOnClose
        visible={visible}
        onCancel={() => setVisible(false)}
        footer={null}
      >
        <Form onFinish={handleSubmit}>
          <Form.Item
            name={'khoiKienThuc'}
            label="Khối kiến thức"
            rules={[...rules.required, ...rules.text]}
          >
            <Input.TextArea
              rows={3}
              disabled={isEdit}
              placeholder="Nhập tên khối kiến thức"
              name="khoikienthuc"
              value={isEdit ? dataEdit.khoiKienThuc : nameKhoiKienThuc}
              // onChange={(e: any) => handleChangeKhoiKienThuc(e)}
            />
          </Form.Item>
          <Form.Item style={{ display: 'flex', justifyContent: 'center' }}>
            <div>
              <Button style={{ marginRight: '16px' }} onClick={() => setVisible(false)}>
                Hủy
              </Button>

              <Button type="primary" htmlType={'submit'}>
                {isEdit ? 'Chỉnh sửa' : 'Lưu'}
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};
export default Nganhangcauhoi;

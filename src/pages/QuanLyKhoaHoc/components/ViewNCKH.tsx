import { EKetQuaDuyet } from '@/utils/constants';
import { CheckOutlined, EditOutlined, StopOutlined } from '@ant-design/icons';
import { Button, Modal, Spin } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import FormXuLy from './FormXuLy';

const ViewNCKH = (props: any) => {
  const { record, setVisibleFormXuLy, visibleFormXuLy, loading, getAllGioNghienCuuKhaiBaoModel } =
    useModel('khaibaonckh');
  const [type, setType] = useState<EKetQuaDuyet>(EKetQuaDuyet.CHUA_DUYET);
  const isCaNhan = window.location.pathname.includes('canhan');
  return (
    <Spin spinning={loading}>
      <br />
      {props.children}
      {!isCaNhan && (
        <div style={{ textAlign: 'center' }}>
          {record &&
            [
              EKetQuaDuyet.CHUA_DUYET,
              EKetQuaDuyet.CHINH_SUA_LAI,
              EKetQuaDuyet.GIANG_VIEN_DA_CHINH_SUA,
            ]?.includes(record?.ketQuaDuyet) && (
              <>
                <Button
                  loading={loading}
                  onClick={async () => {
                    // const response = await getAllGioNghienCuuKhaiBaoModel(record._id);
                    // if (response) {
                    setVisibleFormXuLy(true);
                    setType(EKetQuaDuyet.DUYET);
                    // }
                  }}
                  type="primary"
                  style={{ marginRight: 8 }}
                  icon={<CheckOutlined />}
                >
                  Duyệt
                </Button>
                <Button
                  onClick={() => {
                    setVisibleFormXuLy(true);
                    setType(EKetQuaDuyet.KHONG_DUYET);
                  }}
                  type="primary"
                  style={{ marginRight: 8 }}
                  icon={<StopOutlined />}
                >
                  Không duyệt
                </Button>
              </>
            )}
          {[EKetQuaDuyet.CHUA_DUYET, EKetQuaDuyet.GIANG_VIEN_DA_CHINH_SUA].includes(
            record?.ketQuaDuyet ?? EKetQuaDuyet.CHUA_DUYET,
          ) && (
            <Button
              onClick={() => {
                setVisibleFormXuLy(true);
                setType(EKetQuaDuyet.CHINH_SUA_LAI);
              }}
              icon={<EditOutlined />}
            >
              Yêu cầu chỉnh sửa
            </Button>
          )}
        </div>
      )}
      <Modal
        maskClosable={false}
        width={700}
        bodyStyle={{ padding: 0 }}
        destroyOnClose
        footer={false}
        open={visibleFormXuLy}
        onCancel={() => {
          setVisibleFormXuLy(false);
        }}
      >
        <FormXuLy getData={props?.getData} type={type} />
      </Modal>
      {/* </Tabs.TabPane> */}
      {/* {record &&
          [EKetQuaDuyet.DUYET, EKetQuaDuyet.KHONG_DUYET, EKetQuaDuyet.CHINH_SUA_LAI].includes(
            record?.ketQuaDuyet,
          ) && (
            <Tabs.TabPane tab="Thông tin giờ NCKH" key={1}>
              <ViewThongTinXetDuyet record={record} />
            </Tabs.TabPane>
          )} */}
      {/* </Tabs> */}
    </Spin>
  );
};

export default ViewNCKH;

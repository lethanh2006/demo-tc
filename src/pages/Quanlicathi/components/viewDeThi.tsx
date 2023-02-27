import {
  Checkbox,
  Input,
  Radio,
  Image,
  Card,
  Descriptions,
  Button,
  Tag,
  Spin,
  Popover,
} from 'antd';
import { useEffect, useState } from 'react';
import { NoiDungDe } from '@/models/quanlycathi';
import { QuestionCircleOutlined } from '@ant-design/icons';

interface IDeThiSinhVien {
  record: IDeThi.Record;
  dataView: any;
  handleClose: () => void;
  loading: boolean;
}
export interface CauHoi {
  isRequired: boolean;
  _id: string;
  loai: number;
  cauHoi: string;
  cauDacBiet: boolean;
  cauTraLoi: {
    luaChon: string;
    isCorrect: boolean;
    isKhac: boolean;
    isTraLoi: boolean;
    cauTraLoi: string;
  }[];
  tepDinhKem: [];
}
export interface CauTraLoi {
  isKhac: boolean;
  luaChon: string;
}
export enum LoaiCauHoi {
  ChonMotDapAn = 0,
  ChonNhieuDapAn = 1,
  ShortText = 2,
  Textarea = 3,
  DienOTrong = 5,
  KeoTha = 6,
  Audio = 7,
  File = 8,
  NgheDienTu = 9,
  HinhAnhNghe = 10,
}

const ViewDeThi = (props: IDeThiSinhVien) => {
  const renderLoaiCauTraLoi = (index: number) => {
    switch (index) {
      case 0:
        return 'A';
        break;
      case 1:
        return 'B';
        break;
      case 2:
        return 'C';
        break;
      case 3:
        return 'D';
        break;
      default:
        return 'A';
    }
  };
  const renderDapAn = (cauHoi: CauHoi, indexCauHoi: number) => {
    switch (cauHoi?.loai) {
      case LoaiCauHoi.ChonMotDapAn:
      case LoaiCauHoi.HinhAnhNghe:
        return (
          <>
            {cauHoi?.cauTraLoi?.map((dapAn, indexDapAn) => (
              <div style={{ marginTop: 10 }} key={indexDapAn}>
                <span>
                  <Radio checked={dapAn?.isTraLoi}>
                    <span style={{ display: 'flex' }}>
                      <span style={{ marginRight: '4px', color: '#000000' }}>
                        {renderLoaiCauTraLoi(indexDapAn)}.
                      </span>
                      <span
                        style={{
                          color: '#000000',
                          textDecoration: `${dapAn?.isCorrect ? 'underline red' : 'none'}`,
                        }}
                        dangerouslySetInnerHTML={{ __html: dapAn?.luaChon }}
                      />{' '}
                    </span>
                  </Radio>
                </span>
              </div>
            ))}
          </>
        );
      case LoaiCauHoi.ChonNhieuDapAn:
        return (
          <Checkbox.Group
            className="group-multichoice"
            options={cauHoi?.cauTraLoi?.map((dapAn) => dapAn?.luaChon)}
          />
        );
      case LoaiCauHoi.ShortText:
        return <Input style={{ marginTop: '10px' }} />;
      case LoaiCauHoi.Textarea:
        return (
          <Input.TextArea
            disabled={true}
            value={cauHoi.cauTraLoi?.[0].cauTraLoi}
            style={{ marginTop: '10px', width: '100%' }}
          />
        );
      case LoaiCauHoi.DienOTrong:
      case LoaiCauHoi.NgheDienTu:
      // return <CauHoiDienOTrong cauHoi={cauHoi} />
      case LoaiCauHoi.KeoTha:
        return null;
      case LoaiCauHoi.Audio:
      // return <CauHoiAudio onStop={(data: any) => onStopRecording(data, cauHoi)} />
      case LoaiCauHoi.File:
      // return (
      //   <div style={{ marginTop: '10px' }}>
      //     <Upload className="lam-bai-upload" beforeUpload={(file) => handleFileUpload(cauHoi._id, file)}>
      //       <Button icon={<UploadOutlined />} onClick={onOpenFileDialog}>
      //         {' '}
      //         Tải file lên
      //       </Button>
      //     </Upload>
      //   </div>
      // )
      default:
        return null;
    }
  };
  const renderNoiDungCauHoi = (cauHoi: CauHoi) => {
    // if (cauHoi?.noiDung?.loai === LoaiCauHoi.Audio) {
    //   return <RenderMultimedia src={cauHoi?.noiDung?.cauHoi} />;
    // }

    // if (cauHoi?.noiDung?.loai === LoaiCauHoi.NgheDienTu) {
    //   return <RenderMultimedia src={cauHoi?.noiDung?.audio} />;
    // }
    if (cauHoi?.tepDinhKem?.length > 0) {
      return (
        <>
          <span
            style={{ color: '#000000', maxWidth: '100%' }}
            dangerouslySetInnerHTML={{ __html: cauHoi?.cauHoi }}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {cauHoi?.tepDinhKem?.map((x: string) => (
              // <img key={x} src={x} alt="" style={{ width: '250px', marginBottom: '8px', padding: '10px' }} />
              <Image width={250} src={x} style={{ marginBottom: '8px', padding: '10px' }} />
            ))}
          </div>
        </>
      );
    } else
      return (
        <span
          style={{ color: '#000000', maxWidth: '100%' }}
          dangerouslySetInnerHTML={{ __html: cauHoi?.cauHoi }}
        />
      );

    // if (
    //   cauHoi?.noiDung?.loai === LoaiCauHoi.KeoTha ||
    //   cauHoi?.noiDung?.loai === LoaiCauHoi.DienOTrong
    // ) {
    //   return null;
    // }
  };
  const renderStatus = (val: any) => {
    const color = val === 'Đang chấm' ? 'blue' : val === 'Chưa chấm' ? 'yellow' : 'green';
    return <Tag color={color}>{val}</Tag>;
  };
  const renderSoCauDaLam = () => {
    console.log('ccccccccccccccc', props.record?.noiDungDe);
    let count = 0;
    props.record?.noiDungDe?.forEach((val) => {
      if (val.loai === 0) {
        if (val.cauTraLoi) {
          val.cauTraLoi.forEach((val2) => {
            if (val2.isTraLoi) {
              count += 1;
            }
          });
        }
      } else {
        if (val.cauTraLoi?.[0]?.cauTraLoi !== '' && val.cauTraLoi?.[0]?.cauTraLoi) {
          count += 1;
        }
      }
    });
    return count;
  };
  const title = (
    <>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <p style={{ marginRight: '4px', marginBottom: 0 }}>Bài làm của sinh viên</p>
        <Popover content={'Đây là bài làm của sinh viên phần gạch dưới là đáp án.'} title="Chú ý">
          <QuestionCircleOutlined />
        </Popover>
      </div>
    </>
  );
  return (
    <Card title={'Kết quả thi'}>
      <Descriptions bordered>
        <Descriptions.Item label="Họ tên">{props.dataView?.hoTen}</Descriptions.Item>
        <Descriptions.Item label="Mã sinh viên">{props.dataView?.ma_dinh_danh}</Descriptions.Item>
        <Descriptions.Item label="Trạng thái">
          {renderStatus(props.dataView?.trangThai)}
        </Descriptions.Item>
        <Descriptions.Item label="Tổng số câu">{props.dataView?.tongSoCau}</Descriptions.Item>
        <Descriptions.Item label="Số câu đã làm">{renderSoCauDaLam()}</Descriptions.Item>
        <Descriptions.Item label="Số câu chưa chấm">
          {props.dataView?.soCauChuaCham}
        </Descriptions.Item>
        <Descriptions.Item label="Số câu đúng">{props.dataView?.soCauDung}</Descriptions.Item>
        <Descriptions.Item label="Số câu sai">{props.dataView?.soCauSai}</Descriptions.Item>
      </Descriptions>
      <Card
        title={title}
        bordered={false}
        bodyStyle={{ padding: '16px 0 0 0' }}
        headStyle={{ padding: 0 }}
      >
        <Spin spinning={props.loading}>
          {props.record?.noiDungDe?.map((cauHoi, index) => (
            <div key={index}>
              <div style={{ display: 'flex' }}>
                <div style={{ flexShrink: 0 }}>
                  <b>
                    <u>
                      Câu {index + 1}
                      {/*{cauHoi?.noiDung?.isRequired && <span style={{ color: '#C01718' }}>*</span>}*/}
                    </u>
                    :&nbsp;
                  </b>
                </div>
                <div>{renderNoiDungCauHoi(cauHoi)}</div>
              </div>
              {renderDapAn(cauHoi, index + 1)}
            </div>
          ))}
        </Spin>
      </Card>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
        <Button type="primary" onClick={() => props.handleClose()}>
          Đóng
        </Button>
      </div>
    </Card>
  );
};
export default ViewDeThi;

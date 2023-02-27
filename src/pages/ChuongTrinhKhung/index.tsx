import Block from './components/block';
import { Button, Card, Col, Modal, Row, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import InFoMonHoc from './components/ModalInfoMonHoc';
import ChuThich from './components/ChuThich';
import Table from '@/components/Table/Table';

const ChuongTrinhKhung = () => {
  const { loading, getTienTrinhHocTapModel, tienTrinhHocTap } = useModel('chuongtrinhkhung');
  const { getAllKyHocSinhVienModel, record } = useModel('kyhoc');

  const arrKyHoc: number[] = [];
  const [visible, setVisible] = useState<boolean>(false);
  const length = tienTrinhHocTap?.[0]?.mon_hoc_dieu_kien_ids?.length ?? 0;
  for (let i = 1; i <= tienTrinhHocTap?.[0]?.mon_hoc_dieu_kien_ids?.[length - 1]?.hoc_ky; i += 1)
    arrKyHoc.push(i);
  const { getInfoMonHocModel, getLopTinChiByHocKyModel, danhSach } = useModel('loptinchi');

  useEffect(() => {
    getTienTrinhHocTapModel();
    getAllKyHocSinhVienModel();
  }, []);

  useEffect(() => {
    getLopTinChiByHocKyModel({ idHocKy: record?.id });
  }, [record?.id]);

  const monHocKhac: ChuongTrinhKhung.MonHocDieuKien[] =
    tienTrinhHocTap?.[0]?.mon_hoc_dieu_kien_ids?.filter((item) => !item.hoc_ky) ?? [];

  return (
    <Card bodyStyle={{ padding: '16px 24px' }} title="Tiến trình học tập">
      <Spin spinning={loading}>
        <b>Ngành: {tienTrinhHocTap?.[0]?.ten_chuong_trinh_khung}</b>
        <ul style={{ marginLeft: '-20px' }}>
          <li style={{ marginTop: '-20px' }}>
            <br />
            <b> I. Học phần chung của ngành:</b>
            <div style={{ overflowX: 'auto', display: 'flex' }}>
              {arrKyHoc?.map((item) => {
                let soTinChiKy = 0;
                let soLuongMon = 0;
                tienTrinhHocTap?.[0]?.mon_hoc_dieu_kien_ids?.forEach((mon) => {
                  if (mon.hoc_ky === item) {
                    soTinChiKy += mon?.so_tin_chi ?? 0;
                    soLuongMon += 1;
                  }
                });
                return (
                  <div
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                    key={item}
                  >
                    <Block
                      type="hocky"
                      title={`Học kỳ ${item}`}
                      soTinChi={soTinChiKy}
                      soLuongMon={soLuongMon}
                    />
                    <div style={{ overflowX: 'auto', height: 400 }}>
                      {tienTrinhHocTap?.[0]?.mon_hoc_dieu_kien_ids
                        ?.filter((mon) => mon.hoc_ky === item)
                        ?.map((mon) => {
                          const isMonDangHoc = danhSach?.find(
                            (lop) => lop?.mon_hoc_ids?.[0] === mon?.hoc_phan_id?.[0],
                          )?.id;

                          return (
                            <div
                              key={mon.id}
                              onClick={() => {
                                getInfoMonHocModel(mon?.hoc_phan_id?.[0]);
                                setVisible(true);
                              }}
                            >
                              <Block
                                key={mon.id}
                                type="hocphan"
                                title={mon?.ten_hoc_phan ?? ''}
                                maHocPhan={mon?.ma_hoc_phan_moi ?? ''}
                                diem={{
                                  ...mon?.ketQuaHocTap,
                                  trang_thai: isMonDangHoc
                                    ? 'Học phần đang học'
                                    : mon?.ketQuaHocTap?.trang_thai,
                                }}
                                soTinChi={mon?.so_tin_chi ?? 0}
                                isBatBuoc={mon?.loai_hoc_phan === 'bat_buoc'}
                              />
                            </div>
                          );
                        })}
                    </div>
                  </div>
                );
              })}
            </div>
          </li>
          <ul style={{ marginLeft: '-30px', marginTop: 8 }}>
            <b>
              <li>Chú thích:</li>
            </b>

            <Row>
              {[
                {
                  title: ' Học phần được miễn',
                  color: '#fff79f',
                },
                {
                  title: ' Học phần không đạt',
                  color: '#ffb8bd',
                },
                {
                  title: ' Học phần đạt',
                  color: '#a7ff9f',
                },
                {
                  title: ' Học phần đang học',
                  color: '#b9e2ff',
                },
                {
                  title: ' Học phần chưa có điểm',
                  color: '#f0f0f0',
                },
                {
                  title: ' Học phần chưa học',
                  color: '#007f3e',
                },
                {
                  title: 'Học phần bắt buộc: Chữ in đậm',
                  color: '#fff',
                },
              ].map((item) => (
                <Col xs={24} sm={12} md={8} lg={6}>
                  <ChuThich title={item.title} color={item.color} />
                </Col>
              ))}
            </Row>
          </ul>

          {/* <li style={{ marginTop: '-20px' }}>
            <br />
            <b> II. Học phần riêng của ngành:</b>
            <div style={{ overflowX: 'auto' }} />
          </li> */}
          <li style={{ marginTop: '-20px' }}>
            <br />
            <b style={{ marginBottom: 8 }}> II.Các học phần khác:</b>
            <Table
              otherProps={{ size: 'small' }}
              columns={[
                {
                  title: 'STT',
                  dataIndex: 'index',
                  width: 80,
                  align: 'center',
                },
                {
                  title: 'Mã học phần',
                  dataIndex: 'hoc_phan_id',
                  width: 80,
                  align: 'center',
                  search: 'search',
                  render: (val: [number, string]) => <div>{val?.[1]}</div>,
                },
                {
                  title: 'Tên học phần',
                  dataIndex: 'ten_hoc_phan',
                  width: 200,
                  align: 'center',
                  search: 'search',
                },
                {
                  title: 'Số tín chỉ',
                  dataIndex: 'so_tin_chi',
                  width: 80,
                  align: 'center',
                },
              ]}
              data={monHocKhac?.map((item, index) => ({ ...item, index: index + 1 }))}
            />
          </li>
        </ul>
        <br />
        <br />
      </Spin>
      <Modal
        width="900px"
        title="Thông tin học phần"
        footer={
          <Button
            type="primary"
            onClick={() => {
              setVisible(false);
            }}
          >
            OK
          </Button>
        }
        onCancel={() => setVisible(false)}
        visible={visible}
      >
        <InFoMonHoc />
      </Modal>
    </Card>
  );
};

export default ChuongTrinhKhung;

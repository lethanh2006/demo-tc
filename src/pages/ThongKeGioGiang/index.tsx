import ColumnChart from '@/components/Chart/Column';
import { Card, Col, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import numeral from 'numeral';
import styles from '@/pages/QuanLyKhoaHoc/Admin/ThongTinTongHop/style.less';
import TableBaseStatic from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';

const ThongKeGioGiang = () => {
  const {
    giangVienGetThongKeGioGiangByNamModel,
    giangVienGetThongKeGioGiangChiTietModel,
    danhSachChiTiet,
    danhSach: danhSachThongKeGioGiang,
    loading,
  } = useModel('thongkegiogiang');
  const [tong, setTong] = useState(false);
  const { getAllNamHocModel, danhSach, record: recordNamHoc, setRecord } = useModel('namhoc');
  const [idHinhThuc, setIdHinhThuc] = useState<number>();
  const [loadingChiTiet, setLoadingChiTiet] = useState(false);

  useEffect(() => {
    getAllNamHocModel();
  }, []);

  useEffect(() => {
    if (recordNamHoc?.id)
      giangVienGetThongKeGioGiangByNamModel(recordNamHoc?.id).then((data) =>
        setIdHinhThuc(data?.[0].hinhThucDaoTaoId),
      );
  }, [recordNamHoc?.id]);

  useEffect(() => {
    setLoadingChiTiet(true);
    if (idHinhThuc) {
      giangVienGetThongKeGioGiangChiTietModel(recordNamHoc?.id, idHinhThuc).then(() =>
        setLoadingChiTiet(false),
      );
    } else {
      giangVienGetThongKeGioGiangChiTietModel(recordNamHoc?.id).then(() =>
        setLoadingChiTiet(false),
      );
    }
  }, [recordNamHoc?.id, idHinhThuc]);

  const columns: IColumn<ThongKeGioGiang.IRecordChiTiet>[] = [
    {
      dataIndex: 'tenLop',
      title: 'Tên lớp',
      width: 150,
    },
    {
      dataIndex: 'tenHocPhan',
      title: 'Tên học phần',
      width: 150,
    },
    {
      dataIndex: 'gioLyThuyet',
      title: 'Giờ giảng lý thuyết',
      align: 'center',
      width: 100,
      render: (_, record) => `${record.gioLyThuyet.toFixed(2)}`,
    },
    {
      dataIndex: 'gioThucHanh',
      title: 'Giờ thực hành',
      align: 'center',
      width: 100,
      render: (_, record) => `${record.gioThucHanh.toFixed(2)}`,
    },
    {
      dataIndex: 'gio',
      title: 'Tổng giờ giảng',
      width: 100,
      align: 'center',
      render: (_, record) => `${record.gio.toFixed(2)}`,
    },
  ];

  return (
    <div>
      <Card
        loading={loading}
        title={
          <div>
            Thống kê giờ giảng
            <Select
              onChange={(val) => setRecord(danhSach?.find((item) => item.id === val))}
              value={recordNamHoc?.id}
              style={{ width: 200, marginLeft: 8 }}
            >
              {danhSach?.map((item) => (
                <Select.Option value={item.id} key={item.id}>
                  Năm học {item.ten_nam_hoc}
                </Select.Option>
              ))}
            </Select>
          </div>
        }
      >
        <Row gutter={[16, 0]}>
          <Col xl={18} lg={12} md={12} sm={24} xs={24}>
            <b style={{ marginBottom: 8 }}>Thông tin chung</b>
            {/* <ColumnChart
              xLabel="Giờ"
              data={danhSachThongKeGioGiang?.map((item) => ({ x: item.hinhThuc, y: item.gio }))}
            /> */}
          </Col>
          <Col xl={6} lg={12} md={12} sm={24} xs={24}>
            <br />
            <div className={styles.salesRank}>
              <ul className={styles.rankingList}>
                {danhSachThongKeGioGiang
                  ?.sort((a, b) => {
                    return b.gio - a.gio;
                  })
                  .map((item, i) => (
                    <li
                      key={item.hinhThuc}
                      // Style in Global.less
                      className={
                        item.hinhThucDaoTaoId === idHinhThuc
                          ? 'li-hinh-thuc active'
                          : 'li-hinh-thuc'
                      }
                      onClick={() => {
                        setIdHinhThuc(item.hinhThucDaoTaoId);
                        setTong(false);
                      }}
                    >
                      <span className={`${styles.rankingItemNumber} ${i < 3 ? styles.active : ''}`}>
                        {i + 1}
                      </span>
                      <span className={styles.rankingItemTitle} title={item.hinhThuc}>
                        {item.hinhThuc}
                      </span>
                      <span className={styles.rankingItemValue}>{item.gio.toFixed(2)}</span>
                    </li>
                  ))}
                <li
                  className={tong ? 'li-hinh-thuc active' : 'li-hinh-thuc'}
                  onClick={() => {
                    setIdHinhThuc(undefined);
                    setTong(true);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: 20,
                      height: 20,
                      marginTop: '1.5px',
                      marginRight: 16,
                    }}
                  />
                  <span className={styles.rankingItemTitle} title={'Tổng'}>
                    Tổng
                  </span>
                  <span className={styles.rankingItemValue}>
                    {danhSachThongKeGioGiang
                      ?.reduce((previousValue, currentValue) => {
                        return previousValue + currentValue?.gio;
                      }, 0)
                      .toFixed(2)}
                  </span>
                </li>
              </ul>
            </div>
          </Col>
        </Row>

        <Row>
          <Col span={24}>
            <b style={{ marginBottom: 8 }}>Thống kê chi tiết giờ giảng</b>
            <TableBaseStatic
              columns={columns}
              data={danhSachChiTiet}
              addStt
              loading={loadingChiTiet}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default ThongKeGioGiang;

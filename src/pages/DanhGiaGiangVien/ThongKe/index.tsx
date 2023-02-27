/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import { getCauTraLoiText } from '@/services/ThongKeDanhGia/thongkedanhgia';
import type { ThongKeDanhGia } from '@/services/ThongKeDanhGia/typings';
import type { IColumn } from '@/utils/interfaces';
import { Card, message, Modal, Select, Table, Tooltip, Typography } from 'antd';
import lodash from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const { Text } = Typography;

const KhaoSat = () => {
  const {
    loading,
    getThongKeModel,
    setLoading,
    page: pageThongKe,
    limit: limitThongKe,
    condition,
  } = useModel('thongkedanhgia');
  const {
    getAllDotDanhGiaModel,
    danhSach: danhSachDot,
    record: recordDot,
    setRecord: setRecordDot,
  } = useModel('quanlydotdanhgia');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [record, setRecord] = useState<any>();
  const [cauTraLoiText, setCauTraLoiText] = useState<
    {
      result: { i: number; traLoiText: string }[];
      total: number;
    }[]
  >([]);
  const [maGV, setMaGV] = useState<any>();
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  useEffect(() => {
    getAllDotDanhGiaModel();
  }, []);

  const changeValDot = (val: string) => {
    setRecordDot(danhSachDot.find((item) => item._id === val));
  };

  const onCell = (r: ThongKeDanhGia.Record) => ({
    onClick: async () => {
      if (r.tongSo === 0) {
        message.error('Chưa có đánh giá nào cho giảng viên này');
        return;
      }
      setRecord(r);
      setLoading(true);
      setMaGV(r.maGiangVien);
      const res: { result: { i: number; traLoiText: string }[]; total: number }[] =
        await Promise.all(
          r?.danhSachCauTraLoi?.map(async (el: any, index: number) => {
            if (el.loai === 'Text') {
              return await getCauTraLoiText({
                page: 1,
                limit: 10,
                maGv: r.maGiangVien,
                position: index,
                maHocPhan: r.maHocPhan,
                idDot: recordDot?._id,
              }).then((x) => {
                return {
                  result: x.data?.data?.result.map((el1: any, i: number) => {
                    return { ...el1, i };
                  }),
                  total: x.data?.data?.total,
                };
              });
            } else {
              return {
                result: [],
                total: 0,
              };
            }
          }),
        );

      setCauTraLoiText(res);
      setLoading(false);
      setIsModalOpen(true);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<ThongKeDanhGia.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      onCell,
    },
    {
      title: 'Họ và tên',
      dataIndex: 'name',
      align: 'center',
      search: 'search',
      width: 250,
      onCell,
      render: (val, recordTemp: ThongKeDanhGia.Record) => recordTemp.tenGiangVien,
    },
    {
      title: 'Mã giảng viên',
      dataIndex: 'code',
      align: 'center',
      width: 150,
      onCell,
      search: 'search',
      render: (val, recordTemp: ThongKeDanhGia.Record) => recordTemp.maGiangVien,
    },
    {
      title: 'Mã đơn vị',
      dataIndex: 'maDonVi',
      align: 'center',
      width: 100,
      onCell,
      render: (val) => (val === 'undefined' || val === 'false' ? '' : val),
    },
    {
      title: 'Tên đơn vị',
      dataIndex: 'tenDonVi',
      align: 'center',
      width: 250,
      onCell,
      render: (val) => (val === 'undefined' || val === 'false' ? '' : val),
    },
    {
      title: 'Tên học phần',
      dataIndex: 'tenHocPhan',
      align: 'center',
      width: 300,
      onCell,
    },
    {
      title: 'Mã học phần',
      dataIndex: 'maHocPhan',
      align: 'center',
      width: 100,
      onCell,
    },
    {
      title: 'Tổng số đánh giá',
      dataIndex: 'tongSo',
      align: 'center',
      width: 100,
      onCell,
      render: (val, recordTemp: ThongKeDanhGia.Record) => {
        return (
          <div>
            {val}/{recordTemp?.tongSoAll ?? 0}
          </div>
        );
      },
    },
  ];
  // const danhSachCauTraLoi: any = danhSachThongKe?.[0]?.danhSachCauTraLoi ?? [];
  // console.log('🚀 ~ file: index.tsx:76 ~ KhaoSat ~ danhSachThongKe', danhSachThongKe);
  // danhSachCauTraLoi.map(
  //   (cauHoi: { noiDung: any; loai: string; thongKe: any[] }, indexCauTraLoi: number) => {
  //     const tmp: any = {
  //       title: cauHoi.noiDung,
  //       align: 'center',
  //       children: [],
  //     };
  //     const thongKe = cauHoi?.thongKe ?? [];
  //     thongKe?.map(
  //       (
  //         cauTraLoi: {
  //           cauTraLoi: any;
  //           soLuong: number;
  //           phanTram: number;
  //           luaChonHang: string;
  //           luaChonCot: { cauTraLoi: string; soLuong: number; phanTram: number }[];
  //         },
  //         indexThongKe,
  //       ) => {
  //         tmp?.children.push({
  //           title: ['GridSingleChoice', 'GridMultipleChoice']?.includes(cauHoi.loai)
  //             ? cauTraLoi?.luaChonHang
  //             : cauTraLoi?.cauTraLoi ?? '',
  //           width: 400,
  //           align: 'center',
  //           render: (recordDanhGia: QuanLyDotDanhGia.Record) => {
  //             const cauTraLoiTemp =
  //               recordDanhGia?.danhSachCauTraLoi?.[indexCauTraLoi]?.thongKe?.[indexThongKe];
  //             return (
  //               <div>
  //                 {cauTraLoiTemp?.soLuong['Hoàn toàn đồng ý'] ?? 0} ({cauTraLoiTemp?.phanTram ?? 0}
  //                 %){' '}
  //               </div>
  //             );
  //           },
  //           children: ['GridSingleChoice', 'GridMultipleChoice']?.includes(cauHoi.loai)
  //             ? cauTraLoi?.luaChonCot?.map((item) => ({
  //                 title: item.cauTraLoi,
  //                 width: 200,
  //                 align: 'center',
  //                 render: () => {
  //                   return (
  //                     <div>
  //                       {item?.soLuong['Hoàn toàn đồng ý'] ?? 0} ({item?.phanTram ?? 0}%){' '}
  //                     </div>
  //                   );
  //                 },
  //               }))
  //             : [],
  //         });
  //       },
  //     );
  //     columns.push(tmp);
  //   },
  // );
  return (
    <>
      <TableBase
        scroll={{ x: 1000 }}
        columns={columns}
        getData={() => getThongKeModel(recordDot?._id ?? '')}
        loading={loading}
        dependencies={[pageThongKe, limitThongKe, condition, recordDot?._id]}
        modelName="thongkedanhgia"
        title="Thống kê đánh giá chất lượng giảng viên theo môn học"
        formType="Drawer"
        widthDrawer="60%"
      >
        <Select
          style={{ width: 300 }}
          placeholder="Chọn đợt"
          value={recordDot?._id}
          onChange={changeValDot}
        >
          {danhSachDot?.map((item: any) => (
            <Select.Option key={item?._id} value={item?._id}>
              <Tooltip key={item?._id} title={item?.tieuDe}>
                Đợt {item?.tieuDe}
              </Tooltip>
            </Select.Option>
          ))}
        </Select>
      </TableBase>
      <Modal
        visible={isModalOpen}
        title="Ý kiến sinh viên về hoạt động giảng dạy"
        onCancel={() => setIsModalOpen(false)}
        onOk={() => setIsModalOpen(false)}
        width={'80%'}
      >
        <Card bodyStyle={{ maxHeight: 600, overflowX: 'scroll' }} bordered={false}>
          {record?.danhSachCauTraLoi?.map(
            (cauHoi: { noiDung: any; loai: string; thongKe: any[] }, index: number) => (
              <div key={index}>
                <Text underline strong>
                  Câu hỏi {index + 1}: {cauHoi.noiDung}:
                </Text>
                {cauHoi?.thongKe?.length > 0 &&
                  cauHoi?.thongKe.map(
                    (
                      cauTraLoi: {
                        cauTraLoi: any;
                        soLuong: number;
                        phanTram: number;
                        luaChonHang: string;
                        luaChonCot: { cauTraLoi: string; soLuong: number; phanTram: number }[];
                      },
                      indexThongKe: number,
                    ) => (
                      <div style={{ marginLeft: 16 }} key={indexThongKe}>
                        <div>
                          <Text strong>
                            +{' '}
                            {/* {['GridSingleChoice', 'GridMultipleChoice']?.includes(cauHoi.loai)
                              ? cauTraLoi?.luaChonHang
                              : cauTraLoi?.cauTraLoi ?? ''} */}
                            {['GridSingleChoice', 'GridMultipleChoice']?.includes(cauHoi.loai)
                              ? cauTraLoi?.luaChonHang
                              : ''}
                            {['NumericRange', 'SingleChoice', 'MultipleChoice']?.includes(
                              cauHoi.loai,
                            )
                              ? cauTraLoi?.cauTraLoi
                              : ''}
                          </Text>
                          <div>
                            {['GridSingleChoice', 'GridMultipleChoice']?.includes(cauHoi.loai) && (
                              <div>
                                {'- Số lượng đánh giá: ('}
                                {lodash.sumBy(cauTraLoi.luaChonCot, 'soLuong')}
                                {' phiếu)'}
                              </div>
                            )}
                            {['NumericRange', 'SingleChoice', 'MultipleChoice']?.includes(
                              cauHoi.loai,
                            ) && (
                              <span>
                                {'- Số lượng đánh giá: ('}
                                {lodash.sumBy(cauHoi.thongKe, 'soLuong')}
                                {' phiếu)'}
                              </span>
                            )}
                          </div>
                        </div>
                        <div>
                          {['GridSingleChoice', 'GridMultipleChoice']?.includes(cauHoi.loai) &&
                            cauTraLoi?.luaChonCot?.map((item, index1) => (
                              <div key={index1}>
                                {`- ${item?.cauTraLoi}`}: {item?.soLuong ?? 0} (
                                {item?.phanTram ?? 0}
                                %){' '}
                              </div>
                            ))}
                          {['NumericRange', 'SingleChoice', 'MultipleChoice']?.includes(
                            cauHoi.loai,
                          ) && (
                            <div>
                              {'- Phần trăm'}: {cauTraLoi.phanTram}%
                            </div>
                          )}
                        </div>
                      </div>
                    ),
                  )}
                <div>
                  {['Text']?.includes(cauHoi.loai) && (
                    <Table
                      columns={[
                        {
                          title: 'STT',
                          dataIndex: 'i',
                          align: 'center',
                          width: 50,
                          render: (val) => `${val + 1}`,
                        },
                        {
                          title: 'Ý kiến',
                          dataIndex: 'traLoiText',
                          align: 'left',
                        },
                      ]}
                      dataSource={cauTraLoiText[index]?.result}
                      loading={loading}
                      pagination={{
                        current: page,
                        pageSize: limit,
                        position: ['bottomRight'],
                        total: cauTraLoiText[index]?.total,
                        showSizeChanger: true,
                        pageSizeOptions: ['5', '10', '25', '50', '100'],
                        showTotal: (tongSo: number) => {
                          return <div>Tổng số: {tongSo}</div>;
                        },
                        onChange: async (pageOnChange, pageSizeOnChange) => {
                          setLoading(true);
                          setPage(pageOnChange);
                          setLimit(pageSizeOnChange);
                          const newPage = await getCauTraLoiText({
                            page: pageOnChange,
                            limit: pageSizeOnChange,
                            maGv: maGV,
                            maHocPhan: record?.maHocPhan,
                            position: index,
                            idDot: recordDot?._id,
                          });
                          setCauTraLoiText(() => {
                            cauTraLoiText[index] = {
                              result: newPage.data?.data?.result.map((el1: any, i: number) => {
                                return { ...el1, i };
                              }),
                              total: newPage.data?.data?.total,
                            };
                            return cauTraLoiText;
                          });
                          setLoading(false);
                        },
                      }}
                      // pagination={false}
                    />
                  )}
                </div>
              </div>
            ),
          )}
        </Card>
      </Modal>
    </>
  );
};

export default KhaoSat;

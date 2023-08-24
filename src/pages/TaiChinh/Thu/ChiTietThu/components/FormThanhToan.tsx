import { EHinhThucThanhToanTien } from '@/utils/constants';
import rules from '@/utils/rules';
import { currencyFormat } from '@/utils/utils';
import { CloseOutlined, EditOutlined } from '@ant-design/icons';
import { Button, DatePicker, Form, InputNumber, Radio, Table } from 'antd';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { useModel } from 'umi';

const FormThanhToan = (props: { mode: 'pay' | 'edit' | 'refund' }) => {
  // const {
  //   invoice,
  //   payInvoiceByIdentityCodeModel,
  //   // refundInvoiceByIdentityCodeModel,
  //   editInvoiceByIdentityCodeModel,
  //   loading,
  //   setVisibleFormThanhToan,
  // } = useModel('thanhtoan');
  const { record, putThanhToanThuModel, getByIdModel,loading,setVisibleFormThanhToan } = useModel('chitietthu');
  const invoice={...record}
  const [form] = Form.useForm();
  const [chiTietGiaoDich, setChiTietGiaoDich] = useState<{ priceId: string; amountPaid: number }[]>(
    [],
  );
  const tongTien = useMemo(() => {
    let result = 0;
    invoice?.items?.map((item: { quantity: number; unitAmount: number }) => {
      result += item?.quantity * item?.unitAmount;
    });

    return result;
  }, [invoice?._id]);

  const tongTienThanhToan = useMemo(() => {
    let result = 0;
    chiTietGiaoDich?.map((item) => {
      result += item?.amountPaid ?? 0;
    });

    return result;
  }, [invoice?._id, chiTietGiaoDich]);

  const arrPaidHistoryFinal = useMemo(() => {
    const indexOfLastEdit =
      invoice?.paidHistory?.map((paid: { type: any }) => paid.type)?.lastIndexOf('pay') ?? -1;
    return indexOfLastEdit < 0
      ? invoice?.paidHistory ?? []
      : invoice?.paidHistory.filter((item: any, index: number) => index >= indexOfLastEdit);
  }, [invoice?._id]);

  useEffect(() => {
    // if (props.mode === 'edit') {
    //   const chiTietGiaoDichTemp: any = invoice?.items?.map((recordHoaDon: { priceId: any }) => {
    //     let initValue = 0;
    //     arrPaidHistoryFinal?.map((paid: { chiTietGiaoDich: any[] }) => {
    //       paid?.chiTietGiaoDich?.map((chiTiet: { priceId: any; amountPaid: number }) => {
    //         if (chiTiet.priceId === recordHoaDon?.priceId) {
    //           initValue += chiTiet?.amountPaid;
    //         }
    //       });
    //     });
    //     return {
    //       priceId: recordHoaDon?.priceId,
    //       amountPaid: initValue,
    //     };
    //   });
    //   setChiTietGiaoDich(chiTietGiaoDichTemp);
    // }
  }, [props.mode]);

  const data: any[] = [
    ...(invoice?.items?.map((item: any, index: any) => ({ ...item, index })) ?? []),
    {
      index: invoice?.items?.length,
      productName: 'Tổng',
      quantity: 1,
      unitAmount: tongTien,
      isTong: true,
    },
  ];

  const columns: any[] = [
    // {
    //   title: 'STT',
    //   dataIndex: 'index',
    //   width: 80,
    //   align: 'center',
    //   render: (val: any) => (val !== undefined ? val + 1 : ''),
    // },
    {
      title: 'Danh mục',
      dataIndex: 'productName',
      align: 'center',
      render: (val: string) => <div style={{ textAlign: 'left' }}>{val}</div>,
    },
    {
      title: 'Số tiền phải nộp',
      width: 150,
      align: 'center',
      render: (recordHoaDon: any) => {
        return (
          <div>
            {recordHoaDon?.isTong
              ? currencyFormat(tongTien)
              : currencyFormat(recordHoaDon?.quantity * recordHoaDon?.unitAmount)}{' '}
            VND
          </div>
        );
      },
    },
    {
      title: 'Số tiền đã nộp',
      width: 150,
      align: 'center',
      render: (recordHoaDon: any) => {
        let initValue = 0;
        arrPaidHistoryFinal?.map((paid: { chiTietGiaoDich: any[] }) => {
          paid?.chiTietGiaoDich?.map((chiTiet) => {
            if (chiTiet.priceId === recordHoaDon?.priceId?._id) {
              initValue += chiTiet?.amountPaid;
            }
          });
        });

        return props.mode !== 'edit' || recordHoaDon?.isTong ? (
          <div>{currencyFormat(recordHoaDon?.amountPaid)} VND</div>
        ) : (
          <Form.Item
            style={{ marginBottom: 0 }}
            initialValue={initValue}
            rules={[...rules.required]}
            name={recordHoaDon?.priceId?._id}
          >
            <InputNumber
              onChange={(val) => {
                if (!val) return;
              }}
              step={1000}
              addonAfter="VND"
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              max={recordHoaDon?.quantity * recordHoaDon?.unitAmount}
              style={{ width: 150 }}
              placeholder={'Nhập số tiền'}
              min={0}
            />
          </Form.Item>
        );
      },
    },
    {
      title: 'Số tiền còn lại phải nộp',
      width: 150,
      align: 'center',
      render: (recordHoaDon: any) => {
        let initValue = 0;
        arrPaidHistoryFinal?.map((paid: { chiTietGiaoDich: any[] }) => {
          paid?.chiTietGiaoDich?.map((chiTiet) => {
            if (chiTiet.priceId === recordHoaDon?.priceId) {
              initValue += chiTiet?.amountPaid;
            }
          });
        });
        const soTienConLaiPhaiNop = recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue;
        return (
          <div>
            {currencyFormat(recordHoaDon?.isTong ? invoice?.amountRemaining : soTienConLaiPhaiNop)}{' '}
            VND
          </div>
        );
      },
    },
    // {
    //   title: 'Số tiền cần hoàn trả',
    //   width: 150,
    //   align: 'center',
    //   render: (recordHoaDon: any) => {
    //     let initValue = 0;
    //     invoice?.paidHistory?.map((paid) => {
    //       paid?.chiTietGiaoDich?.map((chiTiet) => {
    //         if (chiTiet.priceId === recordHoaDon?.priceId) {
    //           initValue += chiTiet?.amountPaid;
    //         }
    //       });
    //     });
    //     const soTienConLaiPhaiNop = recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue;
    //     let soTienPhaiHoanTra = 0;
    //     if (soTienConLaiPhaiNop < 0) {
    //       soTienPhaiHoanTra = -soTienConLaiPhaiNop;
    //     }
    //     return (
    //       <div>
    //         {currencyFormat(recordHoaDon?.isTong ? invoice?.amountRefund ?? 0 : soTienPhaiHoanTra)}{' '}
    //         VND
    //       </div>
    //     );
    //   },
    // },
    {
      title: 'Thanh toán',
      width: 150,
      align: 'center',
      hide: props.mode === 'edit',
      render: (recordHoaDon: any) => {
        const initValue = recordHoaDon?.amountPaid;
        const soTienConLaiPhaiNop = recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue;
        // arrPaidHistoryFinal?.map((paid: { chiTietGiaoDich: any[] }) => {
        //   paid?.chiTietGiaoDich?.map((chiTiet) => {
        //     if (chiTiet.priceId === recordHoaDon?.priceId?._id) {
        //       initValue += chiTiet?.amountPaid;
        //     }
        //   });
        // });
        return recordHoaDon?.isTong ? (
          <div>{currencyFormat(recordHoaDon?.isTong ? tongTienThanhToan : 0)} VND</div>
        ) : (
          <Form.Item
            style={{ marginBottom: 0 }}
            initialValue={soTienConLaiPhaiNop}
            rules={[...rules.required]}
            name={recordHoaDon?.priceId?._id}
          >
            <InputNumber
              onChange={(val) => {
                if (!val) return;
              }}
              step={1000}
              addonAfter="VND"
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              max={recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue}
              style={{ width: 150 }}
              placeholder={'Nhập số tiền'}
              min={0}
            />
          </Form.Item>
        );
      },
    },
  ];

  return (
    <Form
      onFinish={(val) => {
        const payload = {
          amountPaid: tongTienThanhToan,
          transactionDate: moment(val?.transactionDate)?.toISOString(),
          // hinhThucThanhToan: val?.hinhThucThanhToan,
          maChiTietThu:record?.identityCode,
          chiTietGiaoDich,
        };
        if (props.mode === 'pay'){
          putThanhToanThuModel(payload).then(()=>{
            getByIdModel(record?._id ?? '',true)
          })
        }
          // payInvoiceByIdentityCodeModel(invoice?.identityCode ?? '', payload);
        else if (props.mode === 'edit'){}
          // editInvoiceByIdentityCodeModel(invoice?.identityCode ?? '', payload);
      }}
      onFieldsChange={(changedFields, allFields) => {

        if (
          changedFields?.[0]?.name?.[0] === 'transactionDate' ||
          changedFields?.[0]?.name?.[0] === 'hinhThucThanhToan'
        )
          return;
        setChiTietGiaoDich(
          allFields
            ?.filter(
              (item) =>
                item?.name?.[0] !== 'transactionDate' && item?.name?.[0] !== 'hinhThucThanhToan',
            )
            .map((item) => ({
              priceId: item.name[0],
              amountPaid: item?.value ?? 0,
            })),
        );
      }}
      form={form}
    >
      <div style={{fontWeight:'bold',marginBottom:'8px'}}>Danh sách khoản phí</div>
      <Table
        pagination={false}
        dataSource={record?.items}
        columns={columns.filter((item) => item?.hide !== true)}
      />
      <br />
      <Form.Item
        label="Thời gian thanh toán"
        initialValue={moment(invoice?.transactionDate)}
        name="transactionDate"
      >
        <DatePicker
          style={{ width: 180, minWidth: 180 }}
          showTime
          format="HH:mm DD/MM/YYYY"
          placeholder="Chọn thời gian"
          disabledDate={(cur) => moment(cur).isAfter(moment())}
        />
      </Form.Item>
      {/*<Form.Item*/}
      {/*  rules={[...rules.required]}*/}
      {/*  label="Hình thức thanh toán"*/}
      {/*  initialValue={invoice?.paidHistory?.[invoice.paidHistory.length - 1]?.hinhThucThanhToan}*/}
      {/*  name="hinhThucThanhToan"*/}
      {/*>*/}
      {/*  <Radio.Group*/}
      {/*    options={Object.values(EHinhThucThanhToanTien).map((item) => ({*/}
      {/*      value: item,*/}
      {/*      label: item,*/}
      {/*    }))}*/}
      {/*  />*/}
      {/*</Form.Item>*/}
      <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 8 }}>
        <Button
          loading={loading}
          icon={<EditOutlined />}
          type="primary"
          htmlType="submit"
          style={{ marginTop: 10, marginRight: 8 }}
        >
          Lưu
        </Button>
        <Button
          icon={<CloseOutlined />}
          onClick={() => {
            setVisibleFormThanhToan(false);
          }}
          style={{ marginTop: 10 }}
        >
          Đóng
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormThanhToan;

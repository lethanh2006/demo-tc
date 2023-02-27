/* eslint-disable no-underscore-dangle */
import { getLichSinhNhat } from '@/services/LichSinhNhat/lishsinhnhat';
import moment from 'moment';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<LichSinhNhat.Record[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [week, setWeek] = useState<number>(moment(new Date()).week());
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [record, setRecord] = useState<LichSinhNhat.Record>();

  const getModel = async (month: string) => {
    
    const response = await getLichSinhNhat(month);
    setDanhSach(response?.data?.data ?? []);
  };

  return {
    getModel,
    setTotal,
    setPage,
    setLimit,
    danhSach,
    total,
    page,
    limit,
    week,
    setWeek,
    year,
    setYear,
    setRecord, 
    record
  };
};

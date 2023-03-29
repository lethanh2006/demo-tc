import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';
import { type Moment } from 'moment';

export async function exportDoiSoat(date: Moment) {
  return axios.get(
    `${ip3}/chi-tiet-thu/doi-soat/doi-soat-tu-dong/export/date/${date.format('YYYYMMDD')}`,
    {
      responseType: 'arraybuffer',
    },
  );
}

import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

export async function exportBalance() {
	return axios.get(`${ip3}/transaction/export/balance`, {
		responseType: 'arraybuffer',
	});
}

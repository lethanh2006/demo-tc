import bangluong from './bangluong';
import hinhthucthanhtoan from './hinhthucthanhtoan';
import linhvuc from './linhvuc';
import loaiphucap from './loaiphucap';
import uudai from './uudai';

export default {
	...uudai,
	...bangluong,
    ...linhvuc,
    ...loaiphucap,
    ...hinhthucthanhtoan,
};

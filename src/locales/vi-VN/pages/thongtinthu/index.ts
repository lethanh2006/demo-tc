import caidat from './caidat';
import congno from './congno';
import doisoat from './doisoat';
import dotthu from './dotthu';
import giaodich from './giaodich';
import hoadon from './hoadon';
import khoanthu from './khoanthu';
import mucthu from './mucthu';
import nguonthu from './nguonthu';
import phieuthu from './phieuthu';

export default {
	...mucthu,
	...dotthu,
	...phieuthu,
	...khoanthu,
	...congno,
	...giaodich,
	...nguonthu,
	...doisoat,
	...caidat,
	...hoadon,
};

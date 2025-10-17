import { SupportBankTypeMap } from "@/services/base/constant";
import { getBankList } from "@/services/VietQR/vietqr-api";
import { useState } from "react";

export default () => {

    const [bankList, setBankList] = useState<VietQR.Bank[]>([])

    const getBankListModel = async (): Promise<VietQR.Bank[]> => {
        try {
            let res = await getBankList().then(data => data.data.data as VietQR.Bank[]);
            res = res.filter(item => item.code in SupportBankTypeMap);
            setBankList(res);
            return res;
        } catch {
            return []
        }
    }
    return {
        bankList,
        getBankListModel
    }
};

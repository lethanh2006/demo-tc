import useInitModel from '@/hooks/useInitModel';
import { DMBangLuong } from '@/services/DanhMuc/LoaiBangLuong/typing';
import { useState } from 'react';
import { message } from 'antd';
import {createSetting, getByKey, update } from '@/services/Setting';
import { SettingKey } from '@/services/Setting/constants';
import {ipTaiChinh} from "@/utils/ip";

export default () => {
	const objInit = useInitModel<DMBangLuong.IRecord>('danh-muc-luong-phu-cap',undefined,undefined,ipTaiChinh);
	const { putModel, getModel, setLoading } = objInit;

	const [settingMap, setSettingMap] = useState<Record<SettingKey, any>>({} as any);

	const handleChangeStatus = async (id: string, trangThai: boolean, getData?: () => void) => {
		try {
			putModel(id, { active: trangThai }, () => {
				if (getData) getData();
				else getModel();
			});
		} catch (e) {
			console.log(e);
		}
	};

	const fetchSettingMapModel = async (key: SettingKey, cb?: (res: any) => void) => {
		try {
			setLoading(true);
			const response = await getByKey(key);
			const data = response?.data?.data;
			const value = response?.data?.data?.value;
			setSettingMap(Object.assign(settingMap, { [key]: { value: value, _id: data?._id } }));
			if (cb) {
				cb(value);
			}
			return value;
		} catch (err) {
			// TODO
		} finally {
			setLoading(false);
		}
	};

	const updateSettingModel = async (payload: { key: string; value: any; noNotif?: boolean }) => {
		try {
			setLoading(true);
			if (settingMap?.[payload?.key as SettingKey]?._id) {
				await update(settingMap?.[payload?.key as SettingKey]?._id, payload);
			} else {
				await createSetting(payload);
			}

			if (!payload?.noNotif) message.success('Lưu thành công');
			// fetchSettingMapModel(payload.key as SettingKey);
		} catch (err) {
			message.error('Lưu cấu hình gặp lỗi');
			// TODO
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		handleChangeStatus,
		fetchSettingMapModel,
		setSettingMap,
		settingMap,
		updateSettingModel,
	};
};

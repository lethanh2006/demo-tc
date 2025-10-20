import axios from "axios";

export async function getBankList() {
	return axios.get("https://api.vietqr.io/v2/banks");
}
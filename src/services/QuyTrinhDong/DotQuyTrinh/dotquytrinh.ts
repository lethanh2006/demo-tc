import axios from "axios";
import {ip3, ipSlink} from "@/utils/ip";

export const activeDot = (dotId: string) =>
  axios.put(`${ipSlink}/dot-quy-trinh-dong/${dotId}/active/switch`);

import {Card} from "antd";
import ViewType0 from "@/pages/thionline/components/form/view/viewType0";

interface Iprops {
  value: any;
}
const View = (props: Iprops) => {
  const { value } = this.props;
  const { loai } = value;
  const child = [
    <ViewType0 value={value} />,
    // <ViewType1 value={value} />,
    // <ViewType1 value={value} />,
    // <ViewType3 value={value} />,
    // <ViewType4 value={value} />,
    // <ViewType5 value={value} />,
  ];
  return (
    <Card bordered style={{ marginBottom: 15, textAlign: 'justify' }}>
      {child[loai]}
    </Card>
  );
};
export default View;

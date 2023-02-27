const ChuThich = (props: { color: string; title: string }) => {
  return (
    <li style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
      <div style={{ marginRight: '4px', width: 14, height: 14, backgroundColor: props.color }} />
      {props.title}
    </li>
  );
};

export default ChuThich;

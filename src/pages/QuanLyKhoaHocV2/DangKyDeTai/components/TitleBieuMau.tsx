const TitleBieuMauHop = (props: { title: string }) => {
  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          // maxWidth: 800,
          minWidth: 300,
          margin: '0 auto',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div
            style={{
              textAlign: 'center',
              fontSize: '16px',
              textTransform: 'uppercase',
            }}
          >
            BỘ THÔNG TIN VÀ TRUYỀN THÔNG <br />
            <b>HỌC VIỆN CÔNG NGHỆ</b>
            <br />
            <b style={{ textDecorationLine: '' }}>BƯU CHÍNH VIỄN THÔNG</b>
          </div>
          <div style={{ height: 1, width: 80, border: '0.5px solid black' }} />
        </div>

        <div>
          <div
            style={{
              fontSize: '18px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
          </div>
          <div
            style={{
              fontSize: '16px',
              textAlign: 'center',
            }}
          >
            <b>
              <u>Độc lập - Tự do - Hạnh phúc</u>
            </b>
          </div>
        </div>
      </div>

      <h1
        style={{
          fontSize: '20px',
          textAlign: 'center',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          maxWidth: 800,
          minWidth: 300,
          margin: '20px auto 30px',
        }}
      >
        {props.title}
      </h1>
    </>
  );
};

export default TitleBieuMauHop;

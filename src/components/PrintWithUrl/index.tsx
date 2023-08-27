// @ts-ignore
import FileViewer from 'react-file-viewer';
import React from 'react';
import PDFViewer from "@/components/PDFViewer";
import styled from "styled-components";
interface IProps {
	urlFile: string;
	fileType: string;
}
const PdfWrapper=styled.div`

.pdf-canvas{
  display: flex;
  justify-content: center;
}
`
const PrintWithUrl = React.forwardRef((props: IProps, ref: any) => {
	const { fileType, urlFile } = props;
	const onError = (e: any) => {
		console.log(e, 'error in file-viewer');
	};
	return (
		<div ref={ref} >
      <PdfWrapper>
        <FileViewer className='file-viewer-style' fileType={fileType} filePath={urlFile} onError={onError} />
      </PdfWrapper>

      {/*<PDFViewer data={urlFile}/>*/}
		</div>
	);
});


export default PrintWithUrl;

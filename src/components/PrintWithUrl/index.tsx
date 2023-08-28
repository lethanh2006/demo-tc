// @ts-ignore
import FileViewer from 'react-file-viewer';
import React from 'react';
import PDFViewer from '@/components/PDFViewer';
import styled from 'styled-components';
interface IProps {
	file?: any;
	urlFile?: string;
	fileType: string;
	isPdfViewer?: boolean;
}
const PdfWrapper = styled.div`
	.pdf-canvas {
		display: flex;
		justify-content: center;
	}
  .react-pdf__Page{
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;
const PrintWithUrl = React.forwardRef((props: IProps, ref: any) => {
	const { fileType, urlFile, isPdfViewer,file } = props;
	const onError = (e: any) => {
		console.log(e, 'error in file-viewer');
	};
	if (isPdfViewer) {
		return (
			<div ref={ref}>
				<PdfWrapper>
					<PDFViewer data={file} pagination={false}/>
				</PdfWrapper>
			</div>
		);
	} else {
		return (
			<div ref={ref}>
				<PdfWrapper>
					<FileViewer className='file-viewer-style' fileType={fileType} filePath={urlFile} onError={onError} />
				</PdfWrapper>

				{/*<PDFViewer data={urlFile}/>*/}
			</div>
		);
	}
});

export default PrintWithUrl;

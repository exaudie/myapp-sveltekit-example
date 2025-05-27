import type { TDocumentDefinitions, TFontDictionary } from 'pdfmake/interfaces';
import { generatePdfDataUrl } from '$lib/helpers/PdfGenerator';
import { setToTemplate } from './TemplateTimesheet';

export const genTImesheetPdf = async (data: string): Promise<string> => {
	const fonts: TFontDictionary = {
		Roboto: {
			normal: 'src/lib/fonts/Roboto-Regular.ttf',
			bold: 'src/lib/fonts/Roboto-Medium.ttf',
			italics: 'src/lib/fonts/Roboto-Italic.ttf',
			bolditalics: 'src/lib/fonts/Roboto-MediumItalic.ttf'
		}
	};
	const file: TDocumentDefinitions = setToTemplate(data);

	return await generatePdfDataUrl({ fonts, template: file });
};

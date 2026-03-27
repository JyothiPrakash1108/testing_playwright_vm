import * as xlsx from 'xlsx';
import * as path from 'path';

export const readExcelFile = (fileName : string , sheetName : string) : any[] =>{
    const filePath = path.join(process.cwd(),"test-data",fileName);
    try{
        console.log("File Path : "+filePath);
        const workbook = xlsx.readFile(filePath);
        const sheet = workbook.Sheets[sheetName];
        const data = xlsx.utils.sheet_to_json(sheet);
        return data;
    }
    catch(error){
        throw new Error('Error Reading the excel File');
    }
}

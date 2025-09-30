const path = require('path');
const fs = require('fs-extra');
const libre = require('libreoffice-convert');
const { promisify } = require('util');
const { execSync } = require('child_process');

// Tự động phát hiện soffice path (ưu tiên Windows)
let SOFFICE_PATH;
if (process.platform === 'win32') {
  SOFFICE_PATH = 'C:\\Program Files\\LibreOffice\\program\\soffice.exe';
  // Fallback nếu không tìm thấy (có thể có phiên bản 32-bit hoặc portable)
  if (!fs.pathExistsSync(SOFFICE_PATH)) {
    SOFFICE_PATH = 'C:\\Program Files (x86)\\LibreOffice\\program\\soffice.exe';
  }
} else {
  SOFFICE_PATH = '/Applications/LibreOffice.app/Contents/MacOS/soffice'; // macOS fallback
}

// Kiểm tra soffice
try {
  execSync(`"${SOFFICE_PATH}" --version`, { stdio: 'ignore' });
  console.log('Tìm thấy soffice tại:', SOFFICE_PATH);
  process.env.LIBREOFFICE_PATH = SOFFICE_PATH;
} catch (error) {
  console.error('Lỗi: Không tìm thấy soffice. Vui lòng cài LibreOffice trước khi chạy tool.');
  console.error('Trên Windows: Chạy "install_libreoffice.bat" từ thư mục này.');
  process.exit(1);
}

libre.convertAsync = promisify(libre.convert);

async function convertExcelToPdf(inputPath, outputPath) {
  const startTime = performance.now();
  try {
    const excelBuffer = await fs.readFile(inputPath);
    const pdfBuffer = await libre.convertAsync(excelBuffer, '.pdf', undefined);
    await fs.writeFile(outputPath, pdfBuffer);
    const duration = ((performance.now() - startTime) / 1000).toFixed(2);
    console.log(`Chuyển đổi thành công: ${inputPath} -> ${outputPath} (${duration}s)`);
    return duration;
  } catch (error) {
    console.error(`Lỗi khi chuyển đổi ${inputPath}:`, error);
    throw error;
  }
}

async function batchConvert(inputDir, outputDir) {
  console.time('Tổng thời gian chuyển đổi');
  let totalDuration = 0;
  let successfulFiles = 0;

  try {
    await fs.ensureDir(outputDir);
    const files = await fs.readdir(inputDir);
    const excelFiles = files.filter(file => file.endsWith('.xlsx') || file.endsWith('.xls'));

    console.log(`Tìm thấy ${excelFiles.length} file Excel để chuyển đổi.`);

    for (const file of excelFiles) {
      const inputPath = path.join(inputDir, file);
      const outputFileName = file.replace(/\.(xlsx|xls)$/, '.pdf');
      const outputPath = path.join(outputDir, outputFileName);
      try {
        const duration = await convertExcelToPdf(inputPath, outputPath);
        totalDuration += parseFloat(duration);
        successfulFiles++;
      } catch (error) {
        console.error(`Bỏ qua ${file} do lỗi: ${error.message}`);
      }
    }

    const averageDuration = successfulFiles > 0 ? (totalDuration / successfulFiles).toFixed(2) : 0;
    console.log(`Hoàn tất chuyển đổi ${successfulFiles}/${excelFiles.length} file.`);
    console.log(`Thời gian trung bình mỗi file: ${averageDuration}s`);
    console.timeEnd('Tổng thời gian chuyển đổi');
  } catch (error) {
    console.error('Lỗi batch:', error);
  }
}

// Đường dẫn tương đối
const inputDir = path.join(__dirname, 'input');
const outputDir = path.join(__dirname, 'output');

batchConvert(inputDir, outputDir);
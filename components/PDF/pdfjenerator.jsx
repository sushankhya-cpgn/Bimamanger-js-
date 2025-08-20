import jsPDF from "jspdf";
import { notoSansDevanagariFont } from "./fonts/NotoSansDevanagari";

const doc = new jsPDF();
doc.addFileToVFS("NotoSansDevanagari-Regular.ttf", notoSansDevanagariFont);
doc.addFont("NotoSansDevanagari-Regular.ttf", "NotoSansDevanagari", "normal");
doc.setFont("NotoSansDevanagari");
doc.setFontSize(16);
doc.text("नेपाली भाषाको परीक्षण", 20, 30);
doc.save("nepali-text.pdf");

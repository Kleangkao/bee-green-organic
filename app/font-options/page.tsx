import Link from "next/link";
import {
  Anuphan,
  Bai_Jamjuree,
  IBM_Plex_Sans_Thai_Looped,
  Maitree,
  Pridi,
} from "next/font/google";
import "./font-options.css";

const anuphan = Anuphan({ subsets: ["thai", "latin"], display: "swap" });
const maitree = Maitree({
  weight: ["400", "500", "600"],
  subsets: ["thai", "latin"],
  display: "swap",
});
const plexLooped = IBM_Plex_Sans_Thai_Looped({
  weight: ["300", "400", "500", "600"],
  subsets: ["thai", "latin"],
  display: "swap",
});
const baiJamjuree = Bai_Jamjuree({
  weight: ["300", "400", "500", "600"],
  subsets: ["thai", "latin"],
  display: "swap",
});
const pridi = Pridi({
  weight: ["400", "500", "600"],
  subsets: ["thai", "latin"],
  display: "swap",
});

const options = [
  {
    number: "01",
    name: "อบอุ่นแบบ Editorial",
    detail: "หัวข้อ Maitree  เนื้อหา Anuphan",
    headingClass: maitree.className,
    bodyClass: anuphan.className,
  },
  {
    number: "02",
    name: "คลีนและเป็นมิตร",
    detail: "IBM Plex Sans Thai Looped ทั้งเว็บไซต์",
    headingClass: plexLooped.className,
    bodyClass: plexLooped.className,
  },
  {
    number: "03",
    name: "ไทยร่วมสมัย มีคาแรกเตอร์",
    detail: "หัวข้อ Pridi  เนื้อหา Bai Jamjuree",
    headingClass: pridi.className,
    bodyClass: baiJamjuree.className,
  },
];

export default function FontOptionsPage() {
  return (
    <main className="font-lab">
      <header className="font-lab-header">
        <div>
          <p>BEE GREEN FONT LAB</p>
          <h1>ลองอ่านก่อน แล้วค่อยเลือก</h1>
          <span>แต่ละตัวเลือกใช้ข้อความจริงและสีจริงจากเว็บไซต์</span>
        </div>
        <Link href="/">กลับหน้าเว็บไซต์</Link>
      </header>

      <div className="font-option-list">
        {options.map((option) => (
          <section className="font-option" key={option.number}>
            <div className="font-option-meta">
              <span>{option.number}</span>
              <div>
                <strong>{option.name}</strong>
                <p>{option.detail}</p>
              </div>
            </div>
            <div className="font-sample">
              <p className={`font-sample-eyebrow ${option.bodyClass}`}>
                ด้วยความรัก จากธรรมชาติ
              </p>
              <h2 className={option.headingClass}>
                อ่อนโยนกับคุณ
                <span>และโลกใบนี้</span>
              </h2>
              <p className={`font-sample-body ${option.bodyClass}`}>
                เราเลือกสิ่งที่ปลอดภัยและเป็นธรรมชาติให้ทุกผลิตภัณฑ์
                เหมือนกับสิ่งที่เลือกให้คนในครอบครัวใช้
              </p>
              <div className={`font-sample-ui ${option.bodyClass}`}>
                <span>รู้จักผลิตภัณฑ์</span>
                <span>อ่านเรื่องราวของเรา</span>
              </div>
            </div>
          </section>
        ))}
      </div>

      <footer className="font-lab-footer">
        เลือกหมายเลข 01, 02 หรือ 03 แล้วบอกผมได้เลยครับ
      </footer>
    </main>
  );
}

import Link from "next/link";
import "./hero-options.css";

const options = [
  {
    number: "01",
    label: "อบอุ่นและตรงกับเรื่องราวแบรนด์",
    recommended: true,
    headline: "สิ่งดี ๆ ที่อยากให้ทุกคนได้ใช้",
    body: "เราคัดเลือกส่วนผสมที่ปลอดภัยและเป็นธรรมชาติ เพื่อให้ผลิตภัณฑ์ดี ๆ เป็นสิ่งที่ทุกคนเข้าถึงได้",
  },
  {
    number: "02",
    label: "ชัดเจนเรื่องความใส่ใจ",
    recommended: false,
    headline: "เลือกอย่างใส่ใจ เพื่อให้คุณใช้ได้อย่างสบายใจ",
    body: "ทุกผลิตภัณฑ์เริ่มจากการเลือกส่วนผสมที่ปลอดภัย เป็นธรรมชาติ และเหมาะกับการใช้ในทุกวัน",
  },
  {
    number: "03",
    label: "ชัดเจนเรื่องการใช้งานทุกวัน",
    recommended: false,
    headline: "ดูแลทุกวัน ด้วยความตั้งใจในทุกส่วนผสม",
    body: "จากผลิตภัณฑ์ดูแลตัวเองไปจนถึงผลิตภัณฑ์สำหรับบ้าน เราใส่ใจในสิ่งที่คุณและคนใกล้ตัวใช้ทุกวัน",
  },
];

export default function HeroOptionsPage() {
  return (
    <main className="copy-lab">
      <header className="copy-lab-header">
        <div>
          <p>BEE GREEN COPY LAB</p>
          <h1>Hero แบบไหนชัดเจนที่สุด</h1>
          <span>เลือกจากความรู้สึกแรกที่อ่านแล้วเข้าใจแบรนด์ได้ทันที</span>
        </div>
        <Link href="/">กลับหน้าเว็บไซต์</Link>
      </header>

      <div className="copy-option-list">
        {options.map((option) => (
          <section className="copy-option" key={option.number}>
            <div className="copy-option-meta">
              <span className="copy-number">{option.number}</span>
              <p>{option.label}</p>
              {option.recommended && <strong>แนะนำ</strong>}
            </div>
            <div className="copy-canvas">
              <div className="copy-blob copy-blob-one" aria-hidden="true" />
              <div className="copy-blob copy-blob-two" aria-hidden="true" />
              <p className="copy-eyebrow"><span>✿</span> ด้วยความรัก จากธรรมชาติ</p>
              <h2>{option.headline}</h2>
              <p className="copy-body">{option.body}</p>
              <div className="copy-actions" aria-hidden="true">
                <span>รู้จักผลิตภัณฑ์</span>
                <i>อ่านเรื่องราวของเรา</i>
              </div>
            </div>
          </section>
        ))}
      </div>

      <footer className="copy-lab-footer">
        เลือกหมายเลข 01, 02 หรือ 03 หรือบอกได้ว่าชอบบางส่วนของตัวเลือกไหน
      </footer>
    </main>
  );
}

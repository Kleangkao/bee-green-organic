import Link from "next/link";
import {
  Chakra_Petch,
  IBM_Plex_Sans_Thai,
  K2D,
  Kanit,
  Kodchasan,
  Krub,
  Mitr,
  Noto_Sans_Thai_Looped,
  Prompt,
  Sarabun,
} from "next/font/google";
import "./font-options.css";

const shared = {
  weight: ["300", "400", "500", "600"] as const,
  subsets: ["thai", "latin"] as const,
  display: "swap" as const,
  preload: false,
};

const prompt = Prompt(shared);
const kanit = Kanit(shared);
const sarabun = Sarabun(shared);
const mitr = Mitr(shared);
const krub = Krub(shared);
const kodchasan = Kodchasan(shared);
const notoLooped = Noto_Sans_Thai_Looped(shared);
const ibmPlex = IBM_Plex_Sans_Thai(shared);
const chakraPetch = Chakra_Petch(shared);
const k2d = K2D(shared);

const options = [
  { number: "01", name: "Prompt", mood: "นุ่ม เรียบ และทันสมัย", fontClass: prompt.className },
  { number: "02", name: "Kanit", mood: "ชัดเจนและร่วมสมัย", fontClass: kanit.className },
  { number: "03", name: "Sarabun", mood: "โปร่ง อ่านง่าย และสุภาพ", fontClass: sarabun.className },
  { number: "04", name: "Mitr", mood: "กลมและเป็นมิตร", fontClass: mitr.className },
  { number: "05", name: "Krub", mood: "ละมุนและมีรายละเอียด", fontClass: krub.className },
  { number: "06", name: "Kodchasan", mood: "เป็นธรรมชาติและมีบุคลิก", fontClass: kodchasan.className },
  { number: "07", name: "Noto Sans Thai Looped", mood: "อ่านง่ายและมีเส้นไทยชัด", fontClass: notoLooped.className },
  { number: "08", name: "IBM Plex Sans Thai", mood: "คลีนแบบสากล", fontClass: ibmPlex.className },
  { number: "09", name: "Chakra Petch", mood: "โมเดิร์นและมีจังหวะ", fontClass: chakraPetch.className },
  { number: "10", name: "K2D", mood: "เรียบมนและมีคาแรกเตอร์", fontClass: k2d.className },
];

export default function FontOptionsPage() {
  return (
    <main className="font-lab">
      <header className="font-lab-header">
        <div>
          <p>BEE GREEN THAI FONT LAB</p>
          <h1>10 ฟอนต์ไทย ลองอ่านก่อนเลือก</h1>
          <span>ทุกตัวมีชุดอักษรไทยจริง และใช้ข้อความเดียวกันเพื่อให้เปรียบเทียบได้ตรงที่สุด</span>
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
                <p>{option.mood}</p>
              </div>
            </div>
            <div className={`font-sample ${option.fontClass}`}>
              <p className="font-sample-eyebrow">ด้วยความรัก จากธรรมชาติ</p>
              <h2>
                เลือกอย่างใส่ใจ
                <span>เพื่อให้คุณใช้ได้อย่างสบายใจ</span>
              </h2>
              <p className="font-sample-body">
                ทุกผลิตภัณฑ์เริ่มจากการเลือกส่วนผสมที่ปลอดภัย
                เป็นธรรมชาติ และเหมาะกับการใช้ในทุกวัน
              </p>
              <p className="font-glyphs">
                ก ข ค ง จ ฉ ช ญ ฎ ฏ ฐ ณ ด ต ถ ท ธ น บ ป ผ ฝ พ ฟ ภ ม ย ร ล ว ศ ษ ส ห อ ฮ
              </p>
              <div className="font-sample-ui">
                <span>รู้จักผลิตภัณฑ์</span>
                <span>Bee Green Organic • 250 ml • ฿390</span>
              </div>
            </div>
          </section>
        ))}
      </div>

      <footer className="font-lab-footer">
        เลือกหมายเลข 01 ถึง 10 แล้วบอกผมได้เลยครับ
      </footer>
    </main>
  );
}
